import { BOOKS } from "@/content/books";


function renderStars(rating: number) {
  return "★★★★★☆☆☆☆☆".slice(5 - rating, 10 - rating);
}

export default function BooksSection() {
  return (
    <section id="books" className="space-y-6">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Book Reviews</h2>
          <p className="mt-1 text-sm text-slate-400">
            A curated shelf of what I&apos;ve been reading and what I&apos;ve taken from it.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {BOOKS.map((book) => (
          <article
            key={book.title}
            className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:border-slate-600 transition"
          >
            <h3 className="text-base font-medium text-white">{book.title}</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">
              {book.author}
            </p>
            <p className="mt-3 text-sm text-slate-300 flex-1">{book.takeaway}</p>
            <p className="mt-4 text-xs text-slate-400">
              Rating: <span className="ml-1 text-slate-100">{renderStars(book.rating)}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
