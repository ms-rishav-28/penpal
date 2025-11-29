"use client";

import { useState } from 'react';
import { Users, Plus, BookOpen, Calendar, MessageCircle, Lock, Globe, Search } from 'lucide-react';

const mockClubs = [
    {
        id: '1',
        name: 'Sci-Fi Enthusiasts',
        description: 'Exploring the cosmos one book at a time',
        members: 234,
        currentBook: 'Dune by Frank Herbert',
        coverUrl: 'https://covers.openlibrary.org/b/id/8228691-L.jpg',
        privacy: 'public',
        nextMeeting: '2024-11-20',
        progress: 67
    },
    {
        id: '2',
        name: 'Mystery Book Club',
        description: 'Solving mysteries together',
        members: 156,
        currentBook: 'The Silent Patient by Alex Michaelides',
        coverUrl: 'https://covers.openlibrary.org/b/id/8904777-L.jpg',
        privacy: 'private',
        nextMeeting: '2024-11-18',
        progress: 45
    },
    {
        id: '3',
        name: 'Classic Literature Society',
        description: 'Rediscovering timeless masterpieces',
        members: 89,
        currentBook: 'Pride and Prejudice by Jane Austen',
        coverUrl: 'https://covers.openlibrary.org/b/id/8225768-L.jpg',
        privacy: 'public',
        nextMeeting: '2024-11-25',
        progress: 80
    }
];

export default function BookClubsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);

    return (
        <div className="min-h-screen bg-background py-8">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-display font-bold text-foreground mb-2">
                            📖 Book Clubs
                        </h1>
                        <p className="text-muted-foreground">
                            Join communities and read together
                        </p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                        <Plus className="w-5 h-5" />
                        Create Club
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-8">
                    <div className="relative max-w-2xl">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search book clubs..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-input bg-card text-foreground focus:ring-2 focus:ring-ring focus:border-transparent shadow-sm"
                        />
                    </div>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-card/80 backdrop-blur-xl rounded-xl p-4 border border-border/50">
                        <div className="text-2xl font-bold text-primary">12</div>
                        <div className="text-sm text-muted-foreground">Your Clubs</div>
                    </div>
                    <div className="bg-card/80 backdrop-blur-xl rounded-xl p-4 border border-border/50">
                        <div className="text-2xl font-bold text-chart-2">5</div>
                        <div className="text-sm text-muted-foreground">Active Discussions</div>
                    </div>
                    <div className="bg-card/80 backdrop-blur-xl rounded-xl p-4 border border-border/50">
                        <div className="text-2xl font-bold text-chart-3">3</div>
                        <div className="text-sm text-muted-foreground">Upcoming Meetings</div>
                    </div>
                    <div className="bg-card/80 backdrop-blur-xl rounded-xl p-4 border border-border/50">
                        <div className="text-2xl font-bold text-chart-4">847</div>
                        <div className="text-sm text-muted-foreground">Total Members</div>
                    </div>
                </div>

                {/* Club Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockClubs.map((club) => (
                        <div
                            key={club.id}
                            className="bg-card/80 backdrop-blur-xl rounded-2xl shadow-xl border border-border/50 overflow-hidden hover:shadow-2xl transition-all hover:scale-105"
                        >
                            {/* Club Header */}
                            <div className="p-6 border-b border-border">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-foreground">
                                        {club.name}
                                    </h3>
                                    <div className="flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                                        {club.privacy === 'public' ? (
                                            <><Globe className="w-3 h-3" /> Public</>
                                        ) : (
                                            <><Lock className="w-3 h-3" /> Private</>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">
                                    {club.description}
                                </p>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Users className="w-4 h-4" />
                                    <span>{club.members} members</span>
                                </div>
                            </div>

                            {/* Current Book */}
                            <div className="p-6 bg-muted/50">
                                <div className="flex gap-4">
                                    <img
                                        src={club.coverUrl}
                                        alt={club.currentBook}
                                        className="w-16 h-24 object-cover rounded-lg shadow-md"
                                        onError={(e) => {
                                            e.currentTarget.src = 'https://via.placeholder.com/128x192?text=No+Cover';
                                        }}
                                    />
                                    <div className="flex-1">
                                        <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                                            <BookOpen className="w-3 h-3" />
                                            Currently Reading
                                        </div>
                                        <h4 className="font-semibold text-foreground text-sm mb-2">
                                            {club.currentBook}
                                        </h4>
                                        <div className="space-y-2">
                                            <div className="w-full bg-muted rounded-full h-2">
                                                <div
                                                    className="bg-primary h-2 rounded-full transition-all"
                                                    style={{ width: `${club.progress}%` }}
                                                />
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {club.progress}% complete
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="p-6 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Calendar className="w-4 h-4" />
                                    <span>Next: {new Date(club.nextMeeting).toLocaleDateString()}</span>
                                </div>
                                <button className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80">
                                    <MessageCircle className="w-4 h-4" />
                                    Join Discussion
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Create Club Modal */}
                {showCreateModal && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-card rounded-3xl shadow-2xl max-w-2xl w-full p-8 border border-border">
                            <h2 className="text-2xl font-bold text-foreground mb-6">
                                Create New Book Club
                            </h2>
                            <form className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        Club Name
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:ring-2 focus:ring-ring"
                                        placeholder="Enter club name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:ring-2 focus:ring-ring"
                                        rows={3}
                                        placeholder="What's your club about?"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        Privacy
                                    </label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:ring-2 focus:ring-ring">
                                        <option value="public">Public - Anyone can join</option>
                                        <option value="private">Private - Invite only</option>
                                    </select>
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowCreateModal(false)}
                                        className="flex-1 px-6 py-3 border-2 border-border text-muted-foreground rounded-xl font-semibold hover:bg-muted transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold shadow-lg"
                                    >
                                        Create Club
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
