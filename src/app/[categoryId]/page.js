import ProductSet from "@/components/ProductsSet";
import { category } from "@/data/categoryItem";
import { productsList } from "@/data/productList";

export default async function ItemPage({ params }) {
  const { categoryId } = await params;
  const products = productsList.filter((pro) => pro.category === categoryId);
  const title = category.filter((item) => item.name === categoryId);

  return <ProductSet products={products} title={title} />;
}
