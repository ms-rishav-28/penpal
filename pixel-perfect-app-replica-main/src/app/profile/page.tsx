"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { StarRating } from "@/components/StarRating";
import { books } from "@/lib/bookData";
import Image from "next/image";
import Link from "next/link";
import { 
  BookOpen, 
  MapPin, 
  Calendar, 
  Link as LinkIcon, 
  Edit3, 
  Settings, 
  Award,
  TrendingUp,
  Heart,
  Users,
  ChevronRight,
  BookMarked,
  CheckCircle2,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

// Mock user data
const userData = {
  name: "Alexandra Mitchell",
  username: "@alexreads",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  coverImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&h=400&fit=crop",
  bio: "Avid reader and book collector. Fantasy and literary fiction enthusiast. Currently exploring the classics while maintaining my love for contemporary authors.",
  location: "San Francisco, CA",
  website: "alexmitchell.blog",
  joinDate: "January 2020",
  stats: {
    booksRead: 247,
    currentlyReading: 3,
    wantToRead: 86,
    reviews: 124,
    followers: 1284,
    following: 342
  },
  readingChallenge: {
    goal: 52,
    completed: 38,
    year: 2024
  },
  favoriteGenres: ["Fantasy", "Literary Fiction", "Mystery", "Historical Fiction"],
  recentActivity: [
    { type: "finished", book: books[0], date: "2 days ago" },
    { type: "review", book: books[1], date: "5 days ago", rating: 4.5 },
    { type: "started", book: books[2], date: "1 week ago" },
    { type: "added", book: books[3], date: "1 week ago" },
  ]
};

const tabs = ["Overview", "Books", "Reviews", "Lists", "Activity"];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const currentlyReading = books.slice(0, 3);
  const recentlyRead = books.slice(3, 7);
  const wantToRead = books.slice(7, 11);

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <Header />
      
      <main>
        {/* Cover Image & Profile Header */}
        <div className="relative">
          <div className="h-48 sm:h-64 lg:h-80 w-full relative">
            <Image
              src={userData.coverImage}
              alt="Cover"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A365D]/80 to-transparent" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative -mt-20 sm:-mt-24 pb-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6">
                {/* Avatar */}
                <motion.div 
                  className="relative"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-white shadow-xl overflow-hidden">
                    <Image
                      src={userData.avatar}
                      alt={userData.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white" />
                </motion.div>
                
                {/* Name & Info */}
                <div className="flex-1 text-center sm:text-left pb-2">
                  <h1 className="text-2xl sm:text-3xl font-display font-semibold text-[#1A365D]">
                    {userData.name}
                  </h1>
                  <p className="text-[#4A5568] mt-1">{userData.username}</p>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="inline-flex items-center px-4 py-2 bg-[#2C5282] text-white rounded-lg font-medium hover:bg-[#1A365D] transition-colors shadow-md">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profile
                  </button>
                  <button className="p-2 text-[#4A5568] hover:text-[#1A365D] hover:bg-[#E1E8ED] rounded-lg transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Sidebar */}
            <div className="space-y-6">
              {/* Bio Card */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-sm"
                {...fadeInUp}
              >
                <p className="text-[#4A5568] font-serif leading-relaxed">{userData.bio}</p>
                
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-[#4A5568]">
                    <MapPin className="w-4 h-4 text-[#3182CE]" />
                    {userData.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#4A5568]">
                    <LinkIcon className="w-4 h-4 text-[#3182CE]" />
                    <a href="#" className="text-[#3182CE] hover:underline">{userData.website}</a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#4A5568]">
                    <Calendar className="w-4 h-4 text-[#3182CE]" />
                    Joined {userData.joinDate}
                  </div>
                </div>
              </motion.div>

              {/* Stats Card */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="font-display font-semibold text-[#1A365D] mb-4">Reading Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-[#F0F4F8] rounded-xl">
                    <div className="text-2xl font-bold text-[#2C5282]">{userData.stats.booksRead}</div>
                    <div className="text-xs text-[#4A5568] mt-1">Books Read</div>
                  </div>
                  <div className="text-center p-3 bg-[#F0F4F8] rounded-xl">
                    <div className="text-2xl font-bold text-[#2C5282]">{userData.stats.reviews}</div>
                    <div className="text-xs text-[#4A5568] mt-1">Reviews</div>
                  </div>
                  <div className="text-center p-3 bg-[#F0F4F8] rounded-xl">
                    <div className="text-2xl font-bold text-[#2C5282]">{userData.stats.followers}</div>
                    <div className="text-xs text-[#4A5568] mt-1">Followers</div>
                  </div>
                  <div className="text-center p-3 bg-[#F0F4F8] rounded-xl">
                    <div className="text-2xl font-bold text-[#2C5282]">{userData.stats.following}</div>
                    <div className="text-xs text-[#4A5568] mt-1">Following</div>
                  </div>
                </div>
              </motion.div>

              {/* Reading Challenge */}
              <motion.div 
                className="bg-gradient-to-br from-[#2C5282] to-[#1A365D] rounded-2xl p-6 text-white shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-[#63B3ED]" />
                  <h3 className="font-display font-semibold">{userData.readingChallenge.year} Reading Challenge</h3>
                </div>
                <div className="flex items-end gap-4">
                  <div className="flex-1">
                    <div className="text-4xl font-bold">{userData.readingChallenge.completed}</div>
                    <div className="text-sm text-[#90CDF4]">of {userData.readingChallenge.goal} books</div>
                  </div>
                  <div className="w-20 h-20 relative">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
                      <circle 
                        cx="40" cy="40" r="36" fill="none" stroke="#63B3ED" strokeWidth="8"
                        strokeDasharray={`${(userData.readingChallenge.completed / userData.readingChallenge.goal) * 226} 226`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
                      {Math.round((userData.readingChallenge.completed / userData.readingChallenge.goal) * 100)}%
                    </div>
                  </div>
                </div>
                <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#63B3ED] rounded-full transition-all"
                    style={{ width: `${(userData.readingChallenge.completed / userData.readingChallenge.goal) * 100}%` }}
                  />
                </div>
              </motion.div>

              {/* Favorite Genres */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="font-display font-semibold text-[#1A365D] mb-4">Favorite Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {userData.favoriteGenres.map((genre) => (
                    <span 
                      key={genre}
                      className="px-3 py-1.5 bg-[#3182CE]/10 text-[#2C5282] text-sm font-medium rounded-full"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tabs */}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="flex border-b border-[#E1E8ED] overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                        activeTab === tab
                          ? "text-[#2C5282] border-b-2 border-[#3182CE] bg-[#F0F4F8]/50"
                          : "text-[#4A5568] hover:text-[#1A365D] hover:bg-[#F0F4F8]/50"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Currently Reading */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#3182CE]/10 rounded-lg">
                      <BookOpen className="w-5 h-5 text-[#3182CE]" />
                    </div>
                    <h2 className="text-xl font-display font-semibold text-[#1A365D]">Currently Reading</h2>
                  </div>
                  <Link href="/bookshelf" className="text-sm font-medium text-[#4A5568] hover:text-[#3182CE] flex items-center">
                    View all <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                <div className="space-y-4">
                  {currentlyReading.map((book, index) => (
                    <Link
                      key={book.id}
                      href={`/books/${book.id}`}
                      className="flex gap-4 p-4 bg-[#F0F4F8] rounded-xl hover:bg-[#E1E8ED] transition-colors group"
                    >
                      <div className="relative w-16 h-24 flex-shrink-0">
                        <Image
                          src={book.cover}
                          alt={book.title}
                          fill
                          className="object-cover rounded-lg shadow"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-[#1A365D] truncate group-hover:text-[#3182CE] transition-colors">
                          {book.title}
                        </h4>
                        <p className="text-sm text-[#4A5568]">{book.author}</p>
                        <div className="mt-2">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-[#B8C5D1] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#3182CE] rounded-full"
                                style={{ width: `${30 + index * 25}%` }}
                              />
                            </div>
                            <span className="text-xs text-[#4A5568]">{30 + index * 25}%</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Recent Activity */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#3182CE]/10 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-[#3182CE]" />
                    </div>
                    <h2 className="text-xl font-display font-semibold text-[#1A365D]">Recent Activity</h2>
                  </div>
                </div>
                <div className="space-y-4">
                  {userData.recentActivity.map((activity, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className={`p-2 rounded-full ${
                        activity.type === 'finished' ? 'bg-green-100 text-green-600' :
                        activity.type === 'review' ? 'bg-[#3182CE]/10 text-[#3182CE]' :
                        activity.type === 'started' ? 'bg-amber-100 text-amber-600' :
                        'bg-purple-100 text-purple-600'
                      }`}>
                        {activity.type === 'finished' && <CheckCircle2 className="w-4 h-4" />}
                        {activity.type === 'review' && <Heart className="w-4 h-4" />}
                        {activity.type === 'started' && <BookOpen className="w-4 h-4" />}
                        {activity.type === 'added' && <BookMarked className="w-4 h-4" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-[#1A365D]">
                          <span className="font-medium">
                            {activity.type === 'finished' && 'Finished reading'}
                            {activity.type === 'review' && 'Reviewed'}
                            {activity.type === 'started' && 'Started reading'}
                            {activity.type === 'added' && 'Added to Want to Read'}
                          </span>
                          {' '}
                          <Link href={`/books/${activity.book.id}`} className="text-[#3182CE] hover:underline">
                            {activity.book.title}
                          </Link>
                        </p>
                        {activity.rating && (
                          <div className="mt-1">
                            <StarRating rating={activity.rating} size="sm" />
                          </div>
                        )}
                        <p className="text-xs text-[#718096] mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.date}
                        </p>
                      </div>
                      <div className="relative w-10 h-14 flex-shrink-0">
                        <Image
                          src={activity.book.cover}
                          alt={activity.book.title}
                          fill
                          className="object-cover rounded"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recently Read */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-display font-semibold text-[#1A365D]">Recently Read</h2>
                  <Link href="/bookshelf" className="text-sm font-medium text-[#4A5568] hover:text-[#3182CE] flex items-center">
                    View all <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {recentlyRead.map((book) => (
                    <BookCard key={book.id} book={book} size="sm" />
                  ))}
                </div>
              </motion.div>

              {/* Want to Read */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-display font-semibold text-[#1A365D]">Want to Read</h2>
                  <Link href="/bookshelf" className="text-sm font-medium text-[#4A5568] hover:text-[#3182CE] flex items-center">
                    View all <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {wantToRead.map((book) => (
                    <BookCard key={book.id} book={book} size="sm" />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
