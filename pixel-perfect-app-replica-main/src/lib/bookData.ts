export interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  rating: number;
  reviewCount: number;
  description: string;
  genre: string;
  publishYear: number;
  pages?: number;
  isbn?: string;
  publisher?: string;
  language?: string;
}

export const books: Book[] = [
  {
    id: 1,
    title: "Fellowship of the Ring",
    author: "J.R.R. Tolkien",
    cover: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400&h=600&fit=crop",
    rating: 4.8,
    reviewCount: 245892,
    description: "In a sleepy village in the Shire, young Frodo Baggins finds himself faced with an immense task, as the Ring of Power falls into his hands. He must leave his home and make a perilous journey across Middle-earth to the Crack of Doom, there to destroy the Ring and foil the Dark Lord in his evil purpose. The Fellowship of the Ring is the first part of J.R.R. Tolkien's epic adventure The Lord of the Rings.",
    genre: "Fantasy",
    publishYear: 1954,
    pages: 423,
    isbn: "978-0-618-34625-6",
    publisher: "Houghton Mifflin",
    language: "English"
  },
  {
    id: 2,
    title: "Sands of Dune - Book 1",
    author: "Frank Herbert",
    cover: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&h=600&fit=crop",
    rating: 4.6,
    reviewCount: 182456,
    description: "Set on the desert planet Arrakis, Dune is the story of Paul Atreides—who would become known as Muad'Dib—and of a great family's ambition to bring to fruition humanity's most ancient and unattainable dream.",
    genre: "Science Fiction",
    publishYear: 1965,
    pages: 688,
    isbn: "978-0-441-17271-9",
    publisher: "Ace Books",
    language: "English"
  },
  {
    id: 3,
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    cover: "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?w=400&h=600&fit=crop",
    rating: 4.7,
    reviewCount: 892341,
    description: "Harry Potter has never even heard of Hogwarts when the letters start dropping on the doormat at number four, Privet Drive. Addressed in green ink on yellowish parchment with a purple seal.",
    genre: "Fantasy",
    publishYear: 1997,
    pages: 309,
    isbn: "978-0-7475-3269-9",
    publisher: "Bloomsbury",
    language: "English"
  },
  {
    id: 4,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    rating: 4.2,
    reviewCount: 456123,
    description: "The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan, of lavish parties on Long Island at a time when The New York Times noted 'weights and measures of Manhattan's elite social world.",
    genre: "Classic",
    publishYear: 1925,
    pages: 180,
    isbn: "978-0-7432-7356-5",
    publisher: "Scribner",
    language: "English"
  },
  {
    id: 5,
    title: "1984",
    author: "George Orwell",
    cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=600&fit=crop",
    rating: 4.5,
    reviewCount: 678234,
    description: "Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.",
    genre: "Dystopian",
    publishYear: 1949,
    pages: 328,
    isbn: "978-0-452-28423-4",
    publisher: "Secker & Warburg",
    language: "English"
  },
  {
    id: 6,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    rating: 4.4,
    reviewCount: 534892,
    description: "Since its immediate success in 1813, Pride and Prejudice has remained one of the most popular novels in the English language.",
    genre: "Classic Romance",
    publishYear: 1813,
    pages: 279,
    isbn: "978-0-14-143951-8",
    publisher: "T. Egerton",
    language: "English"
  },
  {
    id: 7,
    title: "The Two Towers",
    author: "J.R.R. Tolkien",
    cover: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
    rating: 4.7,
    reviewCount: 198234,
    description: "The second volume of J.R.R. Tolkien's epic adventure THE LORD OF THE RINGS. The Fellowship has been broken. The dark Lord learns of the Ring's existence.",
    genre: "Fantasy",
    publishYear: 1954,
    pages: 352,
    isbn: "978-0-618-34626-3",
    publisher: "Houghton Mifflin",
    language: "English"
  },
  {
    id: 8,
    title: "Return of the King",
    author: "J.R.R. Tolkien",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    rating: 4.9,
    reviewCount: 212456,
    description: "The return of the King to Gondor marks the final chapter of the War of the Ring. Aragorn must claim his throne while Frodo and Sam complete their quest.",
    genre: "Fantasy",
    publishYear: 1955,
    pages: 416,
    isbn: "978-0-618-34627-0",
    publisher: "Houghton Mifflin",
    language: "English"
  },
  {
    id: 9,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop",
    rating: 4.6,
    reviewCount: 342567,
    description: "Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life. But his contentment is disturbed when the wizard Gandalf and a company of dwarves arrive.",
    genre: "Fantasy",
    publishYear: 1937,
    pages: 310,
    isbn: "978-0-618-00221-3",
    publisher: "George Allen & Unwin",
    language: "English"
  },
  {
    id: 10,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop",
    rating: 4.5,
    reviewCount: 567234,
    description: "The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it.",
    genre: "Classic",
    publishYear: 1960,
    pages: 281,
    isbn: "978-0-06-112008-4",
    publisher: "J. B. Lippincott & Co.",
    language: "English"
  },
  {
    id: 11,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop",
    rating: 4.1,
    reviewCount: 432156,
    description: "The hero-narrator of The Catcher in the Rye is an ancient child of sixteen, a native New Yorker named Holden Caulfield.",
    genre: "Classic",
    publishYear: 1951,
    pages: 234,
    isbn: "978-0-316-76948-0",
    publisher: "Little, Brown",
    language: "English"
  },
  {
    id: 12,
    title: "Brave New World",
    author: "Aldous Huxley",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
    rating: 4.3,
    reviewCount: 345678,
    description: "Aldous Huxley's profoundly important classic of world literature, Brave New World is a searching vision of an unequal, technologically-advanced future.",
    genre: "Dystopian",
    publishYear: 1932,
    pages: 288,
    isbn: "978-0-06-085052-4",
    publisher: "Chatto & Windus",
    language: "English"
  }
];

export const newsArticles = [
  {
    id: 1,
    title: "2024 Goodreads Choice Awards",
    description: "Announcing the best books of 2024! See the complete list of winners across 15 categories chosen by millions of readers.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    date: "Dec 15, 2024"
  },
  {
    id: 2,
    title: "New Coversigns Just Iris 😊",
    description: "Hot new redesigns taking the literary world by storm! These new cover designs are making classic titles feel fresh again.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    date: "Dec 10, 2024"
  },
  {
    id: 3,
    title: "News & Interviews",
    description: "Stay up to date with the latest author interviews, book news, and literary events happening around the world.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=300&fit=crop",
    date: "Dec 8, 2024"
  }
];

export function getBookById(id: number): Book | undefined {
  return books.find(book => book.id === id);
}

export function getBooksByGenre(genre: string): Book[] {
  return books.filter(book => book.genre.toLowerCase() === genre.toLowerCase());
}

export function getSimilarBooks(bookId: number, limit: number = 4): Book[] {
  const book = getBookById(bookId);
  if (!book) return [];
  return books
    .filter(b => b.id !== bookId && (b.genre === book.genre || b.author === book.author))
    .slice(0, limit);
}
