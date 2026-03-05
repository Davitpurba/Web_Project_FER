import dynamic from "next/dynamic";

const OrdersPage = dynamic(() => import("@/blocks/OrderPage"), {});

export default function Page() {
  return (
    <div>
      <OrdersPage />
    </div>
  );
}
