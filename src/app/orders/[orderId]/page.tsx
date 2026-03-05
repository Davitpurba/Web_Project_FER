import dynamic from "next/dynamic";
import React from "react";

const OrderDetailPage = dynamic(() => import("@/blocks/DetailOrder"), {});

export default function Page({ params }: { params: { orderId: string } }) {
  const { orderId } = params;

  return (
    <div>
      <OrderDetailPage orderId={orderId} />
    </div>
  );
}
