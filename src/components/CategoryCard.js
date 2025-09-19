"use client";

import Image from "next/image";
import Link from "next/link";

export default function CategoryBtn({ name, title, image }) {
  return (
    <div className="bg-white rounded-lg relative">
      <article className="h-[120px] w-[120px] mx-auto flex flex-col justify-center items-center">
        <Image
          className="rounded-full h-1/2 w-1/2 block"
          src={image}
          alt="mahsul"
        />
        <button className="font-bold text-sm text-cyan-900 mt-2">
          <p>{title}</p>
          <Link className="absolute top-0 right-0 bottom-0 left-0" href={`/${name}`}></Link>
        </button>
      </article>
    </div>
  );
}
