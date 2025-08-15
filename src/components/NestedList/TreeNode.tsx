import React, { useState } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Item } from "../../types/item";
import { Tree } from "./Tree";

interface TreeNodeProps {
  item: Item;
}

export const TreeNode: React.FC<TreeNodeProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    transform,
    isDragging,
  } = useDraggable({
    id: item.id,
  });

  const { setNodeRef: setDropRef } = useDroppable({
    id: item.id,
  });

  const { setNodeRef: setEmptyDropRef, isOver } = useDroppable({
    id: `${item.id}-empty`,
  });

  const hasChildren = item.children && item.children.length > 0;

  return (
    <div
      ref={setDropRef}
      className={`tree-node ${isDragging ? "dragging" : ""}`}
    >
      <div className="tree-node-header">
         <button
          type="button"
          className="accordion-toggle"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
        >
          {isOpen ? "▼" : "▶"}
        </button>
        <div
          ref={setDragRef}
          {...listeners}
          {...attributes}
          className="tree-node-label"
          style={{
            transform: transform
              ? `translate(${transform.x}px, ${transform.y}px)`
              : undefined,
          }}
        >          
          {item.title}
        </div>
      </div>

      {isOpen && (
        <div className="tree-children">
          {hasChildren ? (
            <Tree items={item.children!} />
          ) : (
            <div
              ref={setEmptyDropRef}
              className={`empty-drop-zone ${isOver ? "over" : ""}`}
            >
              Drop items here
            </div>
          )}
        </div>
      )}
    </div>
  );
};
