"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StarRating } from "@/components/StarRating";
import { BookCard } from "@/components/BookCard";
import { books, getSimilarBooks, getBookById } from "@/lib/bookData";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { 
  ChevronRight, 
  BookOpen, 
  Heart, 
  Share2, 
  Calendar,
  BookMarked,
  Users,
  Globe,
  FileText,
  Building,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BookDetailPage() {
  const params = useParams();
  const bookId = parseInt(params.id as string);
  const book = getBookById(bookId) || books[0];
  const similarBooks = getSimilarBooks(bookId, 6);
  
  const [activeTab, setActiveTab] = useState<"details" | "schedule" | "reviews">("details");
  const [showPreview, setShowPreview] = useState(false);
  const [userRating, setUserRating] = useState(0);

  const tabs = [
    { id: "details", label: "Book Details" },
    { id: "schedule", label: "Schedule Reading" },
    { id: "reviews", label: "Reviews" },
  ];

  const reviews = [
    {
      id: 1,
      user: "Sarah M.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      rating: 5,
      date: "Dec 12, 2024",
      text: "An absolute masterpiece! The world-building is incredible and the characters feel so real. I couldn't put it down once I started reading. Highly recommend to anyone who loves epic fantasy.",
      helpful: 234
    },
    {
      id: 2,
      user: "Michael R.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      rating: 4,
      date: "Dec 8, 2024",
      text: "A classic that deserves all the praise. The pacing can be slow at times, but the payoff is worth it. The attention to detail in the mythology and languages is unmatched.",
      helpful: 156
    },
    {
      id: 3,
      user: "Emily K.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      rating: 5,
      date: "Dec 5, 2024",
      text: "This book changed my life. The themes of friendship, sacrifice, and hope resonate deeply. A must-read for everyone, not just fantasy fans.",
      helpful: 89
    }
  ];

  const scheduleData = {
    currentWeek: [
      { day: "Sun", date: 15, active: false },
      { day: "Mon", date: 16, active: true },
      { day: "Tue", date: 17, active: false },
      { day: "Wed", date: 18, active: true },
      { day: "Thu", date: 19, active: false },
      { day: "Fri", date: 20, active: true },
      { day: "Sat", date: 21, active: false },
    ]
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <Header />
      
      <main className="pb-16">
        {/* Book Hero Section */}
        <section className="bg-gradient-to-b from-[#E1E8ED] to-[#F0F4F8] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Book Cover */}
              <motion.div 
                className="flex flex-col items-center lg:items-start"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div 
                  className="relative w-48 sm:w-56 lg:w-64 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl cursor-pointer group"
                  onClick={() => setShowPreview(true)}
                >
                  <Image
                    src={book.cover}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium text-sm bg-black/50 px-4 py-2 rounded-full">
                      Preview
                    </span>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-[#F0F4F8] transition-all">
                    <Heart className="w-5 h-5 text-[#4A5568]" />
                  </button>
                  <button className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-[#F0F4F8] transition-all">
                    <Share2 className="w-5 h-5 text-[#4A5568]" />
                  </button>
                  <button className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-[#F0F4F8] transition-all">
                    <BookMarked className="w-5 h-5 text-[#4A5568]" />
                  </button>
                </div>
              </motion.div>

              {/* Book Info */}
              <motion.div 
                className="flex-1 text-center lg:text-left"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-[#4A5568] mb-2">
                  <span>{book.genre}</span>
                  <span>•</span>
                  <span>{book.publishYear}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#1A365D] mb-3">
                  {book.title}
                </h1>
                <Link href="/" className="text-lg text-[#4A5568] hover:text-[#3182CE] transition-colors">
                  by <span className="font-medium">{book.author}</span>
                </Link>
                
                <div className="flex items-center justify-center lg:justify-start gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <StarRating rating={book.rating} size="lg" />
                    <span className="text-xl font-semibold text-[#1A365D]">{book.rating}</span>
                  </div>
                  <span className="text-sm text-[#4A5568]">
                    {book.reviewCount?.toLocaleString()} ratings
                  </span>
                </div>

                <p className="text-[#4A5568] mt-6 text-base sm:text-lg leading-relaxed font-serif max-w-2xl mx-auto lg:mx-0">
                  {book.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
                  <button className="inline-flex items-center justify-center px-8 py-3 bg-[#2C5282] text-white rounded-lg font-medium hover:bg-[#1A365D] transition-colors shadow-lg hover:shadow-xl">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Want to Read
                  </button>
                  <button 
                    onClick={() => setShowPreview(true)}
                    className="inline-flex items-center justify-center px-8 py-3 bg-white text-[#2C5282] rounded-lg font-medium border border-[#B8C5D1] hover:bg-[#F0F4F8] transition-colors"
                  >
                    Preview Book
                    <ChevronRight className="w-5 h-5 ml-1" />
                  </button>
                </div>

                {/* Rate this book */}
                <div className="mt-8 p-4 bg-white rounded-xl inline-block">
                  <p className="text-sm text-[#4A5568] mb-2">Rate this book</p>
                  <StarRating 
                    rating={userRating} 
                    size="lg" 
                    interactive 
                    onRatingChange={setUserRating}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="bg-[#2C5282] sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-4 sm:px-6 py-4 text-sm font-medium transition-colors relative ${
                    activeTab === tab.id 
                      ? "text-[#63B3ED]" 
                      : "text-[#E1E8ED] hover:text-white"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#63B3ED]"
                      layoutId="activeTab"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Tab Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              {activeTab === "details" && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* About the Author */}
                    <div className="lg:col-span-2">
                      <h2 className="text-2xl font-display font-semibold text-[#1A365D] mb-6">About the author</h2>
                      <div className="bg-white rounded-2xl p-6 shadow-md">
                        <div className="flex items-start gap-4">
                          <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                            <Image
                              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
                              alt={book.author}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="text-xl font-display font-semibold text-[#1A365D]">{book.author}</h3>
                            <p className="text-sm text-[#4A5568] mt-1">Author of {book.title}</p>
                            <p className="text-sm text-[#4A5568] mt-3 font-serif leading-relaxed">
                              A renowned author known for their exceptional storytelling and world-building. 
                              Their works have captivated millions of readers worldwide and have been translated 
                              into over 40 languages. They continue to inspire new generations of readers and writers alike.
                            </p>
                            <Link href="/" className="inline-flex items-center mt-4 text-sm font-medium text-[#3182CE] hover:text-[#2B6CB0] transition-colors">
                              View all books
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* About the book */}
                      <h2 className="text-2xl font-display font-semibold text-[#1A365D] mt-10 mb-6">About the book</h2>
                      <div className="bg-white rounded-2xl p-6 shadow-md">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-[#F0F4F8] rounded-lg">
                              <FileText className="w-5 h-5 text-[#4A5568]" />
                            </div>
                            <div>
                              <p className="text-xs text-[#718096] uppercase tracking-wider">Pages</p>
                              <p className="text-sm font-medium text-[#1A365D]">{book.pages || 423}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-[#F0F4F8] rounded-lg">
                              <Calendar className="w-5 h-5 text-[#4A5568]" />
                            </div>
                            <div>
                              <p className="text-xs text-[#718096] uppercase tracking-wider">Published</p>
                              <p className="text-sm font-medium text-[#1A365D]">{book.publishYear}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-[#F0F4F8] rounded-lg">
                              <Globe className="w-5 h-5 text-[#4A5568]" />
                            </div>
                            <div>
                              <p className="text-xs text-[#718096] uppercase tracking-wider">Language</p>
                              <p className="text-sm font-medium text-[#1A365D]">{book.language || "English"}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-[#F0F4F8] rounded-lg">
                              <Building className="w-5 h-5 text-[#4A5568]" />
                            </div>
                            <div>
                              <p className="text-xs text-[#718096] uppercase tracking-wider">Publisher</p>
                              <p className="text-sm font-medium text-[#1A365D]">{book.publisher || "Publisher"}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-[#F0F4F8] rounded-lg">
                              <BookOpen className="w-5 h-5 text-[#4A5568]" />
                            </div>
                            <div>
                              <p className="text-xs text-[#718096] uppercase tracking-wider">ISBN</p>
                              <p className="text-sm font-medium text-[#1A365D]">{book.isbn || "978-0-000-00000-0"}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-[#F0F4F8] rounded-lg">
                              <Users className="w-5 h-5 text-[#4A5568]" />
                            </div>
                            <div>
                              <p className="text-xs text-[#718096] uppercase tracking-wider">Genre</p>
                              <p className="text-sm font-medium text-[#1A365D]">{book.genre}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* More Editions */}
                      <h2 className="text-2xl font-display font-semibold text-[#1A365D] mt-10 mb-6">More Editions</h2>
                      <div className="flex gap-4 overflow-x-auto pb-4">
                        {books.slice(0, 5).map((b) => (
                          <div key={b.id} className="flex-shrink-0 w-24">
                            <div className="relative w-24 h-36 rounded-lg overflow-hidden shadow-md">
                              <Image src={b.cover} alt={b.title} fill className="object-cover" />
                            </div>
                            <p className="text-xs text-[#4A5568] mt-2 text-center truncate">{b.publishYear}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sidebar */}
                    <div>
                      <h2 className="text-2xl font-display font-semibold text-[#1A365D] mb-6">Similar Genre Books</h2>
                      <div className="grid grid-cols-2 gap-4">
                        {similarBooks.map((b) => (
                          <BookCard key={b.id} book={b} size="sm" />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "schedule" && (
                <motion.div
                  key="schedule"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-2xl mx-auto"
                >
                  <h2 className="text-2xl font-display font-semibold text-[#1A365D] mb-6 text-center">Schedule a time for reading</h2>
                  <div className="bg-white rounded-2xl p-6 shadow-md">
                    <div className="flex items-center justify-between mb-6">
                      <button className="p-2 hover:bg-[#F0F4F8] rounded-lg transition-colors">
                        <ChevronRight className="w-5 h-5 text-[#4A5568] rotate-180" />
                      </button>
                      <span className="font-medium text-[#1A365D]">December 2024</span>
                      <button className="p-2 hover:bg-[#F0F4F8] rounded-lg transition-colors">
                        <ChevronRight className="w-5 h-5 text-[#4A5568]" />
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {scheduleData.currentWeek.map((day) => (
                        <button
                          key={day.day}
                          className={`flex flex-col items-center p-3 rounded-xl transition-colors ${
                            day.active 
                              ? "bg-[#2C5282] text-white" 
                              : "hover:bg-[#F0F4F8] text-[#4A5568]"
                          }`}
                        >
                          <span className="text-xs">{day.day}</span>
                          <span className="text-lg font-semibold mt-1">{day.date}</span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-6 p-4 bg-[#F0F4F8] rounded-xl">
                      <p className="text-sm text-[#4A5568] font-serif">
                        Set a reminder to read <span className="font-medium text-[#1A365D]">{book.title}</span> on your selected days. 
                        We&apos;ll send you a notification to help you stay on track.
                      </p>
                    </div>
                    <button className="w-full mt-6 px-6 py-3 bg-[#2C5282] text-white rounded-lg font-medium hover:bg-[#1A365D] transition-colors">
                      Set Reading Schedule
                    </button>
                  </div>

                  {/* Similar Books */}
                  <h2 className="text-2xl font-display font-semibold text-[#1A365D] mt-10 mb-6">Similar Genre Books</h2>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                    {similarBooks.slice(0, 4).map((b) => (
                      <BookCard key={b.id} book={b} size="sm" />
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "reviews" && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-display font-semibold text-[#1A365D]">Popular Reviews</h2>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 bg-[#2C5282] text-white text-sm rounded-lg">Newest</button>
                          <button className="px-4 py-2 bg-white text-[#4A5568] text-sm rounded-lg border border-[#B8C5D1] hover:bg-[#F0F4F8]">Oldest</button>
                        </div>
                      </div>
                      <div className="space-y-6">
                        {reviews.map((review) => (
                          <div key={review.id} className="bg-white rounded-2xl p-6 shadow-md">
                            <div className="flex items-start gap-4">
                              <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                                <Image src={review.avatar} alt={review.user} fill className="object-cover" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-medium text-[#1A365D]">{review.user}</h4>
                                    <p className="text-xs text-[#718096]">{review.date}</p>
                                  </div>
                                  <StarRating rating={review.rating} size="sm" />
                                </div>
                                <p className="text-sm text-[#4A5568] mt-3 font-serif leading-relaxed">{review.text}</p>
                                <div className="flex items-center gap-4 mt-4">
                                  <button className="text-xs text-[#4A5568] hover:text-[#3182CE] transition-colors">
                                    👍 Helpful ({review.helpful})
                                  </button>
                                  <button className="text-xs text-[#4A5568] hover:text-[#3182CE] transition-colors">
                                    Reply
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="mt-6 w-full px-6 py-3 bg-white text-[#2C5282] rounded-lg font-medium border border-[#B8C5D1] hover:bg-[#F0F4F8] transition-colors">
                        Load More Reviews
                      </button>
                    </div>

                    {/* Sidebar */}
                    <div>
                      <h2 className="text-2xl font-display font-semibold text-[#1A365D] mb-6">Similar Genre Books</h2>
                      <div className="grid grid-cols-2 gap-4">
                        {similarBooks.slice(0, 4).map((b) => (
                          <BookCard key={b.id} book={b} size="sm" />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Book Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setShowPreview(false)}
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
                onClick={() => setShowPreview(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg"
              >
                <X className="w-5 h-5 text-[#1A365D]" />
              </button>
              
              <div className="flex flex-col md:flex-row w-full">
                {/* Book Cover Side */}
                <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-[#1A365D] flex items-center justify-center p-8">
                  <div className="relative w-48 md:w-64 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src={book.cover}
                      alt={book.title}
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
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1A365D] mb-4">{book.title}</h2>
                    <p className="text-lg text-[#4A5568] font-serif italic mb-6">by {book.author}</p>
                    
                    <div className="prose prose-slate">
                      <p className="text-[#2C5282] font-serif text-base leading-relaxed mb-4 first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-2 first-letter:text-[#3182CE]">
                        {book.description}
                      </p>
                      <p className="text-[#2C5282] font-serif text-base leading-relaxed mb-4">
                        The story continues with magnificent prose, drawing readers into a world of wonder and adventure. 
                        Each page turns with anticipation, revealing new mysteries and deepening the connection between 
                        characters that feel remarkably real.
                      </p>
                      <p className="text-[#2C5282] font-serif text-base leading-relaxed">
                        As the narrative unfolds, themes of courage, friendship, and the eternal struggle between 
                        light and darkness emerge, creating a tapestry of storytelling that has captivated generations 
                        of readers around the world.
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#B8C5D1]">
                      <p className="text-xs text-[#718096] uppercase tracking-wider mb-2">Want to continue?</p>
                      <button className="inline-flex items-center px-6 py-3 bg-[#2C5282] text-white rounded-lg font-medium hover:bg-[#1A365D] transition-colors">
                        <BookOpen className="w-5 h-5 mr-2" />
                        Add to Reading List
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