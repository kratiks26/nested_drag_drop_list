import { Item } from "../types/item";

export function findItemPath(
  items: Item[],
  id: string,
  path: number[] = []
): number[] | null {
  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) return [...path, i];
    if (items[i].children) {
      const childPath = findItemPath(items[i].children!, id, [
        ...path,
        i,
        "children" as any,
      ]);
      if (childPath) return childPath;
    }
  }
  return null;
}

export function getItemAtPath(
  items: Item[],
  path: (number | string)[]
): Item | null {
  let current: any = items;
  for (let index of path) {
    if (Array.isArray(current) && typeof index === "number") {
      current = current[index];
    } else if (typeof index === "string" && index === "children") {
      current = current?.children || [];
    }
  }
  return current as Item;
}

export function removeItemAtPath(
  items: Item[],
  path: (number | string)[]
): [Item, Item[]] {
  const cloned = structuredClone(items) as Item[];
  let current: any = cloned;
  for (let i = 0; i < path.length - 1; i++) {
    if (path[i] === "children") {
      current = current.children;
    } else {
      current = current[path[i] as number];
    }
  }
  const lastIndex = path[path.length - 1] as number;
  const [removed] = current.splice(lastIndex, 1);
  return [removed, cloned];
}

export function insertItemAtPath(
  items: Item[],
  path: (number | string)[],
  item: Item
): Item[] {
  const cloned = structuredClone(items) as Item[];
  let current: any = cloned;
  for (let i = 0; i < path.length - 1; i++) {
    if (path[i] === "children") {
      current = current.children;
    } else {
      current = current[path[i] as number];
    }
  }
  const index = path[path.length - 1] as number;
  current.splice(index, 0, item);
  return cloned;
}

export function isDescendant(
  items: Item[],
  sourceId: string,
  targetId: string
): boolean {
  const sourcePath = findItemPath(items, sourceId);
  const targetPath = findItemPath(items, targetId);
  if (!sourcePath || !targetPath) return false;
  return targetPath.join(",").startsWith(sourcePath.join(","));
}
