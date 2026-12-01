import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy-950 px-6 text-center text-white">
      <div>
        <Image src="/images/logo.png" alt="" width={96} height={96} className="mx-auto h-24 w-24 rounded-full ring-2 ring-gold-400" />
        <h1 className="mt-8 font-display text-5xl">Page not found</h1>
        <p className="mt-4 text-navy-200">The page you are looking for has moved or doesn&apos;t exist.</p>
        <Link href="/" className="btn-gold mt-8">Go to the home page</Link>
      </div>
    </main>
  );
}
