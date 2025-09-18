import CategoryCard from "@/components/CategoryCard";
import { category } from "@/data/categoryItem";

export default function CategoryPage() {
  return (
    <section className="lg:px-20">
      <h6 className="font-bold text-center text-xl text-cyan-900 mb-4">
        دسته بندی ها
      </h6>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
        {category.map((cat) => (
          <CategoryCard key={cat.id} {...cat} />
        ))}
      </div>
    </section>
  );
}
