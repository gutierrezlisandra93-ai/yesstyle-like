export default function CatalogoPage() {
  const productos = [
    { id:"SKU-NAI-10", titulo:"Niacinamide 10% Serum", marca:"TuMarca", precio:18.99, rating:4.6, reseñas:238, imagen:"https://picsum.photos/id/1060/600/800", badges:["Best-Seller","Halal"] },
    { id:"SKU-AHA-07", titulo:"AHA 7% Gentle Toner", marca:"TuMarca", precio:14.5,  rating:4.4, reseñas:96,  imagen:"https://picsum.photos/id/1011/600/800", badges:["Nuevo"] },
    { id:"SKU-SPF-50", titulo:"SPF50+ Lightweight Sunscreen", marca:"TuMarca", precio:16.0,  rating:4.8, reseñas:412, imagen:"https://picsum.photos/id/1015/600/800", badges:["Top Rated","Sin fragancia"] }
  ];
  const whatsapp = "505XXXXXXXX"; // <- pon tu número sin +
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="p-4 border-b text-xl font-bold">Catálogo TuMarca Beauty</header>
      <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos.map(p=>(
          <div key={p.id} className="border rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
            <img src={p.imagen} alt={p.titulo} className="w-full h-64 object-cover"/>
            <div className="p-4">
              <div className="flex gap-1 flex-wrap mb-2">
                {p.badges.map(b=>(
                  <span key={b} className="text-[10px] uppercase bg-black text-white px-2 py-0.5 rounded-full">{b}</span>
                ))}
              </div>
              <div className="text-sm text-gray-500">{p.marca}</div>
              <div className="font-semibold">{p.titulo}</div>
              <div className="text-yellow-600">⭐ {p.rating} ({p.reseñas})</div>
              <div className="mt-1 font-bold">${p.precio.toFixed(2)}</div>
              <a href={`https://wa.me/${whatsapp}?text=Quiero%20comprar%20${encodeURIComponent(p.titulo)}`} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center border rounded-xl py-2 hover:bg-gray-50">Pedir por WhatsApp</a>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
