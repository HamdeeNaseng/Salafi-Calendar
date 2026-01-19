import { IslamicEvent, getHijriMonthName } from '@/lib/islamicDates';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Moon, Star, Sparkles, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EventCardProps {
  event: IslamicEvent;
  index: number;
}

const typeConfig = {
  eid: {
    icon: Star,
    badgeClass: 'bg-islamic-gold text-primary hover:bg-islamic-gold',
    label: 'วันอีด',
  },
  fasting: {
    icon: Moon,
    badgeClass: 'bg-primary text-primary-foreground hover:bg-primary',
    label: 'ถือศีลอด',
  },
  special: {
    icon: Sparkles,
    badgeClass: 'bg-islamic-green-light text-primary-foreground hover:bg-islamic-green-light',
    label: 'วันพิเศษ',
  },
  sunnah: {
    icon: Calendar,
    badgeClass: 'bg-muted text-foreground hover:bg-muted',
    label: 'ซุนนะฮ์',
  },
};

const importanceStyles = {
  high: 'border-l-4 border-l-islamic-gold',
  medium: 'border-l-4 border-l-primary',
  low: 'border-l-4 border-l-muted-foreground',
};

export function EventCard({ event, index }: EventCardProps) {
  const config = typeConfig[event.type];
  const Icon = config.icon;
  const monthName = getHijriMonthName(event.hijriMonth);
  
  const dayDisplay = Array.isArray(event.hijriDay)
    ? `${event.hijriDay[0]}-${event.hijriDay[event.hijriDay.length - 1]}`
    : event.hijriDay;

  return (
    <Card 
      className={cn(
        "shadow-card hover:shadow-elevated transition-all duration-300 active:scale-[0.98] sm:hover:-translate-y-1 animate-slide-up",
        importanceStyles[event.importance]
      )}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <CardHeader className="p-3 sm:p-4 md:p-6 pb-2 sm:pb-3">
        <div className="flex items-start justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-full bg-muted shrink-0">
              <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-islamic-gold" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-base sm:text-lg font-semibold leading-tight">
                {event.nameThai}
              </CardTitle>
              <p className="font-arabic text-lg sm:text-xl text-islamic-gold mt-0.5 sm:mt-1">
                {event.nameArabic}
              </p>
            </div>
          </div>
          <Badge className={cn("shrink-0 text-[10px] sm:text-xs px-1.5 sm:px-2.5", config.badgeClass)}>
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-3 sm:p-4 md:p-6 pt-0">
        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
          {event.description}
        </p>
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm bg-muted/50 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2">
          <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-primary shrink-0" />
          <span className="font-medium">
            {dayDisplay} {monthName.thai}
          </span>
          <span className="text-muted-foreground hidden sm:inline">
            ({monthName.arabic})
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
