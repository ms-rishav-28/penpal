"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { StarRating } from "@/components/StarRating";
import { books } from "@/lib/bookData";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { 
  ChevronRight, 
  ChevronLeft,
  BookOpen, 
  Search,
  Grid,
  List,
  Calendar,
  Clock,
  CheckCircle,
  BookMarked,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ReadingEntry {
  date: string;
  book: typeof books[0];
  pagesRead: number;
  duration: string;
}

export default function BookshelfPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeFilter, setActiveFilter] = useState<"all" | "reading" | "want" | "finished">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState<typeof books[0] | null>(null);

  const currentlyReading = books.slice(0, 2);
  const wantToRead = books.slice(2, 6);
  const finished = books.slice(6, 10);
  const similarBooks = books.slice(4, 10);

  const readingHistory: ReadingEntry[] = [
    { date: "Dec 15, 2024", book: books[0], pagesRead: 45, duration: "1h 30m" },
    { date: "Dec 14, 2024", book: books[0], pagesRead: 32, duration: "1h 10m" },
    { date: "Dec 13, 2024", book: books[1], pagesRead: 28, duration: "55m" },
    { date: "Dec 12, 2024", book: books[0], pagesRead: 50, duration: "1h 45m" },
  ];

  const calendarDays = [
    { day: 15, hasReading: true },
    { day: 16, hasReading: true },
    { day: 17, hasReading: false },
    { day: 18, hasReading: true },
    { day: 19, hasReading: false },
    { day: 20, hasReading: true },
    { day: 21, hasReading: false },
  ];

  const filterButtons = [
    { id: "all", label: "All Books", icon: BookOpen },
    { id: "reading", label: "Currently Reading", icon: BookMarked },
    { id: "want", label: "Want to Read", icon: Clock },
    { id: "finished", label: "Finished", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <Header />
      
      <main className="pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#E1E8ED] to-[#F0F4F8] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#1A365D] mb-4">
                Your Book Shelf
              </h1>
              <p className="text-[#4A5568] font-serif max-w-2xl mx-auto">
                Track your reading journey, organize your collection, and discover your next favorite book.
              </p>
            </motion.div>

            {/* Search and Filters */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5568]" />
                <input
                  type="text"
                  placeholder="Search your books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-[#B8C5D1] rounded-xl text-[#1A365D] placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#3182CE]/30 focus:border-[#3182CE] transition-all"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-3 rounded-lg transition-colors ${
                    viewMode === "grid" ? "bg-[#2C5282] text-white" : "bg-white text-[#4A5568] hover:bg-[#E1E8ED]"
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-3 rounded-lg transition-colors ${
                    viewMode === "list" ? "bg-[#2C5282] text-white" : "bg-white text-[#4A5568] hover:bg-[#E1E8ED]"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar - Reading Calendar & Stats */}
              <div className="lg:col-span-1 space-y-6">
                {/* Reading Calendar Widget */}
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-semibold text-[#1A365D]">Reading Calendar</h3>
                    <Calendar className="w-5 h-5 text-[#3182CE]" />
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <button className="p-1 hover:bg-[#F0F4F8] rounded transition-colors">
                      <ChevronLeft className="w-4 h-4 text-[#4A5568]" />
                    </button>
                    <span className="text-sm font-medium text-[#1A365D]">December 2024</span>
                    <button className="p-1 hover:bg-[#F0F4F8] rounded transition-colors">
                      <ChevronRight className="w-4 h-4 text-[#4A5568]" />
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                      <span key={i} className="text-xs text-[#718096] py-1">{day}</span>
                    ))}
                    {calendarDays.map((day, i) => (
                      <button
                        key={i}
                        className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-colors ${
                          day.hasReading
                            ? "bg-[#3182CE] text-white"
                            : "hover:bg-[#F0F4F8] text-[#4A5568]"
                        }`}
                      >
                        {day.day}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#E1E8ED]">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#3182CE]"></div>
                      <span className="text-xs text-[#4A5568]">Days you read</span>
                    </div>
                  </div>
                </div>

                {/* Reading Stats */}
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <h3 className="font-display font-semibold text-[#1A365D] mb-4">This Month</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#4A5568]">Books Read</span>
                      <span className="font-semibold text-[#1A365D]">3</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#4A5568]">Pages Read</span>
                      <span className="font-semibold text-[#1A365D]">847</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#4A5568]">Reading Time</span>
                      <span className="font-semibold text-[#1A365D]">24h 30m</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#4A5568]">Avg. per day</span>
                      <span className="font-semibold text-[#1A365D]">45 pages</span>
                    </div>
                  </div>
                </div>

                {/* Filter Buttons */}
                <div className="bg-white rounded-2xl p-4 shadow-md space-y-2">
                  {filterButtons.map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setActiveFilter(btn.id as typeof activeFilter)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                        activeFilter === btn.id
                          ? "bg-[#2C5282] text-white"
                          : "hover:bg-[#F0F4F8] text-[#4A5568]"
                      }`}
                    >
                      <btn.icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{btn.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="lg:col-span-3 space-y-8">
                {/* Currently Reading */}
                {(activeFilter === "all" || activeFilter === "reading") && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#3182CE]/10 rounded-lg">
                          <BookMarked className="w-5 h-5 text-[#3182CE]" />
                        </div>
                        <h2 className="text-xl font-display font-semibold text-[#1A365D]">Currently Reading</h2>
                      </div>
                      <Link href="/bookshelf" className="text-sm text-[#4A5568] hover:text-[#3182CE] transition-colors">
                        See all
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {currentlyReading.map((book) => (
                        <motion.div
                          key={book.id}
                          className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                          whileHover={{ y: -4 }}
                          onClick={() => setSelectedBook(book)}
                        >
                          <div className="flex gap-4">
                            <div className="relative w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden shadow-md">
                              <Image src={book.cover} alt={book.title} fill className="object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-medium text-[#1A365D] truncate">{book.title}</h3>
                              <p className="text-sm text-[#4A5568]">{book.author}</p>
                              <StarRating rating={book.rating} size="sm" />
                              <div className="mt-3">
                                <div className="flex items-center justify-between text-xs text-[#4A5568] mb-1">
                                  <span>Progress</span>
                                  <span>65%</span>
                                </div>
                                <div className="h-2 bg-[#E1E8ED] rounded-full overflow-hidden">
                                  <div className="h-full bg-[#3182CE] rounded-full" style={{ width: "65%" }}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Want to Read */}
                {(activeFilter === "all" || activeFilter === "want") && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#4A5568]/10 rounded-lg">
                          <Clock className="w-5 h-5 text-[#4A5568]" />
                        </div>
                        <h2 className="text-xl font-display font-semibold text-[#1A365D]">Want to Read</h2>
                      </div>
                      <Link href="/bookshelf" className="text-sm text-[#4A5568] hover:text-[#3182CE] transition-colors">
                        See all
                      </Link>
                    </div>
                    {viewMode === "grid" ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        {wantToRead.map((book) => (
                          <BookCard key={book.id} book={book} size="md" onClick={() => setSelectedBook(book)} />
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {wantToRead.map((book) => (
                          <motion.div
                            key={book.id}
                            className="bg-white rounded-xl p-4 shadow-md flex gap-4 cursor-pointer hover:shadow-lg transition-shadow"
                            whileHover={{ x: 4 }}
                            onClick={() => setSelectedBook(book)}
                          >
                            <div className="relative w-16 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                              <Image src={book.cover} alt={book.title} fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium text-[#1A365D]">{book.title}</h3>
                              <p className="text-sm text-[#4A5568]">{book.author}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <StarRating rating={book.rating} size="sm" />
                                <span className="text-xs text-[#718096]">{book.reviewCount.toLocaleString()} reviews</span>
                              </div>
                              <p className="text-sm text-[#4A5568] mt-2 line-clamp-2 font-serif">{book.description}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Finished Reading */}
                {(activeFilter === "all" || activeFilter === "finished") && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <h2 className="text-xl font-display font-semibold text-[#1A365D]">Finished</h2>
                      </div>
                      <Link href="/bookshelf" className="text-sm text-[#4A5568] hover:text-[#3182CE] transition-colors">
                        See all
                      </Link>
                    </div>
                    {viewMode === "grid" ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        {finished.map((book) => (
                          <BookCard key={book.id} book={book} size="md" onClick={() => setSelectedBook(book)} />
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {finished.map((book) => (
                          <motion.div
                            key={book.id}
                            className="bg-white rounded-xl p-4 shadow-md flex gap-4 cursor-pointer hover:shadow-lg transition-shadow"
                            whileHover={{ x: 4 }}
                            onClick={() => setSelectedBook(book)}
                          >
                            <div className="relative w-16 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                              <Image src={book.cover} alt={book.title} fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-medium text-[#1A365D]">{book.title}</h3>
                                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Completed</span>
                              </div>
                              <p className="text-sm text-[#4A5568]">{book.author}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <StarRating rating={book.rating} size="sm" />
                                <span className="text-xs text-[#718096]">Your rating: {book.rating}</span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Reading History */}
                <div>
                  <h2 className="text-xl font-display font-semibold text-[#1A365D] mb-6">Recent Activity</h2>
                  <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    {readingHistory.map((entry, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-4 p-4 ${
                          i !== readingHistory.length - 1 ? "border-b border-[#E1E8ED]" : ""
                        }`}
                      >
                        <div className="relative w-12 h-16 flex-shrink-0 rounded overflow-hidden">
                          <Image src={entry.book.cover} alt={entry.book.title} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-[#718096]">{entry.date}</p>
                          <h4 className="font-medium text-[#1A365D] truncate">{entry.book.title}</h4>
                        </div>
                        <div className="text-right text-sm">
                          <p className="text-[#1A365D] font-medium">{entry.pagesRead} pages</p>
                          <p className="text-[#718096] text-xs">{entry.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Similar Books Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-semibold text-[#1A365D]">Similar Genre Books</h2>
              <Link href="/" className="text-sm text-[#4A5568] hover:text-[#3182CE] transition-colors flex items-center">
                Browse more <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {similarBooks.map((book) => (
                <BookCard key={book.id} book={book} size="sm" />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Book Preview Modal */}
      <AnimatePresence>
        {selectedBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setSelectedBook(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative bg-[#F0F4F8] rounded-2xl overflow-hidden max-w-5xl w-full max-h-[90vh] flex"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg"
              >
                <X className="w-5 h-5 text-[#1A365D]" />
              </button>
              
              <div className="flex flex-col md:flex-row w-full">
                {/* Book Cover Side */}
                <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-[#1A365D] flex items-center justify-center p-8">
                  <div className="relative w-48 md:w-64 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src={selectedBook.cover}
                      alt={selectedBook.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Content Side - Manuscript Style */}
                <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-[60vh] md:max-h-[90vh] bg-[#F8FAFC]" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v100H0z' fill='none'/%3E%3Cpath d='M0 25h100M0 50h100M0 75h100' stroke='%23B8C5D1' stroke-width='0.5' opacity='0.3'/%3E%3C/svg%3E")`,
                  backgroundSize: '100px 100px'
                }}>
                  <div className="max-w-lg">
                    <p className="text-sm text-[#3182CE] uppercase tracking-widest mb-2 font-medium">Preview</p>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1A365D] mb-4">{selectedBook.title}</h2>
                    <p className="text-lg text-[#4A5568] font-serif italic mb-4">by {selectedBook.author}</p>
                    
                    <div className="flex items-center gap-3 mb-6">
                      <StarRating rating={selectedBook.rating} size="md" />
                      <span className="text-sm text-[#4A5568]">{selectedBook.reviewCount.toLocaleString()} reviews</span>
                    </div>
                    
                    <div className="prose prose-slate">
                      <p className="text-[#2C5282] font-serif text-base leading-relaxed mb-4 first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-2 first-letter:text-[#3182CE]">
                        {selectedBook.description}
                      </p>
                      <p className="text-[#2C5282] font-serif text-base leading-relaxed">
                        Experience this captivating story that has enchanted readers around the world. 
                        Every page brings new discoveries, meaningful characters, and unforgettable moments.
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#B8C5D1] flex flex-wrap gap-3">
                      <Link
                        href={`/books/${selectedBook.id}`}
                        className="inline-flex items-center px-6 py-3 bg-[#2C5282] text-white rounded-lg font-medium hover:bg-[#1A365D] transition-colors"
                      >
                        <BookOpen className="w-5 h-5 mr-2" />
                        View Details
                      </Link>
                      <button className="inline-flex items-center px-6 py-3 bg-white text-[#2C5282] rounded-lg font-medium border border-[#B8C5D1] hover:bg-[#F0F4F8] transition-colors">
                        Want to Read
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}