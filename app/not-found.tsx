import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center bg-[#091827] px-4 py-32 text-center"
      >
        <div className="glass-surface-elevated max-w-lg rounded-3xl p-8 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
            404 &bull; Route Not Found
          </p>
          <h1 className="mt-4 font-heading text-3xl font-semibold text-[#F4F5F6] sm:text-4xl">
            Coordinates Outside Our Chart
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#8793A0]">
            The page you are looking for is unavailable or has been moved. Return
            to the main Riqzora Shipping portal or request a quotation directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="rounded-xl bg-[#C7A66B] px-6 py-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] hover:bg-[#d9be8d]"
            >
              Return Home
            </Link>
            <Link
              href="/request-a-quote"
              className="glass-pill-interactive rounded-xl px-6 py-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
