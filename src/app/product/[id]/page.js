// app/product/[id]/page.js
import ProductDetailCard from "../../components/ProductDetailCard";

export default function ProductDetails({ params }) {
  // mock product detail for Hedamo Smart Device
  const product = {
    id: 1,
    name: "Hedamo Smart Device",
    image: "https://cdn.vox-cdn.com/thumbor/winjjI8AfkJYHFL4oSSrqJpgRWw=/0x0:2040x1360/2000x1333/filters:focal(1210x380:1211x381)/cdn3.vox-cdn.com/uploads/chorus_asset/file/7215911/Google_Home_lead.0.jpg",
    details: [
      { 
        title: "Design", 
        content: "Sleek, minimal, inspired by Scandinavian aesthetics.", 
        image: "https://static1.anpoimages.com/wordpress/wp-content/uploads/2018/10/home-hub-4.jpg"
      },
      { 
        title: "Performance", 
        content: "Optimized with AI for efficiency and durability.", 
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
      },
      { 
        title: "Connectivity", 
        content: "Supports WiFi 6, Bluetooth 5.2, and Hedamo Cloud.", 
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
      },
      { 
        title: "Sustainability", 
        content: "Made from 80% recycled materials.", 
        image: "https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&w=800&q=80"
      },
    ]
  };

  return (
    <main className="min-h-screen shadow-lg bg-gradient-to-br from-gray-900 via-gray-800 to-black  p-10">
      {/* Hero product image + name */}
      <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full md:w-1/3 rounded-2xl shadow-lg object-cover"
        />
        <div>
          <h1 className="text-3xl text-white font-bold mb-4">{product.name}</h1>
          <p className="text-white">{product.shortDesc}</p>
        </div>
      </div>

      {/* Detail cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {product.details.map((detail, idx) => (
          <ProductDetailCard key={idx} {...detail} />
        ))}
      </div>
    </main>
  );
}
