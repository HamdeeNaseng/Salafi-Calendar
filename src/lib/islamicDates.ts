export interface IslamicEvent {
  id: string;
  nameArabic: string;
  nameThai: string;
  description: string;
  hijriMonth: number;
  hijriDay: number | number[];
  type: 'eid' | 'fasting' | 'special' | 'sunnah';
  importance: 'high' | 'medium' | 'low';
}

export const islamicEvents: IslamicEvent[] = [
  {
    id: 'muharram-1',
    nameArabic: 'رأس السنة الهجرية',
    nameThai: 'วันปีใหม่ฮิจเราะห์ศักราช',
    description: 'วันแรกของปีฮิจเราะห์ เป็นการรำลึกถึงการอพยพของท่านนบีมุฮัมมัด ﷺ จากมักกะฮ์ไปยังมะดีนะฮ์',
    hijriMonth: 1,
    hijriDay: 1,
    type: 'special',
    importance: 'medium',
  },
  {
    id: 'ashura',
    nameArabic: 'يوم عاشوراء',
    nameThai: 'วันอาชูรออ์',
    description: 'วันที่ 10 มุฮัรรอม เป็นซุนนะฮ์ให้ถือศีลอด ท่านนบี ﷺ กล่าวว่าการถือศีลอดวันนี้จะลบล้างบาปของปีที่ผ่านมา',
    hijriMonth: 1,
    hijriDay: [9, 10],
    type: 'fasting',
    importance: 'high',
  },
  {
    id: 'mawlid',
    nameArabic: 'ميلاد النبي',
    nameThai: 'วันคล้ายวันประสูติท่านนบี ﷺ',
    description: 'วันที่ 12 เราะบีอุลเอาวัล - ซะลาฟีย์ไม่จัดงานฉลอง แต่รำลึกถึงแบบอย่างของท่าน',
    hijriMonth: 3,
    hijriDay: 12,
    type: 'special',
    importance: 'low',
  },
  {
    id: 'isra-miraj',
    nameArabic: 'الإسراء والمعراج',
    nameThai: 'คืนอิสรออ์และมิอฺรอจญ์',
    description: 'คืนที่ 27 เราะญับ - การเดินทางกลางคืนของท่านนบี ﷺ และการขึ้นสู่ฟากฟ้า',
    hijriMonth: 7,
    hijriDay: 27,
    type: 'special',
    importance: 'medium',
  },
  {
    id: 'shaban-15',
    nameArabic: 'ليلة النصف من شعبان',
    nameThai: 'คืนนิศฟุชะอฺบาน',
    description: 'คืนกลางเดือนชะอฺบาน - มีหะดีษเกี่ยวกับคืนนี้แต่ซะลาฟีย์เน้นไม่ให้มีพิธีกรรมพิเศษ',
    hijriMonth: 8,
    hijriDay: 15,
    type: 'special',
    importance: 'low',
  },
  {
    id: 'ramadan',
    nameArabic: 'شهر رمضان المبارك',
    nameThai: 'เดือนรอมฎอน',
    description: 'เดือนแห่งการถือศีลอด ฟัรฎู สำหรับมุสลิมทุกคน เป็นเดือนที่ประเสริฐที่สุด',
    hijriMonth: 9,
    hijriDay: 1,
    type: 'fasting',
    importance: 'high',
  },
  {
    id: 'laylat-qadr',
    nameArabic: 'ليلة القدر',
    nameThai: 'คืนลัยละตุลก็อดร์',
    description: 'คืนแห่งการกำหนด ดีกว่าหนึ่งพันเดือน อยู่ในคืนคี่ 10 วันสุดท้ายของรอมฎอน',
    hijriMonth: 9,
    hijriDay: [21, 23, 25, 27, 29],
    type: 'special',
    importance: 'high',
  },
  {
    id: 'eid-fitr',
    nameArabic: 'عيد الفطر',
    nameThai: 'วันอีดิลฟิฏรี',
    description: 'วันฉลองหลังสิ้นสุดเดือนรอมฎอน ห้ามถือศีลอดวันนี้',
    hijriMonth: 10,
    hijriDay: 1,
    type: 'eid',
    importance: 'high',
  },
  {
    id: 'dhul-hijjah-fasting',
    nameArabic: 'صيام عشر ذي الحجة',
    nameThai: 'การถือศีลอด 9 วันแรกซุลฮิจญะฮ์',
    description: 'การถือศีลอดใน 9 วันแรกของเดือนซุลฮิจญะฮ์ โดยเฉพาะวันอะเราะฟะฮ์',
    hijriMonth: 12,
    hijriDay: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    type: 'sunnah',
    importance: 'high',
  },
  {
    id: 'arafah',
    nameArabic: 'يوم عرفة',
    nameThai: 'วันอะเราะฟะฮ์',
    description: 'วันที่ 9 ซุลฮิจญะฮ์ การถือศีลอดวันนี้ลบล้างบาปปีที่ผ่านมาและปีหน้า (สำหรับผู้ไม่ได้ไปฮัจญ์)',
    hijriMonth: 12,
    hijriDay: 9,
    type: 'fasting',
    importance: 'high',
  },
  {
    id: 'eid-adha',
    nameArabic: 'عيد الأضحى',
    nameThai: 'วันอีดิลอัฎฮา',
    description: 'วันฉลองการเชือดกุรบาน 4 วัน (10-13 ซุลฮิจญะฮ์) ห้ามถือศีลอด',
    hijriMonth: 12,
    hijriDay: [10, 11, 12, 13],
    type: 'eid',
    importance: 'high',
  },
];

