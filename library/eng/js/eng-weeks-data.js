/**
 * ASIES — 6. Sınıf İngilizce 36 Haftalık Ders ve Çalışma Planı (eng-weeks-data.js)
 * Kaynak: 2026–2027 MEB 6. Sınıf İngilizce Müfredatı (8 Tema) + ÇKÇKL Workbook + Unit 3 Downtown
 * Yapı: 1. Dönem (Hafta 1–18: Theme 1–4) + 2. Dönem (Hafta 19–36: Theme 5–8)
 * Her hafta için odak konu, altın kural, çalışma hedefleri, hedef kelimeler ve 10 soruluk haftalık kontrol.
 */
(function (global) {
  'use strict';

  const ENG_WEEK_SEALS = [
    { themeId: 'theme-1', themeNumber: 1, sealWeek: 4, term: 1, icon: '🏫', name: 'School Life Mührü', motto: 'Geniş zaman ve okul rutinleri tamamlandı!' },
    { themeId: 'theme-2', themeNumber: 2, sealWeek: 8, term: 1, icon: '📚', name: 'Classroom Learning Mührü', motto: 'Şimdiki zaman, sayılar ve 1. yazılı hazır!' },
    { themeId: 'theme-3', themeNumber: 3, sealWeek: 13, term: 1, icon: '✨', name: 'Personal Life Mührü', motto: 'Karşılaştırma ve üstünlük sıfatlarında ustalık!' },
    { themeId: 'theme-4', themeNumber: 4, sealWeek: 18, term: 1, icon: '🏡', name: 'Family & Home Mührü', motto: '1. Dönem tüm konular ve 2. yazılı başarıyla bitti!' },
    { themeId: 'theme-5', themeNumber: 5, sealWeek: 22, term: 2, icon: '🏙️', name: 'City & Downtown Mührü', motto: 'Was/were, gerund/infinitive ve şehir yaşamı tamam!' },
    { themeId: 'theme-6', themeNumber: 6, sealWeek: 26, term: 2, icon: '🌍', name: 'World & Culture Mührü', motto: 'Düzenli geçmiş zaman ve dünya mutfakları bitti!' },
    { themeId: 'theme-7', themeNumber: 7, sealWeek: 31, term: 2, icon: '🌿', name: 'Nature & Eco Mührü', motto: 'Düzensiz fiiller ve çevre bilinci kazanıldı!' },
    { themeId: 'theme-8', themeNumber: 8, sealWeek: 36, term: 2, icon: '🚀', name: 'Universe & Future Baş Rozeti', motto: '36 haftalık 6. Sınıf İngilizce yolculuğu tamamlandı!' }
  ];

  const ENG_WEEKS = [
    /* ========================================================================
       1. DÖNEM — THEME 1: SCHOOL LIFE & EDUCATION (Hafta 1–4)
       ======================================================================== */
    {
      week: 1, term: 1, themeId: 'theme-1', themeNumber: 1,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Okulda Roller, Sorumluluklar ve Geniş Zaman',
      focus: 'Simple Present Tense (I/you/we/they vs. he/she/it -s/-es)',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Geniş zamanda (Simple Present) düzenli yapılan okul rutinleri anlatılır; he/she/it öznelerinde olumlu cümlede fiile -s/-es/-ies eklenir.',
      goals: [
        'Theme 1 Konu Anlatımı 1. bölümü (Simple Present Tense) oku ve örnek cümleleri sesli tekrarla.',
        'Okuldaki sorumluluklarını anlatan 3 İngilizce cümleyi Not Defterine yaz.',
        'Haftanın 4 hedef kelimesini dinleyip Türkçe karşılıklarıyla eşleştir.'
      ],
      words: [
        { word: 'responsibility', tr: 'sorumluluk' },
        { word: 'headmaster', tr: 'okul müdürü' },
        { word: 'volunteer', tr: 'gönüllü' },
        { word: 'greet', tr: 'selamlamak' }
      ],
      miniCheck: [
        { q: 'My sister ______ her school bag every evening.', options: ['prepare', 'prepares', 'preparing', 'prepared'], answer: 1, explain: '"My sister" (she) öznesiyle geniş zamanda fiil -s takısı alır: prepares.' },
        { q: '"Responsibility" kelimesinin Türkçe anlamı nedir?', options: ['Tören', 'Sorumluluk', 'İzin', 'Turnuva'], answer: 1, explain: 'Responsibility = sorumluluk demektir.' },
        { q: '______ your classmates clean the board after lessons?', options: ['Does', 'Is', 'Do', 'Are'], answer: 2, explain: '"Your classmates" çoğul (they) olduğu için soru "Do" ile başlar.' }
      ]
    },
    {
      week: 2, term: 1, themeId: 'theme-1', themeNumber: 1,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Sıklık Zarfları, Okul Kuralları ve Emir Cümleleri',
      focus: 'Adverbs of Frequency (always–never) & Imperatives (Don’t...)',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Sıklık zarfları (always, usually, often, sometimes, never) normal fiilden ÖNCE, "am/is/are" fiilinden SONRA gelir. Emir cümleleri doğrudan fiille başlar.',
      goals: [
        'Sıklık zarflarının cümle içindeki yerini Theme 1 Özet bölümünden tekrar et.',
        'Sınıf kuralları için 2 olumlu, 2 olumsuz emir cümlesi ("Listen carefully", "Don’t run") kur.',
        'Theme 1 "Konuyu Öğrendim mi?" konu testlerini (4×10 soru) çöz.'
      ],
      words: [
        { word: 'instruction', tr: 'yönerge / talimat' },
        { word: 'permission', tr: 'izin' },
        { word: 'assembly', tr: 'okul töreni / toplantı' },
        { word: 'support', tr: 'desteklemek' }
      ],
      miniCheck: [
        { q: 'Ali is ______ polite to his teachers.', options: ['always', 'always is', 'does always', 'am always'], answer: 0, explain: 'Sıklık zarfı "to be" (am/is/are) fiilinden hemen sonra gelir: is always.' },
        { q: 'Sınıf kuralı olarak hangisi doğru bir olumsuz emir cümlesidir?', options: ['Not talk in class.', 'Doesn’t talk in class.', 'Don’t talk in class.', 'No talking don’t.'], answer: 2, explain: 'Olumsuz emir cümleleri "Don’t + V1" şeklinde kurulur.' },
        { q: 'Ask for ______ before you leave the classroom.', options: ['tournament', 'permission', 'parade', 'rehearsal'], answer: 1, explain: 'Ask for permission = izin istemek.' }
      ]
    },
    {
      week: 3, term: 1, themeId: 'theme-1', themeNumber: 1,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Artikeller (a/an/the), Zamirler ve Millî Bayramlar',
      focus: 'Articles (a/an/the), Subject/Object Pronouns & National Days',
      duration: '40 dk', actionTab: 'paragraph',
      remember: 'Ünlü sesle başlayan tekil isimlerden önce "an", ünsüz sesle başlayanlardan önce "a", belirli bilinen varlıklardan önce "the" kullanılır.',
      goals: [
        'Theme 1 Tıklanabilir Paragrafını oku ve bilmediğin kelimeleri sözlük kartından incele.',
        'İnteraktif Hikâye Oluşturucuda kendi okul günü paragrafını oluştur.',
        '23 Nisan, 19 Mayıs, 29 Ekim gibi millî bayram kelimelerini (ceremony, parade, national anthem) pekiştir.'
      ],
      words: [
        { word: 'ceremony', tr: 'tören' },
        { word: 'celebrate', tr: 'kutlamak' },
        { word: 'parade', tr: 'geçit töreni' },
        { word: 'national anthem', tr: 'millî marş' }
      ],
      miniCheck: [
        { q: 'We sing ______ national anthem on Mondays.', options: ['a', 'an', 'the', 'any'], answer: 2, explain: 'Belirli ve tek olan millî marştan bahsederken "the" kullanılır.' },
        { q: 'My teacher helps ______ with our project.', options: ['we', 'us', 'our', 'they'], answer: 1, explain: 'Fiilden sonra nesne zamiri (Object Pronoun) gelir: helps us.' },
        { q: 'We ______ Republic Day on 29th October.', options: ['celebrate', 'borrow', 'recycle', 'predict'], answer: 0, explain: 'Celebrate = kutlamak.' }
      ]
    },
    {
      week: 4, term: 1, themeId: 'theme-1', themeNumber: 1,
      badge: 'Tema Mührü', badgeType: 'seal',
      title: 'Theme 1 Uygulama Haftası ve Süreli Bomba Testi',
      focus: 'Theme 1 Sıralı 4 Etkinlik + 20 Soruluk 15 Dakikalık Test',
      duration: '45 dk', actionTab: 'test',
      remember: '1. Tema Mührü için 4 sıralı etkinliği (boşluk doldurma, sürükleme, seçenekli, yazma), 20 soruluk süreli testi (15 dk / 4 can) ve Ünite Kelime Etkinliğini tamamla!',
      goals: [
        'Theme 1 Sıralı Etkinlikler sekmesindeki 4 aşamayı kilitlerini açarak tamamla.',
        'Theme 1 20 Soruluk Konu Sonu Testini 15 dakika içinde 4 canla patlamadan geç.',
        'Yanlış yaptığın soruları inceleyip önemli kuralları İngilizce Not Defterine kaydet.'
      ],
      words: [
        { word: 'rehearsal', tr: 'prova' },
        { word: 'tournament', tr: 'turnuva' },
        { word: 'responsibility', tr: 'sorumluluk' },
        { word: 'celebrate', tr: 'kutlamak' }
      ],
      miniCheck: [
        { q: 'They have a choir ______ before the big show.', options: ['rehearsal', 'blanket', 'lorry', 'drought'], answer: 0, explain: 'Rehearsal = gösteri/tören öncesi prova.' },
        { q: '______ does the school bell ring? — At 8:30.', options: ['Who', 'Where', 'What time', 'Whose'], answer: 2, explain: 'Saat sorarken "What time" kullanılır.' },
        { q: 'She ______ late for school because she wakes up early.', options: ['is never', 'never is', 'don’t', 'doesn’t is'], answer: 0, explain: 'Sıklık zarfı "is" fiilinden sonra gelir: is never.' }
      ]
    },

    /* ========================================================================
       1. DÖNEM — THEME 2: CLASSROOM LIFE & LEARNING (Hafta 5–8)
       ======================================================================== */
    {
      week: 5, term: 1, themeId: 'theme-2', themeNumber: 2,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Ders Çalışma Rutinleri: Present Continuous vs. Simple Present',
      focus: 'Şu an olan eylemler (now, at the moment) vs. alışkanlıklar (every day)',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Alışkanlıklar ve günlük rutinler için Simple Present (every day, usually), şu anda yapılan eylemler için Present Continuous (am/is/are + V-ing) kullanılır.',
      goals: [
        'Theme 2 Konu Anlatımı 1. bölümü incele ve iki zamanın farkını karşılaştır.',
        'Şu an yaptığın 2 işi ve her gün yaptığın 2 çalışma alışkanlığını yaz.',
        'Haftanın çalışma ve öğrenme kelimelerini sesli dinle.'
      ],
      words: [
        { word: 'revise', tr: 'tekrar etmek' },
        { word: 'habit', tr: 'alışkanlık' },
        { word: 'research', tr: 'araştırma' },
        { word: 'diary', tr: 'günlük' }
      ],
      miniCheck: [
        { q: 'Look! The students ______ a science experiment right now.', options: ['do', 'does', 'are doing', 'did'], answer: 2, explain: '"Look!" ve "right now" şu anı gösterir → Present Continuous: are doing.' },
        { q: 'Ece ______ her vocabulary notes every evening.', options: ['revise', 'revises', 'is revising', 'revising'], answer: 1, explain: '"Every evening" düzenli alışkanlık bildirir → Simple Present: revises.' },
        { q: '"Revise" fiilinin anlamı hangisidir?', options: ['Unutmak', 'Tekrar etmek / gözden geçirmek', 'Silmek', 'Beklemek'], answer: 1, explain: 'Revise = dersleri veya notları tekrar etmek.' }
      ]
    },
    {
      week: 6, term: 1, themeId: 'theme-2', themeNumber: 2,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Onaylama Soruları (Question Tags) ve Öğrenme Yöntemleri',
      focus: 'Question Tags (olumlu → olumsuz, olumsuz → olumlu) & How often?',
      duration: '35 dk', actionTab: 'summary',
      remember: 'Question Tag kuralı: Ana cümle OLUMLU ise kuyruk soru OLUMSUZ; ana cümle OLUMSUZ ise kuyruk soru OLUMLU olur (You study hard, don’t you?).',
      goals: [
        'Theme 2 Özet ve Anahtar Kelimeler sekmesinden Question Tags kurallarını incele.',
        'Brainstorming, feedback ve touchscreen gibi öğrenme teknolojisi kelimelerini not al.',
        'Theme 2 "Konuyu Öğrendim mi?" kontrolünü çöz.'
      ],
      words: [
        { word: 'method', tr: 'yöntem' },
        { word: 'brainstorming', tr: 'beyin fırtınası' },
        { word: 'feedback', tr: 'geri bildirim' },
        { word: 'touchscreen', tr: 'dokunmatik ekran' }
      ],
      miniCheck: [
        { q: 'She likes group projects, ______?', options: ['does she', 'doesn’t she', 'isn’t she', 'don’t she'], answer: 1, explain: 'Olumlu geniş zaman (likes) → olumsuz kuyruk soru: doesn’t she?' },
        { q: 'They aren’t using the smartboard now, ______?', options: ['are they', 'aren’t they', 'do they', 'isn’t it'], answer: 0, explain: 'Olumsuz cümle (aren’t) → olumlu kuyruk soru: are they?' },
        { q: '______ do you review your English notebook? — Twice a week.', options: ['How many', 'How often', 'Who', 'Where'], answer: 1, explain: 'Sıklık sorarken "How often?" kullanılır (twice a week = haftada iki kez).' }
      ]
    },
    {
      week: 7, term: 1, themeId: 'theme-2', themeNumber: 2,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: '100–500 Sayıları, 1st–50th Sıra Sayıları ve Zarflar',
      focus: 'Cardinal Numbers (100–500), Ordinal Numbers (1st–50th) & Adverbs (-ly)',
      duration: '40 dk', actionTab: 'paragraph',
      remember: 'Sıra sayılarında 1st (first), 2nd (second), 3rd (third) özeldir; diğer çoğu sayı -th alır. Birçok durum zarfı sıfata -ly eklenerek yapılır (silent → silently).',
      goals: [
        '100’den 500’e kadar sayıları ve 1st–50th sıra sayılarını örneklerle pekiştir.',
        'Theme 2 Tıklanabilir Paragrafını oku ve İnteraktif Hikâyeyi tamamla.',
        'Theme 2 Sıralı Etkinliklerin ilk 2 aşamasını çöz.'
      ],
      words: [
        { word: 'silently', tr: 'sessizce' },
        { word: 'regularly', tr: 'düzenli olarak' },
        { word: 'effective', tr: 'etkili' },
        { word: 'review', tr: 'gözden geçirmek' }
      ],
      miniCheck: [
        { q: '"Three hundred and forty-five" hangi sayıdır?', options: ['354', '345', '435', '245'], answer: 1, explain: 'Three hundred (300) + forty-five (45) = 345.' },
        { q: 'Please read your book ______ in the library.', options: ['silent', 'silently', 'silence', 'regular'], answer: 1, explain: 'Fiilin nasıl yapıldığını anlatmak için zarf kullanılır: silently.' },
        { q: '22nd sıra sayısının doğru yazılışı hangisidir?', options: ['twenty-two', 'twenty-second', 'twenty-twoth', 'twelfth'], answer: 1, explain: '22nd = twenty-second.' }
      ]
    },
    {
      week: 8, term: 1, themeId: 'theme-2', themeNumber: 2,
      badge: '1. Yazılı Hazırlık', badgeType: 'exam',
      title: '1. Dönem 1. Yazılı Hazırlık + Theme 2 Süreli Test',
      focus: 'Theme 1 & Theme 2 Karma Tekrar + 2. Tema Mührü',
      duration: '50 dk', actionTab: 'test',
      remember: '1. Yazılı öncesi Simple Present, Present Continuous, sıklık zarfları, emir cümleleri, Question Tags ve 100–500 sayılarından emin ol!',
      goals: [
        'Theme 2 Sıralı Etkinliklerin tamamını ve 20 soruluk Süreli Testi (15 dk / 4 can) bitir.',
        'Theme 1 ve Theme 2 Özet sekmelerini 10 dakikada hızlıca gözden geçir.',
        'Not Defterindeki kelimelerden kendine 10 soruluk sözlü prova yap.'
      ],
      words: [
        { word: 'level', tr: 'seviye' },
        { word: 'rest', tr: 'dinlenmek' },
        { word: 'effective', tr: 'etkili' },
        { word: 'habit', tr: 'alışkanlık' }
      ],
      miniCheck: [
        { q: 'We usually ______ at 9 o’clock, but today we ______ a quiz.', options: ['read / are having', 'are reading / have', 'reads / has', 'reading / had'], answer: 0, explain: '"Usually" → Simple Present (read); "today/şu anki özel durum" → Present Continuous (are having).' },
        { q: 'Kerem studies regularly, ______?', options: ['is he', 'doesn’t he', 'does he', 'aren’t he'], answer: 1, explain: 'Studies (Simple Present, he) → doesn’t he?' },
        { q: 'Taking short breaks helps you learn more ______.', options: ['effectively', 'noisy', 'lazy', 'rude'], answer: 0, explain: 'Effectively = etkili bir şekilde.' }
      ]
    },

    /* ========================================================================
       1. DÖNEM — THEME 3: PERSONAL LIFE & WELL-BEING (Hafta 9–13)
       ======================================================================== */
    {
      week: 9, term: 1, themeId: 'theme-3', themeNumber: 3,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Dış Görünüş, Kıyafetler ve Sahiplik (have got / Whose)',
      focus: 'Body parts, clothes, have got / has got & Whose...?',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'I/you/we/they ile "have got", he/she/it ile "has got" kullanılır. Bir eşyanın kime ait olduğunu sormak için "Whose...?" sorusu sorulur.',
      goals: [
        'Theme 3 Konu Anlatımı 1. bölümü (have got / has got & Whose) oku.',
        'Kendi dış görünüşünü ve en sevdiğin kıyafetleri anlatan 3 cümle kur.',
        'Trainers, bracelet, necklace, wallet kelimelerini telaffuz et.'
      ],
      words: [
        { word: 'trainers', tr: 'spor ayakkabı' },
        { word: 'bracelet', tr: 'bileklik' },
        { word: 'necklace', tr: 'kolye' },
        { word: 'wallet', tr: 'cüzdan' }
      ],
      miniCheck: [
        { q: 'Zeynep ______ long curly hair and brown eyes.', options: ['have got', 'has got', 'are', 'is have'], answer: 1, explain: 'Zeynep (she) öznesiyle "has got" kullanılır.' },
        { q: '______ trainers are these? — They are Mert’s.', options: ['Who', 'What', 'Whose', 'Where'], answer: 2, explain: 'Aidiyet/sahiplik sorarken "Whose" kullanılır.' },
        { q: '"Bracelet" kelimesi hangi aksesuardır?', options: ['Cüzdan', 'Bileklik', 'Gözlük', 'Şapka'], answer: 1, explain: 'Bracelet = bileklik.' }
      ]
    },
    {
      week: 10, term: 1, themeId: 'theme-3', themeNumber: 3,
      badge: 'Ara Tatil Tekrarı', badgeType: 'break',
      title: 'Kişilik Özellikleri & 1. Dönem Ara Tatil Hafif Tekrarı',
      focus: 'Personality adjectives (clever, patient, polite, organized...)',
      duration: '30 dk', actionTab: 'summary',
      remember: 'Dış görünüşü sormak için "What does she look like?", kişiliği sormak için "What is she like?" sorusu kullanılır!',
      goals: [
        'Ara tatilde yorulmadan günde 10 dk Theme 1–3 anahtar kelimelerini gözden geçir.',
        'En yakın arkadaşının 3 kişilik özelliğini İngilizce olarak Not Defterine yaz.',
        'Olumlu ve olumsuz kişilik sıfatlarını (polite ↔ rude, tidy ↔ messy, hardworking ↔ lazy) eşleştir.'
      ],
      words: [
        { word: 'clever', tr: 'zeki' },
        { word: 'patient', tr: 'sabırlı' },
        { word: 'polite', tr: 'kibar' },
        { word: 'organized', tr: 'düzenli / planlı' }
      ],
      miniCheck: [
        { q: 'A: What is your brother like? — B: ______.', options: ['He has got short hair.', 'He is very patient and polite.', 'He wears blue trainers.', 'He likes football.'], answer: 1, explain: '"What is ... like?" kişilik özelliğini sorar.' },
        { q: '"Polite" sıfatının zıt anlamlısı hangisidir?', options: ['Clever', 'Tidy', 'Rude', 'Brilliant'], answer: 2, explain: 'Polite (kibar) ↔ Rude (kaba).' },
        { q: 'Selin always keeps her desk clean. She is very ______.', options: ['tidy', 'lazy', 'rude', 'crowded'], answer: 0, explain: 'Tidy = düzenli, tertipli.' }
      ]
    },
    {
      week: 11, term: 1, themeId: 'theme-3', themeNumber: 3,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Karşılaştırma Sıfatları (Comparative Adjectives)',
      focus: 'Short adjectives (-er than) vs. Long adjectives (more ... than)',
      duration: '40 dk', actionTab: 'lesson',
      remember: 'İki kişi veya nesneyi karşılaştırırken kısa sıfatlara -er (taller than), uzun sıfatların önüne "more" (more organized than) getirilir. Düzensiz: good → better, bad → worse.',
      goals: [
        'Theme 3 Konu Anlatımı 2. bölümü (Comparatives) dikkatlice oku.',
        'Kendi sınıfından veya ailenden 2 kişiyi karşılaştıran 4 cümle yaz.',
        'Düzensiz sıfatları (good → better, bad → worse, far → farther) ezberle.'
      ],
      words: [
        { word: 'imaginative', tr: 'hayal gücü geniş' },
        { word: 'independent', tr: 'bağımsız' },
        { word: 'brilliant', tr: 'harika / parlak zekâlı' },
        { word: 'lazy', tr: 'tembel' }
      ],
      miniCheck: [
        { q: 'Deniz is ______ than his little brother.', options: ['tall', 'taller', 'tallest', 'more tall'], answer: 1, explain: '"Tall" tek hecelidir; iki kişiyi karşılaştırırken "taller than" olur.' },
        { q: 'This storybook is ______ than the old one.', options: ['more imaginative', 'imaginativer', 'most imaginative', 'imaginative'], answer: 0, explain: 'Uzun sıfatların karşılaştırması "more + sıfat + than" ile yapılır.' },
        { q: 'My English grade is ______ than last term.', options: ['gooder', 'more good', 'better', 'best'], answer: 2, explain: '"Good" düzensizdir; comparative biçimi "better" olur.' }
      ]
    },
    {
      week: 12, term: 1, themeId: 'theme-3', themeNumber: 3,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Üstünlük Sıfatları (Superlative Adjectives)',
      focus: 'the -est / the most ... & irregulars (the best, the worst)',
      duration: '40 dk', actionTab: 'paragraph',
      remember: 'Üç veya daha fazla varlık içinde "en" olanı söylerken kısa sıfatlarda "the + -est", uzun sıfatlarda "the most + sıfat" kullanılır (the cleverest, the most polite, the best).',
      goals: [
        'Theme 3 Konu Anlatımı 3. bölümü (Superlatives) ve "Konuyu Öğrendim mi?" testini tamamla.',
        'Theme 3 Tıklanabilir Paragrafını okuyup tüm karşılaştırma ve üstünlük sıfatlarını fark et.',
        'İnteraktif Hikâye Oluşturucuda kendi karakter paragrafını oluştur.'
      ],
      words: [
        { word: 'rude', tr: 'kaba' },
        { word: 'tidy', tr: 'düzenli / tertipli' },
        { word: 'patient', tr: 'sabırlı' },
        { word: 'clever', tr: 'zeki' }
      ],
      miniCheck: [
        { q: 'Arda is ______ student in our class.', options: ['cleverer', 'the cleverest', 'most cleverer', 'clever'], answer: 1, explain: '"In our class" tüm sınıf içinde en üstünlüğü gösterir → the cleverest.' },
        { q: 'She is ______ person I know.', options: ['the most patient', 'more patient', 'patientest', 'the patienter'], answer: 0, explain: 'Uzun sıfatların superlative biçimi "the most + sıfat"tır.' },
        { q: 'Today is ______ day of the week!', options: ['the goodest', 'better', 'the best', 'more good'], answer: 2, explain: '"Good" sıfatının üstünlük (superlative) biçimi "the best"tir.' }
      ]
    },
    {
      week: 13, term: 1, themeId: 'theme-3', themeNumber: 3,
      badge: 'Tema Mührü', badgeType: 'seal',
      title: 'Theme 3 Etkinlik Haftası ve Süreli Test',
      focus: 'Theme 3 Sıralı 4 Etkinlik + 20 Soruluk Süreli Test (3. Tema Mührü)',
      duration: '45 dk', actionTab: 'test',
      remember: 'Comparative (2 şey: -er / more ... than) ile Superlative (grup içinde en: the -est / the most ...) arasındaki farkı karıştırma! 20 soruluk testi (15 dk / 4 can) ve Kelime Etkinliğini bitir.',
      goals: [
        'Theme 3 Sıralı 4 Etkinliğin tüm kilitlerini açarak tamamla.',
        'Theme 3 20 Soruluk Süreli Testi 4 canla bitirip 3. Tema Mührünü kazan.',
        'Kendi kişilik ve kıyafet sözlüğünü Not Defterinde güncelle.'
      ],
      words: [
        { word: 'brilliant', tr: 'parlak / harika' },
        { word: 'independent', tr: 'bağımsız' },
        { word: 'organized', tr: 'düzenli' },
        { word: 'wallet', tr: 'cüzdan' }
      ],
      miniCheck: [
        { q: 'A cheetah is ______ than a rabbit, and it is ______ land animal.', options: ['faster / the fastest', 'fastest / faster', 'more fast / most fast', 'fast / faster'], answer: 0, explain: 'İki hayvanı karşılaştırırken "faster", tüm kara hayvanları içinde "the fastest".' },
        { q: '______ your cousin got blue eyes?', options: ['Have', 'Has', 'Does', 'Is'], answer: 1, explain: '"Your cousin" (he/she) ile "Has ... got" sorusu kurulur.' },
        { q: 'A person who makes creative stories is ______.', options: ['imaginative', 'rude', 'lazy', 'sour'], answer: 0, explain: 'Imaginative = hayal gücü geniş, yaratıcı.' }
      ]
    },

    /* ========================================================================
       1. DÖNEM — THEME 4: FAMILY LIFE & HOME (Hafta 14–18)
       ======================================================================== */
    {
      week: 14, term: 1, themeId: 'theme-4', themeNumber: 4,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Aile Meslekleri, Çalışma Yerleri ve Ev Türleri',
      focus: 'Family jobs (professor, lawyer, dentist, journalist) & home types',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Meslekleri söylerken tekil isimlerden önce mutlaka "a / an" kullanılır: "My aunt is a lawyer", "My uncle is an officer".',
      goals: [
        'Theme 4 Konu Anlatımı 1. bölümü oku ve meslek–iş yeri eşleştirmelerini öğren.',
        'Ailendeki kişilerin mesleklerini ve ev türlerini anlatan 3 cümle yaz.',
        'Apartment ve detached house farkını örnek cümlelerle pekiştir.'
      ],
      words: [
        { word: 'apartment', tr: 'apartman dairesi' },
        { word: 'detached house', tr: 'müstakil ev' },
        { word: 'lawyer', tr: 'avukat' },
        { word: 'journalist', tr: 'gazeteci' }
      ],
      miniCheck: [
        { q: 'A ______ checks and takes care of people’s teeth.', options: ['lawyer', 'dentist', 'journalist', 'professor'], answer: 1, explain: 'Dentist = diş hekimi.' },
        { q: 'My grandparents live in a quiet ______ with a big garden.', options: ['detached house', 'traffic jam', 'platform', 'hurricane'], answer: 0, explain: 'Detached house = müstakil ev.' },
        { q: 'A ______ writes news articles for newspapers or TV.', options: ['dentist', 'officer', 'journalist', 'businessman'], answer: 2, explain: 'Journalist = gazeteci.' }
      ]
    },
    {
      week: 15, term: 1, themeId: 'theme-4', themeNumber: 4,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Evin Bölümleri, Eşyalar ve Gelecek Planları',
      focus: 'Rooms, furniture & Present Continuous for Future Arrangements',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Kesinleşmiş yakın gelecek randevu ve planları için Present Continuous kullanılır (tomorrow, next weekend): "We are visiting our grandma on Sunday."',
      goals: [
        'Theme 4 Konu Anlatımı 2. bölümü (Future Arrangements) incele.',
        'Ev eşyaları (furniture, curtain, blanket, refrigerator) kelimelerini sesli dinle.',
        'Bu hafta sonu ailenle yapacağın 2 kesin planı İngilizce yaz.'
      ],
      words: [
        { word: 'furniture', tr: 'mobilya' },
        { word: 'upstairs', tr: 'üst kat / yukarıda' },
        { word: 'curtain', tr: 'perde' },
        { word: 'refrigerator', tr: 'buzdolabı' }
      ],
      miniCheck: [
        { q: 'We ______ dinner with my aunt tomorrow evening.', options: ['are having', 'had', 'has', 'having'], answer: 0, explain: '"Tomorrow evening" kesinleşmiş aile planı → Present Continuous: are having.' },
        { q: 'We keep milk and fresh vegetables in the ______.', options: ['curtain', 'blanket', 'refrigerator', 'wallet'], answer: 2, explain: 'Refrigerator = buzdolabı.' },
        { q: 'My bedroom is ______, on the second floor.', options: ['upstairs', 'downstairs', 'spicy', 'ancient'], answer: 0, explain: 'Upstairs = üst katta.' }
      ]
    },
    {
      week: 16, term: 1, themeId: 'theme-4', themeNumber: 4,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Zaman Çizelgeleri ve Dönüşlü Zamirler (Reflexive Pronouns)',
      focus: 'Simple Present for Schedules & myself / yourself / himself / ourselves',
      duration: '40 dk', actionTab: 'paragraph',
      remember: 'Tren, otobüs, okul gibi sabit tarifeler için Simple Present ("The train leaves at 9:00"); işi öznenin kendisinin yaptığını vurgulamak için dönüşlü zamir ("by myself") kullanılır.',
      goals: [
        'Theme 4 Konu Anlatımı 3. bölümü ve "Konuyu Öğrendim mi?" kontrolünü çöz.',
        'Theme 4 Tıklanabilir Paragrafını okuyup İnteraktif Aile Hikâyesini oluştur.',
        'Tüm dönüşlü zamirleri (myself, yourself, himself, herself, itself, ourselves, themselves) tabloya çıkar.'
      ],
      words: [
        { word: 'downstairs', tr: 'alt kat / aşağıda' },
        { word: 'blanket', tr: 'battaniye' },
        { word: 'professor', tr: 'profesör' },
        { word: 'businessman', tr: 'iş insanı' }
      ],
      miniCheck: [
        { q: 'The school bus ______ at 7:45 every morning.', options: ['is leaving', 'leaves', 'leave', 'left'], answer: 1, explain: 'Sabit ulaşım tarifelerinde Simple Present kullanılır: leaves.' },
        { q: 'My little brother can tie his shoes by ______.', options: ['myself', 'herself', 'himself', 'themselves'], answer: 2, explain: '"My little brother" (he) → himself.' },
        { q: 'We prepared the breakfast all by ______.', options: ['ourselves', 'myself', 'itself', 'himself'], answer: 0, explain: '"We" öznesinin dönüşlü zamiri "ourselves"dir.' }
      ]
    },
    {
      week: 17, term: 1, themeId: 'theme-4', themeNumber: 4,
      badge: '2. Yazılı Hazırlık', badgeType: 'exam',
      title: '1. Dönem 2. Yazılı Hazırlık (Theme 1–4 Genel Tekrar)',
      focus: 'Theme 3 & Theme 4 ağırlıklı tüm 1. Dönem gramer ve kelime tekrarı',
      duration: '50 dk', actionTab: 'activities',
      remember: '2. Yazılıda en çok sorulanlar: Comparatives / Superlatives, have got / has got, meslekler, kesin gelecek planları (Present Continuous) ve dönüşlü zamirler!',
      goals: [
        'Theme 4 Sıralı 4 Etkinliğin tamamını bitir.',
        'Theme 3 ve Theme 4 Özet sekmelerindeki kuralları hızlıca gözden geçir.',
        'Zorlandığın kelimeleri Not Defterine "1. Dönem 2. Yazılı" başlığıyla topla.'
      ],
      words: [
        { word: 'officer', tr: 'memur / görevli' },
        { word: 'dentist', tr: 'diş hekimi' },
        { word: 'lawyer', tr: 'avukat' },
        { word: 'detached house', tr: 'müstakil ev' }
      ],
      miniCheck: [
        { q: 'Our new apartment is ______ than our old house.', options: ['bigger', 'biggest', 'more big', 'the bigger'], answer: 0, explain: 'Big → bigger than (iki evi karşılaştırma).' },
        { q: 'She looked at ______ in the mirror before leaving.', options: ['himself', 'herself', 'myself', 'ourselves'], answer: 1, explain: '"She" → herself.' },
        { q: 'The plane to Ankara ______ at 10:15 tomorrow.', options: ['departs', 'depart', 'departed', 'departing'], answer: 0, explain: 'Sabit uçuş tarifeleri Simple Present ile anlatılır: departs.' }
      ]
    },
    {
      week: 18, term: 1, themeId: 'theme-4', themeNumber: 4,
      badge: 'Tema Mührü', badgeType: 'seal',
      title: '1. Dönem Finali: Theme 4 Süreli Test ve Yarıyıl Özeti',
      focus: 'Theme 4 20 Soruluk Bomba Testi + 1. Dönem 4 Mühür Tamamlama',
      duration: '45 dk', actionTab: 'test',
      remember: 'Tebrikler! 1. Dönemin son haftasındasın. Theme 4\'ün 20 soruluk testini (15 dk / 4 can) ve Kelime Etkinliğini geçerek ilk 4 mührün tamamını koleksiyonuna ekle!',
      goals: [
        'Theme 4 20 Soruluk Süreli Testi 15 dakika içinde 4 canla tamamla.',
        'Genel İlerleme Çubuğunda Theme 1–4 adımlarının eksiksiz olduğunu kontrol et.',
        'Yarıyıl tatilinde her hafta 1 İngilizce paragraf okuma hedefi koy.'
      ],
      words: [
        { word: 'apartment', tr: 'daire' },
        { word: 'furniture', tr: 'mobilya' },
        { word: 'professor', tr: 'profesör' },
        { word: 'blanket', tr: 'battaniye' }
      ],
      miniCheck: [
        { q: 'My parents ______ to Izmir next Saturday.', options: ['are travelling', 'travels', 'travelled', 'travelled are'], answer: 0, explain: 'Kesin gelecek seyahat planı → Present Continuous: are travelling.' },
        { q: 'Which room is usually for cooking?', options: ['Kitchen', 'Curtain', 'Wallet', 'Platform'], answer: 0, explain: 'Kitchen = mutfak.' },
        { q: 'I finished my homework by ______.', options: ['himself', 'myself', 'yourself', 'themselves'], answer: 1, explain: '"I" öznesiyle "myself" kullanılır.' }
      ]
    },

    /* ========================================================================
       2. DÖNEM — THEME 5: NEIGHBOURHOOD, CITY & SOCIAL LIFE (Hafta 19–22)
       ======================================================================== */
    {
      week: 19, term: 2, themeId: 'theme-5', themeNumber: 5,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: '2. Dönem Başlangıcı: Şehir Festivalleri ve "was / were"',
      focus: 'Simple Past of "to be" (was / were / wasn’t / weren’t) & city events',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Geçmişte durum anlatırken I/he/she/it ile "was", you/we/they ile "were" kullanılır (yesterday, last week, two days ago).',
      goals: [
        'Theme 5 Konu Anlatımı 1. bölümü (was / were & Question Tags) oku.',
        'Geçen hafta sonu nerede olduğunu anlatan 3 "was/were" cümlesi yaz.',
        'Festival, audience, perform kelimelerini dinleyip tekrar et.'
      ],
      words: [
        { word: 'festival', tr: 'festival / şenlik' },
        { word: 'audience', tr: 'izleyici topluluğu' },
        { word: 'perform', tr: 'sahnelemek / performans sergilemek' },
        { word: 'downtown', tr: 'şehir merkezi' }
      ],
      miniCheck: [
        { q: 'The music festival ______ amazing last night!', options: ['is', 'was', 'were', 'are'], answer: 1, explain: '"Last night" geçmiş zamandır ve tekil özneyle "was" kullanılır.' },
        { q: '______ your friends at the city park yesterday?', options: ['Was', 'Were', 'Did', 'Are'], answer: 1, explain: '"Your friends" (they) ile geçmişte "Were" kullanılır.' },
        { q: 'The ______ clapped loudly after the concert.', options: ['audience', 'lorry', 'blanket', 'recipe'], answer: 0, explain: 'Audience = izleyici/seyirci.' }
      ]
    },
    {
      week: 20, term: 2, themeId: 'theme-5', themeNumber: 5,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Downtown vs. Village: Şehir Merkezi ve Ulaşım',
      focus: 'Comparing city & village life + public transport vocabulary',
      duration: '35 dk', actionTab: 'summary',
      remember: 'Downtown (şehir merkezi) kalabalık ve hareketlidir (crowded, traffic jam); village (köy) ise daha sakin ve huzurludur (peaceful, quieter).',
      goals: [
        'Theme 5 Özet ve Anahtar Kelimeler sekmesinden şehir ve ulaşım kelimelerini çalış.',
        'Şehir merkezi ile köy yaşamını karşılaştıran 3 Comparative cümle yaz.',
        'Tram, underground, railway, lorry gibi ulaşım araçlarını ayır.'
      ],
      words: [
        { word: 'crowded', tr: 'kalabalık' },
        { word: 'traffic jam', tr: 'trafik sıkışıklığı' },
        { word: 'peaceful', tr: 'huzurlu / sakin' },
        { word: 'public transport', tr: 'toplu taşıma' }
      ],
      miniCheck: [
        { q: 'A village is usually more ______ than downtown.', options: ['crowded', 'peaceful', 'noisy', 'traffic jam'], answer: 1, explain: 'Peaceful = huzurlu, sakin.' },
        { q: 'We waited on ______ 4 for the express train.', options: ['platform', 'curtain', 'ingredient', 'planet'], answer: 0, explain: 'Platform = tren/metro peronu.' },
        { q: 'Using ______ helps reduce traffic jams in big cities.', options: ['public transport', 'rehearsal', 'drought', 'necklace'], answer: 0, explain: 'Public transport = toplu taşıma.' }
      ]
    },
    {
      week: 21, term: 2, themeId: 'theme-5', themeNumber: 5,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Gerunds (V-ing), Infinitives (to + V1) ve Edatlar',
      focus: 'enjoy/like + V-ing vs. want/decide + to V1 & Prepositions (in/on/at/by)',
      duration: '40 dk', actionTab: 'paragraph',
      remember: '"enjoy, love, hate" sonrası fiile -ing (enjoy walking), "want, plan, decide" sonrası "to + V1" (want to visit) gelir. Ulaşım araçlarıyla "by" (by tram, by bus), yaya için "on foot" kullanılır.',
      goals: [
        'Theme 5 Konu Anlatımı 2. ve 3. bölümleri oku, "Konuyu Öğrendim mi?" sorularını çöz.',
        'Theme 5 Tıklanabilir Paragrafını oku ve İnteraktif Şehir Hikâyesini tamamla.',
        'Okula nasıl gittiğini anlatan 3 edatlı cümle (by bus, on foot, at 8:00) yaz.'
      ],
      words: [
        { word: 'tram', tr: 'tramvay' },
        { word: 'underground', tr: 'metro' },
        { word: 'railway', tr: 'demir yolu' },
        { word: 'rush', tr: 'acele etmek / yoğun saat' }
      ],
      miniCheck: [
        { q: 'I really enjoy ______ around the old neighbourhood.', options: ['walk', 'to walk', 'walking', 'walked'], answer: 2, explain: '"Enjoy" fiilinden sonra Gerund (V-ing) gelir: enjoy walking.' },
        { q: 'We decided ______ the art museum on Saturday.', options: ['visiting', 'to visit', 'visit', 'visited'], answer: 1, explain: '"Decide" fiilinden sonra Infinitive (to + V1) gelir: decided to visit.' },
        { q: 'My father goes to work ______ underground every day.', options: ['on', 'in', 'by', 'at'], answer: 2, explain: 'Ulaşım araçlarıyla "by" kullanılır: by underground.' }
      ]
    },
    {
      week: 22, term: 2, themeId: 'theme-5', themeNumber: 5,
      badge: 'Tema Mührü', badgeType: 'seal',
      title: 'Theme 5 Downtown Pratiği ve Süreli Test',
      focus: 'Theme 5 Sıralı 4 Etkinlik + 20 Soruluk Süreli Test (5. Tema Mührü)',
      duration: '45 dk', actionTab: 'test',
      remember: 'Was/were, Gerund/Infinitive ve Downtown karşılaştırma sorularını pekiştirip 20 soruluk testi (15 dk / 4 can) ve Kelime Etkinliğini tamamlayarak 5. Tema Mührünü kazan!',
      goals: [
        'Theme 5 Sıralı Etkinlikler sekmesindeki 4 görevi eksiksiz tamamla.',
        'Theme 5 20 Soruluk Süreli Testi 4 canla patlamadan bitir.',
        'Şehir yaşamı kelimelerini Not Defterine kaydet.'
      ],
      words: [
        { word: 'platform', tr: 'peron' },
        { word: 'lorry', tr: 'kamyon' },
        { word: 'downtown', tr: 'şehir merkezi' },
        { word: 'crowded', tr: 'kalabalık' }
      ],
      miniCheck: [
        { q: 'The streets weren’t crowded on Sunday morning, ______?', options: ['were they', 'weren’t they', 'was it', 'did they'], answer: 0, explain: 'Olumsuz "weren’t" → olumlu Question Tag: were they?' },
        { q: 'She goes to school ______ foot because it is very close.', options: ['by', 'on', 'in', 'with'], answer: 1, explain: 'Yürüyerek = on foot.' },
        { q: 'A big vehicle that carries heavy goods on roads is a ______.', options: ['lorry', 'tram', 'audience', 'festival'], answer: 0, explain: 'Lorry = kamyon.' }
      ]
    },

    /* ========================================================================
       2. DÖNEM — THEME 6: LIFE IN THE WORLD & CULTURE (Hafta 23–26)
       ======================================================================== */
    {
      week: 23, term: 2, themeId: 'theme-6', themeNumber: 6,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Ülkeler, Milliyetler, Diller ve Başkentler',
      focus: 'Countries, nationalities, languages & capitals',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Ülke, milliyet ve dil adları İngilizcede her zaman BÜYÜK harfle başlar: Türkiye / Turkish, Japan / Japanese, Italy / Italian, France / French.',
      goals: [
        'Theme 6 Konu Anlatımı 1. bölümü oku ve ülke–milliyet–dil tablosunu incele.',
        'Görmek istediğin 3 ülkeyi, başkentini ve konuşulan dilini Not Defterine yaz.',
        'Capital, heritage ve tradition kelimelerini sesli tekrar et.'
      ],
      words: [
        { word: 'capital', tr: 'başkent' },
        { word: 'tradition', tr: 'gelenek' },
        { word: 'heritage', tr: 'kültürel miras' },
        { word: 'experience', tr: 'deneyim / tecrübe' }
      ],
      miniCheck: [
        { q: 'People in Japan are ______ and they speak ______.', options: ['Japan / Japanese', 'Japanese / Japanese', 'Japanish / Japan', 'Japon / English'], answer: 1, explain: 'Ülke: Japan; Milliyet ve Dil: Japanese.' },
        { q: 'Ankara is the ______ city of Türkiye.', options: ['cuisine', 'capital', 'recipe', 'sour'], answer: 1, explain: 'Capital = başkent.' },
        { q: 'Göbeklitepe is an important part of world cultural ______.', options: ['heritage', 'lorry', 'traffic', 'blizzard'], answer: 0, explain: 'Cultural heritage = kültürel miras.' }
      ]
    },
    {
      week: 24, term: 2, themeId: 'theme-6', themeNumber: 6,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Dünya Mutfakları, Tatlar ve Yemek Tarifleri',
      focus: 'World cuisines, taste adjectives (spicy, sour, crunchy, flavourful)',
      duration: '35 dk', actionTab: 'summary',
      remember: 'Yemekleri tanımlarken: spicy (baharatlı/acılı), sour (ekşi), crunchy (çıtır), flavourful (lezzetli/aromalı), homemade (ev yapımı).',
      goals: [
        'Theme 6 Özet & Anahtar Kelimeler sekmesindeki yemek ve tat kelimelerini çalış.',
        'En sevdiğin Türk yemeğinin malzemelerini (ingredients) 3 İngilizce cümleyle tanıt.',
        'Appetizer, main course ve recipe kavramlarını öğren.'
      ],
      words: [
        { word: 'cuisine', tr: 'mutfak (kültürü)' },
        { word: 'ingredient', tr: 'malzeme' },
        { word: 'crunchy', tr: 'çıtır' },
        { word: 'spicy', tr: 'baharatlı / acılı' }
      ],
      miniCheck: [
        { q: 'Lemons taste very ______.', options: ['sour', 'crowded', 'polite', 'independent'], answer: 0, explain: 'Sour = ekşi.' },
        { q: 'A small dish you eat before the main course is an ______.', options: ['appetizer', 'apartment', 'assembly', 'atmosphere'], answer: 0, explain: 'Appetizer = başlangıç yemeği / meze.' },
        { q: 'My grandmother’s ______ soup is always delicious.', options: ['homemade', 'underground', 'rude', 'lazy'], answer: 0, explain: 'Homemade = ev yapımı.' }
      ]
    },
    {
      week: 25, term: 2, themeId: 'theme-6', themeNumber: 6,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Simple Past Tense (Düzenli Fiiller -ed) ve Belgisiz Zamirler',
      focus: 'Regular past verbs (-ed / didn’t + V1 / Did...?) & everywhere/anywhere',
      duration: '40 dk', actionTab: 'paragraph',
      remember: 'Düzenli fiiller geçmiş zamanda -ed alır (visited, cooked, tried). Olumsuzda "didn’t + V1" ve soruda "Did + özne + V1" kullanılır — fiil yalın hâle döner!',
      goals: [
        'Theme 6 Konu Anlatımı 2. ve 3. bölümleri okuyup "Konuyu Öğrendim mi?" kontrolünü çöz.',
        'Theme 6 Tıklanabilir Paragrafını oku ve İnteraktif Dünya Turu Paragrafını oluştur.',
        'Everywhere, somewhere, anywhere, nowhere farkını örneklerle pekiştir.'
      ],
      words: [
        { word: 'flavourful', tr: 'lezzetli / aromalı' },
        { word: 'sour', tr: 'ekşi' },
        { word: 'main course', tr: 'ana yemek' },
        { word: 'recipe', tr: 'yemek tarifi' }
      ],
      miniCheck: [
        { q: 'We ______ traditional Italian pizza in Rome last summer.', options: ['try', 'tried', 'trying', 'tries'], answer: 1, explain: 'Try → tried (ünsüz + y → -ied).' },
        { q: 'She didn’t ______ the spicy soup.', options: ['liked', 'likes', 'like', 'liking'], answer: 2, explain: '"Didn’t" sonrasında fiil daima yalın (V1) kullanılır: didn’t like.' },
        { q: 'We looked ______ for my passport, and finally found it!', options: ['everywhere', 'nowhere', 'anything', 'nobody'], answer: 0, explain: 'Everywhere = her yer.' }
      ]
    },
    {
      week: 26, term: 2, themeId: 'theme-6', themeNumber: 6,
      badge: '1. Yazılı Hazırlık', badgeType: 'exam',
      title: '2. Dönem 1. Yazılı Hazırlık + Theme 6 Süreli Test',
      focus: 'Theme 5 & Theme 6 Karma Tekrar + 6. Tema Mührü',
      duration: '50 dk', actionTab: 'test',
      remember: '2. Dönem 1. Yazılıda odak noktaları: was/were, Gerund & Infinitive, Downtown/City kelimeleri, ülkeler/mutfaklar ve düzenli Simple Past Tense (-ed)!',
      goals: [
        'Theme 6 Sıralı 4 Etkinliği ve 20 Soruluk Süreli Testi (15 dk / 4 can) bitirip 6. Tema Mührünü kazan.',
        'Theme 5 ve Theme 6 Özet sekmelerini 15 dakikada gözden geçir.',
        'Not Defterindeki geçmiş zaman kurallarını ve örneklerini kontrol et.'
      ],
      words: [
        { word: 'appetizer', tr: 'başlangıç / meze' },
        { word: 'homemade', tr: 'ev yapımı' },
        { word: 'cuisine', tr: 'mutfak' },
        { word: 'tradition', tr: 'gelenek' }
      ],
      miniCheck: [
        { q: '______ you visit Topkapı Palace last weekend?', options: ['Was', 'Were', 'Did', 'Do'], answer: 2, explain: 'Geçmiş zamanda eylem fiiliyle (visit) soru "Did" ile sorulur.' },
        { q: 'They visited Kyoto last year, ______?', options: ['didn’t they', 'did they', 'weren’t they', 'don’t they'], answer: 0, explain: 'Olumlu geçmiş zaman (visited) → olumsuz kuyruk soru: didn’t they?' },
        { q: 'Which one is a taste adjective?', options: ['Crunchy', 'Platform', 'Lawyer', 'Volunteer'], answer: 0, explain: 'Crunchy = çıtır (yemek dokusu/tadı).' }
      ]
    },

    /* ========================================================================
       2. DÖNEM — THEME 7: LIFE IN NATURE & GLOBAL PROBLEMS (Hafta 27–31)
       ======================================================================== */
    {
      week: 27, term: 2, themeId: 'theme-7', themeNumber: 7,
      badge: 'Ara Tatil Tekrarı', badgeType: 'break',
      title: 'Doğa Etkinlikleri & 2. Dönem Ara Tatil Tekrarı',
      focus: 'Nature activities (camping, rafting, sailing, cycling) & hafif tekrar',
      duration: '30 dk', actionTab: 'summary',
      remember: 'Doğa sporları genellikle "go + V-ing" kalıbıyla kullanılır: go camping, go rafting, go sailing, go cycling!',
      goals: [
        'Ara tatilde Theme 7 doğa etkinlikleri kelimelerini eğlenerek öğren.',
        'En çok denemek istediğin 2 doğa sporunu İngilizce cümleyle Not Defterine yaz.',
        'Theme 5–6’dan unuttuğun 5 kelimeyi hızlıca tekrar et.'
      ],
      words: [
        { word: 'rafting', tr: 'rafting (akarsu sporu)' },
        { word: 'sailing', tr: 'yelken sporu' },
        { word: 'cycling', tr: 'bisiklet sürme' },
        { word: 'eco-friendly', tr: 'çevre dostu' }
      ],
      miniCheck: [
        { q: 'We love going ______ in the mountains during summer.', options: ['camping', 'curtain', 'lorry', 'wallet'], answer: 0, explain: 'Go camping = kampa gitmek.' },
        { q: '"Eco-friendly" ifadesi ne anlama gelir?', options: ['Çok kalabalık', 'Çevre dostu', 'Gürültülü', 'Pahalı'], answer: 1, explain: 'Eco-friendly = doğaya zarar vermeyen, çevre dostu.' },
        { q: 'My cousins went ______ on the windy lake.', options: ['sailing', 'recipe', 'assembly', 'audience'], answer: 0, explain: 'Go sailing = yelken yapmak.' }
      ]
    },
    {
      week: 28, term: 2, themeId: 'theme-7', themeNumber: 7,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Simple Past Tense (Düzensiz Fiiller — Irregular Verbs)',
      focus: 'go→went, see→saw, take→took, swim→swam, make→made, eat→ate',
      duration: '40 dk', actionTab: 'lesson',
      remember: 'Düzensiz fiiller olumlu geçmiş cümlede 2. hâllerini (V2) alır (go → went); ama "didn’t" ve "Did" gelince tekrar 1. hâle (V1) döner ("I didn’t go").',
      goals: [
        'Theme 7 Konu Anlatımı 1. bölümü (Irregular Verbs) dikkatle çalış.',
        'En sık kullanılan 10 düzensiz fiili (V1 → V2) Not Defterine mini liste olarak yaz.',
        'Geçmişte yaptığın bir doğa gezisini 3 düzensiz fiille anlat.'
      ],
      words: [
        { word: 'protect', tr: 'korumak' },
        { word: 'save', tr: 'kurtarmak / tasarruf etmek' },
        { word: 'destroy', tr: 'yok etmek / tahrip etmek' },
        { word: 'prevent', tr: 'önlemek' }
      ],
      miniCheck: [
        { q: 'Last Sunday, we ______ to the forest and ______ deer.', options: ['go / see', 'went / saw', 'goed / seed', 'going / seeing'], answer: 1, explain: 'Go → went, see → saw (düzensiz fiiller).' },
        { q: 'Did they ______ any photos near the waterfall?', options: ['took', 'takes', 'take', 'taking'], answer: 2, explain: '"Did" ile kurulan soruda fiil 1. hâlinde (V1) kalır: Did they take?' },
        { q: 'He ______ a great poster for our nature club, didn’t he?', options: ['made', 'maked', 'makes', 'making'], answer: 0, explain: 'Make → made (düzensiz geçmiş zaman).' }
      ]
    },
    {
      week: 29, term: 2, themeId: 'theme-7', themeNumber: 7,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Çevre Sorunları: must / mustn’t & have to / don’t have to',
      focus: 'Obligation, prohibition & eco-friendly rules',
      duration: '35 dk', actionTab: 'lesson',
      remember: '"must" güçlü gereklilik, "mustn’t" KESİN YASAK bildirir (You mustn’t drop rubbish). "don’t have to" ise yasak değil, "gerek yok" anlamına gelir!',
      goals: [
        'Theme 7 Konu Anlatımı 2. bölümü (must / have to) oku ve "Konuyu Öğrendim mi?" sorularını çöz.',
        'Okulun için 2 "must" ve 2 "mustn’t" çevre kuralı yaz.',
        'Pollution, recycle, reduce, rubbish kelimelerini pekiştir.'
      ],
      words: [
        { word: 'pollution', tr: 'kirlilik' },
        { word: 'recycle', tr: 'geri dönüştürmek' },
        { word: 'reduce', tr: 'azaltmak' },
        { word: 'rubbish', tr: 'çöp' }
      ],
      miniCheck: [
        { q: 'We ______ throw plastic bottles into the sea.', options: ['must', 'mustn’t', 'have to', 'can'], answer: 1, explain: 'Denize plastik atmak kesinlikle yasaktır → mustn’t.' },
        { q: 'Everyone ______ recycle paper, glass, and plastic.', options: ['must', 'mustn’t', 'didn’t', 'aren’t'], answer: 0, explain: 'Geri dönüşüm güçlü bir sorumluluktur → must.' },
        { q: 'To ______ air pollution, we should use bicycles more.', options: ['destroy', 'reduce', 'rush', 'drop'], answer: 1, explain: 'Reduce = azaltmak.' }
      ]
    },
    {
      week: 30, term: 2, themeId: 'theme-7', themeNumber: 7,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Miktar Belirteçleri (Quantifiers) ve Çevre Kampanyası',
      focus: 'too much, less, a little, most + kampanya metni okuma/yazma',
      duration: '40 dk', actionTab: 'paragraph',
      remember: 'Sayılamayan isimlerle (water, smoke, energy, rubbish) "too much" (gereğinden fazla), "less" (daha az) ve "a little" (biraz) kullanılır.',
      goals: [
        'Theme 7 Konu Anlatımı 3. bölümü (Quantifiers) incele.',
        'Theme 7 Tıklanabilir Paragrafını okuyup İnteraktif Çevre Kampanyası Paragrafını oluştur.',
        'Theme 7 Sıralı Etkinliklerin ilk 2 adımını tamamla.'
      ],
      words: [
        { word: 'campaign', tr: 'kampanya' },
        { word: 'smoke', tr: 'duman' },
        { word: 'protect', tr: 'korumak' },
        { word: 'eco-friendly', tr: 'çevre dostu' }
      ],
      miniCheck: [
        { q: 'Factories produce ______ smoke and cause air pollution.', options: ['too much', 'many', 'few', 'a'], answer: 0, explain: '"Smoke" sayılamaz olduğu için "too much" kullanılır.' },
        { q: 'We should use ______ electricity to save our planet.', options: ['less', 'fewer', 'many', 'mostest'], answer: 0, explain: 'Sayılamayan "electricity" ile "daha az" anlamında "less" kullanılır.' },
        { q: 'Our school started a tree-planting ______.', options: ['campaign', 'curtain', 'wallet', 'appetizer'], answer: 0, explain: 'Campaign = kampanya.' }
      ]
    },
    {
      week: 31, term: 2, themeId: 'theme-7', themeNumber: 7,
      badge: 'Tema Mührü', badgeType: 'seal',
      title: 'Theme 7 Uygulama Haftası ve Süreli Bomba Testi',
      focus: 'Theme 7 Sıralı 4 Etkinlik + 20 Soruluk Süreli Test (7. Tema Mührü)',
      duration: '45 dk', actionTab: 'test',
      remember: 'Düzensiz fiiller, must/mustn’t ve çevre kelimelerini pekiştirip 20 soruluk testi (15 dk / 4 can) ve Kelime Etkinliğini tamamlayarak 7. Tema Mührünü kazan!',
      goals: [
        'Theme 7 Sıralı Etkinliklerin tamamını bitir.',
        'Theme 7 20 Soruluk Süreli Testi 15 dakika içinde 4 canla tamamla.',
        'En çok karıştırdığın 5 düzensiz fiili Not Defterinde işaretle.'
      ],
      words: [
        { word: 'recycle', tr: 'geri dönüştürmek' },
        { word: 'prevent', tr: 'önlemek' },
        { word: 'save', tr: 'tasarruf etmek / kurtarmak' },
        { word: 'rubbish', tr: 'çöp' }
      ],
      miniCheck: [
        { q: 'We ______ a lot of rubbish on the beach yesterday.', options: ['collect', 'collected', 'collecting', 'collects'], answer: 1, explain: '"Yesterday" → Simple Past: collected.' },
        { q: 'You ______ pay for the park entrance; it is free today.', options: ['mustn’t', 'don’t have to', 'must', 'has to'], answer: 1, explain: 'Ücretsiz olduğu için "gerek yok" anlamında "don’t have to" kullanılır.' },
        { q: 'Planting trees helps ______ global warming.', options: ['prevent', 'destroy', 'rush', 'sour'], answer: 0, explain: 'Prevent = önlemek.' }
      ]
    },

    /* ========================================================================
       2. DÖNEM — THEME 8: LIFE IN THE UNIVERSE & FUTURE (Hafta 32–36)
       ======================================================================== */
    {
      week: 32, term: 2, themeId: 'theme-8', themeNumber: 8,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Güneş Sistemi, Gezegenler ve Aşırı Hava Olayları',
      focus: 'Solar System planets & extreme weather (drought, flood, hurricane, blizzard)',
      duration: '35 dk', actionTab: 'summary',
      remember: 'Güneş Sistemi gezegen sırası: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune! Hava olayları: drought (kuraklık), flood (sel), hurricane (kasırga), blizzard (tipi).',
      goals: [
        'Theme 8 Konu Anlatımı 3. bölümü ve Anahtar Kelimeleri incele.',
        '8 gezegeni sırasıyla sesli söyle ve en büyük/en yakın gezegenleri karşılaştır.',
        '4 aşırı hava olayını Türkçe karşılıklarıyla Not Defterine kaydet.'
      ],
      words: [
        { word: 'universe', tr: 'evren' },
        { word: 'planet', tr: 'gezegen' },
        { word: 'drought', tr: 'kuraklık' },
        { word: 'hurricane', tr: 'kasırga' }
      ],
      miniCheck: [
        { q: 'Which planet is the largest in our Solar System?', options: ['Mars', 'Jupiter', 'Venus', 'Mercury'], answer: 1, explain: 'Jupiter Güneş Sistemindeki en büyük gezegendir.' },
        { q: 'Too much heavy rain can cause a ______.', options: ['drought', 'flood', 'blizzard', 'planet'], answer: 1, explain: 'Flood = sel / su baskını.' },
        { q: 'A severe snowstorm with very strong winds is a ______.', options: ['blizzard', 'drought', 'cuisine', 'festival'], answer: 0, explain: 'Blizzard = kar fırtınası / tipi.' }
      ]
    },
    {
      week: 33, term: 2, themeId: 'theme-8', themeNumber: 8,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Gelecek Planları ve Kanıtlı Tahminler ("be going to")',
      focus: 'am/is/are + going to + V1 (plans, intentions & evidence)',
      duration: '35 dk', actionTab: 'lesson',
      remember: 'Önceden verilmiş kararlar/planlar ve gözle görülen kanıta dayalı tahminler için "am/is/are + going to + V1" kullanılır: "Look at those dark clouds! It is going to rain."',
      goals: [
        'Theme 8 Konu Anlatımı 1. bölümü ("be going to") oku.',
        'Yaz tatili için 3 planını "I am going to..." kalıbıyla yaz.',
        'Atmosphere, source ve expert kelimelerini öğren.'
      ],
      words: [
        { word: 'atmosphere', tr: 'atmosfer' },
        { word: 'source', tr: 'kaynak' },
        { word: 'expert', tr: 'uzman' },
        { word: 'flood', tr: 'sel' }
      ],
      miniCheck: [
        { q: 'Look at the dark sky! It ______ snow soon.', options: ['is going to', 'going to', 'are going to', 'went'], answer: 0, explain: 'Görünen kanıta dayalı tahmin → is going to + V1.' },
        { q: 'We ______ visit the planetarium next Friday. We bought the tickets.', options: ['are going to', 'is going to', 'was going to', 'going'], answer: 0, explain: 'Bilet alınmış kesin plan → We are going to visit.' },
        { q: 'Solar energy is a clean energy ______.', options: ['source', 'drought', 'blizzard', 'rubbish'], answer: 0, explain: 'Energy source = enerji kaynağı.' }
      ]
    },
    {
      week: 34, term: 2, themeId: 'theme-8', themeNumber: 8,
      badge: 'Ders Haftası', badgeType: 'normal',
      title: 'Gelecek Tahminleri ("will / won’t") ve Akıllı Şehirler',
      focus: 'Simple Future (will / won’t + V1) & Question Tags (won’t you? / will it?)',
      duration: '40 dk', actionTab: 'paragraph',
      remember: 'Kişisel tahminlerde (I think, probably, in 2050) "will / won’t + V1" kullanılır. Tüm öznelerle aynıdır ve fiil yalın kalır! Kuyruk soru: will → won’t, won’t → will.',
      goals: [
        'Theme 8 Konu Anlatımı 2. bölümü ve "Konuyu Öğrendim mi?" kontrolünü çöz.',
        'Theme 8 Tıklanabilir Paragrafını oku ve 2050 yılı için kendi İnteraktif Gelecek Hikâyeni yaz.',
        'Predict, invent, population, development kelimelerini pekiştir.'
      ],
      words: [
        { word: 'predict', tr: 'tahmin etmek' },
        { word: 'invent', tr: 'icat etmek' },
        { word: 'population', tr: 'nüfus' },
        { word: 'development', tr: 'gelişim' }
      ],
      miniCheck: [
        { q: 'I think scientists ______ flying eco-cars in 2050.', options: ['will invent', 'invented', 'invents', 'are invent'], answer: 0, explain: '"I think" + uzak gelecek tahmini → will + V1: will invent.' },
        { q: 'Robots will help us at home, ______?', options: ['will they', 'won’t they', 'don’t they', 'aren’t they'], answer: 1, explain: 'Olumlu "will" → olumsuz Question Tag: won’t they?' },
        { q: 'They ______ waste water in future smart cities.', options: ['won’t', 'wasn’t', 'aren’t', 'doesn’t'], answer: 0, explain: 'Gelecekte olumsuz tahmin: won’t + V1.' }
      ]
    },
    {
      week: 35, term: 2, themeId: 'theme-8', themeNumber: 8,
      badge: '2. Yazılı Hazırlık', badgeType: 'exam',
      title: '2. Dönem 2. Yazılı Hazırlık (Theme 5–8 Genel Tekrar)',
      focus: 'Theme 7 & Theme 8 ağırlıklı tüm 2. Dönem tekrarı + Theme 8 Etkinlik & Test',
      duration: '50 dk', actionTab: 'test',
      remember: '2. Dönem 2. Yazılı öncesi kontrol listesi: Irregular Past Verbs, must/mustn’t, quantifiers, gezegenler, aşırı hava olayları, be going to vs. will!',
      goals: [
        'Theme 8 Sıralı 4 Etkinliği ve 20 Soruluk Süreli Bomba Testini (15 dk / 4 can) tamamla.',
        'Theme 7 ve Theme 8 Özet sekmelerini 15 dakikada tekrar et.',
        'Not Defterindeki tüm 2. Dönem ipuçlarını gözden geçir.'
      ],
      words: [
        { word: 'blizzard', tr: 'kar fırtınası / tipi' },
        { word: 'knowledge', tr: 'bilgi' },
        { word: 'predict', tr: 'tahmin etmek' },
        { word: 'universe', tr: 'evren' }
      ],
      miniCheck: [
        { q: 'I believe people ______ on Mars one day.', options: ['will live', 'lived', 'live are', 'going live'], answer: 0, explain: '"I believe ... one day" kişisel gelecek tahmini → will live.' },
        { q: 'We ______ protect wildlife and save water.', options: ['must', 'mustn’t', 'won’t', 'didn’t'], answer: 0, explain: 'Doğayı korumak bir zorunluluktur → must.' },
        { q: 'Mars is ______ to the Sun than Jupiter.', options: ['closer', 'closest', 'more close', 'the closer'], answer: 0, explain: 'İki gezegeni karşılaştırırken → closer than.' }
      ]
    },
    {
      week: 36, term: 2, themeId: 'theme-8', themeNumber: 8,
      badge: 'Yıl Sonu Finali', badgeType: 'seal',
      title: '6. Sınıf İngilizce Büyük Finali & 8 Tema Genel Tekrarı',
      focus: 'Theme 1–8 Karma Yıl Sonu Değerlendirmesi ve Baş Rozeti',
      duration: '45 dk', actionTab: 'summary',
      remember: 'Harika bir yılı geride bıraktın! Geniş zaman, şimdiki zaman, geçmiş zaman (düzenli/düzensiz), karşılaştırma ve gelecek zamanın tamamını öğrendin.',
      goals: [
        'Genel İlerleme Barında eksik kalan herhangi bir tema adımı varsa tamamla.',
        'Not Defterindeki tüm favori kelimelerine göz at ve kendi 6. sınıf özetini çıkar.',
        '36. hafta final kontrolünü çözerek "Universe & Future Baş Rozeti"ni kazan!'
      ],
      words: [
        { word: 'responsibility', tr: 'sorumluluk' },
        { word: 'experience', tr: 'deneyim' },
        { word: 'eco-friendly', tr: 'çevre dostu' },
        { word: 'knowledge', tr: 'bilgi' }
      ],
      miniCheck: [
        { q: 'Yesterday we ______ a science museum, and tomorrow we ______ going to build a model planet.', options: ['visited / are', 'visit / were', 'will visit / are', 'visiting / was'], answer: 0, explain: '"Yesterday" → visited (Past); "tomorrow ... going to" → are going to.' },
        { q: 'Which sentence is grammatically CORRECT?', options: ['She don’t like spicy food.', 'He is taller than me.', 'We didn’t went there.', 'They mustn’t to run.'], answer: 1, explain: '"He is taller than me." dil bilgisi açısından tamamen doğrudur.' },
        { q: 'You completed all 36 weeks of 6th Grade English, ______?', options: ['didn’t you', 'don’t you', 'aren’t you', 'won’t you'], answer: 0, explain: 'Olumlu geçmiş zaman (completed) → olumsuz Question Tag: didn’t you?' }
      ]
    }
  ];

  global.ENG_WEEK_SEALS = ENG_WEEK_SEALS;
  global.ENG_WEEKS = ENG_WEEKS;
})(window);
