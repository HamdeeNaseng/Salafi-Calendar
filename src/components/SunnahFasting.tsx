import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { sunnahFasting } from '@/lib/islamicDates';
import { Moon, Calendar, Sparkles } from 'lucide-react';

export function SunnahFasting() {
  const items = [
    {
      icon: Calendar,
      title: 'วันจันทร์และพฤหัสบดี',
      description: sunnahFasting.monday + ' และ ' + sunnahFasting.thursday,
    },
    {
      icon: Moon,
      title: 'อัยยามุลบีฎ',
      description: sunnahFasting.whiteDays + ' - เป็นการถือศีลอดที่ท่านนบี ﷺ เคยปฏิบัติ',
    },
    {
      icon: Sparkles,
      title: 'ถือศีลอด 6 วันเชาวาล',
      description: sunnahFasting.shawwal + ' หลังจากอีดิลฟิฏรี จะได้ผลบุญเหมือนถือศีลอดทั้งปี',
    },
  ];

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 sm:mb-4">
            การถือศีลอดซุนนะฮ์
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
            การถือศีลอดที่ท่านนบีมุฮัมมัด ﷺ เคยปฏิบัติเป็นประจำ
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card 
                key={index}
                className="text-center shadow-card hover:shadow-elevated transition-all duration-300 active:scale-[0.98] sm:hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <CardHeader className="p-4 sm:p-6">
                  <div className="mx-auto p-3 sm:p-4 rounded-full bg-primary/10 mb-3 sm:mb-4">
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0">
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
