import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
}

export default function Countdown({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isOver: false
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const cards = [
    { label: 'Días', value: timeLeft.days },
    { label: 'Horas', value: timeLeft.hours },
    { label: 'Minutos', value: timeLeft.minutes },
    { label: 'Segundos', value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-2 px-1 w-full max-w-sm mx-auto">
      {cards.map((card, i) => (
        <div
          id={`countdown-card-${card.label.toLowerCase()}`}
          key={i}
          className="flex-1 min-w-[62px] sm:min-w-[72px] aspect-square bg-brand-warm-white/95 rounded-xl flex flex-col justify-center items-center border border-brand-gold/25 shadow-sm relative overflow-hidden transition-all hover:border-brand-sage/40"
        >
          <span className="text-xl sm:text-2xl md:text-3xl font-serif text-brand-forest font-bold tracking-tight">
            {String(card.value).padStart(2, '0')}
          </span>
          <span className="text-[8px] sm:text-[9px] md:text-[10px] font-sans font-semibold uppercase tracking-wider text-brand-text-muted mt-1 select-none">
            {card.label}
          </span>
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-sage/60" />
        </div>
      ))}
    </div>
  );
}
