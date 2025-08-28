import React from "react";
import { Item } from "../lib/definitions"; 

type ItemCardProps = {
  item: Item;
  onAdd: (itemId: number) => void | Promise<void>;
};

const ItemCard: React.FC<ItemCardProps> = ({ item, onAdd }) => {
  return (
    <div className="border rounded-lg shadow-md p-4">
      <h2 className="text-lg font-bold">{item.name}</h2>
      <p className="text-gray-600">${item.price}</p>
      <button className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
      onClick={() => onAdd(item.id)}
      >
        Add to Order
      </button>
    </div>
  );
};

export default ItemCard;