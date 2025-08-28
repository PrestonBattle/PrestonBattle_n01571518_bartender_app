import { NextResponse } from "next/server";
import { getMenu } from "../../lib/data"; 

export async function GET() {
  const items = getMenu();   
  return NextResponse.json(items);
}