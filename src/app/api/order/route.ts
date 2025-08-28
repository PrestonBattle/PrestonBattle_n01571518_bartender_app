import { NextResponse } from "next/server";
import { Order } from "../../models/Order"


export const orders: Order[] = [];
let orderId: number;
//GET ALL ORDERS
export async function GET(){

    return NextResponse.json(orders, { status:200});
}


export async function POST(req: Request){

    orderId = orders.length + 1;
    
    const body = await req.json();
    const order = new Order(orderId, body.drinkType);

    orders.push(order);

    return NextResponse.json(order, { status: 201 });
}

export async function PATCH(req: Request){

    const body = await req.json();
    let drinkId = body.id;

    let order = orders.find(order => order.id === drinkId);

    order!.status = body.status;

    if(body.status === 'Complete'){
        const index = orders.findIndex((o) => o.id === order!.id);
        if (index !== -1) orders.splice(index, 1);  
    }

    return NextResponse.json({ status: 200 });
}
