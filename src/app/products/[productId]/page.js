import ProductSelf from "@/components/ProductSelf";
import { productsList } from "@/data/productList";
export default async function ProductPage({ params }) {
  const { productId } = await params;
  const product = productsList.filter(
    (item) => item.id === parseInt(productId)
  );

  return (
    <div>
      <ProductSelf product={product} />
    </div>
  );
}
