import { islamicEvents, getHijriDate, hijriMonths } from '@/lib/islamicDates';
import { EventCard } from './EventCard';

export function Roadmap() {
  const hijriDate = getHijriDate();
  
  // Group events by month
  const eventsByMonth = hijriMonths.map(month => ({
    ...month,
    events: islamicEvents.filter(event => event.hijriMonth === month.id),
  })).filter(month => month.events.length > 0);

  // Reorder to start from current month
  const currentMonthIndex = eventsByMonth.findIndex(m => m.id >= hijriDate.month);
  const orderedMonths = [
    ...eventsByMonth.slice(currentMonthIndex),
    ...eventsByMonth.slice(0, currentMonthIndex),
  ];

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 sm:mb-4">
            Roadmap วันสำคัญประจำปี
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
            วันสำคัญในศาสนาอิสลามตามแนวทางซะลาฟีย์ ครอบคลุมวันอีด วันถือศีลอด 
            และวันพิเศษต่างๆ ตลอดทั้งปีฮิจเราะห์ศักราช
          </p>
        </div>

        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          {orderedMonths.map((month, monthIndex) => (
            <div key={month.id} className="relative">
              {/* Month Header */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
                <div className="flex items-center gap-2 sm:gap-3 bg-primary text-primary-foreground px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-card">
                  <span className="font-arabic text-sm sm:text-lg">{month.arabic}</span>
                  <span className="text-xs sm:text-sm opacity-90">|</span>
                  <span className="font-medium text-xs sm:text-base">{month.thai}</span>
                </div>
                {month.id === hijriDate.month && (
                  <span className="text-xs sm:text-sm bg-islamic-gold text-primary px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium">
                    เดือนปัจจุบัน
                  </span>
                )}
                <div className="hidden sm:block flex-1 h-px bg-border" />
              </div>

              {/* Events Grid */}
              <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {month.events.map((event, eventIndex) => (
                  <EventCard 
                    key={event.id} 
                    event={event} 
                    index={monthIndex * 3 + eventIndex}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
