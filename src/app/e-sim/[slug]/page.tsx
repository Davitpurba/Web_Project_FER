import dynamic from "next/dynamic";

const ProductDetailPage = dynamic(() => import("@/blocks/ProdutDetail"), {});

export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;

  return (
    <div>
      <ProductDetailPage slug={slug} />
    </div>
  );
}
