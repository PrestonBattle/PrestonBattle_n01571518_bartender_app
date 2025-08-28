export type Item = {
    id: number;
    name: string;
    price: number;
}

export type Order = {
    id: number;
    items: Item[];
    status: "pending" | "in progress" | "complete"
}