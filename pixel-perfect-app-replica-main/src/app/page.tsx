"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { StarRating } from "@/components/StarRating";
import { books, newsArticles } from "@/lib/bookData";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, BookOpen, TrendingUp, Award, Newspaper } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const popularBooks = books.slice(0, 5);
  const trendingBooks = books.slice(2, 6);
  const recommendedBooks = books.slice(4, 8);
  const seriesBooks = books.slice(6, 11);
  const choiceBooks = books.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-muted to-background py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-4">
                Welcome to Penpal
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg mb-8 font-serif">
                Meet your next favorite book. Share recommendations with friends and discover millions of titles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/bookshelf"
                  className="inline-flex items-center justify-center px-6 py-3 bg-chart-4 text-white rounded-lg font-medium hover:bg-foreground transition-colors shadow-md hover:shadow-lg"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Discover books
                </Link>
                <Link
                  href="/bookshelf"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-chart-4 rounded-lg font-medium border border-border hover:bg-background transition-colors"
                >
                  Want to Read
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Link>
              </div>
            </motion.div>

            {/* Featured Book Preview */}
            <motion.div
              className="mt-12 flex justify-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-2xl w-full">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="relative w-32 h-48 flex-shrink-0 mx-auto sm:mx-0">
                    <Image
                      src={books[0].cover}
                      alt={books[0].title}
                      fill
                      className="object-cover rounded-lg shadow-md"
                    />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <span className="text-xs font-medium text-ring uppercase tracking-wider">Currently Reading</span>
                    <h3 className="text-xl font-display font-semibold text-foreground mt-1">{books[0].title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">by {books[0].author}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                      <StarRating rating={books[0].rating} size="md" />
                      <span className="text-sm text-muted-foreground">{books[0].rating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 line-clamp-2 font-serif">{books[0].description}</p>
                    <Link
                      href={`/books/${books[0].id}`}
                      className="inline-flex items-center mt-4 text-sm font-medium text-ring hover:text-chart-4 transition-colors"
                    >
                      Continue reading
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Popular Now Section */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="flex items-center justify-between mb-8"
              {...fadeInUp}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-ring/10 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-ring" />
                </div>
                <h2 className="text-2xl font-display font-semibold text-foreground">Popular now</h2>
              </div>
              <Link href="/bookshelf" className="text-sm font-medium text-muted-foreground hover:text-ring transition-colors flex items-center">
                More <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {popularBooks.map((book) => (
                <motion.div key={book.id} variants={fadeInUp}>
                  <BookCard book={book} size="md" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Trending This Week */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-semibold text-foreground">Trending this week</h2>
              <Link href="/bookshelf" className="text-sm font-medium text-muted-foreground hover:text-ring transition-colors flex items-center">
                More <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Featured Trending Book */}
              <div className="bg-background rounded-2xl p-6 flex flex-col sm:flex-row gap-6">
                <div className="relative w-full sm:w-40 h-60 flex-shrink-0">
                  <Image
                    src={trendingBooks[0].cover}
                    alt={trendingBooks[0].title}
                    fill
                    className="object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-ring/10 text-ring text-xs font-medium rounded-full mb-3">
                    #{1} This Week
                  </span>
                  <h3 className="text-xl font-display font-semibold text-foreground">{trendingBooks[0].title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">by {trendingBooks[0].author}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <StarRating rating={trendingBooks[0].rating} size="md" />
                    <span className="text-sm text-muted-foreground">{trendingBooks[0].reviewCount.toLocaleString()} reviews</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-3 font-serif">{trendingBooks[0].description}</p>
                  <Link
                    href={`/books/${trendingBooks[0].id}`}
                    className="inline-flex items-center justify-center mt-4 px-4 py-2 bg-chart-4 text-white text-sm rounded-lg hover:bg-foreground transition-colors"
                  >
                    Want to Read
                  </Link>
                </div>
              </div>

              {/* Trending List */}
              <div className="space-y-4">
                {trendingBooks.slice(1).map((book, index) => (
                  <Link
                    key={book.id}
                    href={`/books/${book.id}`}
                    className="flex gap-4 p-4 bg-background rounded-xl hover:bg-muted transition-colors group"
                  >
                    <span className="text-2xl font-display font-bold text-border w-8">#{index + 2}</span>
                    <div className="relative w-12 h-18 flex-shrink-0">
                      <Image
                        src={book.cover}
                        alt={book.title}
                        fill
                        className="object-cover rounded-md shadow"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground truncate group-hover:text-ring transition-colors">{book.title}</h4>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <StarRating rating={book.rating} size="sm" />
                        <span className="text-xs text-muted-foreground">{book.reviewCount.toLocaleString()}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recommendations Section */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-semibold text-foreground">Recommendations</h2>
              <Link href="/bookshelf" className="text-sm font-medium text-muted-foreground hover:text-ring transition-colors flex items-center">
                More <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {recommendedBooks.map((book) => (
                <BookCard key={book.id} book={book} size="md" />
              ))}
            </div>
          </div>
        </section>

        {/* News & Interviews Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-ring/10 rounded-lg">
                  <Newspaper className="w-5 h-5 text-ring" />
                </div>
                <h2 className="text-2xl font-display font-semibold text-foreground">News & Interviews</h2>
              </div>
              <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-ring transition-colors flex items-center">
                More <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsArticles.map((article) => (
                <motion.article
                  key={article.id}
                  className="bg-background rounded-xl overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
                  whileHover={{ y: -4 }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-ring font-medium">{article.date}</span>
                    <h3 className="text-lg font-display font-semibold text-foreground mt-2 group-hover:text-ring transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2 font-serif">{article.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Series Collection */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-semibold text-foreground">Trending Series Collection</h2>
              <Link href="/bookshelf" className="text-sm font-medium text-muted-foreground hover:text-ring transition-colors flex items-center">
                More <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {seriesBooks.map((book) => (
                <BookCard key={book.id} book={book} size="md" />
              ))}
            </div>
          </div>
        </section>

        {/* 2024 Readers Choice */}
        <section className="py-12 bg-gradient-to-b from-chart-4 to-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-ring/20 rounded-lg">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <h2 className="text-2xl font-display font-semibold text-white">2024 Readers Choice</h2>
              </div>
              <Link href="/bookshelf" className="text-sm font-medium text-accent hover:text-white transition-colors flex items-center">
                See all winners <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {choiceBooks.map((book) => (
                <Link key={book.id} href={`/books/${book.id}`} className="group">
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                    <Image
                      src={book.cover}
                      alt={book.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <StarRating rating={book.rating} size="sm" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-ring text-white rounded-lg font-medium hover:bg-accent transition-colors cursor-pointer">
                <Award className="w-5 h-5" />
                Announcing the best books of 2024
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}