import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-amber-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">🧵 Local Artisan Marketplace</h1>
      <div className="space-x-6">
        <Link href="/" className="hover:text-amber-200">Home</Link>
        <Link href="/marketplace" className="hover:text-amber-200">Marketplace</Link>
        <Link href="/artisans" className="hover:text-amber-200">Artisans</Link>
      </div>
    </nav>
  );
}
