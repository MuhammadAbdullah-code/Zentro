import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F9FAF9]">
      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        <div className="space-y-3">
          <h1 className="font-heading text-6xl font-extrabold text-[#134247]">
            404
          </h1>
          <h2 className="font-heading text-2xl font-bold text-[#134247]">
            Page Not Found
          </h2>
          <p className="text-[#475569] text-base">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-6 py-3 text-sm transition-colors"
          >
            <Home className="w-4 h-4" />
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
