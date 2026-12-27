import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return (
    <div className="wrap missing">
      <strong>404</strong>
      <h1>Page not found</h1>
      <p>This address doesn’t match a page in my portfolio.</p>
      <Link prefetch={false} className="btn primary" href="/">
        <ArrowLeft size={18} />
        Back home
      </Link>
    </div>
  );
}
