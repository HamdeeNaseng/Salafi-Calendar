"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Moon, Star, Sparkles } from 'lucide-react';
import { getHijriDate, hijriMonths } from '@/lib/islamicDates';
import { cn } from '@/lib/utils';

interface CountdownEvent {
  id: string;
  nameArabic: string;
  nameThai: string;
  hijriMonth: number;
  hijriDay: number;
  icon: typeof Moon;
  gradient: string;
}

const countdownEvents: CountdownEvent[] = [
  {
    id: 'ramadan',
    nameArabic: 'رمضان المبارك',
    nameThai: 'รอมฎอน',
    hijriMonth: 9,
    hijriDay: 1,
    icon: Moon,
    gradient: 'from-primary to-islamic-green-light',
  },
  {
    id: 'eid-fitr',
    nameArabic: 'عيد الفطر',
    nameThai: 'อีดิลฟิฏรี',
    hijriMonth: 10,
    hijriDay: 1,
    icon: Star,
    gradient: 'from-islamic-gold to-yellow-500',
  },
  {
    id: 'eid-adha',
    nameArabic: 'عيد الأضحى',
    nameThai: 'อีดิลอัฎฮา',
    hijriMonth: 12,
    hijriDay: 10,
    icon: Sparkles,
    gradient: 'from-islamic-gold to-amber-600',
  },
];

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateDaysUntil(targetMonth: number, targetDay: number): number {
  const current = getHijriDate();
  
  // Calculate current day of year
  let currentDayOfYear = 0;
  for (let m = 1; m < current.month; m++) {
    currentDayOfYear += m % 2 === 1 ? 30 : 29;
  }
  currentDayOfYear += current.day;
  
  // Calculate target day of year
  let targetDayOfYear = 0;
  for (let m = 1; m < targetMonth; m++) {
    targetDayOfYear += m % 2 === 1 ? 30 : 29;
  }
  targetDayOfYear += targetDay;
  
  // If target is before current, add a full year
  if (targetDayOfYear <= currentDayOfYear) {
    targetDayOfYear += 354; // Approximate Hijri year
  }
  
  return targetDayOfYear - currentDayOfYear;
}

function CountdownTimer({ event }: { event: CountdownEvent }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const calculateTimeLeft = () => {
      const daysUntil = calculateDaysUntil(event.hijriMonth, event.hijriDay);
      const now = new Date();
      const todayProgress = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      const secondsInDay = 24 * 60 * 60;
      const remainingSecondsToday = secondsInDay - todayProgress;
      
      const totalSeconds = (daysUntil - 1) * secondsInDay + remainingSecondsToday;
      
      return {
        days: Math.floor(totalSeconds / (60 * 60 * 24)),
        hours: Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60)),
        minutes: Math.floor((totalSeconds % (60 * 60)) / 60),
        seconds: totalSeconds % 60,
      };
    };

    setTimeLeft(calculateTimeLeft());
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [event]);

  const Icon = event.icon;
  const monthName = hijriMonths[event.hijriMonth - 1];

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="text-center">
      <div className="relative">
        <div className={cn(
          "text-2xl sm:text-3xl md:text-5xl font-bold bg-gradient-to-br",
          event.gradient,
          "bg-clip-text text-transparent tabular-nums"
        )}>
          {mounted ? String(value).padStart(2, '0') : '--'}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
      </div>
      <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground mt-0.5 sm:mt-1">{label}</p>
    </div>
  );

  return (
    <Card className="overflow-hidden shadow-elevated hover:shadow-card transition-all duration-300 group">
      {/* Gradient header */}
      <div className={cn("h-1.5 sm:h-2 bg-gradient-to-r", event.gradient)} />
      
      <CardContent className="p-4 sm:p-6 md:p-8">
        <div className="flex flex-col items-center">
          {/* Icon */}
          <div className={cn(
            "p-3 sm:p-4 rounded-full bg-gradient-to-br mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300",
            event.gradient
          )}>
            <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground" />
          </div>

          {/* Event name */}
          <h3 className="font-arabic text-xl sm:text-2xl md:text-3xl text-islamic-gold mb-0.5 sm:mb-1">
            {event.nameArabic}
          </h3>
          <p className="text-base sm:text-lg font-semibold text-foreground mb-0.5 sm:mb-1">
            {event.nameThai}
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
            {event.hijriDay} {monthName.thai}
          </p>

          {/* Countdown */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-6 w-full max-w-xs">
            <TimeUnit value={timeLeft.days} label="วัน" />
            <div className="flex items-start justify-center pt-2 sm:pt-3">
              <span className={cn("text-xl sm:text-2xl md:text-4xl font-bold bg-gradient-to-br bg-clip-text text-transparent", event.gradient)}>:</span>
            </div>
            <TimeUnit value={timeLeft.hours} label="ชม." />
            <TimeUnit value={timeLeft.minutes} label="นาที" />
          </div>

          {/* Seconds pulse */}
          <div className="mt-3 sm:mt-4 flex items-center gap-1.5 sm:gap-2">
            <div className={cn(
              "w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-pulse bg-gradient-to-r",
              event.gradient
            )} />
            <span className="text-xs sm:text-sm text-muted-foreground">
              {mounted ? timeLeft.seconds : '--'} วินาที
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function CountdownSection() {
  return (
    <section className="py-10 sm:py-12 md:py-16 bg-muted/30 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 islamic-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 sm:mb-4">
            นับถอยหลังวันสำคัญ
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            เตรียมตัวให้พร้อมสำหรับวันสำคัญที่กำลังจะมาถึง
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto">
          {countdownEvents.map((event, index) => (
            <div 
              key={event.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CountdownTimer event={event} />
            </div>
          ))}
        </div>

        {/* Decorative elements - Hidden on mobile */}
        <div className="hidden sm:block absolute top-10 left-10 text-islamic-gold/10">
          <Star className="h-16 md:h-20 w-16 md:w-20" fill="currentColor" />
        </div>
        <div className="hidden sm:block absolute bottom-10 right-10 text-islamic-gold/10">
          <Moon className="h-20 md:h-24 w-20 md:w-24" />
        </div>
      </div>
    </section>
  );
}
