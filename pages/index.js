import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Local Artisan Marketplace</title>
        <meta
          name="description"
          content="Connecting local artisans with customers who value handmade, sustainable products."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Main Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-screen bg-amber-50 px-6 py-12">
        <h1 className="text-5xl font-bold text-amber-900 mb-4 text-center">
          🧵 Local Artisan Marketplace
        </h1>
        <p className="text-lg text-amber-700 max-w-xl text-center mb-8">
          Discover unique, handmade creations crafted by talented local artisans. 
          Support sustainability and creativity in your community.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="/marketplace"
            className="px-6 py-3 bg-amber-700 text-white rounded-xl shadow hover:bg-amber-800 transition"
          >
            Explore Marketplace
          </a>
          <a
            href="/artisans"
            className="px-6 py-3 border border-amber-800 text-amber-800 rounded-xl hover:bg-amber-100 transition"
          >
            Meet the Artisans
          </a>
        </div>
      </div>

      {/* Featured Products */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-amber-900 mb-8 text-center">
            Featured Creations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="bg-amber-50 rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/artisan-mug.jpg"
                alt="Handcrafted Ceramic Mug"
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-amber-900">
                  Handcrafted Ceramic Mug
                </h3>
                <p className="text-sm text-amber-700">By Clay & Craft Studio</p>
                <p className="mt-2 font-bold text-amber-800">$25</p>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-amber-50 rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/soy-candle.jpg"
                alt="Eco-friendly Soy Candle"
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-amber-900">
                  Eco-friendly Soy Candle
                </h3>
                <p className="text-sm text-amber-700">By Glow Handmade</p>
                <p className="mt-2 font-bold text-amber-800">$18</p>
              </div>
            </div>

            {/* Product 3 */}
            <div className="bg-amber-50 rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://oaidalleapiprodscus.blob.core.windows.net/private/org-abc/handwoven-basket.jpg"
                alt="Handwoven Bamboo Basket"
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-amber-900">
                  Handwoven Bamboo Basket
                </h3>
                <p className="text-sm text-amber-700">By GreenCraft Weavers</p>
                <p className="mt-2 font-bold text-amber-800">$32</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-100 text-center py-6">
        <p className="text-amber-800 text-sm">
          © {new Date().getFullYear()} Local Artisan Marketplace — Crafted with care.
        </p>
      </footer>
    </>
  );
}
