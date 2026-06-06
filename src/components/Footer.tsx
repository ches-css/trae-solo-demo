export default function Footer() {
  return (
    <footer className="py-12 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600">
            © {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Designed & Built with care
          </p>
        </div>
      </div>
    </footer>
  );
}
