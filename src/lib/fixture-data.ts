export type TeamSeed = {
  id: number;
  groupCode: string;
  slot: 1 | 2 | 3 | 4;
  nameRu: string;
  nameEn: string;
  nameEs: string;
  nameAr: string;
  fifaCode: string;
  countryIso2: string;
  flagEmoji: string;
};

export type FixtureSeed = {
  matchNumber: number;
  etDate: string;
  etTime: string;
  groupCode: string;
  homeCode: string;
  awayCode: string;
  venue: string;
  tv: "FOX" | "FS1";
};

export const teamSeeds: TeamSeed[] = [
  { id: 1, groupCode: "A", slot: 1, nameRu: "Мексика", nameEn: "Mexico", nameEs: "México", nameAr: "المكسيك", fifaCode: "MEX", countryIso2: "MX", flagEmoji: "🇲🇽" },
  { id: 2, groupCode: "A", slot: 2, nameRu: "ЮАР", nameEn: "South Africa", nameEs: "Sudáfrica", nameAr: "جنوب أفريقيا", fifaCode: "RSA", countryIso2: "ZA", flagEmoji: "🇿🇦" },
  { id: 3, groupCode: "A", slot: 3, nameRu: "Южная Корея", nameEn: "Korea Republic", nameEs: "Corea del Sur", nameAr: "كوريا الجنوبية", fifaCode: "KOR", countryIso2: "KR", flagEmoji: "🇰🇷" },
  { id: 4, groupCode: "A", slot: 4, nameRu: "Чехия", nameEn: "Czechia", nameEs: "Chequia", nameAr: "التشيك", fifaCode: "CZE", countryIso2: "CZ", flagEmoji: "🇨🇿" },
  { id: 5, groupCode: "B", slot: 1, nameRu: "Канада", nameEn: "Canada", nameEs: "Canadá", nameAr: "كندا", fifaCode: "CAN", countryIso2: "CA", flagEmoji: "🇨🇦" },
  { id: 6, groupCode: "B", slot: 2, nameRu: "Босния и Герцеговина", nameEn: "Bosnia-Herzegovina", nameEs: "Bosnia y Herzegovina", nameAr: "البوسنة والهرسك", fifaCode: "BIH", countryIso2: "BA", flagEmoji: "🇧🇦" },
  { id: 7, groupCode: "B", slot: 3, nameRu: "Катар", nameEn: "Qatar", nameEs: "Qatar", nameAr: "قطر", fifaCode: "QAT", countryIso2: "QA", flagEmoji: "🇶🇦" },
  { id: 8, groupCode: "B", slot: 4, nameRu: "Швейцария", nameEn: "Switzerland", nameEs: "Suiza", nameAr: "سويسرا", fifaCode: "SUI", countryIso2: "CH", flagEmoji: "🇨🇭" },
  { id: 9, groupCode: "C", slot: 1, nameRu: "Бразилия", nameEn: "Brazil", nameEs: "Brasil", nameAr: "البرازيل", fifaCode: "BRA", countryIso2: "BR", flagEmoji: "🇧🇷" },
  { id: 10, groupCode: "C", slot: 2, nameRu: "Марокко", nameEn: "Morocco", nameEs: "Marruecos", nameAr: "المغرب", fifaCode: "MAR", countryIso2: "MA", flagEmoji: "🇲🇦" },
  { id: 11, groupCode: "C", slot: 3, nameRu: "Гаити", nameEn: "Haiti", nameEs: "Haití", nameAr: "هايتي", fifaCode: "HAI", countryIso2: "HT", flagEmoji: "🇭🇹" },
  { id: 12, groupCode: "C", slot: 4, nameRu: "Шотландия", nameEn: "Scotland", nameEs: "Escocia", nameAr: "اسكتلندا", fifaCode: "SCO", countryIso2: "GB-SCT", flagEmoji: "🏴" },
  { id: 13, groupCode: "D", slot: 1, nameRu: "США", nameEn: "USA", nameEs: "Estados Unidos", nameAr: "الولايات المتحدة", fifaCode: "USA", countryIso2: "US", flagEmoji: "🇺🇸" },
  { id: 14, groupCode: "D", slot: 2, nameRu: "Парагвай", nameEn: "Paraguay", nameEs: "Paraguay", nameAr: "باراغواي", fifaCode: "PAR", countryIso2: "PY", flagEmoji: "🇵🇾" },
  { id: 15, groupCode: "D", slot: 3, nameRu: "Австралия", nameEn: "Australia", nameEs: "Australia", nameAr: "أستراليا", fifaCode: "AUS", countryIso2: "AU", flagEmoji: "🇦🇺" },
  { id: 16, groupCode: "D", slot: 4, nameRu: "Турция", nameEn: "Türkiye", nameEs: "Turquía", nameAr: "تركيا", fifaCode: "TUR", countryIso2: "TR", flagEmoji: "🇹🇷" },
  { id: 17, groupCode: "E", slot: 1, nameRu: "Германия", nameEn: "Germany", nameEs: "Alemania", nameAr: "ألمانيا", fifaCode: "GER", countryIso2: "DE", flagEmoji: "🇩🇪" },
  { id: 18, groupCode: "E", slot: 2, nameRu: "Кюрасао", nameEn: "Curaçao", nameEs: "Curazao", nameAr: "كوراساو", fifaCode: "CUW", countryIso2: "CW", flagEmoji: "🇨🇼" },
  { id: 19, groupCode: "E", slot: 3, nameRu: "Кот-д’Ивуар", nameEn: "Côte d’Ivoire", nameEs: "Costa de Marfil", nameAr: "كوت ديفوار", fifaCode: "CIV", countryIso2: "CI", flagEmoji: "🇨🇮" },
  { id: 20, groupCode: "E", slot: 4, nameRu: "Эквадор", nameEn: "Ecuador", nameEs: "Ecuador", nameAr: "الإكوادور", fifaCode: "ECU", countryIso2: "EC", flagEmoji: "🇪🇨" },
  { id: 21, groupCode: "F", slot: 1, nameRu: "Нидерланды", nameEn: "Netherlands", nameEs: "Países Bajos", nameAr: "هولندا", fifaCode: "NED", countryIso2: "NL", flagEmoji: "🇳🇱" },
  { id: 22, groupCode: "F", slot: 2, nameRu: "Япония", nameEn: "Japan", nameEs: "Japón", nameAr: "اليابان", fifaCode: "JPN", countryIso2: "JP", flagEmoji: "🇯🇵" },
  { id: 23, groupCode: "F", slot: 3, nameRu: "Швеция", nameEn: "Sweden", nameEs: "Suecia", nameAr: "السويد", fifaCode: "SWE", countryIso2: "SE", flagEmoji: "🇸🇪" },
  { id: 24, groupCode: "F", slot: 4, nameRu: "Тунис", nameEn: "Tunisia", nameEs: "Túnez", nameAr: "تونس", fifaCode: "TUN", countryIso2: "TN", flagEmoji: "🇹🇳" },
  { id: 25, groupCode: "G", slot: 1, nameRu: "Бельгия", nameEn: "Belgium", nameEs: "Bélgica", nameAr: "بلجيكا", fifaCode: "BEL", countryIso2: "BE", flagEmoji: "🇧🇪" },
  { id: 26, groupCode: "G", slot: 2, nameRu: "Египет", nameEn: "Egypt", nameEs: "Egipto", nameAr: "مصر", fifaCode: "EGY", countryIso2: "EG", flagEmoji: "🇪🇬" },
  { id: 27, groupCode: "G", slot: 3, nameRu: "Иран", nameEn: "IR Iran", nameEs: "Irán", nameAr: "إيران", fifaCode: "IRN", countryIso2: "IR", flagEmoji: "🇮🇷" },
  { id: 28, groupCode: "G", slot: 4, nameRu: "Новая Зеландия", nameEn: "New Zealand", nameEs: "Nueva Zelanda", nameAr: "نيوزيلندا", fifaCode: "NZL", countryIso2: "NZ", flagEmoji: "🇳🇿" },
  { id: 29, groupCode: "H", slot: 1, nameRu: "Испания", nameEn: "Spain", nameEs: "España", nameAr: "إسبانيا", fifaCode: "ESP", countryIso2: "ES", flagEmoji: "🇪🇸" },
  { id: 30, groupCode: "H", slot: 2, nameRu: "Кабо-Верде", nameEn: "Cabo Verde", nameEs: "Cabo Verde", nameAr: "الرأس الأخضر", fifaCode: "CPV", countryIso2: "CV", flagEmoji: "🇨🇻" },
  { id: 31, groupCode: "H", slot: 3, nameRu: "Саудовская Аравия", nameEn: "Saudi Arabia", nameEs: "Arabia Saudí", nameAr: "السعودية", fifaCode: "KSA", countryIso2: "SA", flagEmoji: "🇸🇦" },
  { id: 32, groupCode: "H", slot: 4, nameRu: "Уругвай", nameEn: "Uruguay", nameEs: "Uruguay", nameAr: "أوروغواي", fifaCode: "URU", countryIso2: "UY", flagEmoji: "🇺🇾" },
  { id: 33, groupCode: "I", slot: 1, nameRu: "Франция", nameEn: "France", nameEs: "Francia", nameAr: "فرنسا", fifaCode: "FRA", countryIso2: "FR", flagEmoji: "🇫🇷" },
  { id: 34, groupCode: "I", slot: 2, nameRu: "Сенегал", nameEn: "Senegal", nameEs: "Senegal", nameAr: "السنغال", fifaCode: "SEN", countryIso2: "SN", flagEmoji: "🇸🇳" },
  { id: 35, groupCode: "I", slot: 3, nameRu: "Ирак", nameEn: "Iraq", nameEs: "Irak", nameAr: "العراق", fifaCode: "IRQ", countryIso2: "IQ", flagEmoji: "🇮🇶" },
  { id: 36, groupCode: "I", slot: 4, nameRu: "Норвегия", nameEn: "Norway", nameEs: "Noruega", nameAr: "النرويج", fifaCode: "NOR", countryIso2: "NO", flagEmoji: "🇳🇴" },
  { id: 37, groupCode: "J", slot: 1, nameRu: "Аргентина", nameEn: "Argentina", nameEs: "Argentina", nameAr: "الأرجنتين", fifaCode: "ARG", countryIso2: "AR", flagEmoji: "🇦🇷" },
  { id: 38, groupCode: "J", slot: 2, nameRu: "Алжир", nameEn: "Algeria", nameEs: "Argelia", nameAr: "الجزائر", fifaCode: "ALG", countryIso2: "DZ", flagEmoji: "🇩🇿" },
  { id: 39, groupCode: "J", slot: 3, nameRu: "Австрия", nameEn: "Austria", nameEs: "Austria", nameAr: "النمسا", fifaCode: "AUT", countryIso2: "AT", flagEmoji: "🇦🇹" },
  { id: 40, groupCode: "J", slot: 4, nameRu: "Иордания", nameEn: "Jordan", nameEs: "Jordania", nameAr: "الأردن", fifaCode: "JOR", countryIso2: "JO", flagEmoji: "🇯🇴" },
  { id: 41, groupCode: "K", slot: 1, nameRu: "Португалия", nameEn: "Portugal", nameEs: "Portugal", nameAr: "البرتغال", fifaCode: "POR", countryIso2: "PT", flagEmoji: "🇵🇹" },
  { id: 42, groupCode: "K", slot: 2, nameRu: "ДР Конго", nameEn: "Congo DR", nameEs: "RD Congo", nameAr: "الكونغو الديمقراطية", fifaCode: "COD", countryIso2: "CD", flagEmoji: "🇨🇩" },
  { id: 43, groupCode: "K", slot: 3, nameRu: "Узбекистан", nameEn: "Uzbekistan", nameEs: "Uzbekistán", nameAr: "أوزبكستان", fifaCode: "UZB", countryIso2: "UZ", flagEmoji: "🇺🇿" },
  { id: 44, groupCode: "K", slot: 4, nameRu: "Колумбия", nameEn: "Colombia", nameEs: "Colombia", nameAr: "كولومبيا", fifaCode: "COL", countryIso2: "CO", flagEmoji: "🇨🇴" },
  { id: 45, groupCode: "L", slot: 1, nameRu: "Англия", nameEn: "England", nameEs: "Inglaterra", nameAr: "إنجلترا", fifaCode: "ENG", countryIso2: "GB-ENG", flagEmoji: "🏴" },
  { id: 46, groupCode: "L", slot: 2, nameRu: "Хорватия", nameEn: "Croatia", nameEs: "Croacia", nameAr: "كرواتيا", fifaCode: "CRO", countryIso2: "HR", flagEmoji: "🇭🇷" },
  { id: 47, groupCode: "L", slot: 3, nameRu: "Гана", nameEn: "Ghana", nameEs: "Ghana", nameAr: "غانا", fifaCode: "GHA", countryIso2: "GH", flagEmoji: "🇬🇭" },
  { id: 48, groupCode: "L", slot: 4, nameRu: "Панама", nameEn: "Panama", nameEs: "Panamá", nameAr: "بنما", fifaCode: "PAN", countryIso2: "PA", flagEmoji: "🇵🇦" }
];

