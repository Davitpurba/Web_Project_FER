import { verifySignature } from "@/lib/middleware-backend/verifySignature";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  verifySignature(req);
  try {
    return NextResponse.json({
      message: "Ok",
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create order", error },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  // verifySignature(req)
  try {
    const body = await req.json();

    const order = {
      id: `ord_${Date.now()}`,
      invoice: `INV-${Date.now()}`,
      ...body,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create order", error },
      { status: 500 },
    );
  }
}
