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
    <div className="flex flex-row items-baseline justify-center gap-4 text-center">
      <div className="flex flex-col">
        <span className="text-3xl font-bold tabular-nums text-foreground">{mounted ? timeLeft.days : '--'}</span>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">วัน</span>
      </div>
      <span className="text-3xl font-bold text-muted-foreground/30 self-start">:</span>
      <div className="flex flex-col">
        <span className="text-3xl font-bold tabular-nums text-foreground">{mounted ? timeLeft.hours : '--'}</span>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">ชม.</span>
      </div>
      <span className="text-3xl font-bold text-muted-foreground/30 self-start">:</span>
      <div className="flex flex-col">
        <span className="text-3xl font-bold tabular-nums text-foreground">{mounted ? timeLeft.minutes : '--'}</span>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">นาที</span>
      </div>
      <span className="text-3xl font-bold text-muted-foreground/30 self-start">:</span>
      <div className="flex flex-col">
        <span className="text-3xl font-bold tabular-nums text-foreground">{mounted ? timeLeft.seconds : '--'}</span>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">วินาที</span>
      </div>
    </div>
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
              <Card className="rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-300 bg-card overflow-hidden h-full">
                <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <h3 className="font-arabic text-3xl font-bold text-islamic-gold">
                    {event.nameArabic}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-lg font-medium text-foreground">
                      {event.nameThai}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {event.hijriDay} {hijriMonths[event.hijriMonth - 1].thai}
                    </p>
                  </div>
                  
                  <div className="w-full pt-4 border-t border-border/50">
                    <CountdownTimer event={event} />
                  </div>
                </CardContent>
              </Card>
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
