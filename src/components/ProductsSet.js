import ProductCard from "./ProductCard";

export default function ProductSet({ products, title }) {
  return (
    <section className="my-20">
      <h4 className="font-bold text-center text-xl text-cyan-900 mb-4">
        {title[0].title}
      </h4>

      <article className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((pro) => (
          <ProductCard key={pro.id} product={pro} />
        ))}
      </article>
    </section>
  );
}
