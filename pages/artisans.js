export default function Artisans() {
  const artisans = [
    { name: "Maya Singh", specialty: "Pottery & Ceramics", image: "https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/artisan-maya.jpg" },
    { name: "Leo Ramirez", specialty: "Woodcraft & Furniture", image: "https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/artisan-leo.jpg" },
    { name: "Aisha Noor", specialty: "Textile & Handwoven Art", image: "https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/artisan-aisha.jpg" },
  ];

  return (
    <div className="bg-white min-h-screen px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-amber-900 mb-8">Meet Our Artisans</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {artisans.map((a, i) => (
          <div key={i} className="bg-amber-50 rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
            <img src={a.image} alt={a.name} className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-amber-900">{a.name}</h3>
              <p className="text-amber-700">{a.specialty}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
