export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[image:var(--gradient-hero)] text-white pt-24 pb-16">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight animate-fade-in">
            ปฏิทินอิสลาม
          </h1>
          <div className="bg-card/95 backdrop-blur shadow-sm border border-border rounded-xl p-6 md:p-8 max-w-sm mx-auto transform hover:scale-[1.02] transition-transform duration-300">
            {/* Date content will go here (it's dynamic in the reference) */}
            <div className="text-center space-y-2">
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                วันที่ฮิจเราะห์ปัจจุบัน
              </span>
              <div className="font-arabic text-4xl text-primary font-bold">
                19
              </div>
              <div className="text-xl font-medium text-foreground">
                ชะอฺบาน
              </div>
              <div className="text-muted-foreground">
                1446
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
