"use client"

import { useEffect, useState } from "react";
import  ItemCard from "./components/ItemCard";
import { Item } from "./lib/definitions";

export default function Home() {
  const [menu, setMenu] = useState<Item[]>([]);

  useEffect(() => {
    async function fetchMenu() {
      const res = await fetch("/api/menu");
      const data: Item[] = await res.json();
      setMenu(data);
    }
    fetchMenu();
  }, []);

  const addOrder = async(item: Item) => {

    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify({drinkType: item.name}),
    });
  };

  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
      {menu.map((item) => (
        <ItemCard key={item.id} item={item} onAdd={() => addOrder(item)} />
      ))}
    </main>
  );
}
