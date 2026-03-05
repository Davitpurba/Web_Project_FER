import { NextResponse } from "next/server";
import { responses } from "@/data/statis";
export async function GET(
  request: Request,
  { params }: { params: { slug: string } },
) {
  try {
    const { slug } = params;
    let products = responses.data.product;

    const product = products.find((item) => item.slug == slug);
    console.log(product);
    // const response = await fetch(
    //   `${process.env.API_URL}/product/${slug}`,
    //   {
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     cache: "no-store",
    //   }
    // );

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error", error },
      { status: 500 },
    );
  }
}
