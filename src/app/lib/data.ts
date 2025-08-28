import  { Item } from "../lib/definitions";
import { Order } from "../lib/definitions"

export const menu: Item[] = [
    { id: 1, name: "Draft Beer", price: 6},
    { id: 2, name: "Margharhita", price: 10},
    { id: 3, name: "Cosmopolitan", price: 12},
    { id: 4, name: "Seasonal Special", price: 14},
    { id: 5, name: "Mocktail", price: 8}
]

export function getMenu(): Item[]{
    return menu;
}

export function getMenuItem(id: number): Item | undefined{

    return(menu.find(item => item.id === id));

}

export const orders: Order[] = [];
