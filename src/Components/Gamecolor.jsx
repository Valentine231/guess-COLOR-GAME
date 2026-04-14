import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Gamecolor = () => {
  const colors = ["red", "blue", "green", "yellow", "orange", "purple"];

  const [targetColor, setTargetColor] = useState("");
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  const WIN_SCORE = 5;

  const getRandomColor = () => {
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
  };

  useEffect(() => {
    setTargetColor(getRandomColor());
  }, []);

  const handleGuess = (color) => {
    if (score >= WIN_SCORE) return;

    if (color === targetColor) {
      const newScore = score + 1;
      setScore(newScore);

      if (newScore === WIN_SCORE) {
        setMessage("🏆 You Win!");
      } else {
        setMessage("✅ Correct!");
        setTargetColor(getRandomColor());
      }
    } else {
      setMessage("❌ Wrong! Try again");
    }
  };

  const resetGame = () => {
    setScore(0);
    setMessage("");
    setTargetColor(getRandomColor());
  };

  return (
    <div className="bg-gray-950 text-white flex items-center justify-center min-h-screen flex-col gap-6">
      
      <motion.h1 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="font-bold text-3xl"
      >
         Color Guess Game
      </motion.h1>

      <p>Score: {score}</p>

      {/* 🎯 Target */}
      {score < WIN_SCORE && (
        <motion.h2
          key={targetColor}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-xl"
        >
          Pick: <span className="uppercase">{targetColor}</span>
        </motion.h2>
      )}

      {/* 🎮 Buttons */}
      <div className="flex gap-3 flex-wrap justify-center">
        {colors.map((color) => (
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            key={color}
            onClick={() => handleGuess(color)}
            className="px-4 py-2 rounded text-white"
            style={{ backgroundColor: color }}
            disabled={score >= WIN_SCORE}
          >
            {color}
          </motion.button>
        ))}
      </div>

      {/* 🧠 Animated Message */}
      <AnimatePresence mode="wait">
        <motion.p
          key={message}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: message.includes("Win") ? 1.4 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="text-lg font-semibold"
        >
          {message}
        </motion.p>
      </AnimatePresence>

      {/* 🏆 Winner Animation */}
      {score >= WIN_SCORE && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="flex flex-col items-center gap-4"
        >
          <motion.h2
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6 }}
            className="text-3xl font-bold text-yellow-400"
          >
            🎉 WINNER 🎉
          </motion.h2>

          <motion.button
            onClick={resetGame}
            className="bg-white text-black px-4 py-2 rounded"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Play Again
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default Gamecolor;