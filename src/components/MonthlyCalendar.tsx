"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Moon, Star, Sparkles, Calendar } from 'lucide-react';
import { islamicEvents, hijriMonths, getHijriDate, IslamicEvent } from '@/lib/islamicDates';
import { cn } from '@/lib/utils';

const typeConfig = {
  eid: { icon: Star, color: 'bg-islamic-gold text-primary', label: 'วันอีด' },
  fasting: { icon: Moon, color: 'bg-primary text-primary-foreground', label: 'ถือศีลอด' },
  special: { icon: Sparkles, color: 'bg-islamic-green-light text-primary-foreground', label: 'วันพิเศษ' },
  sunnah: { icon: Calendar, color: 'bg-muted text-foreground', label: 'ซุนนะฮ์' },
};

export function MonthlyCalendar() {
  const currentHijri = getHijriDate();
  const [selectedMonth, setSelectedMonth] = useState(currentHijri.month);
  const [selectedYear, setSelectedYear] = useState(currentHijri.year);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const monthInfo = hijriMonths[selectedMonth - 1];
  const daysInMonth = selectedMonth % 2 === 1 ? 30 : 29;

  // Get events for selected month
  const monthEvents = useMemo(() => {
    return islamicEvents.filter(event => event.hijriMonth === selectedMonth);
  }, [selectedMonth]);

  // Check if a day has events
  const getEventsForDay = (day: number): IslamicEvent[] => {
    return monthEvents.filter(event => {
      if (Array.isArray(event.hijriDay)) {
        return event.hijriDay.includes(day);
      }
      return event.hijriDay === day;
    });
  };

  const handlePrevMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear(prev => prev - 1);
    } else {
      setSelectedMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear(prev => prev + 1);
    } else {
      setSelectedMonth(prev => prev + 1);
    }
  };

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    setDialogOpen(true);
  };

  const selectedDayEvents = selectedDay ? getEventsForDay(selectedDay) : [];

  // Check if it's a white day (Ayyamul Bid - 13, 14, 15)
  const isWhiteDay = (day: number) => [13, 14, 15].includes(day);

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 sm:mb-4">
            ปฏิทินรายเดือน
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
            คลิกที่วันเพื่อดูรายละเอียดและเหตุการณ์สำคัญ
          </p>
        </div>

        <Card className="max-w-4xl mx-auto shadow-sm border border-border rounded-xl overflow-hidden bg-card">
          <CardHeader className="bg-primary text-primary-foreground p-4 sm:p-6 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-50" />
            
            <div className="relative z-10 flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrevMonth}
                className="text-primary-foreground hover:bg-primary-foreground/20 h-8 w-8 sm:h-10 sm:w-10 rounded-full"
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
              
              <div className="flex flex-col items-center">
                <CardTitle className="text-2xl sm:text-3xl md:text-4xl font-bold font-arabic text-islamic-gold mb-1">
                  {monthInfo.arabic}
                </CardTitle>
                <p className="text-primary-foreground/90 text-sm sm:text-base font-medium">
                  {monthInfo.thai} {selectedYear} ฮ.ศ.
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleNextMonth}
                className="text-primary-foreground hover:bg-primary-foreground/20 h-8 w-8 sm:h-10 sm:w-10 rounded-full"
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-2 sm:p-4 md:p-6">
            {/* Day headers */}
            <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1 sm:mb-2">
              {['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map((day, index) => (
                <div
                  key={day}
                  className={cn(
                    "text-center text-[10px] sm:text-xs md:text-sm font-medium py-1 sm:py-2",
                    index === 5 && "text-islamic-gold" // Friday
                  )}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const dayEvents = getEventsForDay(day);
                const hasEvents = dayEvents.length > 0;
                const isToday = 
                  day === currentHijri.day && 
                  selectedMonth === currentHijri.month && 
                  selectedYear === currentHijri.year;
                const hasEid = dayEvents.some(e => e.type === 'eid');
                const hasFasting = dayEvents.some(e => e.type === 'fasting' || e.type === 'sunnah');
                const whiteDay = isWhiteDay(day);

                return (
                  <button
                    key={day}
                    onClick={() => handleDayClick(day)}
                    className={cn(
                      "relative aspect-square flex flex-col items-center justify-center rounded-md sm:rounded-lg transition-all duration-200",
                      "hover:bg-muted active:scale-95 sm:hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary",
                      isToday && "ring-2 ring-islamic-gold bg-islamic-gold/10",
                      hasEid && "bg-islamic-gold/20",
                      hasFasting && !hasEid && "bg-primary/10",
                      whiteDay && !hasEvents && "bg-muted/50"
                    )}
                  >
                    <span className={cn(
                      "text-sm sm:text-base md:text-lg font-medium",
                      isToday && "text-islamic-gold font-bold",
                      hasEid && "text-islamic-gold"
                    )}>
                      {day}
                    </span>
                    
                    {/* Event indicators */}
                    {hasEvents && (
                      <div className="flex gap-0.5 mt-0.5 sm:mt-1">
                        {dayEvents.slice(0, 3).map((event, idx) => (
                          <span
                            key={idx}
                            className={cn(
                              "w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full",
                              event.type === 'eid' && "bg-islamic-gold",
                              event.type === 'fasting' && "bg-primary",
                              event.type === 'special' && "bg-islamic-green-light",
                              event.type === 'sunnah' && "bg-muted-foreground"
                            )}
                          />
                        ))}
                      </div>
                    )}

                    {/* White day indicator */}
                    {whiteDay && !hasEvents && (
                      <Moon className="h-2 w-2 sm:h-3 sm:w-3 text-muted-foreground mt-0.5 sm:mt-1" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-border">
              <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">สัญลักษณ์:</p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-islamic-gold" />
                  <span className="text-xs sm:text-sm">วันอีด</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-primary" />
                  <span className="text-xs sm:text-sm">ถือศีลอด</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-islamic-green-light" />
                  <span className="text-xs sm:text-sm">วันพิเศษ</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Moon className="h-2 w-2 sm:h-3 sm:w-3 text-muted-foreground" />
                  <span className="text-xs sm:text-sm">อัยยามุลบีฎ</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Day Detail Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md mx-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 sm:gap-3">
                <span className="text-2xl sm:text-3xl font-bold text-primary">{selectedDay}</span>
                <div>
                  <span className="font-arabic text-lg sm:text-xl text-islamic-gold">{monthInfo.arabic}</span>
                  <p className="text-xs sm:text-sm text-muted-foreground">{monthInfo.thai} {selectedYear} ฮ.ศ.</p>
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-3 sm:space-y-4 mt-3 sm:mt-4">
              {selectedDayEvents.length > 0 ? (
                selectedDayEvents.map((event) => {
                  const config = typeConfig[event.type];
                  const Icon = config.icon;
                  return (
                    <div key={event.id} className="p-3 sm:p-4 rounded-lg bg-muted/50">
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className={cn("p-1.5 sm:p-2 rounded-full shrink-0", config.color)}>
                          <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm sm:text-base">{event.nameThai}</h4>
                          <p className="font-arabic text-islamic-gold text-sm sm:text-base">{event.nameArabic}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">{event.description}</p>
                          <Badge className={cn("mt-2 text-xs", config.color)}>{config.label}</Badge>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-6 sm:py-8">
                  {selectedDay && isWhiteDay(selectedDay) ? (
                    <>
                      <Moon className="h-10 w-10 sm:h-12 sm:w-12 text-islamic-gold mx-auto mb-3 sm:mb-4" />
                      <h4 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">อัยยามุลบีฎ (วันขาว)</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground px-4">
                        เป็นซุนนะฮ์ให้ถือศีลอดวันที่ 13, 14, 15 ของทุกเดือนฮิจเราะห์
                      </p>
                    </>
                  ) : (
                    <>
                      <Calendar className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-3 sm:mb-4" />
                      <p className="text-muted-foreground text-sm">ไม่มีเหตุการณ์พิเศษในวันนี้</p>
                    </>
                  )}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
