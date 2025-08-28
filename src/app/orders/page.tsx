"use client"

import { useEffect, useState } from "react";
import { Order } from "../models/Order";

export default function Home() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {

        async function fetchOrders(){

        const res = await fetch("/api/order");

        const data: Order[] = await res.json();

        setOrders(data);
        };

        fetchOrders();
    }, []);

    async function updateStatus(orderId: number, status: Order["status"]) {
      await fetch("/api/order", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({id:orderId, status:status}),
      });

      setOrders((initState)=>initState.map((o)=> 
        o.id === orderId ? { ...o, status: status } : o));
    }

 
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
    {orders.map((order) => (
      <div>
        <h2>{order.drinkType}</h2>
        <select value={order.status} onChange={(e) =>
        updateStatus(order.id, e.target.value as Order["status"])
      }
>

          <option>Pending</option> 
          <option>In Progress</option>   
          <option>Complete</option>          
        </select>
      </div>
        
      ))}
    </main>
  );
}
