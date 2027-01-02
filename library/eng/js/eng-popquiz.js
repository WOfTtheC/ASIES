/**
 * ASIES İngilizce — Özel Gün Sürpriz Pop Quiz Modülü (eng-popquiz.js)
 * - Özel günlerde öğrenci siteye girdiğinde otomatik sürpriz Pop Quiz çıkarır.
 * - Sorular 5 farklı soru tarzında (Doğru/Yanlış, Hata Avcısı, Diyalog Tamamla, Kelime Bilmecesi, Eksik Parça)
 *   ve yalnızca öğrencinin şu ana kadar öğrendiği konulardan dinamik olarak derlenir.
 * - Her doğru cevap +15 Ekstra Prestij & +5 Ekstra Ünvan Puanı kazandırır (5+/6 başarıda ekstra bonus!).
 */
(function (global) {
  'use strict';

  const POPQUIZ_KEY = 'asies_v1_eng_popquiz';

  // Yazılı Provaları (Hafta 8, 17, 26, 35) öncesi 2 hafta kala ve 1 hafta kala otomatik sürpriz tetikleyicileri
  const EXAM_COUNTDOWN_WEEKS = {
    6:  { title: '1. Dönem 1. Yazılıya 2 Hafta Kala Sürpriz Pop Quiz', icon: '📝', greeting: '8. Haftadaki 1. Yazılıya 2 hafta kaldı! Şu ana kadar öğrendiğin konulardan sürpriz sorularla hazırlan, ekstra Prestij ve Ünvan puanı kazan!' },
    7:  { title: '1. Dönem 1. Yazılı Öncesi Hafta Sürpriz Pop Quiz', icon: '🔥', greeting: 'Önümüzdeki hafta 1. Yazılı var! Yazılı öncesi son sürpriz Pop Quiz ile eksiklerini gör ve ekstra puanları kap!' },
    15: { title: '1. Dönem 2. Yazılıya 2 Hafta Kala Sürpriz Pop Quiz', icon: '📝', greeting: '17. Haftadaki 2. Yazılıya 2 hafta kaldı! Öğrendiğin konulardan karışık tarzda sürpriz sorular hazır!' },
    16: { title: '1. Dönem 2. Yazılı Öncesi Hafta Sürpriz Pop Quiz', icon: '🔥', greeting: 'Yazılı öncesi haftadasın! Farklı tarzdaki sürpriz sorularla kendini test et, ekstra Prestij ve Ünvan puanı topla!' },
    24: { title: '2. Dönem 1. Yazılıya 2 Hafta Kala Sürpriz Pop Quiz', icon: '📝', greeting: '26. Haftadaki 2. Dönem 1. Yazılıya 2 hafta kaldı! Şu ana kadarki konularından sürpriz hazırlık görevi açıldı!' },
    25: { title: '2. Dönem 1. Yazılı Öncesi Hafta Sürpriz Pop Quiz', icon: '🔥', greeting: 'Yazılı öncesi son hafta sürprizi! 5 farklı tarzda soruyla sınava bomba gibi hazırlan!' },
    33: { title: '2. Dönem 2. Yazılıya 2 Hafta Kala Sürpriz Pop Quiz', icon: '📝', greeting: '35. Haftadaki son yazılıya 2 hafta kaldı! Tüm öğrendiğin konulardan sürpriz tekrar görevi seni bekliyor!' },
    34: { title: '2. Dönem 2. Yazılı Öncesi Hafta Sürpriz Pop Quiz', icon: '🔥', greeting: 'Yılın son yazılısından hemen önce sürpriz Pop Quiz! Ekstra Prestij (+15) ve Ünvan (+5) puanlarını kap!' }
  };

  // Yıl içine yayılmış karışık sürpriz tarihler (yazılı dönemlerine 2 hafta / 1 hafta kala + yıl içi habersiz karışık tarihler)
  const SPECIAL_DAYS = {
    '01-01': { title: '1. Dönem 2. Yazılı Öncesi Sürpriz Pop Quiz', icon: '🔥', greeting: 'Ocak yazılısı öncesi sürpriz! Şu ana kadar öğrendiğin konulardan 5 farklı tarzda soruyla ekstra Prestij ve Ünvan puanı kazan!' },
    '01-04': { title: 'Yazılı Öncesi Hafta Sürpriz Pop Quiz', icon: '🔥', greeting: 'Yazılı haftasına girerken habersiz sürpriz Pop Quiz! Kendini test et, ekstra puanları topla!' },
    '01-14': { title: 'Habersiz Sürpriz Tekrar Pop Quiz', icon: '⚡', greeting: 'Bugün sürpriz tekrar günü! Öğrendiğin konulardan karışık soruları çöz, ekstra ödül kazan!' },
    '02-11': { title: 'Sürpriz İngilizce Meydan Okuması', icon: '🎯', greeting: 'Yeni dönemin ilk sürpriz Pop Quiz\'i! Farklı tarzdaki sorulardan ekstra Prestij ve Ünvan puanı kap!' },
    '02-25': { title: 'Karışık Tarihli Sürpriz Pop Quiz', icon: '🌟', greeting: 'Hiç beklemediğin bir günde sürpriz görev! Öğrendiğin konulardan 6 soruyu çöz, ekstra puan kazan!' },
    '03-12': { title: 'Habersiz Hızlı Kontrol Sürprizi', icon: '⚡', greeting: 'Sürpriz zamanı! Şu ana kadar öğrendiğin konuları farklı soru tarzlarıyla pekiştir!' },
    '03-19': { title: '2. Dönem 1. Yazılıya 2 Hafta Kala Sürprizi', icon: '📝', greeting: 'Yazılılara yaklaşık 2 hafta kaldı! Şimdiden sürpriz Pop Quiz ile hazırlığa başla!' },
    '03-26': { title: '2. Dönem 1. Yazılı Öncesi Hafta Sürprizi', icon: '🔥', greeting: 'Yazılı öncesi hafta sürprizi! Ekstra Prestij ve Ünvan puanı kazanarak sınava hazır gir!' },
    '04-02': { title: 'Yazılı Öncesi Son Tekrar Sürprizi', icon: '📝', greeting: 'Yazılı öncesi karışık tarihli sürpriz Pop Quiz açıldı! Öğrendiğin konulardan hemen çöz!' },
    '04-06': { title: 'Sürpriz Bonus Pop Quiz', icon: '🎁', greeting: 'Bugünün sürpriz İngilizce görevi seni bekliyor! Her doğru cevap +15 Prestij ve +5 Ünvan Puanı!' },
    '04-17': { title: 'Karışık Tarihli Habersiz Pop Quiz', icon: '⚡', greeting: 'Sürpriz! Öğrendiğin konuları ne kadar hatırlıyorsun? 5 farklı soru tarzıyla kendini dene!' },
    '05-08': { title: 'Sürpriz İngilizce Hız Testi', icon: '🚀', greeting: 'Beklenmedik anda gelen sürpriz Pop Quiz ile ekstra Prestij ve Ünvan puanlarını topla!' },
    '05-21': { title: '2. Dönem 2. Yazılıya 2 Hafta Kala Sürprizi', icon: '📝', greeting: 'Son yazılılara 2 hafta kala sürpriz Pop Quiz! Öğrendiğin tüm konulardan karışık sorular hazır!' },
    '05-27': { title: '2. Dönem 2. Yazılı Öncesi Hafta Sürprizi', icon: '🔥', greeting: 'Yazılı öncesi hafta sürprizi açıldı! Eksiklerini kapat, ekstra Prestij ve Ünvan puanı kazan!' },
    '06-02': { title: 'Yazılı Öncesi Final Hazırlık Sürprizi', icon: '📝', greeting: 'Yıl sonu yazılıları öncesi sürpriz Pop Quiz ile son provanı yap!' },
    '06-07': { title: 'Yıl Sonu Karışık Sürpriz Pop Quiz', icon: '🏆', greeting: 'Tüm yıl öğrendiğin konulardan sürpriz final görevi! Ekstra puanlarla zirveye çık!' },
    '09-17': { title: 'Dönem Başı Habersiz Sürpriz Pop Quiz', icon: '⚡', greeting: 'İlk haftalarda öğrendiklerinle sürpriz bir başlangıç yap, ekstra puanları kap!' },
    '10-08': { title: 'Karışık Tarihli Sürpriz Tekrar', icon: '🎯', greeting: 'Sürpriz Pop Quiz zamanı! Öğrendiğin konulardan 5 farklı tarzda soru seni bekliyor!' },
    '10-22': { title: '1. Dönem 1. Yazılıya 2 Hafta Kala Sürprizi', icon: '📝', greeting: '1. Yazılılara 2 hafta kala sürpriz hazırlık! Doğru cevaplardan ekstra Prestij ve Ünvan puanı kazan!' },
    '10-27': { title: '1. Dönem 1. Yazılı Öncesi Hafta Sürprizi', icon: '🔥', greeting: 'Yazılı öncesi haftada sürpriz Pop Quiz! Şu ana kadar öğrendiğin konularla kendini sına!' },
    '11-02': { title: 'Yazılı Öncesi Sürpriz Prova', icon: '📝', greeting: 'Yazılı haftası öncesi karışık tarihli sürpriz görev açıldı!' },
    '11-05': { title: 'Sürpriz Bonus Görevi', icon: '🎁', greeting: 'Habersiz sürpriz Pop Quiz ile ekstra Prestij ve Ünvan puanlarını topla!' },
    '11-18': { title: 'Karışık Tarihli Sürpriz Pop Quiz', icon: '⚡', greeting: 'Yeni öğrendiğin ünite konularını sürpriz sorularla pekiştir!' },
    '12-09': { title: 'Habersiz Tekrar Pop Quiz', icon: '🎯', greeting: 'Sürpriz! Şu ana kadar öğrendiğin konulardan farklı tarzdaki 6 soruyu çöz!' },
    '12-18': { title: '1. Dönem 2. Yazılıya 2 Hafta Kala Sürprizi', icon: '📝', greeting: '2. Yazılılara 2 hafta kaldı! Sürpriz Pop Quiz ile erkenden hazırlan ve ekstra puan kap!' },
    '12-24': { title: '1. Dönem 2. Yazılı Öncesi Hafta Sürprizi', icon: '🔥', greeting: 'Yazılı öncesi hafta sürpriz Pop Quiz açıldı! 5 farklı tarzda soruyla kendini test et!' },
    '12-29': { title: 'Yazılı Öncesi Son Sürpriz Pop Quiz', icon: '📝', greeting: 'Ocak yazılısından hemen önce sürpriz hazırlık görevi! Ekstra Prestij & Ünvan puanı seni bekliyor!' }
  };

  const STYLE_META = {
    tf: { badge: '⚡ Doğru mu, Yanlış mı?', cls: 'pq-tag--tf' },
    spot: { badge: '🔍 Hata Avcısı', cls: 'pq-tag--spot' },
    dialogue: { badge: '💬 Diyalog Tamamla', cls: 'pq-tag--dialogue' },
    riddle: { badge: '💡 Kelime Bilmecesi', cls: 'pq-tag--riddle' },
    cloze: { badge: '🧩 Eksik Parça', cls: 'pq-tag--cloze' }
  };

  // Her tema (1–8) için 6 farklı tarzda özgün Pop Quiz sorusu (48 soru)
  const POP_QUIZ_BANK = {
    1: [
      { id: 'pq_t1_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"Does she studies English every day?" cümlesi dil bilgisi açısından DOĞRUDUR.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 1, explanation: 'YANLIŞ! "Does" sorusunda ana fiildeki -s düşer: "Does she study...?" olmalıdır.' },
      { id: 'pq_t1_2', style: 'spot', q: 'Hangi cümlede HATA YOKTUR (tamamen doğrudur)?', options: ['He always is punctual for class.', 'She is always polite to her classmates.', 'They doesn\'t run in the corridor.', 'Can you help I with this poster?'], answer: 1, explanation: 'Sıklık zarfı "is" fiilinden sonra gelir: "She is always polite..." doğrudur.' },
      { id: 'pq_t1_3', style: 'dialogue', dialogue: [{ spk: 'Student', line: 'Teacher, ______ I open the window? It is quite warm.' }, { spk: 'Teacher', line: 'Yes, of course you may!' }], q: 'Diyalogu en nazik şekilde tamamlayan kelime hangisidir?', options: ['May', 'Does', 'Am', 'Are'], answer: 0, explanation: 'Öğretmenden nazikçe izin isterken "May I + V1?" kullanılır.' },
      { id: 'pq_t1_4', style: 'riddle', q: '💡 Bilmece: "I help organize school events without asking for money. Who am I?"', options: ['a volunteer', 'a blanket', 'a ruler', 'a drought'], answer: 0, explanation: 'Ücret almadan gönüllü yardım eden kişi = volunteer.' },
      { id: 'pq_t1_5', style: 'cloze', q: 'Boşluğu tamamla: "We celebrate Republic Day ______ 29 October and school starts ______ September."', options: ['on / in', 'in / on', 'at / in', 'on / at'], answer: 0, explanation: 'Gün+ay tarihlerinde "on", tek başına aylarda "in" kullanılır.' },
      { id: 'pq_t1_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"an hour" ve "a university" ifadelerinin ikisi de DOĞRU kullanılmıştır.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU! "hour" ünlü sesle başlar (an), "university" /yu:/ ünsüz sesiyle başlar (a).' }
    ],
    2: [
      { id: 'pq_t2_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"Look! She reads a book right now." cümlesinde zaman doğru seçilmiştir.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 1, explanation: 'YANLIŞ! "Look!" ve "right now" şu anı gösterir → "is reading" olmalıdır.' },
      { id: 'pq_t2_2', style: 'spot', q: '🔍 Hata Avcısı: Hangi Question Tag (onaylama sorusu) YANLIŞTIR?', options: ['You like word games, don\'t you?', 'She doesn\'t talk loudly, does she?', 'They are revising now, aren\'t they?', 'Ali studies regularly, doesn\'t Ali?'], answer: 3, explanation: 'Question Tag içinde isim değil zamir kullanılır: "doesn\'t he?" olmalıdır.' },
      { id: 'pq_t2_3', style: 'dialogue', dialogue: [{ spk: 'Elif', line: 'How do you memorize new English words so fast?' }, { spk: 'Arda', line: 'I learn best by ______ colourful flashcards!' }], q: 'Arda\'nın cevabını doğru tamamla:', options: ['make', 'making', 'makes', 'made'], answer: 1, explanation: '"by" edatından sonra fiil -ing alır: by making.' },
      { id: 'pq_t2_4', style: 'riddle', q: '💡 Bilmece: "Students sit in a circle and share creative ideas together before a project. What is this called?"', options: ['brainstorming', 'rafting', 'blizzard', 'furniture'], answer: 0, explanation: 'Grup hâlinde fikir üretme = brainstorming.' },
      { id: 'pq_t2_5', style: 'cloze', q: 'Boşluğu tamamla: "Selin is a careful student, and she speaks English very ______."', options: ['goodly', 'well', 'silent', 'regular'], answer: 1, explanation: '"good" sıfatının düzensiz zarf hâli "well"dir.' },
      { id: 'pq_t2_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\n12. (on ikinci) sıra sayısı İngilizcede "twelfth" olarak yazılır.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU! 12th = twelfth.' }
    ],
    3: [
      { id: 'pq_t3_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"My brother is more taller than me." cümlesi doğrudur.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 1, explanation: 'YANLIŞ! "more" ve "-er" asla birlikte kullanılmaz: sadece "taller than"!' },
      { id: 'pq_t3_2', style: 'spot', q: '🔍 Hata Avcısı: Hangi cümle KİŞİLİK (karakter) sorar?', options: ['What does your teacher look like?', 'What is your best friend like?', 'Whose backpack is this?', 'Has he got wavy hair?'], answer: 1, explanation: '"What is ... like?" kişilik/karakter sorar; "look like" dış görünüş sorar.' },
      { id: 'pq_t3_3', style: 'dialogue', dialogue: [{ spk: 'Nehir', line: '______ silver wallet is this near the smartboard?' }, { spk: 'Kaan', line: 'It is Efe\'s wallet! He has got a blue badge on it.' }], q: 'Nehir\'in sorusunu doğru tamamla:', options: ['Who', 'Whose', 'Where', 'Which'], answer: 1, explanation: '"Kimin cüzdanı?" sahiplik sorusu: Whose.' },
      { id: 'pq_t3_4', style: 'riddle', q: '💡 Bilmece: "I am the superlative form of \'bad\'. People never want to get me in a game! What am I?"', options: ['the worst', 'the baddest', 'worse', 'more bad'], answer: 0, explanation: 'bad → worse → the worst!' },
      { id: 'pq_t3_5', style: 'cloze', q: 'Boşluğu tamamla: "Mount Everest is ______ mountain in the world, and it is ______ than Mount Ağrı."', options: ['the highest / higher', 'higher / the highest', 'most high / more high', 'highest / high'], answer: 0, explanation: 'Dünya çapında en üstün = the highest; iki dağı kıyaslama = higher than.' },
      { id: 'pq_t3_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"independent" kelimesi kendi işini kendi yapabilen, bağımsız kişi anlamına gelir.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU! Independent = bağımsız.' }
    ],
    4: [
      { id: 'pq_t4_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"We bought new furnitures for our living room." cümlesi doğrudur.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 1, explanation: 'YANLIŞ! "furniture" sayılamayan isimdir, asla -s almaz ("new furniture").' },
      { id: 'pq_t4_2', style: 'spot', q: '🔍 Hata Avcısı: Hangi cümlede dönüşlü zamir (reflexive) YANLIŞ kullanılmıştır?', options: ['I packed my school bag by myself.', 'She baked a cake by herself.', 'We decorated the hall by ourself.', 'They painted the fence by themselves.'], answer: 2, explanation: '"We" çoğuldur; "ourself" değil "ourselves" olmalıdır!' },
      { id: 'pq_t4_3', style: 'dialogue', dialogue: [{ spk: 'Ömer', line: 'What time ______ the train to Ankara leave tomorrow?' }, { spk: 'Asya', line: 'It leaves at 08:30! We are visiting our cousins.' }], q: 'Sabit tren tarifesini soran yardımcı fiili seç:', options: ['does', 'is', 'are', 'did'], answer: 0, explanation: 'Sabit ulaşım tarifelerinde Simple Present kullanılır: What time does ... leave?' },
      { id: 'pq_t4_4', style: 'riddle', q: '💡 Bilmece: "I teach students and do research at a university. What is my job?"', options: ['a professor', 'a dentist', 'a blanket', 'a curtain'], answer: 0, explanation: 'Üniversitede ders veren akademisyen = professor.' },
      { id: 'pq_t4_5', style: 'cloze', q: 'Boşluğu tamamla: "Wash your hands ______ you eat dinner, and brush your teeth ______ dinner."', options: ['before / after', 'after / before', 'when / whose', 'before / who'], answer: 0, explanation: 'Yemekten ÖNCE (before) el yıkanır, yemekten SONRA (after) diş fırçalanır.' },
      { id: 'pq_t4_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"We are having dinner with my uncle tonight." cümlesi yakın gelecekteki kesin bir planı anlatır.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU! Kesinleşmiş kişisel planlar Present Continuous ile anlatılır.' }
    ],
    5: [
      { id: 'pq_t5_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"I usually go to school by foot." ifadesi doğru bir İngilizce kullanımdır.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 1, explanation: 'YANLIŞ! Yürüyerek gitmek her zaman "on foot"tur ("by foot" değil!).' },
      { id: 'pq_t5_2', style: 'spot', q: '🔍 Hata Avcısı: Hangi cümle DOĞRUDUR?', options: ['I enjoy to ride the tram.', 'We want visiting the museum.', 'My brother hates waiting in traffic jams.', 'They was at the festival yesterday.'], answer: 2, explanation: '"hate" fiilinden sonra V-ing (waiting) gelir — diğer 3 şıkta gramer hatası vardır.' },
      { id: 'pq_t5_3', style: 'dialogue', dialogue: [{ spk: 'Tourist', line: 'Excuse me, where is the post office?' }, { spk: 'Mert', line: 'Go straight ahead! It is ______ the bank and the bakery.' }], q: 'İki yerin ortasını tarif eden edatı seç:', options: ['between', 'under', 'on foot', 'by'], answer: 0, explanation: 'İki yerin arasında: between ... and ...' },
      { id: 'pq_t5_4', style: 'riddle', q: '💡 Bilmece: "I am a very tall glass building in downtown areas. What am I?"', options: ['a skyscraper', 'a cottage', 'a platform', 'a lorry'], answer: 0, explanation: 'Gökdelen = skyscraper.' },
      { id: 'pq_t5_5', style: 'cloze', q: 'Boşluğu tamamla: "The city concert ______ fantastic last night, ______?"', options: ['was / wasn\'t it', 'were / weren\'t it', 'was / was it', 'is / wasn\'t it'], answer: 0, explanation: 'Tekil geçmiş "was" → olumsuz Question Tag: wasn\'t it?' },
      { id: 'pq_t5_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"want, decide, plan" fiillerinden sonra "to + V1" (Infinitive) kullanılır.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU! want to go, decide to buy, plan to visit.' }
    ],
    6: [
      { id: 'pq_t6_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"Did you enjoyed the folk dance show yesterday?" cümlesi doğrudur.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 1, explanation: 'YANLIŞ! "Did" sorusunda fiildeki -ed düşer: "Did you enjoy...?" olmalıdır.' },
      { id: 'pq_t6_2', style: 'spot', q: '🔍 Hata Avcısı: Hangi düzenli fiilin geçmiş zaman (-ed) yazımı YANLIŞTIR?', options: ['study → studied', 'play → plaied', 'stop → stopped', 'bake → baked'], answer: 1, explanation: 'Ünlü + y ile biten "play"de "y" düşmez: "played" olmalıdır!' },
      { id: 'pq_t6_3', style: 'dialogue', dialogue: [{ spk: 'Waiter', line: 'Welcome! What would you like to order?' }, { spk: 'Guest', line: '______ lentil soup as an appetizer, please.' }], q: 'Nazik sipariş cümlesini tamamla:', options: ['I\'d like', 'I didn\'t like', 'I am liking', 'I liked not'], answer: 0, explanation: 'Restoranda nazik sipariş: I\'d like (I would like)...' },
      { id: 'pq_t6_4', style: 'riddle', q: '💡 Bilmece: "Lemons have my taste, and I make you squint your eyes! Which taste am I?"', options: ['sour', 'sweet', 'spicy', 'salty'], answer: 0, explanation: 'Ekşi = sour.' },
      { id: 'pq_t6_5', style: 'cloze', q: 'Boşluğu tamamla: "We didn\'t go ______ yesterday because it rained, so let\'s go ______ sunny tomorrow!"', options: ['anywhere / somewhere', 'nowhere / anywhere', 'somewhere / nowhere', 'everywhere / nowhere'], answer: 0, explanation: 'Olumsuzda "anywhere", olumlu öneride "somewhere" kullanılır.' },
      { id: 'pq_t6_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\nİngilizcede ülke, milliyet ve dil adları (Turkish, Japanese, French) her zaman büyük harfle başlar.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU!' }
    ],
    7: [
      { id: 'pq_t7_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"You don\'t have to light a fire in a dry forest." cümlesi "Ormanda ateş yakmak YASAKTIR" anlamını verir.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 1, explanation: 'YANLIŞ! "don\'t have to" = gerek yok demektir. Kesin yasak için "mustn\'t" kullanılır!' },
      { id: 'pq_t7_2', style: 'spot', q: '🔍 Hata Avcısı: Hangi düzensiz fiil eşleşmesi YANLIŞTIR?', options: ['go → went', 'swim → swam', 'buy → buyed', 'see → saw'], answer: 2, explanation: '"buy" düzensizdir: "buyed" değil "bought" olur!' },
      { id: 'pq_t7_3', style: 'dialogue', dialogue: [{ spk: 'Guide', line: 'How can we reduce ocean pollution?' }, { spk: 'Mira', line: 'We should use ______ plastic and recycle ______ bottles!' }], q: 'Miktar ifadelerini doğru yerleştir:', options: ['less / more', 'many / too much', 'a few / a little', 'too many / less'], answer: 0, explanation: 'Sayılamayan "plastic" ile "less" (daha az), şişelerle "more" (daha fazla)!' },
      { id: 'pq_t7_4', style: 'riddle', q: '💡 Bilmece: "You wear a helmet and paddle a rubber boat down a wild fast river. Which sport am I?"', options: ['rafting', 'sailing', 'cycling', 'camping'], answer: 0, explanation: 'Akarsu raftingi = rafting.' },
      { id: 'pq_t7_5', style: 'cloze', q: 'Boşluğu tamamla: "Last weekend, we ______ to the national park and ______ in the river."', options: ['went / swam', 'goed / swimmed', 'go / swim', 'went / swim'], answer: 0, explanation: 'go → went, swim → swam.' },
      { id: 'pq_t7_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"too much" sayılamayan isimlerle (too much smoke/water), "too many" çoğul sayılabilen isimlerle (too many bottles) kullanılır.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU!' }
    ],
    8: [
      { id: 'pq_t8_1', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"Look at those dark storm clouds! It is going to rain." cümlesi gözle görülen kanıtlı bir tahmindir.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU! Kara bulut gibi somut kanıt varken "be going to" kullanılır.' },
      { id: 'pq_t8_2', style: 'spot', q: '🔍 Hata Avcısı: Hangi cümlede gelecek zaman YANLIŞ kurulmuştur?', options: ['I think humans will visit Mars.', 'We are going to build a model rocket.', 'She won\'t miss the show, will she?', 'They will going to travel to space.'], answer: 3, explanation: '"will going to" diye bir yapı ASLA yoktur!' },
      { id: 'pq_t8_3', style: 'dialogue', dialogue: [{ spk: 'Ali', line: 'Which planet is called the Red Planet?' }, { spk: 'Lina', line: '______! And ______ is the largest planet in our solar system.' }], q: 'Gezegen adlarını doğru sırayla seç:', options: ['Mars / Jupiter', 'Saturn / Mercury', 'Venus / Neptune', 'Mercury / Mars'], answer: 0, explanation: 'Kızıl Gezegen = Mars; en büyük gezegen = Jupiter.' },
      { id: 'pq_t8_4', style: 'riddle', q: '💡 Bilmece: "I happen when there is almost no rainfall for months and the soil dries up. What am I?"', options: ['a drought', 'a flood', 'a blizzard', 'an orbit'], answer: 0, explanation: 'Kuraklık = drought.' },
      { id: 'pq_t8_5', style: 'cloze', q: 'Boşluğu tamamla: "She won\'t forget her telescope tonight, ______?"', options: ['will she', 'won\'t she', 'does she', 'is she'], answer: 0, explanation: 'Olumsuz "won\'t" → olumlu Question Tag: will she?' },
      { id: 'pq_t8_6', style: 'tf', q: 'Doğru mu, Yanlış mı?\n"Gravity" gezegenleri yörüngede tutan ve bizi yerde tutan yer çekimi kuvvetidir.', options: ['✅ DOĞRU (True)', '❌ YANLIŞ (False)'], answer: 0, explanation: 'DOĞRU! Gravity = yer çekimi.' }
    ]
  };

  let ctx = null;
  const popState = {
    completedDates: {},   // { 'YYYY-MM-DD': { score, total, prestigeGained, rankGained } }
    dismissedDates: {},   // { 'YYYY-MM-DD': true }
    bonusRankPoints: 0,
    totalSolvedCount: 0,
    session: null
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadPopState() {
    try {
      const raw = JSON.parse(localStorage.getItem(POPQUIZ_KEY) || '{}');
      popState.completedDates = raw.completedDates || {};
      popState.dismissedDates = raw.dismissedDates || {};
      popState.bonusRankPoints = Number(raw.bonusRankPoints) || 0;
      popState.totalSolvedCount = Number(raw.totalSolvedCount) || 0;
    } catch (e) {
      // yoksay
    }
  }

  function savePopState() {
    try {
      localStorage.setItem(POPQUIZ_KEY, JSON.stringify({
        completedDates: popState.completedDates,
        dismissedDates: popState.dismissedDates,
        bonusRankPoints: popState.bonusRankPoints,
        totalSolvedCount: popState.totalSolvedCount
      }));
    } catch (e) {
      // yoksay
    }
  }

  function getCurrentProgressWeek() {
    if (!ctx || !ctx.state || !Array.isArray(ctx.state.weeks) || !ctx.state.weeks.length) return 1;
    const weeks = ctx.state.weeks;
    for (let i = 0; i < weeks.length; i++) {
      if (!ctx.state.weeksDone || !ctx.state.weeksDone[weeks[i].week]) {
        return weeks[i].week;
      }
    }
    return weeks[weeks.length - 1].week;
  }

  function getTodayInfo(dateObj) {
    const d = dateObj || new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const mmdd = mm + '-' + dd;
    const yyyyMmDd = d.getFullYear() + '-' + mm + '-' + dd;

    // 1) Öncelik: Öğrenci 36 Haftalık Plan'da yazılıdan 2 hafta önce (6,15,24,33) veya yazılı öncesi haftadaysa (7,16,25,34)!
    const curWeek = getCurrentProgressWeek();
    const preExamEvent = EXAM_COUNTDOWN_WEEKS[curWeek] || null;
    if (preExamEvent && !popState.completedDates['week_' + curWeek]) {
      return {
        dateKey: 'week_' + curWeek,
        mmdd: mmdd,
        isSpecialDay: true,
        triggerType: 'pre-exam-week',
        triggerWeek: curWeek,
        event: preExamEvent
      };
    }

    // 2) Karışık sürpriz takvim tarihleri (yazılı öncesi dönemler + yıl boyu karışık tarihler)
    const special = SPECIAL_DAYS[mmdd] || null;
    return {
      dateKey: yyyyMmDd,
      mmdd: mmdd,
      isSpecialDay: Boolean(special),
      triggerType: special ? 'mixed-date' : 'manual',
      event: special || {
        title: 'Sürpriz Pop Quiz!',
        icon: '🎁',
        greeting: 'Şu ana kadar öğrendiğin konulardan derlenen 5 farklı tarzdaki sürpriz soruları çöz, ekstra Prestij (+15) ve Ünvan Puanı (+5) kazan!'
      }
    };
  }

  function getLearnedThemeNumbers() {
    const learned = [1]; // Theme 1 her zaman başlangıç olarak dahildir
    if (!ctx || !ctx.state) return learned;

    // 1) İlerleme kaydedilen temalar
    (ctx.state.themes || []).forEach(function (t) {
      const doneSteps = ctx.countThemeDone ? ctx.countThemeDone(t.id) : 0;
      const unlocked = global.EngPortals ? global.EngPortals.isThemeUnlocked(t.number) : (t.number === 1);
      if (doneSteps > 0 || (unlocked && !ctx.state.freeExplore)) {
        if (!learned.includes(t.number)) learned.push(t.number);
      }
    });

    // 2) Tamamlanan haftalardan öğrenilen temalar
    (ctx.state.weeks || []).forEach(function (w) {
      if (ctx.state.weeksDone && ctx.state.weeksDone[w.week]) {
        const m = String(w.themeId || '').match(/theme-(\d+)/);
        if (m) {
          const n = Number(m[1]);
          if (n >= 1 && n <= 8 && !learned.includes(n)) learned.push(n);
        }
      }
    });

    // 3) Serbest Gezinme açıksa ve öğrenci en azından aktif bir temadaysa o temaya kadar kapsa
    if (ctx.state.freeExplore && ctx.state.themes && ctx.state.themes[ctx.state.activeThemeIdx]) {
      const activeNum = ctx.state.themes[ctx.state.activeThemeIdx].number;
      for (let i = 1; i <= activeNum; i++) {
        if (!learned.includes(i)) learned.push(i);
      }
    }

    learned.sort(function (a, b) { return a - b; });
    return learned;
  }

  function buildPopQuizQuestions(learnedNums, seedStr) {
    const pool = [];
    learnedNums.forEach(function (num) {
      const list = POP_QUIZ_BANK[num] || [];
      list.forEach(function (q) {
        pool.push(Object.assign({ themeNum: num }, q));
      });
    });

    // Deterministik + çeşitli tarzda 6 soru seç (en az 5 farklı tarzı dahil etmeye çalış)
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) {
      seed = (seed * 31 + seedStr.charCodeAt(i)) % 99991;
    }

    // Pool'u karıştır
    const shuffled = pool.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const j = seed % (i + 1);
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }

    const picked = [];
    const stylesOrder = ['tf', 'spot', 'dialogue', 'riddle', 'cloze'];

    // Önce her tarzdan 1'er tane al
    stylesOrder.forEach(function (st) {
      const found = shuffled.find(function (q) {
        return q.style === st && !picked.some(function (p) { return p.id === q.id; });
      });
      if (found) picked.push(found);
    });

    // 6 soruya tamamla (mümkünse yüksek öğrenilen temalardan da gelsin)
    for (let i = 0; i < shuffled.length && picked.length < 6; i++) {
      if (!picked.some(function (p) { return p.id === shuffled[i].id; })) {
        picked.push(shuffled[i]);
      }
    }

    return picked;
  }

  function startSession(forceNew) {
    const info = getTodayInfo();
    const learnedNums = getLearnedThemeNumbers();
    const seed = info.dateKey + '_' + (forceNew ? String(Date.now()) : String(popState.totalSolvedCount));
    popState.session = {
      info: info,
      learnedNums: learnedNums,
      questions: buildPopQuizQuestions(learnedNums, seed),
      idx: 0,
      answers: [],
      finished: false,
      lastResult: null,
      prestigeEarned: 0,
      rankEarned: 0
    };
    renderPopQuizModal();
  }

  function openPopQuizModal(isAuto) {
    const backdrop = document.getElementById('popquiz-backdrop');
    const modal = document.getElementById('popquiz-modal');
    if (!backdrop || !modal) return;
    if (!popState.session || popState.session.finished) {
      startSession(false);
    } else {
      renderPopQuizModal();
    }
    backdrop.hidden = false;
    modal.hidden = false;
    if (isAuto && ctx && ctx.playSfx) {
      ctx.playSfx('ok');
    }
  }

  function closePopQuizModal() {
    const backdrop = document.getElementById('popquiz-backdrop');
    const modal = document.getElementById('popquiz-modal');
    if (backdrop) backdrop.hidden = true;
    if (modal) modal.hidden = true;

    const info = getTodayInfo();
    if (info.isSpecialDay && !popState.completedDates[info.dateKey]) {
      popState.dismissedDates[info.dateKey] = true;
      savePopState();
    }
  }

  function finishPopQuizSession() {
    const s = popState.session;
    if (!s || s.finished) return;
    s.finished = true;

    const total = s.questions.length;
    const correctCount = s.answers.filter(function (a) { return a.isOk; }).length;
    const highBonus = correctCount >= 5;

    let extraPrestige = correctCount * 15 + (highBonus ? 25 : 0);
    let extraRank = correctCount * 5 + (highBonus ? 10 : 0);

    // Aynı özel gün tekrarında sınırsız puan suistimalini önle: ilk tamamlamada tam ekstra ödül, tekrarda pratik modu!
    const alreadyRewardedToday = Boolean(popState.completedDates[s.info.dateKey]);
    if (alreadyRewardedToday) {
      extraPrestige = 0;
      extraRank = 0;
    } else {
      popState.completedDates[s.info.dateKey] = {
        score: correctCount,
        total: total,
        prestigeGained: extraPrestige,
        rankGained: extraRank,
        eventTitle: s.info.event.title
      };
      popState.bonusRankPoints += extraRank;
      popState.totalSolvedCount += 1;
      savePopState();

      if (global.EngPortals) {
        if (extraPrestige > 0 && global.EngPortals.awardBonusPrestige) {
          global.EngPortals.awardBonusPrestige(extraPrestige, correctCount, s.info.event.title);
        }
        global.EngPortals.recordQuestionAccuracy(correctCount, total);
        global.EngPortals.logActivity(
          'Sürpriz Pop Quiz',
          s.info.event.title + ' tamamlandı (' + correctCount + '/' + total + ')',
          '+' + extraPrestige + 'P / +' + extraRank + ' Ünvan'
        );
      }
    }

    s.prestigeEarned = extraPrestige;
    s.rankEarned = extraRank;
    s.alreadyRewardedToday = alreadyRewardedToday;

    if (ctx) {
      if (ctx.playSfx) ctx.playSfx(correctCount >= 4 ? 'ok' : 'wrong');
      if (ctx.renderGamifyUI) ctx.renderGamifyUI(true);
      if (ctx.renderProgressUI) ctx.renderProgressUI();
      if (extraPrestige > 0 && ctx.showToast) {
        ctx.showToast('🎉 Sürpriz Pop Quiz Ödülü: +' + extraPrestige + ' Prestij & +' + extraRank + ' Ünvan Puanı!');
      }
    }
    updatePopQuizButton();
    renderPopQuizModal();
  }

  function renderPopQuizModal() {
    const titleEl = document.getElementById('popquiz-modal-title');
    const subEl = document.getElementById('popquiz-modal-sub');
    const body = document.getElementById('popquiz-modal-body');
    const s = popState.session;
    if (!body || !s) return;

    const ev = s.info.event;
    if (titleEl) titleEl.textContent = ev.icon + ' ' + ev.title;
    if (subEl) subEl.textContent = ev.greeting;

    const minT = s.learnedNums[0];
    const maxT = s.learnedNums[s.learnedNums.length - 1];
    const scopeLabel = minT === maxT
      ? ('Theme ' + minT)
      : ('Theme ' + minT + ' – Theme ' + maxT + ' (' + s.learnedNums.length + ' ünite)');

    const scopeBar =
      '<div class="popquiz-scope-bar">' +
        '<span>📚 <strong>Kapsam (Öğrendiğin Konular):</strong> ' + esc(scopeLabel) + '</span>' +
        '<span>🎁 <strong>Ödül:</strong> Doğru başına +15 Prestij &amp; +5 Ünvan</span>' +
      '</div>';

    if (s.finished) {
      const total = s.questions.length;
      const okCount = s.answers.filter(function (a) { return a.isOk; }).length;
      const reviewHtml = s.answers.map(function (a, i) {
        const q = s.questions[i];
        const meta = STYLE_META[q.style] || STYLE_META.cloze;
        return (
          '<div class="review-item' + (a.isOk ? ' review-item--ok' : '') + '">' +
            '<strong>' + (a.isOk ? '✅ Doğru' : '❌ Yanlış') + ' — Soru ' + (i + 1) + ' (' + esc(meta.badge) + ' • Theme ' + q.themeNum + '):</strong><br>' +
            'Doğru cevap: <strong>' + esc(q.options[q.answer]) + '</strong><br>' +
            '<span>' + esc(q.explanation) + '</span>' +
          '</div>'
        );
      }).join('');

      body.innerHTML =
        scopeBar +
        '<div class="review-box review-box--success" style="margin-top:0;">' +
          '<h4 style="margin:0 0 6px;font-family:var(--font-book);font-size:1.15rem;">🎉 Sürpriz Pop Quiz Tamamlandı! (' + okCount + ' / ' + total + ' Doğru)</h4>' +
          (s.alreadyRewardedToday
            ? '<p style="margin:0;">Bu sürpriz Pop Quiz ödülünü daha önce aldın; bu tekrar harika bir antrenman oldu! 💪</p>'
            : '<p style="margin:0;">Kazandığın Ekstra Ödül: <strong>⭐ +' + s.prestigeEarned + ' Prestij Puanı</strong> &amp; <strong>🏅 +' + s.rankEarned + ' Ünvan Puanı</strong>' + (okCount >= 5 ? ' (🏆 5+/6 Şampiyon Bonusu dahil!)' : '') + '</p>') +
        '</div>' +
        '<div class="eng-btn-row" style="margin-bottom:14px;">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="pq-play-again-btn">🔄 Farklı Sorularla Tekrar Dene</button>' +
          '<button type="button" class="bookmark-pill" id="pq-done-close-btn">✅ Derse Dön</button>' +
        '</div>' +
        '<div class="review-box" style="margin-top:0;"><strong>📋 Soru Çözümleri:</strong>' + reviewHtml + '</div>';

      const againBtn = document.getElementById('pq-play-again-btn');
      if (againBtn) againBtn.addEventListener('click', function () { startSession(true); });
      const closeBtn = document.getElementById('pq-done-close-btn');
      if (closeBtn) closeBtn.addEventListener('click', closePopQuizModal);
      return;
    }

    const curQ = s.questions[s.idx];
    const meta = STYLE_META[curQ.style] || STYLE_META.cloze;
    const total = s.questions.length;
    const letters = ['A', 'B', 'C', 'D'];
    const answeredCur = s.answers[s.idx];

    let dialogueHtml = '';
    if (curQ.style === 'dialogue' && Array.isArray(curQ.dialogue)) {
      dialogueHtml =
        '<div class="pq-dialogue-box">' +
          curQ.dialogue.map(function (line) {
            return '<div class="pq-dialogue-line"><strong>' + esc(line.spk) + ':</strong> "' + esc(line.line) + '"</div>';
          }).join('') +
        '</div>';
    }

    const optsHtml = curQ.options.map(function (opt, oIdx) {
      let cls = curQ.style === 'tf' ? 'q-opt pq-opt-tf' : 'q-opt';
      if (answeredCur) {
        if (oIdx === curQ.answer) cls += ' is-correct';
        else if (oIdx === answeredCur.chosen) cls += ' is-wrong';
      }
      return (
        '<button type="button" class="' + cls + '" data-pq-opt="' + oIdx + '"' + (answeredCur ? ' disabled' : '') + '>' +
          (curQ.style === 'tf' ? '' : '<span class="q-opt__letter">' + letters[oIdx] + '</span>') +
          '<span>' + esc(opt) + '</span>' +
        '</button>'
      );
    }).join('');

    let feedbackHtml = '';
    if (answeredCur) {
      feedbackHtml =
        '<div class="review-box ' + (answeredCur.isOk ? 'review-box--success' : 'review-box--warn') + '" style="margin-top:12px;">' +
          '<strong>' + (answeredCur.isOk ? '✅ Süper! (+15 Prestij & +5 Ünvan Puanı)' : '❌ Yanlış! Soru Hata Kutusuna eklendi.') + '</strong><br>' +
          '<span>' + esc(curQ.explanation) + '</span>' +
          '<div style="margin-top:10px;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="pq-next-btn">' +
              (s.idx + 1 >= total ? '🏆 Sonucu ve Ekstra Puanları Gör' : 'Sonraki Sürpriz Soru →') +
            '</button>' +
          '</div>' +
        '</div>';
    }

    body.innerHTML =
      scopeBar +
      '<div class="pq-progress-row">' +
        '<span class="pq-style-tag ' + esc(meta.cls) + '">' + esc(meta.badge) + '</span>' +
        '<span class="unit-badge">Theme ' + curQ.themeNum + '</span>' +
        '<span style="margin-left:auto;font-weight:800;font-size:0.84rem;color:var(--eng-accent);">Soru ' + (s.idx + 1) + ' / ' + total + '</span>' +
      '</div>' +
      dialogueHtml +
      '<div class="q-item" style="margin-bottom:0;">' +
        '<p class="q-item__text" style="white-space:pre-line;">' + esc(curQ.q) + '</p>' +
        '<div class="' + (curQ.style === 'tf' ? 'pq-tf-grid' : 'q-options') + '">' + optsHtml + '</div>' +
      '</div>' +
      feedbackHtml;

    body.querySelectorAll('[data-pq-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (s.answers[s.idx]) return;
        const chosen = Number(btn.getAttribute('data-pq-opt'));
        const isOk = chosen === curQ.answer;
        s.answers[s.idx] = { chosen: chosen, isOk: isOk };
        if (ctx && ctx.playSfx) ctx.playSfx(isOk ? 'ok' : 'wrong');
        if (!isOk && ctx && ctx.recordMistake) {
          ctx.recordMistake({
            id: 'pop_' + curQ.id,
            source: '🎁 Sürpriz Pop Quiz • Theme ' + curQ.themeNum,
            q: curQ.q,
            options: curQ.options,
            answer: curQ.answer,
            explanation: curQ.explanation,
            chosen: chosen
          });
        }
        renderPopQuizModal();
      });
    });

    const nextBtn = document.getElementById('pq-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (s.idx + 1 >= total) {
          finishPopQuizSession();
        } else {
          s.idx += 1;
          renderPopQuizModal();
        }
      });
    }
  }

  function updatePopQuizButton() {
    const btn = document.getElementById('open-popquiz-btn');
    const badge = document.getElementById('eng-popquiz-badge');
    if (!btn) return;
    const info = getTodayInfo();
    const doneToday = Boolean(popState.completedDates[info.dateKey]);
    // Öğrenci sürpriz tarihleri önceden bilmesin: buton yalnızca aktif bir sürpriz Pop Quiz gününde/haftasında görünür!
    btn.hidden = !info.isSpecialDay;
    btn.classList.toggle('is-special-live', info.isSpecialDay && !doneToday);
    if (badge) {
      if (info.isSpecialDay && !doneToday) {
        badge.textContent = 'YENİ!';
        badge.hidden = false;
      } else if (info.isSpecialDay && doneToday) {
        badge.textContent = '✓';
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    }
  }

  function getBonusRankPoints() {
    return popState.bonusRankPoints || 0;
  }

  function checkAutoTrigger() {
    updatePopQuizButton();
    const info = getTodayInfo();
    if (info.isSpecialDay && !popState.completedDates[info.dateKey] && !popState.dismissedDates[info.dateKey]) {
      setTimeout(function () {
        if (ctx && ctx.state && ctx.state.role === 'student') {
          openPopQuizModal(true);
        }
      }, 650);
    }
  }

  function init(appCtx) {
    ctx = appCtx;
    loadPopState();
    updatePopQuizButton();

    const openBtn = document.getElementById('open-popquiz-btn');
    const closeBtn = document.getElementById('close-popquiz-btn');
    const backdrop = document.getElementById('popquiz-backdrop');

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        openPopQuizModal(false);
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closePopQuizModal);
    if (backdrop) backdrop.addEventListener('click', closePopQuizModal);

    document.addEventListener('keydown', function (e) {
      const modal = document.getElementById('popquiz-modal');
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closePopQuizModal();
        return;
      }
      // Gizli sunum/test kısayolu: Alt + Shift + P (tarayıcı kısayollarıyla çakışmaz, öğrenci arayüzünde görünmez)
      if (e.altKey && e.shiftKey && String(e.key || '').toLowerCase() === 'p') {
        e.preventDefault();
        openPopQuizModal(true);
      }
    });

    global.addEventListener('hashchange', function () {
      if (global.location && global.location.hash === '#popquiz') {
        openPopQuizModal(true);
      }
    });

    // Yazılı öncesi hafta (2 hafta kala / 1 hafta kala) veya karışık sürpriz tarihteyse otomatik aç!
    checkAutoTrigger();
  }

  global.EngPopQuiz = {
    init: init,
    EXAM_COUNTDOWN_WEEKS: EXAM_COUNTDOWN_WEEKS,
    SPECIAL_DAYS: SPECIAL_DAYS,
    POP_QUIZ_BANK: POP_QUIZ_BANK,
    getTodayInfo: getTodayInfo,
    getLearnedThemeNumbers: getLearnedThemeNumbers,
    buildPopQuizQuestions: buildPopQuizQuestions,
    getBonusRankPoints: getBonusRankPoints,
    checkAutoTrigger: checkAutoTrigger,
    openPopQuizModal: openPopQuizModal
  };
})(window);
