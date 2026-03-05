import dynamic from "next/dynamic";

const CheckoutPage = dynamic(() => import("@/blocks/CheckoutForm"), {
  ssr: false,
});

export default function Page() {
  return (
    <div>
      <CheckoutPage />
    </div>
  );
}
