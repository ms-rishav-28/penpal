"use client";

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Play, Pause, Square, Music, BookOpen, Clock } from 'lucide-react';
import { startSession, pauseSession, resumeSession, endSession, tick, setAmbientSound } from '@/store/slices/sessionSlice';
import type { RootState } from '@/store';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const AMBIENT_SOUNDS = [
    { id: 'none', name: 'None', icon: '🔇' },
    { id: 'rain', name: 'Rain', icon: '🌧️' },
    { id: 'cafe', name: 'Café', icon: '☕' },
    { id: 'nature', name: 'Nature', icon: '🌿' },
    { id: 'fireplace', name: 'Fireplace', icon: '🔥' },
    { id: 'ocean', name: 'Ocean', icon: '🌊' },
    { id: 'white-noise', name: 'White Noise', icon: '📻' }
];

const MOODS = [
    { id: 'focused', name: 'Focused', icon: '🎯' },
    { id: 'relaxed', name: 'Relaxed', icon: '😌' },
    { id: 'excited', name: 'Excited', icon: '🤩' },
    { id: 'curious', name: 'Curious', icon: '🤔' },
    { id: 'emotional', name: 'Emotional', icon: '🥺' },
    { id: 'analytical', name: 'Analytical', icon: '🧠' }
];

export default function ReadingTimerPage() {
    const dispatch = useDispatch();
    const { activeSession, isTimerRunning, elapsedSeconds } = useSelector((state: RootState) => state.session);

    const [selectedBook, setSelectedBook] = useState('');
    const [selectedMood, setSelectedMood] = useState('focused');
    const [pagesRead, setPagesRead] = useState(0);

    // Timer tick effect
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isTimerRunning) {
            interval = setInterval(() => {
                dispatch(tick());
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isTimerRunning, dispatch]);

    const formatTime = (seconds: number) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleStart = () => {
        if (!selectedBook) {
            alert('Please select a book first');
            return;
        }
        dispatch(startSession({
            bookId: selectedBook,
            mood: selectedMood,
            ambientSound: 'none'
        }));
    };

    const handlePause = () => {
        dispatch(pauseSession());
    };

    const handleResume = () => {
        dispatch(resumeSession());
    };

    const handleEnd = () => {
        dispatch(endSession({ pagesRead }));
        setPagesRead(0);
    };

    const handleSoundChange = (soundId: string) => {
        dispatch(setAmbientSound(soundId));
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="py-8">
                <div className="container mx-auto px-4 max-w-6xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-display font-bold text-foreground mb-2">
                            Reading Timer
                        </h1>
                        <p className="text-muted-foreground font-serif">
                            Track your reading sessions and build consistent habits
                        </p>
                    </div>

                    {/* Main Timer Card */}
                    <div className="bg-card rounded-3xl shadow-xl p-8 mb-8 border border-border">
                        {/* Timer Display */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-64 h-64 rounded-full bg-gradient-to-br from-primary to-chart-1 shadow-2xl mb-6">
                                <div className="text-7xl font-bold text-primary-foreground font-mono">
                                    {formatTime(elapsedSeconds)}
                                </div>
                            </div>

                            <div className="flex items-center justify-center gap-2 text-xl text-muted-foreground">
                                <Clock className="w-6 h-6" />
                                <span>{activeSession ? 'Session Active' : 'No Active Session'}</span>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-4 mb-8">
                            {!activeSession ? (
                                <button
                                    onClick={handleStart}
                                    className="flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                                >
                                    <Play className="w-6 h-6" />
                                    Start Reading
                                </button>
                            ) : (
                                <>
                                    {isTimerRunning ? (
                                        <button
                                            onClick={handlePause}
                                            className="flex items-center gap-2 px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                        >
                                            <Pause className="w-6 h-6" />
                                            Pause
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleResume}
                                            className="flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                        >
                                            <Play className="w-6 h-6" />
                                            Resume
                                        </button>
                                    )}

                                    <button
                                        onClick={handleEnd}
                                        className="flex items-center gap-2 px-8 py-4 bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                    >
                                        <Square className="w-6 h-6" />
                                        End Session
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Pages Read Input */}
                        {activeSession && (
                            <div className="max-w-md mx-auto">
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    Pages Read This Session
                                </label>
                                <input
                                    type="number"
                                    value={pagesRead}
                                    onChange={(e) => setPagesRead(parseInt(e.target.value) || 0)}
                                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none"
                                    placeholder="0"
                                    min="0"
                                />
                            </div>
                        )}
                    </div>

                    {/* Setup Section (when no active session) */}
                    {!activeSession && (
                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            {/* Book Selection */}
                            <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
                                <div className="flex items-center gap-2 mb-4">
                                    <BookOpen className="w-5 h-5 text-primary" />
                                    <h3 className="text-lg font-semibold text-foreground">
                                        Select Book
                                    </h3>
                                </div>
                                <select
                                    value={selectedBook}
                                    onChange={(e) => setSelectedBook(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none"
                                >
                                    <option value="">Choose a book...</option>
                                    <option value="book1">The Midnight Library</option>
                                    <option value="book2">Project Hail Mary</option>
                                    <option value="book3">Dune</option>
                                </select>
                            </div>

                            {/* Mood Selection */}
                            <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
                                <h3 className="text-lg font-semibold text-foreground mb-4">
                                    Reading Mood
                                </h3>
                                <div className="grid grid-cols-3 gap-2">
                                    {MOODS.map((mood) => (
                                        <button
                                            key={mood.id}
                                            onClick={() => setSelectedMood(mood.id)}
                                            className={`p-3 rounded-xl border-2 transition-all ${selectedMood === mood.id
                                                ? 'border-primary bg-primary/10'
                                                : 'border-border hover:border-input'
                                                }`}
                                        >
                                            <div className="text-2xl mb-1">{mood.icon}</div>
                                            <div className="text-xs font-medium text-muted-foreground">
                                                {mood.name}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Ambient Sounds */}
                    <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
                        <div className="flex items-center gap-2 mb-4">
                            <Music className="w-5 h-5 text-primary" />
                            <h3 className="text-lg font-semibold text-foreground">
                                Ambient Sounds
                            </h3>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                            {AMBIENT_SOUNDS.map((sound) => (
                                <button
                                    key={sound.id}
                                    onClick={() => handleSoundChange(sound.id)}
                                    disabled={!activeSession}
                                    className={`p-4 rounded-xl border-2 transition-all ${activeSession?.ambientSound === sound.id
                                        ? 'border-primary bg-primary/10'
                                        : 'border-border hover:border-input'
                                        } ${!activeSession ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <div className="text-3xl mb-2">{sound.icon}</div>
                                    <div className="text-sm font-medium text-muted-foreground">
                                        {sound.name}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
