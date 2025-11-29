"use client";

import { useState } from 'react';
import { Play } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';

export default function AuthorProfilePage() {
    const [activeTab, setActiveTab] = useState('books');
    const params = useParams();
    const authorName = decodeURIComponent(params.name as string);

    const author = {
        name: authorName || "J.K. Rowling",
        nickname: "Robert Galbraith",
        photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
        followers: "229,671",
        info: {
            born: "In Yate, South Gloucestershire, England, The United Kingdom July 31, 1965",
            website: "http://www.jkrowling.com",
            twitter: "jk_rowling",
            published: "June 30, 1997 by Bloomsbury Publishing",
            influences: "Jane Austen, Geoffrey Chaucer, Oscar Wilde, C.S. Lewis"
        },
        bio: "Although she writes under the pen name J.K. Rowling, pronounced like rolling, her name when her first Harry Potter book was published was simply Joanne Rowling. Anticipating that the target audience of young boys might not want to read a book written by a woman, her publishers demanded that she use two initials, rather than her full name. As she had no middle name, she chose K as the second initial of her pen name, from her paternal",
        followerAvatars: [
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop"
        ]
    };

    const books = [
        {
            id: 1,
            title: "Harry Potter and the Philosopher's Stone",
            author: "J.K. Rowling",
            cover: "https://images.unsplash.com/photo-1626618012641-bfbca5a3123c?w=200&h=300&fit=crop",
            rating: 4.7,
            genres: ["Fantasy", "Fiction", "Magic"]
        },
        {
            id: 2,
            title: "Harry Potter and the Prisoner of Azkaban",
            author: "J.K. Rowling",
            cover: "https://images.unsplash.com/photo-1626618012641-bfbca5a3123c?w=200&h=300&fit=crop",
            rating: 4.6,
            genres: ["Fantasy", "Fiction", "Magic"]
        },
        {
            id: 3,
            title: "Harry Potter and the Chamber of Secrets",
            author: "J.K. Rowling",
            cover: "https://images.unsplash.com/photo-1626618012641-bfbca5a3123c?w=200&h=300&fit=crop",
            rating: 4.5,
            genres: ["Fantasy", "Fiction", "Magic"]
        },
        {
            id: 4,
            title: "Harry Potter and the Deathly Hallows",
            author: "J.K. Rowling",
            cover: "https://images.unsplash.com/photo-1626618012641-bfbca5a3123c?w=200&h=300&fit=crop",
            rating: 4.4,
            genres: ["Fantasy", "Fiction", "Magic"]
        }
    ];

    const news = [
        {
            id: 1,
            title: "Kristin Hannah Writes an American Epic",
            excerpt: "When Kristin Hannah, the bestselling author of The Nightingale, began her new historical epic centered on the Dust Bowl and the Great...",
            image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=300&h=200&fit=crop",
            likes: 191,
            comments: 51
        },
        {
            id: 2,
            title: "Meet the Hottest Debut Novels of 2025",
            excerpt: "One of the annual delights of maintaining a serious reading habit is the thrill of discovery. Each year, a new group of first-time authors...",
            image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
            likes: 232,
            comments: 44
        }
    ];

    const videos = [
        {
            id: 1,
            title: "Author Interview",
            thumbnail: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae?w=300&h=200&fit=crop",
            duration: "12:45"
        },
        {
            id: 2,
            title: "Behind the Scenes",
            thumbnail: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae?w=300&h=200&fit=crop",
            duration: "8:32"
        }
    ];

    const renderStars = (rating: number) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <span
                        key={i}
                        className={`text-sm ${i < fullStars
                            ? 'text-yellow-500'
                            : i === fullStars && hasHalfStar
                                ? 'text-yellow-500'
                                : 'text-muted'
                            }`}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-background min-h-screen">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Author Info */}
                <div className="lg:col-span-1">
                    <div className="bg-card/80 backdrop-blur-md rounded-xl shadow-lg p-6 sticky top-8 border border-border hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                        <div className="relative w-full max-w-xs mx-auto aspect-square rounded-xl mb-6 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                            <Image
                                src={author.photo}
                                alt={author.name}
                                fill
                                className="object-cover"
                            />
                        </div>

                        <button className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg mb-6">
                            Follow Author
                        </button>

                        <div className="text-center mb-6">
                            <h2 className="text-lg font-semibold text-foreground mb-2">{author.name}'s Followers ({author.followers})</h2>
                            <div className="flex flex-wrap justify-center gap-1 mb-4">
                                {author.followerAvatars.slice(0, 12).map((avatar, index) => (
                                    <div key={index} className="relative w-8 h-8 rounded-full overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110">
                                        <Image
                                            src={avatar}
                                            alt="Follower"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                            <button className="text-primary text-sm hover:underline transition-colors duration-300">More followers</button>
                        </div>

                        {/* Videos Section */}
                        <div className="mb-6">
                            <h3 className="font-semibold text-foreground mb-3">Videos</h3>
                            <div className="space-y-3">
                                {videos.map((video) => (
                                    <div key={video.id} className="relative group cursor-pointer h-24 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                                        <Image
                                            src={video.thumbnail}
                                            alt={video.title}
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/40 transition-all duration-300">
                                            <Play className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                                        </div>
                                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
                                            {video.duration}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Author Header */}
                    <div>
                        <h1 className="text-3xl font-bold text-foreground mb-4">{author.name}</h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-6">
                            <div>
                                <h4 className="font-medium text-foreground">Nickname</h4>
                                <p className="text-muted-foreground">{author.nickname}</p>
                            </div>
                            <div>
                                <h4 className="font-medium text-foreground">Born</h4>
                                <p className="text-muted-foreground">{author.info.born}</p>
                            </div>
                            <div>
                                <h4 className="font-medium text-foreground">Website</h4>
                                <a href={author.info.website} className="text-primary hover:underline transition-colors duration-300">{author.info.website}</a>
                            </div>
                            <div>
                                <h4 className="font-medium text-foreground">Twitter</h4>
                                <p className="text-muted-foreground">{author.info.twitter}</p>
                            </div>
                            <div>
                                <h4 className="font-medium text-foreground">Published</h4>
                                <p className="text-muted-foreground">{author.info.published}</p>
                            </div>
                            <div>
                                <h4 className="font-medium text-foreground">Influences</h4>
                                <p className="text-muted-foreground">{author.info.influences}</p>
                            </div>
                        </div>
                    </div>

                    {/* About The Author */}
                    <div>
                        <h2 className="text-xl font-bold text-foreground mb-4">About The Author</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">{author.bio}</p>
                        <button className="text-primary hover:underline transition-colors duration-300">View More</button>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="border-b border-border">
                        <nav className="-mb-px flex space-x-8">
                            <button
                                onClick={() => setActiveTab('books')}
                                className={`py-2 px-1 border-b-2 font-medium text-sm transition-all duration-300 ${activeTab === 'books'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                                    }`}
                            >
                                Books
                            </button>
                            <button
                                onClick={() => setActiveTab('news')}
                                className={`py-2 px-1 border-b-2 font-medium text-sm transition-all duration-300 ${activeTab === 'news'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                                    }`}
                            >
                                Related News
                            </button>
                        </nav>
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'books' && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-foreground">{author.name}'s books</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {books.map((book) => (
                                    <div key={book.id} className="bg-card/80 backdrop-blur-md rounded-xl p-4 shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                                        <div className="flex space-x-4">
                                            <div className="relative w-20 h-28 rounded-lg overflow-hidden flex-shrink-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                                                <Image
                                                    src={book.cover}
                                                    alt={book.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-medium text-foreground mb-1 hover:text-primary transition-colors duration-300">{book.title}</h3>
                                                <p className="text-sm text-muted-foreground mb-2">{book.author}</p>

                                                <div className="flex items-center mb-3">
                                                    {renderStars(book.rating)}
                                                    <span className="text-sm text-muted-foreground ml-2">{book.rating}/5</span>
                                                </div>

                                                <div className="flex flex-wrap gap-1 mb-3">
                                                    {book.genres.map((genre) => (
                                                        <span
                                                            key={genre}
                                                            className="px-2 py-1 bg-muted/50 text-xs rounded-md text-muted-foreground hover:scale-105 transition-transform duration-200"
                                                        >
                                                            {genre}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex space-x-2">
                                                    <button className="bg-primary text-primary-foreground px-3 py-1 text-xs rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-md">
                                                        Read More
                                                    </button>
                                                    <button className="bg-secondary text-secondary-foreground px-3 py-1 text-xs rounded-lg hover:bg-secondary/80 transition-all duration-300 hover:scale-105 hover:shadow-md">
                                                        Want To Read
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="text-center mt-6">
                                <button className="text-primary hover:underline transition-colors duration-300">More books by {author.name}...</button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'news' && (
                        <div>
                            <h2 className="text-xl font-bold text-foreground mb-6">Related News</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {news.map((article) => (
                                    <div key={article.id} className="bg-card/80 backdrop-blur-md rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                                        <div className="relative w-full h-48">
                                            <Image
                                                src={article.image}
                                                alt={article.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-semibold text-foreground mb-2 hover:text-primary transition-colors duration-300">{article.title}</h3>
                                            <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{article.excerpt}</p>

                                            <div className="flex items-center justify-between">
                                                <button className="bg-primary text-primary-foreground px-4 py-2 text-sm rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-md">
                                                    Read More
                                                </button>
                                                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                                    <span className="hover:scale-110 transition-transform duration-200 cursor-pointer">👍 {article.likes}</span>
                                                    <span className="hover:scale-110 transition-transform duration-200 cursor-pointer">💬 {article.comments}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="text-center mt-6">
                                <button className="text-primary hover:underline transition-colors duration-300">More News ...</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
