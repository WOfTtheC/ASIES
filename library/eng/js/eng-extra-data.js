/**
 * ASIES İngilizce — Ek Veri Bankası (eng-extra-data.js)
 * 1. 4 Adet 20 Soruluk (100 Puanlık, 25 Dakikalık) Yazılı Provası (Hafta 8, 17, 26, 35)
 * 2. Sağ ve Sol Kenar İçin 80 Çeşitli Ekstra İngilizce Kelime (Kelime Kutusuna Kaydedilebilir)
 * 3. Öğretmen & Veli Paneli İçin Örnek Sınıf Listesi (Aktif öğrenci verisiyle canlı birleşir)
 */
(function (global) {
  'use strict';

  const ENG_EXAMS = {
    8: {
      id: 'exam-t1-1',
      week: 8,
      term: 1,
      title: '1. Dönem 1. Yazılı Provası',
      scope: 'Theme 1 (School Life) & Theme 2 (Classroom Life)',
      durationSec: 1500, // 25 dk
      questions: [
        { q: 'My deskmate ______ his school desk before going home every afternoon.', options: ['tidy', 'tidies', 'tidying', 'is tidy'], answer: 1, explain: '"My deskmate" (he/she) öznesiyle geniş zamanda "tidy → tidies" olur.' },
        { q: '______ your classmates join the English drama club on Fridays?', options: ['Does', 'Is', 'Do', 'Are'], answer: 2, explain: '"Your classmates" çoğul olduğu için soru "Do" ile başlar.' },
        { q: 'Selin is ______ respectful to her teachers and friends.', options: ['always', 'always is', 'does always', 'am always'], answer: 0, explain: 'Sıklık zarfı "to be" (is) fiilinden hemen sonra gelir: is always.' },
        { q: 'Librarian: "______ make noise in the reading room! Read silently, please."', options: ['Not', 'Doesn’t', 'Don’t', 'Aren’t'], answer: 2, explain: 'Olumsuz emir cümleleri "Don’t + V1" ile kurulur.' },
        { q: 'We have ______ exciting art exhibition in ______ school hall today.', options: ['a / a', 'an / the', 'the / an', 'an / a'], answer: 1, explain: '"exciting" ünlü sesle başlar (an), belirli okul salonu olduğu için "the".' },
        { q: 'Mr. Aydın teaches us music. Everyone in our class likes ______.', options: ['he', 'his', 'him', 'they'], answer: 2, explain: 'Fiilden sonra nesne zamiri: he → him.' },
        { q: 'We celebrate Republic Day in Türkiye on ______.', options: ['23 April', '19 May', '30 August', '29 October'], answer: 3, explain: '29 Ekim = Republic Day (Cumhuriyet Bayramı).' },
        { q: 'Student: "______ I borrow your sharpener for a second, please?"', options: ['May', 'Does', 'Am', 'Are'], answer: 0, explain: 'Nazik izin isteme: May I + V1?' },
        { q: 'Look! The students ______ a group poster on the touchscreen right now.', options: ['design', 'designs', 'are designing', 'designed'], answer: 2, explain: '"Look!" ve "right now" → Present Continuous: are designing.' },
        { q: 'Efe usually ______ alone, but today he ______ with his study partner.', options: ['studies / is revising', 'is studying / revises', 'study / revise', 'studied / revised'], answer: 0, explain: '"Usually" → Simple Present (studies); "today" → Present Continuous (is revising).' },
        { q: 'You review your vocabulary notebook every evening, ______?', options: ['do you', 'don’t you', 'aren’t you', 'doesn’t you'], answer: 1, explain: 'Olumlu geniş zaman ("You review") → olumsuz Question Tag: don’t you?' },
        { q: 'She isn’t listening to music while studying, ______?', options: ['is she', 'isn’t she', 'does she', 'doesn’t she'], answer: 0, explain: 'Olumsuz "isn’t" → olumlu Question Tag: is she?' },
        { q: 'A: "______ do you practise English speaking?" — B: "Four times a week."', options: ['How many', 'How often', 'Where', 'Whose'], answer: 1, explain: 'Sıklık sorusu: How often?' },
        { q: 'Which number is "four hundred and ninety-two"?', options: ['429', '492', '392', '419'], answer: 1, explain: 'Four hundred (400) + ninety-two (92) = 492.' },
        { q: 'What is the correct ordinal spelling for "33rd"?', options: ['thirty-three', 'thirty-threeth', 'thirty-third', 'thirteenth'], answer: 2, explain: '33rd = thirty-third.' },
        { q: 'Please read your storybook ______ in the school library.', options: ['silent', 'silently', 'noisy', 'regular'], answer: 1, explain: 'Fiilin nasıl yapıldığını anlatan durum zarfı: silently.' },
        { q: 'Before writing our dialogue, we did ______ to gather creative ideas.', options: ['brainstorming', 'rehearsal', 'parade', 'tournament'], answer: 0, explain: 'Fikir üretme etkinliği: brainstorming.' },
        { q: 'Teachers give us helpful ______ so we can see our progress clearly.', options: ['feedback', 'permission', 'anthem', 'headmaster'], answer: 0, explain: 'Feedback = geri bildirim.' },
        { q: 'Our school choir has a big ______ before the 23 April ceremony.', options: ['rehearsal', 'diary', 'method', 'habit'], answer: 0, explain: 'Tören öncesi prova: rehearsal.' },
        { q: 'A: "______ is the school assembly?" — B: "On Monday mornings at 8:30."', options: ['Who', 'When', 'Whose', 'How much'], answer: 1, explain: 'Zaman sorusu: When (Ne zaman).' }
      ]
    },

    17: {
      id: 'exam-t1-2',
      week: 17,
      term: 1,
      title: '1. Dönem 2. Yazılı Provası',
      scope: 'Theme 1–4 (Ağırlıklı Theme 3 Personal Life & Theme 4 Family/Home)',
      durationSec: 1500,
      questions: [
        { q: 'My sister ______ got wavy brown hair and green eyes.', options: ['have', 'has', 'is', 'does'], answer: 1, explain: '"My sister" (she) → has got.' },
        { q: 'A: "______ silver bracelet is on the desk?" — B: "It’s Defne’s."', options: ['Who', 'What', 'Whose', 'Where'], answer: 2, explain: 'Sahiplik sorusu: Whose (Kimin).' },
        { q: 'A: "What is your best friend like?" — B: "______"', options: ['He is tall and slim.', 'He wears blue trainers.', 'He is polite, patient, and clever.', 'He has got curly hair.'], answer: 2, explain: '"What is ... like?" kişilik özelliğini sorar.' },
        { q: 'A: "What does your aunt look like?" — B: "______"', options: ['She is very organized.', 'She has got short blonde hair and glasses.', 'She is a dentist.', 'She likes gardening.'], answer: 1, explain: '"What does ... look like?" fiziksel görünüşü sorar.' },
        { q: 'Deniz is 1.72 m and Arda is 1.60 m. Deniz is ______ Arda.', options: ['tall than', 'taller than', 'the tallest', 'more tall than'], answer: 1, explain: 'Kısa sıfatla karşılaştırma: taller than.' },
        { q: 'This adventure novel is ______ than the comic book I read last week.', options: ['more imaginative', 'imaginativer', 'most imaginative', 'the imaginative'], answer: 0, explain: 'Uzun sıfatla iki şeyi karşılaştırma: more imaginative than.' },
        { q: 'My English grades are ______ this term than last term!', options: ['gooder', 'more good', 'better', 'the best'], answer: 2, explain: '"good" düzensizdir; comparative biçimi "better"dır.' },
        { q: 'Zeynep is ______ student in the entire sixth grade.', options: ['more organized', 'organizedest', 'the most organized', 'most organized than'], answer: 2, explain: 'Tüm sınıf içinde en üstünlük: the most organized.' },
        { q: 'Which word is the OPPOSITE of "hardworking"?', options: ['polite', 'lazy', 'clever', 'tidy'], answer: 1, explain: 'Hardworking (çalışkan) ↔ Lazy (tembel).' },
        { q: 'My uncle defends people’s legal rights in a courtroom. He is a ______.', options: ['dentist', 'lawyer', 'journalist', 'professor'], answer: 1, explain: 'Lawyer = avukat.' },
        { q: 'A ______ checks our teeth twice a year to keep them healthy.', options: ['dentist', 'officer', 'businessman', 'professor'], answer: 0, explain: 'Dentist = diş hekimi.' },
        { q: 'My grandparents live in a peaceful ______ with an apple orchard.', options: ['detached house', 'curtain', 'refrigerator', 'wallet'], answer: 0, explain: 'Bahçeli müstakil ev: detached house.' },
        { q: 'We keep fresh milk, butter, and fruit in the ______.', options: ['blanket', 'curtain', 'refrigerator', 'furniture'], answer: 2, explain: 'Refrigerator = buzdolabı.' },
        { q: 'We already bought our train tickets! We ______ our cousins in Bursa next Sunday.', options: ['are visiting', 'visit', 'visited', 'visits'], answer: 0, explain: 'Kesinleşmiş yakın gelecek planı → Present Continuous: are visiting.' },
        { q: 'Hurry up! The express train to Eskişehir ______ at 09:20 tomorrow morning.', options: ['leaves', 'is leaving are', 'leave', 'left'], answer: 0, explain: 'Sabit tren tarifesi → Simple Present: leaves.' },
        { q: 'My little brother learned to tie his trainers all by ______!', options: ['myself', 'herself', 'himself', 'themselves'], answer: 2, explain: '"My little brother" (he) → himself.' },
        { q: 'We baked the birthday cake and decorated the room by ______.', options: ['ourselves', 'myself', 'itself', 'himself'], answer: 0, explain: '"We" → ourselves.' },
        { q: '______ I go to sleep, I always check my school bag for tomorrow.', options: ['Before', 'Whose', 'Who', 'Between'], answer: 0, explain: 'Uyumadan önce → Before.' },
        { q: 'He studies regularly for his exams, ______?', options: ['does he', 'doesn’t he', 'is he', 'isn’t he'], answer: 1, explain: 'Olumlu geniş zaman (studies) → olumsuz Question Tag: doesn’t he?' },
        { q: 'Look! My mother ______ new curtains for our living room right now.', options: ['hangs', 'hang', 'is hanging', 'hung'], answer: 2, explain: '"Look!" ve "right now" → Present Continuous: is hanging.' }
      ]
    },

    26: {
      id: 'exam-t2-1',
      week: 26,
      term: 2,
      title: '2. Dönem 1. Yazılı Provası',
      scope: 'Theme 5 (Neighbourhood & City / Downtown) & Theme 6 (World & Culture)',
      durationSec: 1500,
      questions: [
        { q: 'There ______ a huge traffic jam downtown yesterday afternoon.', options: ['is', 'was', 'were', 'are'], answer: 1, explain: '"a huge traffic jam" tekil + "yesterday" → was.' },
        { q: 'Where ______ you and your friends during the street festival last Saturday?', options: ['was', 'were', 'did', 'are'], answer: 1, explain: '"You and your friends" çoğul + geçmiş → were.' },
        { q: 'The musicians at the neighbourhood concert were brilliant, ______?', options: ['were they', 'weren’t they', 'wasn’t they', 'didn’t they'], answer: 1, explain: 'Olumlu "were" → olumsuz Question Tag: weren’t they?' },
        { q: 'My sister enjoys ______ her bicycle in the quiet village.', options: ['ride', 'to ride', 'riding', 'rode'], answer: 2, explain: '"enjoy" sonrası Gerund (V-ing): riding.' },
        { q: 'We decided ______ the underground to avoid morning rush hour.', options: ['take', 'to take', 'taking', 'took'], answer: 1, explain: '"decide" sonrası Infinitive (to + V1): to take.' },
        { q: 'My school is only five minutes away, so I always go ______.', options: ['by foot', 'in foot', 'on foot', 'with foot'], answer: 2, explain: 'Yürüyerek = on foot.' },
        { q: 'The city library is ______ the pharmacy and the bookshop.', options: ['between', 'opposite', 'under', 'by'], answer: 0, explain: 'İki yerin arasında: between ... and ...' },
        { q: 'Passengers waited patiently on ______ 4 for the express tram.', options: ['platform', 'audience', 'lorry', 'recipe'], answer: 0, explain: 'Platform = peron.' },
        { q: 'A quiet village is usually more ______ than crowded downtown streets.', options: ['noisy', 'peaceful', 'traffic jam', 'rush'], answer: 1, explain: 'Peaceful = huzurlu, sakin.' },
        { q: 'A large heavy truck that carries goods between cities is a ______.', options: ['lorry', 'tram', 'bicycle', 'festival'], answer: 0, explain: 'Lorry = kamyon.' },
        { q: 'Tokyo is the ______ of Japan, and people there are ______.', options: ['capital / Japanese', 'cuisine / Japan', 'heritage / Japanish', 'recipe / Chinese'], answer: 0, explain: 'Başkent (capital) ve Japon (Japanese).' },
        { q: 'People in Denmark are ______ and they speak Danish.', options: ['Dutch', 'Danish', 'French', 'Italian'], answer: 1, explain: 'Denmark → Danish.' },
        { q: 'Last summer, our family ______ historic castles in France.', options: ['visit', 'visited', 'visiting', 'visits'], answer: 1, explain: '"Last summer" + düzenli fiil → visited.' },
        { q: 'A: "Did you ______ the traditional Italian pasta?" — B: "Yes, it was awesome!"', options: ['tasted', 'taste', 'tasting', 'tastes'], answer: 1, explain: '"Did" sorusunda fiil yalın (V1) kalır: taste.' },
        { q: 'She didn’t ______ the chili peppers because they were too spicy.', options: ['liked', 'likes', 'like', 'liking'], answer: 2, explain: '"didn’t" + V1: didn’t like.' },
        { q: 'Chef Emre cooked crunchy chicken at the food festival, ______?', options: ['did he', 'didn’t he', 'wasn’t he', 'doesn’t he'], answer: 1, explain: 'Olumlu geçmiş zaman (cooked) → didn’t he?' },
        { q: 'Fresh lemons and green plums usually taste ______.', options: ['sour', 'crunchy', 'spicy', 'peaceful'], answer: 0, explain: 'Sour = ekşi.' },
        { q: 'Before the ______, we shared warm lentil soup as an appetizer.', options: ['main course', 'heritage', 'platform', 'lorry'], answer: 0, explain: 'Main course = ana yemek.' },
        { q: 'We looked ______ for my travel map, and finally found it in my backpack!', options: ['everywhere', 'nowhere', 'anything', 'nobody'], answer: 0, explain: 'Everywhere = her yerde.' },
        { q: 'Did you buy ______ homemade souvenirs at the cultural bazaar?', options: ['anywhere', 'everywhere', 'any', 'nowhere'], answer: 2, explain: 'Soru cümlesinde çoğul isimden önce "any" kullanılır.' }
      ]
    },

    35: {
      id: 'exam-t2-2',
      week: 35,
      term: 2,
      title: '2. Dönem 2. Yazılı Provası (Yıl Sonu Genel)',
      scope: 'Theme 5–8 (Ağırlıklı Theme 7 Nature & Theme 8 Universe/Future)',
      durationSec: 1500,
      questions: [
        { q: 'Last weekend, we ______ to the national park and ______ a cute fox!', options: ['go / see', 'went / saw', 'goed / seed', 'going / seeing'], answer: 1, explain: 'Go → went, see → saw (düzensiz fiiller).' },
        { q: 'Did your cousins ______ in the clear blue lake during the camp?', options: ['swam', 'swim', 'swims', 'swimming'], answer: 1, explain: '"Did" sonrasında fiil yalın (V1) gelir: swim.' },
        { q: 'We ______ drop plastic bottles in the forest; it harms wildlife.', options: ['must', 'mustn’t', 'have to', 'can'], answer: 1, explain: 'Kesin çevre yasağı: mustn’t.' },
        { q: 'Everyone ______ recycle glass, paper, and metal to protect nature.', options: ['must', 'mustn’t', 'didn’t', 'won’t'], answer: 0, explain: 'Güçlü sorumluluk/zorunluluk: must.' },
        { q: 'Entrance to the city eco-fair is free, so you ______ pay any money.', options: ['mustn’t', 'don’t have to', 'must', 'has to'], answer: 1, explain: 'Gerek yok anlamında: don’t have to.' },
        { q: 'Factories produce ______ smoke and cause serious air pollution.', options: ['too much', 'many', 'few', 'a'], answer: 0, explain: '"smoke" sayılamadığı için "too much" kullanılır.' },
        { q: 'We should use ______ electricity and water to save our planet.', options: ['less', 'fewer', 'many', 'mostest'], answer: 0, explain: 'Sayılamayan isimlerle "daha az": less.' },
        { q: 'Paddling in a boat down a wild fast river is called ______.', options: ['rafting', 'sailing', 'cycling', 'camping'], answer: 0, explain: 'Rafting = akarsu raftingi.' },
        { q: 'They went to the eco-camp last July, ______?', options: ['did they', 'didn’t they', 'weren’t they', 'don’t they'], answer: 1, explain: 'Olumlu "went" → didn’t they?' },
        { q: 'Which planet is the LARGEST planet in our Solar System?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], answer: 2, explain: 'Jupiter Güneş Sistemindeki en büyük gezegendir.' },
        { q: 'Which planet is famous for its bright icy rings?', options: ['Mercury', 'Saturn', 'Mars', 'Venus'], answer: 1, explain: 'Halkalarıyla ünlü gezegen: Saturn.' },
        { q: 'Look at those huge black clouds and lightning! There ______ be a storm!', options: ['will', 'is going to', 'are going to', 'went'], answer: 1, explain: 'Görünen açık kanıta dayalı tahmin → is going to.' },
        { q: 'We bought the planetarium tickets! We ______ watch the space show tomorrow.', options: ['are going to', 'is going to', 'will going', 'went to'], answer: 0, explain: 'Bilet alınmış kesin plan → We are going to.' },
        { q: 'I think scientists ______ clean solar-powered aeroplanes by 2050.', options: ['will invent', 'invented', 'invents', 'are invent'], answer: 0, explain: '"I think" + uzak gelecek tahmini → will invent.' },
        { q: 'Future smart cities ______ waste fresh water.', options: ['won’t', 'wasn’t', 'aren’t', 'doesn’t'], answer: 0, explain: 'Gelecekte olumsuz tahmin: won’t + V1.' },
        { q: 'Robots will help astronauts explore Mars, ______?', options: ['will they', 'won’t they', 'don’t they', 'aren’t they'], answer: 1, explain: 'Olumlu "will" → won’t they?' },
        { q: 'Too much heavy rain for days can cause a dangerous ______.', options: ['drought', 'flood', 'blizzard', 'planet'], answer: 1, explain: 'Flood = sel.' },
        { q: 'A severe snowstorm with freezing winds is called a ______.', options: ['blizzard', 'drought', 'hurricane', 'atmosphere'], answer: 0, explain: 'Blizzard = kar fırtınası / tipi.' },
        { q: 'Solar power is a clean and renewable energy ______.', options: ['source', 'rubbish', 'drought', 'smoke'], answer: 0, explain: 'Energy source = enerji kaynağı.' },
        { q: 'Experts ______ that eco-friendly technology will protect Earth’s ______.', options: ['predict / atmosphere', 'destroy / lorry', 'rush / recipe', 'drop / curtain'], answer: 0, explain: 'Predict (tahmin etmek) ve atmosphere (atmosfer).' }
      ]
    }
  };

  // Sağ ve sol kenarlar için çoğunlukla ünite dışı, merak uyandıran 80 ekstra İngilizce kelime
  const ENG_EXTRA_SIDE_WORDS = [
    { word: 'adventure', tr: 'macera', pos: 'noun', ex: 'Reading a new book is always a great adventure.' },
    { word: 'curiosity', tr: 'merak', pos: 'noun', ex: 'Curiosity helps young scientists ask smart questions.' },
    { word: 'telescope', tr: 'teleskop', pos: 'noun', ex: 'We looked at the Moon through a telescope.' },
    { word: 'horizon', tr: 'ufuk çizgisi', pos: 'noun', ex: 'The orange sun rose slowly above the horizon.' },
    { word: 'courage', tr: 'cesaret', pos: 'noun', ex: 'Speaking a new language takes practice and courage.' },
    { word: 'harmony', tr: 'uyum / ahenk', pos: 'noun', ex: 'Humans should live in harmony with nature.' },
    { word: 'compass', tr: 'pusula', pos: 'noun', ex: 'Hikers carry a compass and a map in the forest.' },
    { word: 'galaxy', tr: 'galaksi / gökada', pos: 'noun', ex: 'Our Solar System is inside the Milky Way galaxy.' },
    { word: 'waterfall', tr: 'şelale', pos: 'noun', ex: 'We heard the cool waterfall before we saw it.' },
    { word: 'symphony', tr: 'senfoni', pos: 'noun', ex: 'The orchestra played a peaceful evening symphony.' },
    { word: 'lantern', tr: 'fener', pos: 'noun', ex: 'A warm paper lantern glowed at the garden festival.' },
    { word: 'meadow', tr: 'çayır / kır', pos: 'noun', ex: 'Butterflies danced across the sunny green meadow.' },
    { word: 'journey', tr: 'yolculuk', pos: 'noun', ex: 'Learning English is an exciting lifelong journey.' },
    { word: 'treasure', tr: 'hazine', pos: 'noun', ex: 'Knowledge is the greatest treasure you can carry.' },
    { word: 'whisper', tr: 'fısıldamak', pos: 'verb', ex: 'Please whisper inside the quiet library hall.' },
    { word: 'sparkle', tr: 'parıldamak', pos: 'verb', ex: 'Thousands of stars sparkle in the clear night sky.' },
    { word: 'discover', tr: 'keşfetmek', pos: 'verb', ex: 'Let’s discover five new English words today!' },
    { word: 'inspire', tr: 'ilham vermek', pos: 'verb', ex: 'Kind teachers inspire students to do their best.' },
    { word: 'achieve', tr: 'başarmak', pos: 'verb', ex: 'With daily practice, you can achieve any goal.' },
    { word: 'explore', tr: 'keşfe çıkmak', pos: 'verb', ex: 'We love to explore historic museums on weekends.' },
    { word: 'grateful', tr: 'minnettar', pos: 'adj', ex: 'I am grateful for my supportive friends and family.' },
    { word: 'cheerful', tr: 'neşeli', pos: 'adj', ex: 'A cheerful greeting makes everyone’s morning brighter.' },
    { word: 'generous', tr: 'cömert', pos: 'adj', ex: 'He is generous and shares his notes with classmates.' },
    { word: 'reliable', tr: 'güvenilir', pos: 'adj', ex: 'A reliable teammate always keeps their promise.' },
    { word: 'sincere', tr: 'samimi / içten', pos: 'adj', ex: 'Thank you for your sincere and helpful advice.' },
    { word: 'ancient', tr: 'antik / çok eski', pos: 'adj', ex: 'Anatolia is full of fascinating ancient cities.' },
    { word: 'gentle', tr: 'nazik / yumuşak', pos: 'adj', ex: 'A gentle breeze cooled the summer afternoon.' },
    { word: 'vivid', tr: 'canlı / parlak', pos: 'adj', ex: 'She painted the garden in vivid greens and golds.' },
    { word: 'breeze', tr: 'meltem / esinti', pos: 'noun', ex: 'A fresh sea breeze blew through the open window.' },
    { word: 'orchard', tr: 'meyve bahçesi', pos: 'noun', ex: 'We picked sweet red apples in our grandfather’s orchard.' },
    { word: 'lighthouse', tr: 'deniz feneri', pos: 'noun', ex: 'The tall white lighthouse guides ships safely home.' },
    { word: 'footprint', tr: 'ayak izi', pos: 'noun', ex: 'We found tiny bird footprints in the soft snow.' },
    { word: 'rainbow', tr: 'gökkuşağı', pos: 'noun', ex: 'A bright rainbow appeared right after the spring shower.' },
    { word: 'sunflower', tr: 'ayçiçeği', pos: 'noun', ex: 'The sunflower turns its golden face toward the sun.' },
    { word: 'acorn', tr: 'meşe palamudu', pos: 'noun', ex: 'A tiny squirrel hid an acorn under the oak tree.' },
    { word: 'feather', tr: 'kuş tüyü', pos: 'noun', ex: 'I found a colourful blue feather on the park path.' },
    { word: 'pebble', tr: 'çakıl taşı', pos: 'noun', ex: 'She collected smooth round pebbles by the river.' },
    { word: 'harbour', tr: 'liman', pos: 'noun', ex: 'Small fishing boats rested calmly in the harbour.' },
    { word: 'bridge', tr: 'köprü', pos: 'noun', ex: 'The stone bridge connects the two sides of the town.' },
    { word: 'fountain', tr: 'çeşme / fıskiye', pos: 'noun', ex: 'Birds drank cool water near the old square fountain.' },
    { word: 'windmill', tr: 'yel değirmeni', pos: 'noun', ex: 'Windmills turn wind energy into clean electricity.' },
    { word: 'blueprint', tr: 'tasarım planı', pos: 'noun', ex: 'Young engineers drew a blueprint for a solar car.' },
    { word: 'puzzle', tr: 'bulmaca / yapboz', pos: 'noun', ex: 'Solving a word puzzle exercises your memory.' },
    { word: 'riddle', tr: 'bilmece', pos: 'noun', ex: 'Can you guess the answer to this fun English riddle?' },
    { word: 'proverb', tr: 'atasözü', pos: 'noun', ex: '"Practice makes perfect" is a famous English proverb.' },
    { word: 'chapter', tr: 'kitap bölümü', pos: 'noun', ex: 'I read one exciting chapter before going to sleep.' },
    { word: 'bookmark', tr: 'kitap ayracı', pos: 'noun', ex: 'She placed a pressed leaf inside as a bookmark.' },
    { word: 'notebook', tr: 'not defteri', pos: 'noun', ex: 'Write your favourite phrases in your English notebook.' },
    { word: 'dictionary', tr: 'sözlük', pos: 'noun', ex: 'A good dictionary explains meanings and examples.' },
    { word: 'melody', tr: 'melodi / ezgi', pos: 'noun', ex: 'Soft piano melody helps me focus on my lessons.' },
    { word: 'rhythm', tr: 'ritim', pos: 'noun', ex: 'Students clapped along with the cheerful rhythm.' },
    { word: 'canvas', tr: 'tuval', pos: 'noun', ex: 'He sketched an old forest on a wide linen canvas.' },
    { word: 'sculpture', tr: 'heykel', pos: 'noun', ex: 'We admired the marble sculpture at the art museum.' },
    { word: 'craft', tr: 'el sanatı / beceri', pos: 'noun', ex: 'Paper origami is a relaxing creative craft.' },
    { word: 'astronaut', tr: 'astronot', pos: 'noun', ex: 'The astronaut floated gently inside the space station.' },
    { word: 'satellite', tr: 'uydu', pos: 'noun', ex: 'Weather satellites help experts forecast storms.' },
    { word: 'eclipse', tr: 'tutulma (güneş/ay)', pos: 'noun', ex: 'Everyone watched the solar eclipse with special glasses.' },
    { word: 'comet', tr: 'kuyruklu yıldız', pos: 'noun', ex: 'A bright comet streaked across the midnight sky.' },
    { word: 'gravity', tr: 'yer çekimi', pos: 'noun', ex: 'Gravity keeps all planets orbiting around the Sun.' },
    { word: 'glacier', tr: 'buzul', pos: 'noun', ex: 'Warming oceans cause polar glaciers to melt faster.' },
    { word: 'savanna', tr: 'savan (düzlük)', pos: 'noun', ex: 'Giraffes and zebras roam across the African savanna.' },
    { word: 'rainforest', tr: 'yağmur ormanı', pos: 'noun', ex: 'Rainforests produce fresh oxygen for the whole Earth.' },
    { word: 'wildlife', tr: 'yaban hayatı', pos: 'noun', ex: 'National parks protect rare wildlife and trees.' },
    { word: 'seedling', tr: 'fidan', pos: 'noun', ex: 'Each student planted a green pine seedling in spring.' },
    { word: 'blossom', tr: 'çiçek açmak / çiçek', pos: 'noun', ex: 'Pink cherry blossoms decorated the quiet street.' },
    { word: 'harvest', tr: 'hasat', pos: 'noun', ex: 'Farmers celebrate the golden autumn wheat harvest.' },
    { word: 'cinnamon', tr: 'tarçın', pos: 'noun', ex: 'The warm apple cake smelled sweetly of cinnamon.' },
    { word: 'hazelnut', tr: 'fındık', pos: 'noun', ex: 'The Black Sea region is famous for delicious hazelnuts.' },
    { word: 'pomegranate', tr: 'nar', pos: 'noun', ex: 'Fresh ruby pomegranate juice is full of vitamins.' },
    { word: 'hospitality', tr: 'misafirperverlik', pos: 'noun', ex: 'Turkish hospitality welcomes every guest with tea.' },
    { word: 'milestone', tr: 'dönüm noktası', pos: 'noun', ex: 'Finishing your first theme is an awesome milestone!' },
    { word: 'progress', tr: 'ilerleme', pos: 'noun', ex: 'Small steps every day create huge progress.' },
    { word: 'patience', tr: 'sabır', pos: 'noun', ex: 'Growing a tall oak tree takes sunlight and patience.' },
    { word: 'teamwork', tr: 'takım çalışması', pos: 'noun', ex: 'Great teamwork makes difficult tasks feel easy.' },
    { word: 'solution', tr: 'çözüm', pos: 'noun', ex: 'Let’s brainstorm together to find a smart solution.' },
    { word: 'strategy', tr: 'strateji', pos: 'noun', ex: 'Reviewing mistakes is a winning study strategy.' },
    { word: 'confident', tr: 'özgüvenli', pos: 'adj', ex: 'Practice helps you feel confident during exams.' },
    { word: 'curious', tr: 'meraklı', pos: 'adj', ex: 'Curious learners always notice amazing details.' },
    { word: 'ambitious', tr: 'azimli / hedefli', pos: 'adj', ex: 'She is ambitious and wants to earn every English rank.' },
    { word: 'remarkable', tr: 'olağanüstü / dikkat çekici', pos: 'adj', ex: 'You made remarkable progress this semester!' }
  ];

  // Öğretmen ve Veli Paneli için örnek sınıf arkadaşları (aktif öğrenciyle canlı birleşir)
  const ENG_DEMO_STUDENTS = [
    {
      id: 'demo_defne',
      name: 'Defne Yılmaz',
      grade: '6-A',
      prestige: { total: 1420, directCorrect: 118, mistakeFixed: 15 },
      stats: { qCorrect: 132, qTotal: 145, actCorrect: 96, actTotal: 105 },
      streak: { currentStreak: 9, bestStreak: 12, totalDays: 28 },
      weeksDone: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
      vocabGates: ['theme-1', 'theme-2', 'theme-3', 'theme-4', 'theme-5'],
      examsDone: { 8: { score: 95, date: '2026-11-05 16:40' }, 17: { score: 90, date: '2026-12-28 18:15' } },
      milestonesDone: 30,
      tasksDone: ['w1_t1','w1_t2','w1_t3','w1_t4','w1_t5','w1_t6','w2_t1','w2_t2','w2_t3','w2_t4','w8_t1','w8_t2','w8_t3','w8_t6','w17_t1','w17_t2','w17_t6','w22_t1','w22_t2','w22_t6'],
      notes: [
        { title: '1. Hafta Altın Kuralı — Simple Present', unit: 'THEME 1: Okul Hayatı', content: 'He/She/It öznelerinde fiile -s/-es/-ies gelir. Sıklık zarfları normal fiilden önce, am/is/are fiilinden sonra yazılır.', updatedAt: '2026-12-29T17:10:00' },
        { title: 'Theme 5 — Downtown vs. Village', unit: 'THEME 5: Mahalle ve Şehir', content: 'Downtown is busier and more crowded than a village. A village is more peaceful. Yürüyerek = on foot!', updatedAt: '2026-12-30T19:05:00' }
      ],
      wordBox: [
        { word: 'responsibility', tr: 'sorumluluk', source: 'THEME 1', mastered: true },
        { word: 'curiosity', tr: 'merak', source: 'Yan Kenar', mastered: true },
        { word: 'downtown', tr: 'şehir merkezi', source: 'THEME 5', mastered: true },
        { word: 'peaceful', tr: 'huzurlu / sakin', source: 'THEME 5', mastered: false },
        { word: 'horizon', tr: 'ufuk çizgisi', source: 'Yan Kenar', mastered: false }
      ],
      activityLog: [
        { time: '2026-12-30 19:20', action: 'Kelime Etkinliği', detail: 'Theme 5 Kelime Etkinliği tamamlandı (Hafta 23 kilidi açıldı)', score: '%100' },
        { time: '2026-12-30 19:05', action: 'Not Defteri', detail: '"Theme 5 — Downtown vs. Village" notu kaydedildi', score: 'Not' },
        { time: '2026-12-29 18:10', action: 'Konu Sonu Testi', detail: 'Theme 5 (20 Soru / 15 dk) başarıyla geçildi', score: '19/20' },
        { time: '2026-12-28 18:15', action: 'Yazılı Provası', detail: '1. Dönem 2. Yazılı Provası tamamlandı', score: '90/100' }
      ]
    },
    {
      id: 'demo_kerem',
      name: 'Kerem Kaya',
      grade: '6-A',
      prestige: { total: 790, directCorrect: 65, mistakeFixed: 10 },
      stats: { qCorrect: 74, qTotal: 90, actCorrect: 54, actTotal: 68 },
      streak: { currentStreak: 4, bestStreak: 7, totalDays: 16 },
      weeksDone: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      vocabGates: ['theme-1', 'theme-2'],
      examsDone: { 8: { score: 85, date: '2026-11-06 19:10' } },
      milestonesDone: 16,
      tasksDone: ['w1_t1','w1_t2','w1_t3','w4_t1','w4_t6','w8_t1','w8_t2','w8_t6','w12_t1','w12_t2'],
      notes: [
        { title: 'Theme 3 — Comparatives & Superlatives', unit: 'THEME 3: Kişisel Yaşam', content: 'İki şey: -er than / more ... than. En üstün: the -est / the most ... Düzensiz: good → better → the best.', updatedAt: '2026-12-29T15:30:00' }
      ],
      wordBox: [
        { word: 'imaginative', tr: 'hayal gücü geniş', source: 'THEME 3', mastered: true },
        { word: 'telescope', tr: 'teleskop', source: 'Yan Kenar', mastered: false },
        { word: 'brainstorming', tr: 'beyin fırtınası', source: 'THEME 2', mastered: true }
      ],
      activityLog: [
        { time: '2026-12-30 16:45', action: 'Hafta Kontrolü', detail: '12. Hafta Hızlı Kontrolü (5 soru) tamamlandı', score: '5/5' },
        { time: '2026-12-29 15:30', action: 'Not Defteri', detail: '"Theme 3 — Comparatives & Superlatives" notu eklendi', score: 'Not' },
        { time: '2026-12-27 17:00', action: 'Konu Öğrenme', detail: 'Theme 3 (10 soru) tamamlandı', score: '9/10' }
      ]
    },
    {
      id: 'demo_zeynep',
      name: 'Zeynep Arslan',
      grade: '6-B',
      prestige: { total: 2180, directCorrect: 185, mistakeFixed: 20 },
      stats: { qCorrect: 204, qTotal: 215, actCorrect: 148, actTotal: 156 },
      streak: { currentStreak: 14, bestStreak: 14, totalDays: 34 },
      weeksDone: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],
      vocabGates: ['theme-1', 'theme-2', 'theme-3', 'theme-4', 'theme-5', 'theme-6', 'theme-7'],
      examsDone: {
        8: { score: 100, date: '2026-11-04 17:00' },
        17: { score: 95, date: '2026-12-10 18:00' },
        26: { score: 95, date: '2026-12-22 17:30' }
      },
      milestonesDone: 41,
      tasksDone: ['w1_t1','w1_t2','w1_t3','w1_t4','w1_t5','w1_t6','w8_t1','w8_t2','w8_t3','w8_t6','w17_t1','w17_t2','w17_t6','w26_t1','w26_t2','w26_t6','w31_t1','w31_t2','w31_t3','w31_t4','w31_t5','w31_t6'],
      notes: [
        { title: 'Düzensiz Fiiller Mini Listem', unit: 'THEME 7: Doğada Yaşam', content: 'go→went, see→saw, take→took, swim→swam, make→made, buy→bought, ride→rode. Did / didn’t varsa V1!', updatedAt: '2026-12-30T20:15:00' },
        { title: 'Dünya Mutfakları ve Tatlar', unit: 'THEME 6: Dünya ve Kültür', content: 'spicy (acılı), sour (ekşi), crunchy (çıtır), flavourful (aromalı), homemade (ev yapımı).', updatedAt: '2026-12-24T14:20:00' }
      ],
      wordBox: [
        { word: 'eco-friendly', tr: 'çevre dostu', source: 'THEME 7', mastered: true },
        { word: 'heritage', tr: 'kültürel miras', source: 'THEME 6', mastered: true },
        { word: 'harmony', tr: 'uyum / ahenk', source: 'Yan Kenar', mastered: true },
        { word: 'glacier', tr: 'buzul', source: 'Yan Kenar', mastered: true },
        { word: 'rainforest', tr: 'yağmur ormanı', source: 'Yan Kenar', mastered: true }
      ],
      activityLog: [
        { time: '2026-12-30 20:30', action: 'Kelime Etkinliği', detail: 'Theme 7 Kelime Etkinliği geçildi (Theme 8 haftaları açıldı)', score: '%100' },
        { time: '2026-12-30 20:15', action: 'Not Defteri', detail: '"Düzensiz Fiiller Mini Listem" notu eklendi', score: 'Not' },
        { time: '2026-12-29 19:00', action: 'Konu Sonu Testi', detail: 'Theme 7 (20 Soru / 15 dk) 4/4 canla geçildi', score: '20/20' }
      ]
    },
    {
      id: 'demo_mert',
      name: 'Mert Öztürk',
      grade: '6-B',
      prestige: { total: 360, directCorrect: 29, mistakeFixed: 5 },
      stats: { qCorrect: 34, qTotal: 45, actCorrect: 24, actTotal: 32 },
      streak: { currentStreak: 2, bestStreak: 3, totalDays: 7 },
      weeksDone: [1, 2, 3, 4, 5],
      vocabGates: ['theme-1'],
      examsDone: {},
      milestonesDone: 7,
      tasksDone: ['w1_t1','w1_t2','w2_t1','w4_t6','w5_t1'],
      notes: [
        { title: '1. Hafta Okul Sorumluluklarım', unit: 'THEME 1: Okul Hayatı', content: 'I always keep my desk tidy. I greet my teachers every morning.', updatedAt: '2026-12-28T16:00:00' }
      ],
      wordBox: [
        { word: 'volunteer', tr: 'gönüllü', source: 'THEME 1', mastered: true },
        { word: 'adventure', tr: 'macera', source: 'Yan Kenar', mastered: false }
      ],
      activityLog: [
        { time: '2026-12-30 14:15', action: 'Hafta Kontrolü', detail: '5. Hafta Hızlı Kontrolü (5 soru) tamamlandı', score: '5/5' },
        { time: '2026-12-29 17:40', action: 'Kelime Etkinliği', detail: 'Theme 1 Kelime Etkinliği tamamlandı (Theme 2 haftaları açıldı)', score: '%100' }
      ]
    }
  ];

  global.ENG_EXAMS = ENG_EXAMS;
  global.ENG_EXTRA_SIDE_WORDS = ENG_EXTRA_SIDE_WORDS;
  global.ENG_DEMO_STUDENTS = ENG_DEMO_STUDENTS;
})(window);
