// import { verifySignature } from "@/lib/middleware-backend/verifySignature";
import { NextResponse } from "next/server";
export async function GET() {
  // verifySignature(request)

  try {
    // const response = await fetch(
    //   `${process.env.API_URL}/order/${orderId}`,
    //   {
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     cache: "no-store",
    //   }
    // );

    return NextResponse.json({
      message: "Ok",
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error", error },
      { status: 500 },
    );
  }
}
