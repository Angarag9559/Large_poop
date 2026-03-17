import Link from "next/link";

export const metadata = {
  title: "Хуудас олдсонгүй — Teen Багш",
};

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center py-24 text-center">
      <span className="text-6xl mb-4">🔍</span>
      <h1 className="text-2xl font-bold mb-2">Хуудас олдсонгүй</h1>
      <p className="text-muted mb-6">
        Таны хайсан хуудас байхгүй эсвэл устгагдсан байна.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        ← Нүүр хуудас руу буцах
      </Link>
    </section>
  );
}
