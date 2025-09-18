import CategoryCard from "./CategoryCard";
import { category } from "@/data/categoryItem";

export default function Category() {
  return (
    <section className="lg:px-20">
      <h6 className="font-bold text-center text-xl text-cyan-900 mb-4">
        دسته بندی ها
      </h6>
      <div className="flex lg:flex-wrap overflow-scroll justify-between gap-2 lg:justify-center">
        {category.map((cat) => (
          <CategoryCard key={cat.id} {...cat} />
        ))}
      </div>
    </section>
  );
}
