import { Moon, Star } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Star className="h-4 w-4 sm:h-5 sm:w-5 text-islamic-gold" fill="currentColor" />
            <Moon className="h-5 w-5 sm:h-6 sm:w-6 text-islamic-gold" />
            <Star className="h-4 w-4 sm:h-5 sm:w-5 text-islamic-gold" fill="currentColor" />
          </div>
          
          <p className="font-arabic text-xl sm:text-2xl text-islamic-gold mb-3 sm:mb-4">
            سُبْحَانَ اللهِ وَبِحَمْدِهِ
          </p>
          
          <p className="text-primary-foreground/80 text-xs sm:text-sm max-w-lg mx-auto mb-4 sm:mb-6 px-4">
            ปฏิทินนี้จัดทำขึ้นเพื่อเป็นแนวทางในการปฏิบัติศาสนกิจตามแนวทางซะลาฟีย์
            โปรดตรวจสอบวันที่กับสำนักจุฬาราชมนตรีหรือองค์กรที่น่าเชื่อถือ
          </p>

          <div className="border-t border-primary-foreground/20 pt-4 sm:pt-6">
            <p className="text-xs sm:text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} Islamic Calendar | 
              <span className="font-arabic mr-2 ml-2">التقويم الإسلامي</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
