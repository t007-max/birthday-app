
import React, { useState, useEffect, useRef } from 'react';
import { Input } from './Components/ui/input';
import { Button } from './Components/ui/button';
import { motion } from 'framer-motion';

const birthday = new Date('2003-08-05T00:00:00');

const getNextBirthday = () => {
  const now = new Date();
  const next = new Date(now.getFullYear(), birthday.getMonth(), birthday.getDate());
  if (next < now) next.setFullYear(now.getFullYear() + 1);
  return next;
};

const getCountdown = () => {
  const now = new Date();
  const next = getNextBirthday();
  const diff = next - now;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

export default function App() {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [countdown, setCountdown] = useState(getCountdown());
  const audioRef = useRef(null);

  useEffect(() => {
    if (step === 3) {
      const interval = setInterval(() => {
        setCountdown(getCountdown());
      }, 1000);

      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }

      return () => clearInterval(interval);
    }
  }, [step]);

  const handleLogin = () => {
    if (username === 'Anshika' && password === '05082003') {
      setStep(3);
    } else {
      alert('Invalid credentials!');
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          step === 1
            ? "url('https://source.unsplash.com/1600x900/?summer')"
            : step === 3
            ? "url('https://source.unsplash.com/1600x900/?birthday,celebration')"
            : '',
      }}
    >
      <audio ref={audioRef} loop>
        <source src="https://www.fesliyanstudios.com/play-mp3/387" type="audio/mpeg" />
      </audio>

      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white bg-opacity-70 p-8 rounded-2xl shadow-xl text-center"
        >
          <h1 className="text-3xl font-bold mb-4">🌞 Welcome to Summer Vibes</h1>
          <Button onClick={() => setStep(2)}>Login</Button>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white bg-opacity-80 p-8 rounded-2xl shadow-xl text-center"
        >
          <h2 className="text-2xl font-semibold mb-4">🔐 Login</h2>
          <Input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mb-2"
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-4"
          />
          <Button onClick={handleLogin}>Enter</Button>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="bg-white bg-opacity-80 p-8 rounded-2xl shadow-xl text-center"
        >
          <h2 className="text-3xl font-bold mb-4">🎉 Birthday Countdown</h2>
          <p className="text-xl">Time left until Anshika's birthday:</p>
          <div className="text-2xl font-mono mt-4">
            {countdown.days}d {countdown.hours}h {countdown.minutes}m {countdown.seconds}s
          </div>
        </motion.div>
      )}
    </div>
  );
}
