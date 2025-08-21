// components/ProductSummary.js
import Link from "next/link";

export default function ProductSummary({ id, name, shortDesc, image }) {
  return (
    <Link href={`/product/${id}`}>
      <div className="cursor-pointer max-w-md rounded-2xl shadow-md bg-white border hover:shadow-lg transition">
        <img src={image} alt={name} className="rounded-t-2xl w-full h-48 object-cover" />
        <div className="p-5">
          <h2 className="text-xl text-slate-900 font-bold">{name}</h2>
          <p className="text-gray-600 mt-2">{shortDesc}</p>
        </div>
      </div>
    </Link>
  );
}