export const sunnahFasting = {
  monday: 'วันจันทร์ - ท่านนบี ﷺ มักถือศีลอด',
  thursday: 'วันพฤหัสบดี - ท่านนบี ﷺ มักถือศีลอด',
  whiteDays: 'อัยยามุลบีฎ (วันที่ 13, 14, 15 ของทุกเดือนฮิจเราะห์)',
  shawwal: '6 วันในเดือนเชาวาล',
};

export const hijriMonths = [
  { id: 1, arabic: 'محرم', thai: 'มุฮัรรอม' },
  { id: 2, arabic: 'صفر', thai: 'เศาะฟัร' },
  { id: 3, arabic: 'ربيع الأول', thai: 'เราะบีอุลเอาวัล' },
  { id: 4, arabic: 'ربيع الثاني', thai: 'เราะบีอุษษานี' },
  { id: 5, arabic: 'جمادى الأولى', thai: 'ญุมาดัลอูลา' },
  { id: 6, arabic: 'جمادى الآخرة', thai: 'ญุมาดัลอาคิเราะฮ์' },
  { id: 7, arabic: 'رجب', thai: 'เราะญับ' },
  { id: 8, arabic: 'شعبان', thai: 'ชะอฺบาน' },
  { id: 9, arabic: 'رمضان', thai: 'รอมฎอน' },
  { id: 10, arabic: 'شوال', thai: 'เชาวาล' },
  { id: 11, arabic: 'ذو القعدة', thai: 'ซุลเกาะอฺดะฮ์' },
  { id: 12, arabic: 'ذو الحجة', thai: 'ซุลฮิจญะฮ์' },
];

// Simple Hijri date calculation (approximate)
export function getHijriDate(date: Date = new Date()): { day: number; month: number; year: number } {
  const gregorianDate = date.getTime();
  const hijriEpoch = new Date(622, 6, 16).getTime(); // July 16, 622 CE
  const daysSinceEpoch = Math.floor((gregorianDate - hijriEpoch) / (1000 * 60 * 60 * 24));
  
  // Hijri year is approximately 354.36667 days
  const hijriYear = Math.floor(daysSinceEpoch / 354.36667) + 1;
  const daysIntoYear = daysSinceEpoch % 354.36667;
  
  // Approximate month (alternating 30 and 29 days)
  let remainingDays = daysIntoYear;
  let hijriMonth = 1;
  
  for (let i = 1; i <= 12; i++) {
    const daysInMonth = i % 2 === 1 ? 30 : 29;
    if (remainingDays < daysInMonth) {
      hijriMonth = i;
      break;
    }
    remainingDays -= daysInMonth;
    hijriMonth = i + 1;
  }
  
  const hijriDay = Math.floor(remainingDays) + 1;
  
  return {
    day: Math.min(hijriDay, 30),
    month: Math.min(hijriMonth, 12),
    year: hijriYear,
  };
}

export function getHijriMonthName(month: number): { arabic: string; thai: string } {
  return hijriMonths[month - 1] || hijriMonths[0];
}

export function getUpcomingEvents(currentHijriMonth: number): IslamicEvent[] {
  return islamicEvents
    .filter(event => {
      if (event.hijriMonth >= currentHijriMonth) return true;
      // Include events from the beginning of the year for wrap-around
      return event.hijriMonth <= 3;
    })
    .sort((a, b) => {
      const aMonth = a.hijriMonth < currentHijriMonth ? a.hijriMonth + 12 : a.hijriMonth;
      const bMonth = b.hijriMonth < currentHijriMonth ? b.hijriMonth + 12 : b.hijriMonth;
      return aMonth - bMonth;
    });
}
