import React from "react";
import { Item } from "../../types/item";
import { TreeNode } from "./TreeNode";

interface TreeProps {
  items: Item[];
}

export const Tree: React.FC<TreeProps> = ({ items }) => {
  return (
    <div className="tree">
      {items.map((item) => (
        <TreeNode key={item.id} item={item} />
      ))}
    </div>
  );
};
