'use client';

import { useMemo, useCallback } from 'react';

interface MenuItem {
  id: number;
  name: string;
  parent_id: number | null;
  children?: MenuItem[];
}

interface MenuTreeProps {
  menus: MenuItem[];
  selectedIds: number[];
  onChange: (ids: number[]) => void;
}

function buildTree(items: MenuItem[]): MenuItem[] {
  const map = new Map<number, MenuItem>();
  const roots: MenuItem[] = [];

  for (const item of items) {
    map.set(item.id, { ...item, children: [] });
  }

  for (const item of items) {
    const node = map.get(item.id)!;
    if (item.parent_id && map.has(item.parent_id)) {
      map.get(item.parent_id)!.children!.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

function getAllChildIds(node: MenuItem): number[] {
  const ids: number[] = [node.id];
  if (node.children) {
    for (const child of node.children) {
      ids.push(...getAllChildIds(child));
    }
  }
  return ids;
}

export function MenuTree({ menus, selectedIds, onChange }: MenuTreeProps) {
  const tree = useMemo(() => buildTree(menus), [menus]);
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const toggleNode = useCallback(
    (node: MenuItem) => {
      const allIds = getAllChildIds(node);
      const allSelected = allIds.every((id) => selectedSet.has(id));

      let newIds: number[];
      if (allSelected) {
        newIds = selectedIds.filter((id) => !allIds.includes(id));
      } else {
        const toAdd = allIds.filter((id) => !selectedSet.has(id));
        newIds = [...selectedIds, ...toAdd];
      }
      onChange(newIds);
    },
    [selectedIds, selectedSet, onChange],
  );

  const renderNode = (node: MenuItem, depth: number) => {
    const allIds = getAllChildIds(node);
    const allChecked = allIds.every((id) => selectedSet.has(id));
    const someChecked = !allChecked && allIds.some((id) => selectedSet.has(id));

    return (
      <div key={node.id}>
        <label
          className="flex items-center gap-2 py-1 cursor-pointer hover:bg-muted/50 rounded px-1"
          style={{ paddingLeft: `${depth * 20 + 4}px` }}
        >
          <input
            type="checkbox"
            checked={allChecked}
            ref={(el) => {
              if (el) el.indeterminate = someChecked;
            }}
            onChange={() => toggleNode(node)}
            className="w-4 h-4 rounded border-input"
          />
          <span className="text-sm">{node.name}</span>
        </label>
        {node.children &&
          node.children.map((child) => renderNode(child, depth + 1))}
      </div>
    );
  };

  if (menus.length === 0) {
    return <p className="text-sm text-muted-foreground">No menus available</p>;
  }

  return (
    <div className="border border-border rounded p-2 max-h-[300px] overflow-y-auto">
      {tree.map((node) => renderNode(node, 0))}
    </div>
  );
}