export const fixtureSeeds: FixtureSeed[] = [
  { matchNumber: 1, etDate: "2026-06-11", etTime: "15:00", groupCode: "A", homeCode: "MEX", awayCode: "RSA", venue: "Mexico City", tv: "FOX" },
  { matchNumber: 2, etDate: "2026-06-11", etTime: "21:00", groupCode: "A", homeCode: "KOR", awayCode: "CZE", venue: "Guadalajara", tv: "FS1" },
  { matchNumber: 3, etDate: "2026-06-12", etTime: "15:00", groupCode: "B", homeCode: "CAN", awayCode: "BIH", venue: "Toronto", tv: "FOX" },
  { matchNumber: 4, etDate: "2026-06-12", etTime: "21:00", groupCode: "D", homeCode: "USA", awayCode: "PAR", venue: "Los Angeles", tv: "FOX" },
  { matchNumber: 8, etDate: "2026-06-13", etTime: "15:00", groupCode: "B", homeCode: "QAT", awayCode: "SUI", venue: "San Francisco", tv: "FOX" },
  { matchNumber: 7, etDate: "2026-06-13", etTime: "18:00", groupCode: "C", homeCode: "BRA", awayCode: "MAR", venue: "New York/New Jersey", tv: "FS1" },
  { matchNumber: 5, etDate: "2026-06-13", etTime: "21:00", groupCode: "C", homeCode: "HAI", awayCode: "SCO", venue: "Boston", tv: "FS1" },
  { matchNumber: 6, etDate: "2026-06-13", etTime: "24:00", groupCode: "D", homeCode: "AUS", awayCode: "TUR", venue: "Vancouver", tv: "FS1" },
  { matchNumber: 10, etDate: "2026-06-14", etTime: "13:00", groupCode: "E", homeCode: "GER", awayCode: "CUW", venue: "Houston", tv: "FOX" },
  { matchNumber: 11, etDate: "2026-06-14", etTime: "16:00", groupCode: "F", homeCode: "NED", awayCode: "JPN", venue: "Dallas", tv: "FOX" },
  { matchNumber: 9, etDate: "2026-06-14", etTime: "19:00", groupCode: "E", homeCode: "CIV", awayCode: "ECU", venue: "Philadelphia", tv: "FS1" },
  { matchNumber: 12, etDate: "2026-06-14", etTime: "22:00", groupCode: "F", homeCode: "SWE", awayCode: "TUN", venue: "Monterrey", tv: "FS1" },
  { matchNumber: 14, etDate: "2026-06-15", etTime: "12:00", groupCode: "H", homeCode: "ESP", awayCode: "CPV", venue: "Atlanta", tv: "FOX" },
  { matchNumber: 16, etDate: "2026-06-15", etTime: "15:00", groupCode: "G", homeCode: "BEL", awayCode: "EGY", venue: "Seattle", tv: "FOX" },
  { matchNumber: 13, etDate: "2026-06-15", etTime: "18:00", groupCode: "H", homeCode: "KSA", awayCode: "URU", venue: "Miami", tv: "FS1" },
  { matchNumber: 15, etDate: "2026-06-15", etTime: "21:00", groupCode: "G", homeCode: "IRN", awayCode: "NZL", venue: "Los Angeles", tv: "FS1" },
  { matchNumber: 17, etDate: "2026-06-16", etTime: "15:00", groupCode: "I", homeCode: "FRA", awayCode: "SEN", venue: "New York/New Jersey", tv: "FOX" },
  { matchNumber: 18, etDate: "2026-06-16", etTime: "18:00", groupCode: "I", homeCode: "IRQ", awayCode: "NOR", venue: "Boston", tv: "FOX" },
  { matchNumber: 19, etDate: "2026-06-16", etTime: "21:00", groupCode: "J", homeCode: "ARG", awayCode: "ALG", venue: "Kansas City", tv: "FOX" },
  { matchNumber: 20, etDate: "2026-06-16", etTime: "24:00", groupCode: "J", homeCode: "AUT", awayCode: "JOR", venue: "San Francisco", tv: "FS1" },
  { matchNumber: 23, etDate: "2026-06-17", etTime: "13:00", groupCode: "K", homeCode: "POR", awayCode: "COD", venue: "Houston", tv: "FOX" },
  { matchNumber: 22, etDate: "2026-06-17", etTime: "16:00", groupCode: "L", homeCode: "ENG", awayCode: "CRO", venue: "Dallas", tv: "FOX" },
  { matchNumber: 21, etDate: "2026-06-17", etTime: "19:00", groupCode: "L", homeCode: "GHA", awayCode: "PAN", venue: "Toronto", tv: "FS1" },
  { matchNumber: 24, etDate: "2026-06-17", etTime: "22:00", groupCode: "K", homeCode: "UZB", awayCode: "COL", venue: "Mexico City", tv: "FS1" },
  { matchNumber: 25, etDate: "2026-06-18", etTime: "12:00", groupCode: "A", homeCode: "CZE", awayCode: "RSA", venue: "Atlanta", tv: "FOX" },
  { matchNumber: 26, etDate: "2026-06-18", etTime: "15:00", groupCode: "B", homeCode: "SUI", awayCode: "BIH", venue: "Los Angeles", tv: "FOX" },
  { matchNumber: 27, etDate: "2026-06-18", etTime: "18:00", groupCode: "B", homeCode: "CAN", awayCode: "QAT", venue: "Vancouver", tv: "FS1" },
  { matchNumber: 28, etDate: "2026-06-18", etTime: "21:00", groupCode: "A", homeCode: "MEX", awayCode: "KOR", venue: "Guadalajara", tv: "FOX" },
  { matchNumber: 32, etDate: "2026-06-19", etTime: "15:00", groupCode: "D", homeCode: "USA", awayCode: "AUS", venue: "Seattle", tv: "FOX" },
  { matchNumber: 30, etDate: "2026-06-19", etTime: "18:00", groupCode: "C", homeCode: "SCO", awayCode: "MAR", venue: "Boston", tv: "FOX" },
  { matchNumber: 29, etDate: "2026-06-19", etTime: "21:00", groupCode: "C", homeCode: "BRA", awayCode: "HAI", venue: "Philadelphia", tv: "FOX" },
  { matchNumber: 31, etDate: "2026-06-19", etTime: "24:00", groupCode: "D", homeCode: "TUR", awayCode: "PAR", venue: "San Francisco", tv: "FS1" },
  { matchNumber: 35, etDate: "2026-06-20", etTime: "13:00", groupCode: "F", homeCode: "NED", awayCode: "SWE", venue: "Houston", tv: "FOX" },
  { matchNumber: 33, etDate: "2026-06-20", etTime: "16:00", groupCode: "E", homeCode: "GER", awayCode: "CIV", venue: "Toronto", tv: "FOX" },
  { matchNumber: 34, etDate: "2026-06-20", etTime: "20:00", groupCode: "E", homeCode: "ECU", awayCode: "CUW", venue: "Kansas City", tv: "FS1" },
  { matchNumber: 36, etDate: "2026-06-20", etTime: "24:00", groupCode: "F", homeCode: "TUN", awayCode: "JPN", venue: "Monterrey", tv: "FS1" },
  { matchNumber: 38, etDate: "2026-06-21", etTime: "12:00", groupCode: "H", homeCode: "ESP", awayCode: "KSA", venue: "Atlanta", tv: "FOX" },
  { matchNumber: 39, etDate: "2026-06-21", etTime: "15:00", groupCode: "G", homeCode: "BEL", awayCode: "IRN", venue: "Los Angeles", tv: "FS1" },
  { matchNumber: 37, etDate: "2026-06-21", etTime: "18:00", groupCode: "H", homeCode: "URU", awayCode: "CPV", venue: "Miami", tv: "FS1" },
  { matchNumber: 40, etDate: "2026-06-21", etTime: "21:00", groupCode: "G", homeCode: "NZL", awayCode: "EGY", venue: "Vancouver", tv: "FS1" },
  { matchNumber: 43, etDate: "2026-06-22", etTime: "13:00", groupCode: "J", homeCode: "ARG", awayCode: "AUT", venue: "Dallas", tv: "FOX" },
  { matchNumber: 42, etDate: "2026-06-22", etTime: "17:00", groupCode: "I", homeCode: "FRA", awayCode: "IRQ", venue: "Philadelphia", tv: "FOX" },
  { matchNumber: 41, etDate: "2026-06-22", etTime: "20:00", groupCode: "I", homeCode: "NOR", awayCode: "SEN", venue: "New York/New Jersey", tv: "FOX" },
  { matchNumber: 44, etDate: "2026-06-22", etTime: "23:00", groupCode: "J", homeCode: "JOR", awayCode: "ALG", venue: "San Francisco", tv: "FS1" },
  { matchNumber: 47, etDate: "2026-06-23", etTime: "13:00", groupCode: "K", homeCode: "POR", awayCode: "UZB", venue: "Houston", tv: "FOX" },
  { matchNumber: 45, etDate: "2026-06-23", etTime: "16:00", groupCode: "L", homeCode: "ENG", awayCode: "GHA", venue: "Boston", tv: "FOX" },
  { matchNumber: 46, etDate: "2026-06-23", etTime: "19:00", groupCode: "L", homeCode: "PAN", awayCode: "CRO", venue: "Toronto", tv: "FOX" },
  { matchNumber: 48, etDate: "2026-06-23", etTime: "22:00", groupCode: "K", homeCode: "COL", awayCode: "COD", venue: "Guadalajara", tv: "FS1" },
  { matchNumber: 51, etDate: "2026-06-24", etTime: "15:00", groupCode: "B", homeCode: "SUI", awayCode: "CAN", venue: "Vancouver", tv: "FOX" },
  { matchNumber: 52, etDate: "2026-06-24", etTime: "15:00", groupCode: "B", homeCode: "BIH", awayCode: "QAT", venue: "Seattle", tv: "FS1" },
  { matchNumber: 49, etDate: "2026-06-24", etTime: "18:00", groupCode: "C", homeCode: "SCO", awayCode: "BRA", venue: "Miami", tv: "FOX" },
  { matchNumber: 50, etDate: "2026-06-24", etTime: "18:00", groupCode: "C", homeCode: "MAR", awayCode: "HAI", venue: "Atlanta", tv: "FS1" },
  { matchNumber: 53, etDate: "2026-06-24", etTime: "21:00", groupCode: "A", homeCode: "CZE", awayCode: "MEX", venue: "Mexico City", tv: "FOX" },
  { matchNumber: 54, etDate: "2026-06-24", etTime: "21:00", groupCode: "A", homeCode: "RSA", awayCode: "KOR", venue: "Monterrey", tv: "FS1" },
  { matchNumber: 56, etDate: "2026-06-25", etTime: "16:00", groupCode: "E", homeCode: "ECU", awayCode: "GER", venue: "New York/New Jersey", tv: "FOX" },
  { matchNumber: 55, etDate: "2026-06-25", etTime: "16:00", groupCode: "E", homeCode: "CUW", awayCode: "CIV", venue: "Philadelphia", tv: "FS1" },
  { matchNumber: 58, etDate: "2026-06-25", etTime: "19:00", groupCode: "F", homeCode: "TUN", awayCode: "NED", venue: "Kansas City", tv: "FOX" },
  { matchNumber: 57, etDate: "2026-06-25", etTime: "19:00", groupCode: "F", homeCode: "JPN", awayCode: "SWE", venue: "Dallas", tv: "FS1" },
  { matchNumber: 59, etDate: "2026-06-25", etTime: "22:00", groupCode: "D", homeCode: "TUR", awayCode: "USA", venue: "Los Angeles", tv: "FOX" },
  { matchNumber: 60, etDate: "2026-06-25", etTime: "22:00", groupCode: "D", homeCode: "PAR", awayCode: "AUS", venue: "San Francisco", tv: "FS1" },
  { matchNumber: 61, etDate: "2026-06-26", etTime: "15:00", groupCode: "I", homeCode: "NOR", awayCode: "FRA", venue: "Boston", tv: "FOX" },
  { matchNumber: 62, etDate: "2026-06-26", etTime: "15:00", groupCode: "I", homeCode: "SEN", awayCode: "IRQ", venue: "Toronto", tv: "FS1" },
  { matchNumber: 66, etDate: "2026-06-26", etTime: "20:00", groupCode: "H", homeCode: "URU", awayCode: "ESP", venue: "Guadalajara", tv: "FOX" },
  { matchNumber: 65, etDate: "2026-06-26", etTime: "20:00", groupCode: "H", homeCode: "CPV", awayCode: "KSA", venue: "Houston", tv: "FS1" },
  { matchNumber: 64, etDate: "2026-06-26", etTime: "23:00", groupCode: "G", homeCode: "NZL", awayCode: "BEL", venue: "Vancouver", tv: "FOX" },
  { matchNumber: 63, etDate: "2026-06-26", etTime: "23:00", groupCode: "G", homeCode: "EGY", awayCode: "IRN", venue: "Seattle", tv: "FS1" },
  { matchNumber: 67, etDate: "2026-06-27", etTime: "17:00", groupCode: "L", homeCode: "PAN", awayCode: "ENG", venue: "New York/New Jersey", tv: "FOX" },
  { matchNumber: 68, etDate: "2026-06-27", etTime: "17:00", groupCode: "L", homeCode: "CRO", awayCode: "GHA", venue: "Philadelphia", tv: "FS1" },
  { matchNumber: 71, etDate: "2026-06-27", etTime: "19:30", groupCode: "K", homeCode: "COL", awayCode: "POR", venue: "Miami", tv: "FOX" },
  { matchNumber: 72, etDate: "2026-06-27", etTime: "19:30", groupCode: "K", homeCode: "COD", awayCode: "UZB", venue: "Atlanta", tv: "FS1" },
  { matchNumber: 70, etDate: "2026-06-27", etTime: "22:00", groupCode: "J", homeCode: "JOR", awayCode: "ARG", venue: "Dallas", tv: "FOX" },
  { matchNumber: 69, etDate: "2026-06-27", etTime: "22:00", groupCode: "J", homeCode: "ALG", awayCode: "AUT", venue: "Kansas City", tv: "FS1" }
];
