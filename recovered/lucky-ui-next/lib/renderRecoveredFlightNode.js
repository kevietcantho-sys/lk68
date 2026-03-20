import { createElement, Fragment } from "react";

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
