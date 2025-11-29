"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { books } from "@/lib/bookData";
import Image from "next/image";
import Link from "next/link";
import { 
  Bell, 
  Heart, 
  MessageCircle, 
  UserPlus, 
  BookOpen, 
  Award, 
  Star,
  Settings,
  Check,
  CheckCheck,
  Filter,
  Trash2
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

// Mock notifications data
const notifications = [
  {
    id: 1,
    type: "follow",
    user: {
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    message: "started following you",
    time: "2 minutes ago",
    read: false
  },
  {
    id: 2,
    type: "like",
    user: {
      name: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    message: "liked your review of",
    book: books[0],
    time: "15 minutes ago",
    read: false
  },
  {
    id: 3,
    type: "comment",
    user: {
      name: "Emily Davis",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
    },
    message: "commented on your review:",
    comment: "Great insights! I completely agree with your analysis of the character development.",
    book: books[1],
    time: "1 hour ago",
    read: false
  },
  {
    id: 4,
    type: "recommendation",
    user: {
      name: "Penpal",
      avatar: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=100&h=100&fit=crop",
      isSystem: true
    },
    message: "Based on your reading history, you might enjoy",
    book: books[2],
    time: "3 hours ago",
    read: true
  },
  {
    id: 5,
    type: "achievement",
    message: "You've earned the \"Bookworm\" badge for reading 50 books!",
    badge: "🏆",
    time: "Yesterday",
    read: true
  },
  {
    id: 6,
    type: "friend_reading",
    user: {
      name: "James Wilson",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    },
    message: "started reading",
    book: books[3],
    time: "Yesterday",
    read: true
  },
  {
    id: 7,
    type: "like",
    user: {
      name: "Lisa Anderson",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop"
    },
    message: "liked your review of",
    book: books[4],
    time: "2 days ago",
    read: true
  },
  {
    id: 8,
    type: "follow",
    user: {
      name: "David Brown",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    message: "started following you",
    time: "2 days ago",
    read: true
  },
  {
    id: 9,
    type: "rating",
    user: {
      name: "Anna Martinez",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"
    },
    message: "rated",
    book: books[5],
    rating: 5,
    time: "3 days ago",
    read: true
  },
  {
    id: 10,
    type: "mention",
    user: {
      name: "Robert Taylor",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop"
    },
    message: "mentioned you in a discussion about",
    book: books[6],
    time: "4 days ago",
    read: true
  }
];

const filterOptions = ["All", "Unread", "Follows", "Likes", "Comments", "Recommendations"];

export default function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [notificationList, setNotificationList] = useState(notifications);
  
  const unreadCount = notificationList.filter(n => !n.read).length;

  const filteredNotifications = notificationList.filter(notification => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Unread") return !notification.read;
    if (activeFilter === "Follows") return notification.type === "follow";
    if (activeFilter === "Likes") return notification.type === "like";
    if (activeFilter === "Comments") return notification.type === "comment";
    if (activeFilter === "Recommendations") return notification.type === "recommendation";
    return true;
  });

  const markAllAsRead = () => {
    setNotificationList(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: number) => {
    setNotificationList(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const deleteNotification = (id: number) => {
    setNotificationList(prev => prev.filter(n => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "follow": return <UserPlus className="w-4 h-4" />;
      case "like": return <Heart className="w-4 h-4" />;
      case "comment": return <MessageCircle className="w-4 h-4" />;
      case "recommendation": return <BookOpen className="w-4 h-4" />;
      case "achievement": return <Award className="w-4 h-4" />;
      case "friend_reading": return <BookOpen className="w-4 h-4" />;
      case "rating": return <Star className="w-4 h-4" />;
      case "mention": return <MessageCircle className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "follow": return "bg-purple-100 text-purple-600";
      case "like": return "bg-rose-100 text-rose-600";
      case "comment": return "bg-blue-100 text-blue-600";
      case "recommendation": return "bg-emerald-100 text-emerald-600";
      case "achievement": return "bg-amber-100 text-amber-600";
      case "friend_reading": return "bg-sky-100 text-sky-600";
      case "rating": return "bg-orange-100 text-orange-600";
      case "mention": return "bg-indigo-100 text-indigo-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-semibold text-[#1A365D]">Notifications</h1>
            <p className="text-[#4A5568] mt-1">Stay updated with your reading community</p>
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-[#3182CE] hover:bg-[#3182CE]/10 rounded-lg transition-colors"
              >
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark all as read
              </button>
            )}
            <button className="p-2 text-[#4A5568] hover:text-[#1A365D] hover:bg-[#E1E8ED] rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div 
          className="bg-white rounded-2xl p-4 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#3182CE]/10 rounded-full flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#3182CE]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1A365D]">{notificationList.length}</p>
                  <p className="text-xs text-[#4A5568]">Total</p>
                </div>
              </div>
              {unreadCount > 0 && (
                <div className="flex items-center gap-2 pl-4 border-l border-[#E1E8ED]">
                  <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                    <span className="text-rose-600 font-bold">{unreadCount}</span>
                  </div>
                  <p className="text-xs text-[#4A5568]">Unread</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                activeFilter === filter
                  ? "bg-[#2C5282] text-white"
                  : "bg-white text-[#4A5568] hover:bg-[#E1E8ED]"
              }`}
            >
              {filter}
              {filter === "Unread" && unreadCount > 0 && (
                <span className="ml-2 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Notifications List */}
        <motion.div 
          className="space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
              <div className="w-16 h-16 bg-[#F0F4F8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-[#4A5568]" />
              </div>
              <h3 className="text-lg font-display font-semibold text-[#1A365D] mb-2">No notifications</h3>
              <p className="text-[#4A5568]">You&apos;re all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all group ${
                  !notification.read ? "border-l-4 border-[#3182CE]" : ""
                }`}
              >
                <div className="flex gap-4">
                  {/* Icon/Avatar */}
                  <div className="flex-shrink-0">
                    {notification.user ? (
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                          <Image
                            src={notification.user.avatar}
                            alt={notification.user.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${getIconColor(notification.type)}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                      </div>
                    ) : (
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getIconColor(notification.type)}`}>
                        {notification.badge ? (
                          <span className="text-xl">{notification.badge}</span>
                        ) : (
                          getNotificationIcon(notification.type)
                        )}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[#1A365D]">
                      {notification.user && (
                        <Link href="/profile" className="font-semibold hover:text-[#3182CE] transition-colors">
                          {notification.user.name}
                        </Link>
                      )}
                      {notification.user && " "}
                      <span className="text-[#4A5568]">{notification.message}</span>
                      {notification.book && (
                        <>
                          {" "}
                          <Link 
                            href={`/books/${notification.book.id}`} 
                            className="font-medium text-[#3182CE] hover:underline"
                          >
                            {notification.book.title}
                          </Link>
                        </>
                      )}
                      {notification.rating && (
                        <span className="ml-2 inline-flex items-center">
                          {Array.from({ length: notification.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-[#3182CE] text-[#3182CE]" />
                          ))}
                        </span>
                      )}
                    </p>
                    {notification.comment && (
                      <p className="mt-2 text-sm text-[#4A5568] bg-[#F0F4F8] p-3 rounded-lg font-serif italic">
                        &ldquo;{notification.comment}&rdquo;
                      </p>
                    )}
                    <p className="text-xs text-[#718096] mt-2">{notification.time}</p>
                  </div>

                  {/* Book Cover (if applicable) */}
                  {notification.book && (
                    <Link href={`/books/${notification.book.id}`} className="flex-shrink-0">
                      <div className="relative w-12 h-18 rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <Image
                          src={notification.book.cover}
                          alt={notification.book.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Link>
                  )}

                  {/* Actions */}
                  <div className="flex-shrink-0 flex items-start gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notification.read && (
                      <button 
                        onClick={() => markAsRead(notification.id)}
                        className="p-1.5 text-[#4A5568] hover:text-[#3182CE] hover:bg-[#F0F4F8] rounded-lg transition-colors"
                        title="Mark as read"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    <button 
                      onClick={() => deleteNotification(notification.id)}
                      className="p-1.5 text-[#4A5568] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Load More */}
        {filteredNotifications.length > 0 && (
          <motion.div 
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <button className="px-6 py-3 bg-white text-[#4A5568] font-medium rounded-xl hover:bg-[#E1E8ED] transition-colors shadow-sm">
              Load more notifications
            </button>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
