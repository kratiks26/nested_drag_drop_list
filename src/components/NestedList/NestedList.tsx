import React, { useState } from "react";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { initialData } from "../../data/initialData";
import { Tree } from "./Tree";
import { Item } from "../../types/item";
import {
  findItemPath,
  getItemAtPath,
  removeItemAtPath,
  insertItemAtPath,
  isDescendant,
} from "../../utils/treeUtils";
import "./NestedList.scss";

export const NestedList: React.FC = () => {
  const [items, setItems] = useState<Item[]>(initialData);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const isEmptyDrop = String(over.id).endsWith("-empty");
    const targetId = isEmptyDrop
      ? String(over.id).replace("-empty", "")
      : String(over.id);

    const sourcePath = findItemPath(items, String(active.id));
    const targetPath = findItemPath(items, targetId);

    if (!sourcePath || !targetPath) return;
    if (isDescendant(items, String(active.id), targetId)) return;

    const [removed, tempTree] = removeItemAtPath(items, sourcePath);

    if (isEmptyDrop) {
      const targetItem = getItemAtPath(tempTree, targetPath);
      if (!targetItem) return;
      if (!targetItem?.children) {
        targetItem.children = [];
      }
      targetItem?.children?.push(removed);
      setItems([...tempTree]);
    } else {
      const insertIndex = targetPath[targetPath.length - 1] as number;
      const newTree = insertItemAtPath(
        tempTree,
        [...targetPath.slice(0, -1), insertIndex],
        removed
      );
      setItems(newTree);
    }
  };

  console.log(items);

  return (
    <div className="nested-list">
      <DndContext onDragEnd={handleDragEnd}>
        <Tree items={items} />
      </DndContext>
    </div>
  );
};
