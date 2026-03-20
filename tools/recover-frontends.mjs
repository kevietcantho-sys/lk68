#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const RECOVERED_ROOT = path.join(ROOT, "recovered");
const ADMIN_ROOT = path.join(ROOT, "lucky-admin");
const UI_ROOT = path.join(ROOT, "lucky-ui");

async function exists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(targetPath) {
  await fs.mkdir(targetPath, { recursive: true });
}

async function writeText(targetPath, content) {
  await ensureDir(path.dirname(targetPath));
  await fs.writeFile(targetPath, content, "utf8");
}

async function copyTextFile(fromPath, toPath) {
  const content = await fs.readFile(fromPath, "utf8");
  await writeText(toPath, content);
}

function sanitizeRoute(routePath) {
  if (routePath === "/") {
    return "root";
  }

  return routePath
    .replace(/^\//, "")
    .replace(/[\\/]+/g, "__")
    .replace(/[^a-zA-Z0-9._-]/g, "_");
}

function stripSourceUrl(decodedSource) {
  return decodedSource.replace(/\n?\/\/# sourceURL=webpack:\/\/\/[^\n]+$/, "");
}

function extractSourceUrl(decodedSource) {
  const matches = [...decodedSource.matchAll(/\/\/# sourceURL=webpack:\/\/\/([^\n]+)/g)];
  return matches.length ? matches[matches.length - 1][1] : null;
}

function parseJsStringLiteral(text, startIndex) {
  const quote = text[startIndex];
  if (!quote || !['"', "'", "`"].includes(quote)) {
    return null;
  }

  let index = startIndex + 1;
  let escaped = false;

  while (index < text.length) {
    const char = text[index];

    if (escaped) {
      escaped = false;
      index += 1;
      continue;
    }

    if (char === "\\") {
      escaped = true;
      index += 1;
      continue;
    }

    if (char === quote) {
      break;
    }

    index += 1;
  }

  if (index >= text.length) {
    return null;
  }

  const literal = text.slice(startIndex, index + 1);
  const value =
    quote === '"'
      ? JSON.parse(literal)
      : vm.runInNewContext(literal, Object.create(null));

  return {
    endIndex: index + 1,
    literal,
    value,
  };
}

function extractEvalStrings(bundleSource) {
  const payloads = [];
  let index = 0;

  while (index < bundleSource.length) {
    const evalIndex = bundleSource.indexOf("eval(", index);
    if (evalIndex === -1) {
      break;
    }

    let cursor = evalIndex + 5;
    while (cursor < bundleSource.length && /\s/.test(bundleSource[cursor])) {
      cursor += 1;
    }

    const parsed = parseJsStringLiteral(bundleSource, cursor);
    if (!parsed) {
      index = cursor + 1;
      continue;
    }

    payloads.push(parsed.value);
    index = parsed.endIndex;
  }

  return payloads;
}

function inferAdminBasePath(sourceUrl) {
  const normalized = sourceUrl.replace(/^\.\//, "");
  const match = normalized.match(/(src\/.*?\.(?:vue|js|css|scss|sass|less))/);
  return match ? match[1] : null;
}

function inferAdminFragmentKind(sourceUrl, body) {
  if (sourceUrl.includes("templateLoader") || /var render = function render\(\)/.test(body)) {
    return "render";
  }

  if (
    sourceUrl.includes("css-loader") ||
    sourceUrl.includes("stylePostLoader") ||
    body.includes("exports.push([module.i,")
  ) {
    return "style";
  }

  return "script";
}

function extractCssFromWebpackModule(moduleSource) {
  const token = "exports.push([module.i,";
  const tokenIndex = moduleSource.indexOf(token);
  if (tokenIndex === -1) {
    return null;
  }

  let cursor = tokenIndex + token.length;
  while (cursor < moduleSource.length && /\s/.test(moduleSource[cursor])) {
    cursor += 1;
  }

  const parsed = parseJsStringLiteral(moduleSource, cursor);
  return parsed ? parsed.value : null;
}

function choosePreferredBody(currentValue, nextValue) {
  if (!currentValue) {
    return nextValue;
  }

  if (currentValue === nextValue) {
    return currentValue;
  }

  return nextValue.length > currentValue.length ? nextValue : currentValue;
}

function collectAdminDependencyHints(moduleSource, dependencySet) {
  const importMatches = moduleSource.matchAll(
    /__webpack_require__\(\s*\/\*!\s*([^*]+?)\s*\*\/\s*"([^"]+)"\s*\)/g,
  );

  for (const match of importMatches) {
    const request = match[1].trim();
    if (
      !request ||
      request.startsWith("!") ||
      request.startsWith("-!") ||
      request.startsWith("./") ||
      request.startsWith("../") ||
      request.startsWith("@/") ||
      request.startsWith("core-js/") ||
      request.includes("cache-loader") ||
      request.includes("babel-loader") ||
      request.includes("css-loader") ||
      request.includes("postcss-loader") ||
      request.includes("sass-loader") ||
      request.includes("stylePostLoader") ||
      request.includes("vue-loader") ||
      request.includes("?vue&type=")
    ) {
      continue;
    }

    dependencySet.add(request);
  }
}

async function recoverAdmin() {
  const adminJsDir = path.join(ADMIN_ROOT, "js");
  const bundleNames = await fs.readdir(adminJsDir);
  const bundleFiles = bundleNames
    .filter((name) => name.endsWith(".js"))
    .sort()
    .map((name) => path.join(adminJsDir, name));

  const jsModules = new Map();
  const vueFragments = new Map();
  const dependencyHints = new Set();
  let extractedEvalCount = 0;

  for (const bundleFile of bundleFiles) {
    const bundleSource = await fs.readFile(bundleFile, "utf8");
    const payloads = extractEvalStrings(bundleSource);
    extractedEvalCount += payloads.length;

    for (const payload of payloads) {
      const sourceUrl = extractSourceUrl(payload);
      if (!sourceUrl || !sourceUrl.includes("/src/")) {
        continue;
      }

      const basePath = inferAdminBasePath(sourceUrl);
      if (!basePath) {
        continue;
      }

      const cleanedBody = `${stripSourceUrl(payload).trimEnd()}\n`;
      collectAdminDependencyHints(cleanedBody, dependencyHints);

      if (basePath.endsWith(".js")) {
        jsModules.set(basePath, choosePreferredBody(jsModules.get(basePath), cleanedBody));
        continue;
      }

      if (!basePath.endsWith(".vue")) {
        continue;
      }

      const fragmentKind = inferAdminFragmentKind(sourceUrl, cleanedBody);
      const currentEntry = vueFragments.get(basePath) || {
        render: null,
        script: null,
        style: null,
        sourceUrls: [],
      };

      currentEntry.sourceUrls.push(sourceUrl);

      if (fragmentKind === "style") {
        const css = extractCssFromWebpackModule(cleanedBody);
        currentEntry.style = choosePreferredBody(currentEntry.style, css ? `${css}\n` : cleanedBody);
      } else {
        currentEntry[fragmentKind] = choosePreferredBody(currentEntry[fragmentKind], cleanedBody);
      }

      vueFragments.set(basePath, currentEntry);
    }
  }

  const adminOutputRoot = path.join(RECOVERED_ROOT, "lucky-admin");
  const filesWritten = [];

  for (const [relativePath, body] of [...jsModules.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const outputPath = path.join(adminOutputRoot, relativePath);
    await writeText(outputPath, body);
    filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
  }

  for (const [relativePath, fragments] of [...vueFragments.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const baseOutput = path.join(adminOutputRoot, relativePath);

    if (fragments.script) {
      const outputPath = `${baseOutput}.script.js`;
      await writeText(outputPath, fragments.script);
      filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
    }

    if (fragments.render) {
      const outputPath = `${baseOutput}.render.js`;
      await writeText(outputPath, fragments.render);
      filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
    }

    if (fragments.style) {
      const outputPath = `${baseOutput}.style.css`;
      await writeText(outputPath, fragments.style);
      filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
    }

    const metaPath = `${baseOutput}.recovery.json`;
    await writeText(
      metaPath,
      `${JSON.stringify(
        {
          fragments: {
            render: Boolean(fragments.render),
            script: Boolean(fragments.script),
            style: Boolean(fragments.style),
          },
          sourceUrls: [...new Set(fragments.sourceUrls)].sort(),
        },
        null,
        2,
      )}\n`,
    );
    filesWritten.push(path.relative(RECOVERED_ROOT, metaPath));
  }

  const manifest = {
    extractedAt: new Date().toISOString(),
    mode: "best-effort",
    notes: [
      "Recovered from webpack eval bundles with embedded sourceURL metadata.",
      "Vue single-file components are split into .script.js, .render.js, and .style.css fragments.",
      "These files are editable and trace back to original src paths, but they are not guaranteed to be immediately rebuildable.",
    ],
    counts: {
      bundleFiles: bundleFiles.length,
      evalPayloads: extractedEvalCount,
      jsModules: jsModules.size,
      vueFiles: vueFragments.size,
      filesWritten: filesWritten.length,
    },
    dependencyHints: [...dependencyHints].sort(),
  };

  await writeText(
    path.join(adminOutputRoot, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );

  return manifest;
}

async function findUiRouteFiles() {
  const entries = [];

  async function walk(currentDir) {
    const dirEntries = await fs.readdir(currentDir, { withFileTypes: true });
    for (const entry of dirEntries) {
      const absolutePath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        await walk(absolutePath);
        continue;
      }

      if (entry.isFile() && entry.name === "index.txt") {
        entries.push(absolutePath);
      }
    }
  }

  await walk(UI_ROOT);
  return entries.sort();
}

function parseUiRoute(routeTxtPath, routeTxtContent) {
  const routeDir = path.dirname(routeTxtPath);
  const relativeDir = path.relative(UI_ROOT, routeDir);
  const routePath = relativeDir === "" ? "/" : `/${relativeDir.replace(/\\/g, "/")}`;

  const jsChunks = [...new Set([...routeTxtContent.matchAll(/"static\/chunks\/([^"]+\.js)"/g)].map((match) => match[1]))];
  const cssFiles = [...new Set([...routeTxtContent.matchAll(/"\/_next\/static\/css\/([^"]+\.css)"/g)].map((match) => match[1]))];

  const pageChunk = jsChunks.find((chunk) => /\/page-[^/]+\.js$/.test(chunk)) || null;
  const errorChunk = jsChunks.find((chunk) => /\/error-[^/]+\.js$/.test(chunk)) || null;
  const layoutChunks = jsChunks.filter((chunk) => /\/layout-[^/]+\.js$/.test(chunk));

  const appChunkMatch = pageChunk ? pageChunk.match(/^app\/(.+)\/page-[^/]+\.js$/) : null;
  const appSegments = appChunkMatch ? appChunkMatch[1].split("/").filter(Boolean) : [];

  return {
    appSegments,
    cssFiles,
    errorChunk,
    htmlFile: path.join(routeDir, "index.html"),
    jsChunks,
    layoutChunks,
    pageChunk,
    pageMode: pageChunk ? "chunk" : "embedded-rsc",
    routePath,
    txtFile: routeTxtPath,
  };
}

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function captureNextChunk(chunkFile) {
  const source = await fs.readFile(chunkFile, "utf8");
  const captured = [];

  const sandbox = {
    Promise,
    console,
    self: {
      webpackChunk_N_E: {
        push(entry) {
          captured.push(entry);
        },
      },
    },
  };

  sandbox.window = sandbox.self;
  sandbox.globalThis = sandbox;

  vm.runInNewContext(source, sandbox, { filename: chunkFile });

  if (!captured.length) {
    throw new Error(`Unable to capture webpack push payload for ${chunkFile}`);
  }

  const [chunkIds, modules, runtime] = captured[0];
  return {
    chunkIds,
    modules,
    runtime,
    source,
  };
}

function getFunctionParts(fn) {
  const source = fn.toString();
  const match = source.match(/^function(?:\s+[^(]+)?\(([^)]*)\)\{([\s\S]*)\}$/);
  if (!match) {
    return {
      body: source,
      params: [],
      source,
    };
  }

  return {
    body: match[2].trim(),
    params: match[1]
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean),
    source,
  };
}

function parseEntryModuleId(runtimeFn) {
  if (!runtimeFn) {
    return null;
  }

  const match = runtimeFn.toString().match(/\.s=(\d+)/);
  return match ? Number(match[1]) : null;
}

function parseDeferredTargetModuleId(entryModuleFn) {
  if (!entryModuleFn) {
    return null;
  }

  const { body, params } = getFunctionParts(entryModuleFn);
  const requireParam = params[2];
  if (!requireParam) {
    return null;
  }

  const match = body.match(new RegExp(`\\.then\\(${escapeRegex(requireParam)}\\.bind\\(${escapeRegex(requireParam)},\\s*(\\d+)\\)\\)`));
  return match ? Number(match[1]) : null;
}

function parseDefaultExportSymbol(moduleBody) {
  const match = moduleBody.match(/default:function\(\)\{return\s+([A-Za-z_$][\w$]*)\}/);
  return match ? match[1] : null;
}

function collectWebpackRequireIds(moduleBody, requireParam) {
  if (!requireParam) {
    return [];
  }

  const matches = moduleBody.matchAll(new RegExp(`${escapeRegex(requireParam)}\\((\\d+)\\)`, "g"));
  return [...new Set([...matches].map((match) => Number(match[1])))].sort((a, b) => a - b);
}

function buildRecoveredNextModuleSource({ chunkRelativePath, defaultExportSymbol, kind, moduleFn, moduleId }) {
  const { body, params } = getFunctionParts(moduleFn);
  const moduleParam = params[0] || "module";
  const exportsParam = params[1] || "__webpack_exports__";
  const requireParam = params[2] || "__webpack_require__";
  const unresolvedModuleIds = collectWebpackRequireIds(body, requireParam);

  const headerLines = [
    `// Recovered from production Next.js chunk: ${chunkRelativePath}`,
    `// Original webpack module id: ${moduleId}`,
    "// Original imports were compiled away, so numeric webpack module ids are preserved below.",
    `// Unresolved webpack module ids used here: ${unresolvedModuleIds.length ? unresolvedModuleIds.join(", ") : "none"}`,
    kind === "page" || kind === "layout" ? '"use client";' : "",
    "",
    "const __recoveredModuleProxy = new Proxy(function () {}, {",
    "  get() {",
    "    return __recoveredModuleProxy;",
    "  },",
    "  apply() {",
    "    return undefined;",
    "  },",
    "  construct() {",
    "    return __recoveredModuleProxy;",
    "  },",
    "});",
    "",
    "const __recovered_require__ = () => __recoveredModuleProxy;",
    "__recovered_require__.d = () => {};",
    "__recovered_require__.r = () => {};",
    "__recovered_require__.t = () => __recoveredModuleProxy;",
    "__recovered_require__.e = () => Promise.resolve();",
    "__recovered_require__.n = (mod) => mod;",
    "",
    `const ${moduleParam} = {};`,
    `const ${exportsParam} = {};`,
    `const ${requireParam} = __recovered_require__;`,
    "",
    body,
  ].filter(Boolean);

  if (defaultExportSymbol) {
    headerLines.push("", `export default ${defaultExportSymbol};`);
  }

  headerLines.push(
    "",
    `export const __recoveredMeta = ${JSON.stringify(
      {
        chunkRelativePath,
        defaultExportSymbol,
        kind,
        moduleId,
        unresolvedModuleIds,
      },
      null,
      2,
    )};`,
    "",
  );

  return headerLines.join("\n");
}

function inferRouteGroup(route) {
  const groupChunk = route.layoutChunks.find((chunk) => /app\/\([^/]+\)\//.test(chunk));
  const match = groupChunk ? groupChunk.match(/app\/(\([^/]+\))\//) : null;
  return match ? match[1] : null;
}

function getUiAppRelativePath(route) {
  if (route.pageChunk) {
    return route.pageChunk.replace(/page-[^/]+\.js$/, "page.js");
  }

  const group = inferRouteGroup(route);
  const segments = route.routePath === "/" ? [] : route.routePath.replace(/^\//, "").split("/").filter(Boolean);
  const parts = ["app"];
  if (group) {
    parts.push(group);
  }
  parts.push(...segments, "page.js");
  return path.posix.join(...parts);
}

function getUiAppMetaRelativePath(route) {
  return getUiAppRelativePath(route).replace(/page\.js$/, "page.meta.json");
}

function getChunkModuleFromRoute(route) {
  if (!route.pageChunk) {
    return null;
  }

  return route.pageChunk;
}

function extractBracketedExpression(text, startIndex) {
  const openChar = text[startIndex];
  const closeChar = openChar === "[" ? "]" : openChar === "{" ? "}" : null;
  if (!closeChar) {
    return null;
  }

  let depth = 0;
  let index = startIndex;
  let quote = null;
  let escaped = false;

  while (index < text.length) {
    const char = text[index];

    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      index += 1;
      continue;
    }

    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      index += 1;
      continue;
    }

    if (char === openChar) {
      depth += 1;
    } else if (char === closeChar) {
      depth -= 1;
      if (depth === 0) {
        return text.slice(startIndex, index + 1);
      }
    }

    index += 1;
  }

  return null;
}

function extractEmbeddedFlightNode(routeTxtContent) {
  const marker = '["$L1",';
  const markerIndex = routeTxtContent.indexOf(marker);
  if (markerIndex === -1) {
    return null;
  }

  let cursor = markerIndex + marker.length;
  while (cursor < routeTxtContent.length && /\s/.test(routeTxtContent[cursor])) {
    cursor += 1;
  }

  if (routeTxtContent[cursor] !== "[") {
    return null;
  }

  return extractBracketedExpression(routeTxtContent, cursor);
}

async function writeRecoveredFlightRenderer(uiNextRoot) {
  const helperSource = `import { createElement, Fragment } from "react";

function convertValue(value) {
  if (value === "$undefined" || value == null) {
    return value === "$undefined" ? undefined : value;
  }

  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  if (Array.isArray(value)) {
    if (value[0] === "$") {
      return renderRecoveredFlightNode(value);
    }

    return value.map((item) => convertValue(item));
  }

  if (typeof value === "object") {
    const nextValue = {};
    for (const [key, child] of Object.entries(value)) {
      nextValue[key] = convertValue(child);
    }
    return nextValue;
  }

  return value;
}

export function renderRecoveredFlightNode(node) {
  if (node == null || typeof node === "string" || typeof node === "number" || typeof node === "boolean") {
    return node;
  }

  if (!Array.isArray(node) || node[0] !== "$") {
    return convertValue(node);
  }

  const [, type, key, props] = node;
  const resolvedType = type === "" ? Fragment : type;
  const resolvedProps = convertValue(props || {});

  if (key != null) {
    resolvedProps.key = key;
  }

  return createElement(resolvedType, resolvedProps);
}
`;

  await writeText(path.join(uiNextRoot, "lib", "renderRecoveredFlightNode.js"), helperSource);
}

async function recoverUiNextSource(routes) {
  const uiNextRoot = path.join(RECOVERED_ROOT, "lucky-ui-next");
  const filesWritten = [];
  const pageSummaries = [];
  const chunkCache = new Map();

  async function getChunk(relativeChunkPath) {
    if (!chunkCache.has(relativeChunkPath)) {
      chunkCache.set(
        relativeChunkPath,
        captureNextChunk(path.join(UI_ROOT, "_next", "static", "chunks", relativeChunkPath)),
      );
    }

    return chunkCache.get(relativeChunkPath);
  }

  await writeRecoveredFlightRenderer(uiNextRoot);
  filesWritten.push(path.relative(RECOVERED_ROOT, path.join(uiNextRoot, "lib", "renderRecoveredFlightNode.js")));

  const layoutChunkPaths = [
    "app/layout-55757711e55fa001.js",
    "app/(auth)/layout-3f0df3a8b1303d55.js",
    "app/(unauth)/layout-2c74c31388c98309.js",
  ];

  for (const layoutChunkPath of layoutChunkPaths) {
    const chunk = await getChunk(layoutChunkPath);
    const entryModuleId = parseEntryModuleId(chunk.runtime);
    const targetModuleId = parseDeferredTargetModuleId(chunk.modules[entryModuleId]) || entryModuleId;
    const moduleFn = chunk.modules[targetModuleId];
    const moduleBody = getFunctionParts(moduleFn).body;
    const defaultExportSymbol = parseDefaultExportSymbol(moduleBody);
    const outputPath = path.join(
      uiNextRoot,
      layoutChunkPath.replace(/layout-[^/]+\.js$/, "layout.js"),
    );

    await writeText(
      outputPath,
      buildRecoveredNextModuleSource({
        chunkRelativePath: layoutChunkPath,
        defaultExportSymbol,
        kind: "layout",
        moduleFn,
        moduleId: targetModuleId,
      }),
    );
    filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
  }

  for (const route of routes) {
    const appRelativePath = getUiAppRelativePath(route);
    const outputPath = path.join(uiNextRoot, appRelativePath);
    const metaPath = path.join(uiNextRoot, getUiAppMetaRelativePath(route));

    if (route.pageMode === "chunk" && route.pageChunk) {
      const chunk = await getChunk(route.pageChunk);
      const entryModuleId = parseEntryModuleId(chunk.runtime);
      const targetModuleId = parseDeferredTargetModuleId(chunk.modules[entryModuleId]) || entryModuleId;
      const moduleFn = chunk.modules[targetModuleId];
      const moduleBody = getFunctionParts(moduleFn).body;
      const defaultExportSymbol = parseDefaultExportSymbol(moduleBody);

      await writeText(
        outputPath,
        buildRecoveredNextModuleSource({
          chunkRelativePath: route.pageChunk,
          defaultExportSymbol,
          kind: "page",
          moduleFn,
          moduleId: targetModuleId,
        }),
      );

      const meta = {
        defaultExportSymbol,
        pageChunk: route.pageChunk,
        pageMode: route.pageMode,
        route: route.routePath,
        targetModuleId,
      };

      await writeText(metaPath, `${JSON.stringify(meta, null, 2)}\n`);
      filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
      filesWritten.push(path.relative(RECOVERED_ROOT, metaPath));

      pageSummaries.push({
        appFile: appRelativePath,
        pageChunk: route.pageChunk,
        pageMode: route.pageMode,
        route: route.routePath,
      });
      continue;
    }

    const routeTxtContent = await fs.readFile(route.txtFile, "utf8");
    const embeddedNode = extractEmbeddedFlightNode(routeTxtContent);
    const flightDataRelativePath = appRelativePath.replace(/page\.js$/, "page.flight-data.js");
    const flightDataPath = path.join(uiNextRoot, flightDataRelativePath);

    if (embeddedNode) {
      const staticPageSource = `import flightNode from "./page.flight-data";
import { renderRecoveredFlightNode } from "../../../lib/renderRecoveredFlightNode";

export default function RecoveredStaticPage() {
  return renderRecoveredFlightNode(flightNode);
}
`;

      await writeText(
        flightDataPath,
        `// Recovered from ${path.relative(ROOT, route.txtFile)}\nconst flightNode = ${embeddedNode};\n\nexport default flightNode;\n`,
      );
      await writeText(outputPath, staticPageSource);
      await writeText(
        metaPath,
        `${JSON.stringify(
          {
            pageMode: route.pageMode,
            route: route.routePath,
            source: path.relative(ROOT, route.txtFile),
          },
          null,
          2,
        )}\n`,
      );
      filesWritten.push(path.relative(RECOVERED_ROOT, flightDataPath));
      filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
      filesWritten.push(path.relative(RECOVERED_ROOT, metaPath));

      pageSummaries.push({
        appFile: appRelativePath,
        pageChunk: null,
        pageMode: route.pageMode,
        route: route.routePath,
      });
    }
  }

  const manifest = {
    extractedAt: new Date().toISOString(),
    mode: "best-effort",
    notes: [
      "This tree reconstructs a Next.js-like app/ structure from the shipped production bundles.",
      "Interactive routes and layouts are emitted from webpack module factories inside the page/layout chunks.",
      "Legal/static pages whose page chunks were empty are rebuilt from the embedded flight payload in index.txt.",
      "The recovered files are source-like and editable, but not guaranteed to run without additional manual cleanup.",
    ],
    counts: {
      filesWritten: filesWritten.length,
      layouts: layoutChunkPaths.length,
      pages: pageSummaries.length,
    },
    pages: pageSummaries.sort((a, b) => a.route.localeCompare(b.route)),
  };

  await writeText(path.join(uiNextRoot, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  return manifest;
}

async function recoverUi() {
  const routeFiles = await findUiRouteFiles();
  const routes = [];
  const chunkFilesToCopy = new Set();
  const cssFilesToCopy = new Set();

  for (const routeTxtPath of routeFiles) {
    const routeTxtContent = await fs.readFile(routeTxtPath, "utf8");
    const route = parseUiRoute(routeTxtPath, routeTxtContent);
    routes.push(route);
    for (const jsChunk of route.jsChunks) {
      chunkFilesToCopy.add(jsChunk);
    }
    for (const cssFile of route.cssFiles) {
      cssFilesToCopy.add(cssFile);
    }
  }

  const uiOutputRoot = path.join(RECOVERED_ROOT, "lucky-ui");
  const filesWritten = [];

  for (const route of routes) {
    const routeName = sanitizeRoute(route.routePath);
    const routeOutputRoot = path.join(uiOutputRoot, "routes", routeName);

    const routeManifest = {
      route: route.routePath,
      appSegments: route.appSegments,
      htmlFile: path.relative(uiOutputRoot, path.join(routeOutputRoot, "index.html")),
      txtFile: path.relative(uiOutputRoot, path.join(routeOutputRoot, "index.txt")),
      pageChunk: route.pageChunk,
      pageMode: route.pageMode,
      layoutChunks: route.layoutChunks,
      errorChunk: route.errorChunk,
      cssFiles: route.cssFiles,
      jsChunks: route.jsChunks,
    };

    await copyTextFile(route.htmlFile, path.join(routeOutputRoot, "index.html"));
    await copyTextFile(route.txtFile, path.join(routeOutputRoot, "index.txt"));
    await writeText(
      path.join(routeOutputRoot, "route.json"),
      `${JSON.stringify(routeManifest, null, 2)}\n`,
    );

    filesWritten.push(path.relative(RECOVERED_ROOT, path.join(routeOutputRoot, "index.html")));
    filesWritten.push(path.relative(RECOVERED_ROOT, path.join(routeOutputRoot, "index.txt")));
    filesWritten.push(path.relative(RECOVERED_ROOT, path.join(routeOutputRoot, "route.json")));
  }

  for (const chunkRelativePath of [...chunkFilesToCopy].sort()) {
    const sourcePath = path.join(UI_ROOT, "_next", chunkRelativePath);
    if (!(await exists(sourcePath))) {
      continue;
    }

    const outputPath = path.join(uiOutputRoot, "_next", chunkRelativePath);
    await copyTextFile(sourcePath, outputPath);
    filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
  }

  for (const cssRelativePath of [...cssFilesToCopy].sort()) {
    const sourcePath = path.join(UI_ROOT, "_next", "static", "css", cssRelativePath);
    if (!(await exists(sourcePath))) {
      continue;
    }

    const outputPath = path.join(uiOutputRoot, "_next", "static", "css", cssRelativePath);
    await copyTextFile(sourcePath, outputPath);
    filesWritten.push(path.relative(RECOVERED_ROOT, outputPath));
  }

  const manifest = {
    extractedAt: new Date().toISOString(),
    mode: "best-effort",
    notes: [
      "Recovered from a production Next.js static export.",
      "No application source maps or sourceURL metadata were present, so this output is route-oriented rather than original source-oriented.",
      "Each route folder contains the exported HTML, the RSC/flight text payload, and a manifest pointing at its page and shared chunks.",
    ],
    counts: {
      routes: routes.length,
      chunkFiles: chunkFilesToCopy.size,
      cssFiles: cssFilesToCopy.size,
      filesWritten: filesWritten.length,
    },
    routes: routes
      .map((route) => ({
        route: route.routePath,
        pageChunk: route.pageChunk,
        pageMode: route.pageMode,
        layoutChunks: route.layoutChunks,
      }))
      .sort((a, b) => a.route.localeCompare(b.route)),
  };

  await writeText(path.join(uiOutputRoot, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  return { manifest, routes };
}

async function writeRecoveryReadme(adminManifest, uiManifest, uiNextManifest) {
  const readme = `# Frontend Recovery

This directory contains a best-effort conversion of the deployed frontend artifacts into editable files.

## What Was Recovered

- \`lucky-admin/\`
  - Extracted from webpack bundles that still embed \`webpack:///./src/...\` source URLs.
  - Plain \`.js\` modules are restored to their original \`src/\` paths.
  - Vue SFCs are split into:
    - \`.script.js\`
    - \`.render.js\`
    - \`.style.css\`
  - This is the closest thing to original source available in the shipped files.

- \`lucky-ui/\`
  - Extracted from a production Next.js static export.
  - Original app source files are not embedded, so recovery is route-based.
  - Each route folder contains:
    - exported \`index.html\`
    - exported \`index.txt\`
    - \`route.json\` mapping the route to its page and shared chunks
  - Referenced JS/CSS chunks are copied under \`lucky-ui/_next/\`.

- \`lucky-ui-next/\`
  - Reconstructed as a Next.js-like \`app/\` tree.
  - Interactive pages/layouts come from recovered webpack module factories in the route chunks.
  - Static legal pages are rebuilt from the embedded flight payload in \`index.txt\`.
  - This is closer to editable Next source than the raw route/chunk dump, but still requires manual cleanup to become buildable.

## Limits

- \`lucky-admin\` files are editable but may still contain webpack-generated import/export wrappers.
- \`lucky-ui\` cannot be restored to the original Next.js project structure without the real repository or source maps.
- Only shipped code was recovered. Build config, package manifests, and unpublished developer tooling are not present in the deployment artifacts.

## Regenerate

\`\`\`bash
node tools/recover-frontends.mjs
\`\`\`

## Summary

- \`lucky-admin\`: ${adminManifest.counts.filesWritten} files written from ${adminManifest.counts.bundleFiles} bundles
- \`lucky-ui\`: ${uiManifest.counts.filesWritten} files written across ${uiManifest.counts.routes} routes
- \`lucky-ui-next\`: ${uiNextManifest.counts.filesWritten} files written across ${uiNextManifest.counts.pages} recovered app routes/layouts
`;

  await writeText(path.join(RECOVERED_ROOT, "README.md"), readme);
}

async function main() {
  await ensureDir(RECOVERED_ROOT);

  const adminManifest = await recoverAdmin();
  const { manifest: uiManifest, routes } = await recoverUi();
  const uiNextManifest = await recoverUiNextSource(routes);
  await writeRecoveryReadme(adminManifest, uiManifest, uiNextManifest);

  process.stdout.write(
    JSON.stringify(
      {
        ok: true,
        recoveredRoot: path.relative(ROOT, RECOVERED_ROOT),
        luckyAdminFiles: adminManifest.counts.filesWritten,
        luckyUiFiles: uiManifest.counts.filesWritten,
        luckyUiNextFiles: uiNextManifest.counts.filesWritten,
      },
      null,
      2,
    ) + "\n",
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
