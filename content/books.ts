export type Book = {
  title: string;
  author: string;
  takeaway: string;
  rating: number; // 1–5
};

export const BOOKS: Book[] = [
  {
    title: "Example Book One",
    author: "Author Name",
    takeaway: "A key idea or personal takeaway from this book.",
    rating: 5,
  },
  {
    title: "Example Book Two",
    author: "Author Name",
    takeaway: "What stuck with me and why it matters.",
    rating: 4,
  },
];

