// app/page.js
import ProductSummary from "./components/ProductSummary";

export default function HomePage() {
  const product = {
    id: 1,
    name: "Hedamo Smart Device",
    shortDesc: "A next-gen IoT device designed for modern living.",
    image:
      "https://cdn.vox-cdn.com/thumbor/winjjI8AfkJYHFL4oSSrqJpgRWw=/0x0:2040x1360/2000x1333/filters:focal(1210x380:1211x381)/cdn3.vox-cdn.com/uploads/chorus_asset/file/7215911/Google_Home_lead.0.jpg",
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-10 flex justify-center items-center">
      <ProductSummary {...product} />
    </main>
  );
}
