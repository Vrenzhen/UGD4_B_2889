'use client';

import React, { useState, useEffect } from 'react';
import Gameboard from '../components/Gameboard';
import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaBolt, FaGem, FaCrown, FaBomb } from 'react-icons/fa';
import { MdTimer, MdTouchApp } from 'react-icons/md';
import { IoCheckmarkDoneCircleSharp } from 'react-icons/io5';

const ALL_ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon, color: '#eab308' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaStar, color: '#f97316' },
  { icon: FaBolt, color: '#3b82f6' },
  { icon: FaGem, color: '#8b5cf6' },
  { icon: FaCrown, color: '#eab308' },
  { icon: FaBomb, color: '#9ca3af' },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function Home() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [difficulty, setDifficulty] = useState(4);
  const [time, setTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const createCards = (numPairs) => {
    const selectedIcons = ALL_ICONS.slice(0, numPairs);
    
    const paired = selectedIcons.flatMap((item, index) => [
      { id: index * 2, icon: item.icon, color: item.color, pairId: index },
      { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
    ]);
    return shuffleArray(paired);
  };

  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  useEffect(() => {
    if (matchedCards.length > 0 && matchedCards.length === difficulty * 2) {
      setIsTimerRunning(false);
    }
  }, [matchedCards, difficulty]);

  useEffect(() => {
    setCards(createCards(difficulty));
  }, []);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      setMoves(prev => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (!isTimerRunning && moves === 0 && matchedCards.length === 0) {
      setIsTimerRunning(true);
    }

    if (flippedCards.length < 2 && !flippedCards.includes(id) && !matchedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = (newDifficulty = difficulty) => {
    setDifficulty(newDifficulty);
    setCards(createCards(newDifficulty));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
    setIsTimerRunning(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1e1b4b] p-4 font-sans text-white">
      <h1 className="text-4xl font-bold mb-6 text-yellow-400 drop-shadow-lg flex items-center gap-3 animate-float">
        <GiCardJoker className="text-5xl" />
        Memory Card
      </h1>

      <div className="flex gap-3 mb-6">
        <button 
          onClick={() => resetGame(4)}
          className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 transform hover:scale-105 ${
            difficulty === 4 ? 'bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.5)]' : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          ● Easy (4)
        </button>
        <button 
          onClick={() => resetGame(6)}
          className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 transform hover:scale-105 ${
            difficulty === 6 ? 'bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.5)]' : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          ● Medium (6)
        </button>
        <button 
          onClick={() => resetGame(8)}
          className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 transform hover:scale-105 ${
            difficulty === 8 ? 'bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.5)]' : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          ● Hard (8)
        </button>
      </div>

      <div className="flex gap-4 mb-6 text-center">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 px-6 shadow-lg">
          <p className="text-xs text-gray-400 font-semibold mb-1 flex items-center justify-center gap-1"><MdTimer /> WAKTU</p>
          <p className="text-xl font-bold">{formatTime(time)}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 px-6 shadow-lg">
          <p className="text-xs text-gray-400 font-semibold mb-1 flex items-center justify-center gap-1"><MdTouchApp /> PERCOBAAN</p>
          <p className="text-xl font-bold">{moves}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 px-6 shadow-lg">
          <p className="text-xs text-gray-400 font-semibold mb-1 flex items-center justify-center gap-1"><IoCheckmarkDoneCircleSharp /> DITEMUKAN</p>
          <p className="text-xl font-bold">{matchedCards.length / 2}/{difficulty}</p>
        </div>
      </div>

      <button 
        onClick={() => resetGame(difficulty)}
        className="mb-6 px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2"
      >
        ↻ Acak Ulang
      </button>

      {matchedCards.length === difficulty * 2 && (
        <div className="mb-6 bg-green-900/50 border border-green-500 text-green-300 px-6 py-3 rounded-lg flex items-center gap-2 animate-bounce">
          🎉 Selamat! Selesai dalam waktu {formatTime(time)} dengan {moves} percobaan!
        </div>
      )}

      <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-white/10">
        <Gameboard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />
      </div>
    </div>
  );
}