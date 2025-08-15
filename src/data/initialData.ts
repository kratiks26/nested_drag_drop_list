import { Item } from "../types/item";

export const initialData: Item[] = [
  {
    id: "1",
    title: "Item 1",
    children: [
      { id: "1-1", title: "Item 1.1", children: [] },
      { id: "1-2", title: "Item 1.2", children: [] },
    ],
  },
  {
    id: "2",
    title: "Item 2",
    children: [
      { id: "2-1", title: "Item 2.1", children: [] },
      {
        id: "2-2",
        title: "Item 2.2",
        children: [{ id: "2-2-1", title: "Item 2.2.1", children: [] }],
      },
    ],
  },
  { id: "3", title: "Item 3", children: [] },
  {
    id: "4",
    title: "Item 4",
    children: [
      { id: "4-1", title: "Item 4.1", children: [] },
      { id: "4-2", title: "Item 4.2", children: [] },
    ],
  },
  {
    id: "5",
    title: "Item 5",
    children: [
      { id: "5-1", title: "Item 5.1", children: [] },
      {
        id: "5-2",
        title: "Item 5.2",
        children: [{ id: "5-2-1", title: "Item 5.2.1", children: [] }],
      },
    ],
  },
  { id: "6", title: "Item 6", children: [] },
];
