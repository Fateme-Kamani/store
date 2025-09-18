import Link from "next/link";

export default function Search() {
  return (
    <div className="pt-14">
      <div className="relative my-5">
        <input
          className="bg-white rounded-lg ps-5 py-3 w-full focus:outline focus:outline-amber-300 focus:placeholder:text-sm"
          type="text"
          placeholder="محصول خود را جستجو کنید"
        />
        <Link href={"/"}>
          <i className="bi bi-search absolute top-3 left-4"></i>
        </Link>
      </div>
    </div>
  );
}
