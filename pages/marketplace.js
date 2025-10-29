export default function Marketplace() {
  const products = [
    { name: "Hand-painted Vase", price: "$40", image: "https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/artisan-vase.jpg" },
    { name: "Organic Cotton Tote Bag", price: "$22", image: "https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/artisan-bag.jpg" },
    { name: "Wooden Jewelry Box", price: "$55", image: "https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/artisan-box.jpg" },
  ];

  return (
    <div className="bg-amber-50 min-h-screen px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-amber-900 mb-8">Marketplace</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((p, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
            <img src={p.image} alt={p.name} className="w-full h-56 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-amber-900">{p.name}</h3>
              <p className="mt-2 font-bold text-amber-800">{p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
