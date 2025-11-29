"use client";

import Image from "next/image";
import Link from "next/link";
import { StarRating } from "./StarRating";
import { motion } from "framer-motion";

export interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  rating: number;
  reviewCount?: number;
  description?: string;
  genre?: string;
  publishYear?: number;
}

interface BookCardProps {
  book: Book;
  size?: "sm" | "md" | "lg";
  showDetails?: boolean;
  onClick?: () => void;
}

export function BookCard({ book, size = "md", showDetails = true, onClick }: BookCardProps) {
  const sizeClasses = {
    sm: {
      container: "w-24",
      image: "h-36",
      title: "text-xs",
      author: "text-[10px]",
    },
    md: {
      container: "w-32",
      image: "h-48",
      title: "text-sm",
      author: "text-xs",
    },
    lg: {
      container: "w-40",
      image: "h-56",
      title: "text-base",
      author: "text-sm",
    },
  };

  const CardWrapper = onClick ? motion.button : motion.div;

  const content = (
    <CardWrapper
      onClick={onClick}
      className={`${sizeClasses[size].container} flex flex-col group text-left`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`relative ${sizeClasses[size].image} w-full overflow-hidden rounded-lg shadow-md group-hover:shadow-xl transition-shadow duration-300`}>
        <Image
          src={book.cover}
          alt={book.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      {showDetails && (
        <div className="mt-2 space-y-1">
          <h3 className={`${sizeClasses[size].title} font-medium text-[#1A365D] line-clamp-2 leading-tight group-hover:text-[#3182CE] transition-colors`}>
            {book.title}
          </h3>
          <p className={`${sizeClasses[size].author} text-[#4A5568] line-clamp-1`}>
            {book.author}
          </p>
          <div className="flex items-center gap-1">
            <StarRating rating={book.rating} size="sm" />
            {book.reviewCount && (
              <span className="text-[10px] text-[#718096]">
                ({book.reviewCount.toLocaleString()})
              </span>
            )}
          </div>
        </div>
      )}
    </CardWrapper>
  );

  if (onClick) {
    return content;
  }

  return (
    <Link href={`/books/${book.id}`}>
      {content}
    </Link>
  );
}