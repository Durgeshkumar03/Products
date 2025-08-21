// components/ProductDetailCard.js
export default function ProductDetailCard({ title, content, image }) {
  return (
    <div className="rounded-2xl shadow-lg bg-gradient-to-br from-gray-900 via-gray-800 to-black border overflow-hidden hover:shadow-xl transition">
      <img src={image} alt={title} className="w-full h-40 object-cover opacity-90" />
      <div className="p-6">
        <h3 className="text-lg text-white font-semibold mb-3">{title}</h3>
        <p className="text-gray-300">{content}</p>
      </div>
    </div>
  );
}
