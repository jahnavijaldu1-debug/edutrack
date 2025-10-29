export default function Footer() {
  return (
    <footer className="bg-amber-100 text-center py-6 border-t border-amber-200 mt-10">
      <p className="text-amber-800 text-sm">
        © {new Date().getFullYear()} Local Artisan Marketplace — Crafted with ❤️ by local creators.
      </p>
    </footer>
  );
}
