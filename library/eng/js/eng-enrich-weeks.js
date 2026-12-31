/**
 * ASIES İngilizce — 36 Haftalık Plan Zenginleştirme Modülü (eng-enrich-weeks.js)
 * - Her haftanın Hızlı Kontrol testini 3 → 5 soruya çıkarır (36 × 5 = 180 soru)
 * - Haftalık çalışma görevlerini 3 → 6 göreve çıkarır (çoğunlukla Not Defterine yazma odaklı)
 */
(function (global) {
  'use strict';

  const WEEK_EXTRA_QUESTIONS = {
    1: [
      { q: 'Our teacher ______ us with a warm smile every morning.', options: ['greet', 'greets', 'greeting', 'are greet'], answer: 1, explain: '"Our teacher" (he/she) öznesiyle geniş zamanda fiil -s alır: greets.' },
      { q: 'A person who helps at school events without money is a ______.', options: ['volunteer', 'headmaster', 'parade', 'blanket'], answer: 0, explain: 'Volunteer = gönüllü.' }
    ],
    2: [
      { q: 'Follow your teacher’s ______ carefully during science lab.', options: ['instructions', 'parades', 'trainers', 'cuisines'], answer: 0, explain: 'Instructions = yönergeler / talimatlar.' },
      { q: '______ forget to bring your English notebook tomorrow!', options: ['Not', 'Doesn’t', 'Don’t', 'Isn’t'], answer: 2, explain: 'Olumsuz emir cümlesi "Don’t + V1" ile kurulur.' }
    ],
    3: [
      { q: 'There is ______ orange notebook and ______ ruler on my desk.', options: ['a / a', 'an / a', 'the / an', 'a / an'], answer: 1, explain: '"orange" ünlü sesle başlar (an), "ruler" ünsüz sesle başlar (a).' },
      { q: 'We love our classmates and we always support ______.', options: ['they', 'them', 'their', 'he'], answer: 1, explain: 'Fiilden sonra nesne zamiri: they → them.' }
    ],
    4: [
      { q: 'Our school football team won the spring ______!', options: ['tournament', 'curtain', 'ingredient', 'drought'], answer: 0, explain: 'Tournament = turnuva.' },
      { q: '______ does the morning assembly start on Mondays?', options: ['What time', 'Who', 'Whose', 'Which'], answer: 0, explain: 'Saat sorusu: What time.' }
    ],
    5: [
      { q: 'Right now, I ______ notes about classroom study habits.', options: ['write', 'writes', 'am writing', 'wrote'], answer: 2, explain: '"Right now" → Present Continuous: am writing.' },
      { q: 'Writing a daily study ______ helps you remember what you learned.', options: ['diary', 'lorry', 'drought', 'wallet'], answer: 0, explain: 'Study diary = çalışma günlüğü.' }
    ],
    6: [
      { q: 'He studies with digital flashcards, ______?', options: ['does he', 'doesn’t he', 'is he', 'isn’t he'], answer: 1, explain: 'Olumlu geniş zaman (studies) → olumsuz soru eki: doesn’t he?' },
      { q: 'Sharing ideas together in a group before a project is ______.', options: ['brainstorming', 'blanket', 'recipe', 'blizzard'], answer: 0, explain: 'Brainstorming = beyin fırtınası.' }
    ],
    7: [
      { q: 'Which number is "two hundred and sixty-four"?', options: ['246', '264', '364', '204'], answer: 1, explain: 'Two hundred (200) + sixty-four (64) = 264.' },
      { q: 'You should revise your vocabulary ______ if you want to improve.', options: ['regular', 'regularly', 'silent', 'lazy'], answer: 1, explain: 'Fiili niteleyen zarf: regularly.' }
    ],
    8: [
      { q: 'Look! Zeynep ______ her 1st exam rehearsal paper right now.', options: ['checks', 'check', 'is checking', 'checked'], answer: 2, explain: '"Look!" ve "right now" → is checking.' },
      { q: 'They don’t study noisily in the library, ______?', options: ['do they', 'don’t they', 'are they', 'aren’t they'], answer: 0, explain: 'Olumsuz "don’t" → olumlu soru eki: do they?' }
    ],
    9: [
      { q: 'I ______ got blue trainers and a dark green backpack.', options: ['has', 'have', 'am', 'does'], answer: 1, explain: '"I" öznesiyle "have got" kullanılır.' },
      { q: 'You put your pocket money and ID card inside your ______.', options: ['wallet', 'necklace', 'bracelet', 'curtain'], answer: 0, explain: 'Wallet = cüzdan.' }
    ],
    10: [
      { q: 'Someone who plans everything neatly is ______.', options: ['organized', 'lazy', 'rude', 'messy'], answer: 0, explain: 'Organized = düzenli, planlı.' },
      { q: 'A: "What does your aunt look like?" — B: "______"', options: ['She is very polite.', 'She has got short wavy hair.', 'She likes reading.', 'She is a lawyer.'], answer: 1, explain: '"What does ... look like?" dış görünüşü sorar.' }
    ],
    11: [
      { q: 'An airplane is much ______ than a city bus.', options: ['fast', 'faster', 'fastest', 'more fast'], answer: 1, explain: 'İki ulaşım aracını karşılaştırırken: faster than.' },
      { q: 'My room is ______ today than it was yesterday.', options: ['tidier', 'tidy', 'tidiest', 'more tidy'], answer: 0, explain: 'Tidy → tidier than.' }
    ],
    12: [
      { q: 'August is usually ______ month of the year in Antalya.', options: ['hotter', 'the hottest', 'most hot', 'hot than'], answer: 1, explain: 'Yılın en sıcak ayı (Superlative): the hottest.' },
      { q: 'That was ______ mistake in the whole game.', options: ['worse', 'the worst', 'baddest', 'more bad'], answer: 1, explain: '"bad" sıfatının superlative biçimi: the worst.' }
    ],
    13: [
      { q: 'She has ______ ideas for our school theatre play.', options: ['brilliant', 'rude', 'lazy', 'sour'], answer: 0, explain: 'Brilliant = harika / parlak.' },
      { q: 'Whose silver necklace is this? — It is ______.', options: ['Defne', 'Defne’s', 'she', 'her'], answer: 1, explain: 'İyelik (sahiplik): Defne’s.' }
    ],
    14: [
      { q: 'My father works at a university as a history ______.', options: ['professor', 'dentist', 'blanket', 'curtain'], answer: 0, explain: 'Professor = profesör.' },
      { q: 'A ______ defends people’s legal rights in court.', options: ['lawyer', 'journalist', 'dentist', 'businessman'], answer: 0, explain: 'Lawyer = avukat.' }
    ],
    15: [
      { q: 'We need a warm ______ because it is cold upstairs tonight.', options: ['blanket', 'officer', 'lawyer', 'refrigerator'], answer: 0, explain: 'Blanket = battaniye.' },
      { q: 'My uncle ______ to London next Tuesday for a business meeting.', options: ['is flying', 'flew', 'flies are', 'flying'], answer: 0, explain: 'Kesin gelecek seyahat planı → is flying.' }
    ],
    16: [
      { q: 'The museum ______ at 9:00 am and ______ at 5:00 pm every day.', options: ['opens / closes', 'is opening / closing', 'open / close', 'opened / closed'], answer: 0, explain: 'Sabit çalışma saatleri Simple Present ile anlatılır: opens / closes.' },
      { q: 'Did you decorate your study desk all by ______?', options: ['yourself', 'himself', 'herself', 'itself'], answer: 0, explain: '"You" (tekil) → yourself.' }
    ],
    17: [
      { q: 'This armchair is ______ comfortable than the wooden stool.', options: ['more', 'most', 'er', 'the'], answer: 0, explain: 'Uzun sıfat karşılaştırması: more comfortable than.' },
      { q: 'They painted the garden fence by ______ last weekend.', options: ['themselves', 'ourselves', 'myself', 'himself'], answer: 0, explain: '"They" → themselves.' }
    ],
    18: [
      { q: 'All the new wooden ______ arrived for our living room.', options: ['furniture', 'dentist', 'journalist', 'officer'], answer: 0, explain: 'Furniture = mobilya.' },
      { q: '______ I finish my homework, I read twenty pages of my novel.', options: ['After', 'Whose', 'Who', 'Where'], answer: 0, explain: 'Ödevimi bitirdikten SONRA → After.' }
    ],
    19: [
      { q: 'I ______ at home yesterday afternoon because I had a cold.', options: ['am', 'was', 'were', 'did'], answer: 1, explain: '"I" + "yesterday" → was.' },
      { q: 'Local artists will ______ traditional music at the city festival.', options: ['perform', 'rush', 'platform', 'lorry'], answer: 0, explain: 'Perform = sahnelemek / performans göstermek.' }
    ],
    20: [
      { q: 'Downtown is much more ______ than a quiet mountain village.', options: ['crowded', 'peaceful', 'silent', 'empty'], answer: 0, explain: 'Crowded = kalabalık.' },
      { q: 'There was a huge ______ on the main bridge this morning.', options: ['traffic jam', 'appetizer', 'blanket', 'blizzard'], answer: 0, explain: 'Traffic jam = trafik sıkışıklığı.' }
    ],
    21: [
      { q: 'My classmates love ______ the tram across the historic bridge.', options: ['take', 'to taking', 'taking', 'took'], answer: 2, explain: '"love" sonrası Gerund (V-ing): taking.' },
      { q: 'The bookshop is ______ the library and the bakery.', options: ['between', 'on', 'by', 'under'], answer: 0, explain: 'İki yerin arasında: between.' }
    ],
    22: [
      { q: 'Don’t ______! We still have ten minutes before the train arrives.', options: ['rush', 'perform', 'platform', 'railway'], answer: 0, explain: 'Rush = acele etmek.' },
      { q: 'The railway station was very clean yesterday, ______?', options: ['wasn’t it', 'was it', 'weren’t they', 'didn’t it'], answer: 0, explain: 'Olumlu "was" → olumsuz soru eki: wasn’t it?' }
    ],
    23: [
      { q: 'Paris is the capital of ______, and people there speak ______.', options: ['France / French', 'French / France', 'Italy / Italian', 'Spain / French'], answer: 0, explain: 'Fransa’nın başkenti Paris, dili Fransızca (French).' },
      { q: 'Celebrating folk dances is a proud cultural ______.', options: ['tradition', 'lorry', 'platform', 'drought'], answer: 0, explain: 'Tradition = gelenek.' }
    ],
    24: [
      { q: 'Chili peppers make this Mexican soup very ______.', options: ['spicy', 'sour', 'tidy', 'polite'], answer: 0, explain: 'Spicy = acılı / baharatlı.' },
      { q: 'Tomatoes, olives, and cheese are fresh ______ for our breakfast.', options: ['ingredients', 'capitals', 'heritages', 'audiences'], answer: 0, explain: 'Ingredients = malzemeler.' }
    ],
    25: [
      { q: 'Yesterday evening, my mother ______ delicious lentil soup.', options: ['cook', 'cooked', 'cooking', 'cooks'], answer: 1, explain: '"Yesterday evening" → Simple Past: cooked.' },
      { q: 'Did you go ______ exciting during your last summer holiday?', options: ['anywhere', 'nowhere', 'nobody', 'nothing'], answer: 0, explain: 'Soru cümlesinde "herhangi bir yere" → anywhere.' }
    ],
    26: [
      { q: 'After the appetizer, we ordered grilled fish as our ______.', options: ['main course', 'heritage', 'capital', 'platform'], answer: 0, explain: 'Main course = ana yemek.' },
      { q: 'She didn’t bake the pie yesterday, ______?', options: ['did she', 'didn’t she', 'was she', 'does she'], answer: 0, explain: 'Olumsuz "didn’t" → olumlu soru eki: did she?' }
    ],
    27: [
      { q: 'Riding a bicycle on mountain paths is called ______.', options: ['cycling', 'sailing', 'rafting', 'camping'], answer: 0, explain: 'Cycling = bisiklet sürme.' },
      { q: 'Paddling in a rubber boat down a fast river is ______.', options: ['rafting', 'sailing', 'blizzard', 'cuisine'], answer: 0, explain: 'Rafting = akarsu raftingi.' }
    ],
    28: [
      { q: 'Yesterday morning, we ______ in the clear river near our tent.', options: ['swim', 'swam', 'swimmed', 'swimming'], answer: 1, explain: 'Swim → swam (düzensiz fiil).' },
      { q: 'We must ______ wild forests and never ______ animal habitats.', options: ['protect / destroy', 'destroy / protect', 'drop / burn', 'rush / waste'], answer: 0, explain: 'Protect (korumak) ve destroy (yok etmek).' }
    ],
    29: [
      { q: 'Don’t throw ______ on the grass; put it in the recycling bin.', options: ['rubbish', 'recipe', 'platform', 'wallet'], answer: 0, explain: 'Rubbish = çöp.' },
      { q: 'We ______ cut down healthy trees in our national parks.', options: ['must', 'mustn’t', 'have to', 'can'], answer: 1, explain: 'Ağaç kesmek yasaktır → mustn’t.' }
    ],
    30: [
      { q: 'There is only ______ clean water in the bottle, so let’s share it.', options: ['a little', 'many', 'few', 'too many'], answer: 0, explain: 'Sayılamayan "water" ile "biraz" anlamında "a little" kullanılır.' },
      { q: '______ students in our school joined the recycling campaign.', options: ['Most', 'A little', 'Too much', 'Less'], answer: 0, explain: 'Çoğul "students" ile "Most" (Çoğu) kullanılır.' }
    ],
    31: [
      { q: 'Last Saturday, our family ______ reusable cloth bags for shopping.', options: ['buy', 'bought', 'buyed', 'buying'], answer: 1, explain: 'Buy → bought (düzensiz geçmiş zaman).' },
      { q: 'Turning off unused lights helps us ______ electricity.', options: ['save', 'destroy', 'pollute', 'drop'], answer: 0, explain: 'Save electricity = elektrik tasarrufu yapmak.' }
    ],
    32: [
      { q: 'Which planet is known as the "Red Planet"?', options: ['Venus', 'Mars', 'Saturn', 'Neptune'], answer: 1, explain: 'Mars Kızıl Gezegen olarak bilinir.' },
      { q: 'A long dry period with almost no rain is a ______.', options: ['drought', 'flood', 'blizzard', 'hurricane'], answer: 0, explain: 'Drought = kuraklık.' }
    ],
    33: [
      { q: 'Our science club ______ build a model rocket next week; we bought the materials.', options: ['is going to', 'will going', 'was going', 'went to'], answer: 0, explain: 'Malzemeler alınmış kesin plan → is going to.' },
      { q: 'Earth’s ______ holds the oxygen we breathe every day.', options: ['atmosphere', 'drought', 'lorry', 'curtain'], answer: 0, explain: 'Atmosphere = atmosfer.' }
    ],
    34: [
      { q: 'I think electric flying taxis ______ reduce city traffic in 2050.', options: ['will', 'is going', 'did', 'were'], answer: 0, explain: '"I think" + uzak gelecek tahmini → will + V1.' },
      { q: 'She won’t miss the astronomy club meeting, ______?', options: ['will she', 'won’t she', 'does she', 'is she'], answer: 0, explain: 'Olumsuz "won’t" → olumlu soru eki: will she?' }
    ],
    35: [
      { q: 'Look at the dark storm clouds! There ______ be a heavy rainstorm.', options: ['is going to', 'will going', 'did', 'was'], answer: 0, explain: 'Gözle görülen kanıtlı tahmin → is going to.' },
      { q: 'Last summer, we ______ to the planetarium and ______ Saturn through a telescope.', options: ['went / saw', 'go / see', 'goed / seed', 'will go / see'], answer: 0, explain: 'Go → went, see → saw (düzensiz fiiller).' }
    ],
    36: [
      { q: 'My brother is ______ than me, and he is ______ swimmer in our school.', options: ['taller / the fastest', 'tallest / faster', 'more tall / most fast', 'tall / fast'], answer: 0, explain: 'İki kişi: taller than; tüm okulda en üstün: the fastest.' },
      { q: 'We ______ protect nature today so future generations ______ live happily.', options: ['must / will', 'mustn’t / won’t', 'didn’t / were', 'was / did'], answer: 0, explain: 'Doğayı korumalıyız (must), böylece gelecek nesiller mutlu yaşayacak (will).' }
    ]
  };

  function buildRichGoals(w) {
    const wordListStr = (w.words || []).map(function (x) { return x.word; }).join(', ');
    const baseGoals = [
      {
        id: 'w' + w.week + '_t1',
        isNotebook: true,
        text: '📓 Not Defterine bu haftanın hedef kelimelerini (' + wordListStr + ') Türkçe anlamları ve 1’er örnek cümleyle yaz.'
      },
      {
        id: 'w' + w.week + '_t2',
        isNotebook: true,
        text: '📓 Not Defterine "' + w.week + '. Hafta Altın Kuralı" başlığıyla odak konuyu (' + w.focus + ') kendi cümlelerinle özetle.'
      },
      {
        id: 'w' + w.week + '_t3',
        isNotebook: true,
        text: '📓 Bu haftanın konusunu kullanarak günlük hayatından 3 özgün İngilizce cümle kur ve Not Defterine kaydet.'
      },
      {
        id: 'w' + w.week + '_t4',
        isNotebook: true,
        text: '📓 Hata Kutusunda veya zorlandığın sorularda geçen en az 1 kuralı çözüm notuyla birlikte Not Defterine ekle.'
      },
      {
        id: 'w' + w.week + '_t5',
        isNotebook: false,
        text: '📖 İlgili üniteye (' + w.themeId.toUpperCase().replace('-', ' ') + ') gidip konu anlatımı / özet / etkinlik çalışmalarını uygula ve en az 2 kelimeyi Kelime Kutusuna kaydet.'
      },
      {
        id: 'w' + w.week + '_t6',
        isNotebook: false,
        text: w.badgeType === 'exam'
          ? '📝 Bu haftanın 20 Soruluk (100 Puanlık) Yazılı Provasını ve 5 soruluk Hafta Hızlı Kontrolünü tamamla.'
          : (w.badgeType === 'seal'
            ? '🏅 Ünite sonu Kelime Etkinliğini ve 5 soruluk Hafta Hızlı Kontrolünü tamamlayarak sonraki ünitenin haftalarını aç!'
            : '⚡ Aşağıdaki 5 soruluk ' + w.week + '. Hafta Hızlı Kontrolünü çözerek haftayı tamamla.')
      }
    ];
    return baseGoals;
  }

  function applyWeekEnrichment() {
    const weeks = global.ENG_WEEKS;
    if (!Array.isArray(weeks)) return;

    weeks.forEach(function (w) {
      if (w._enriched) return;
      w._enriched = true;

      const extras = WEEK_EXTRA_QUESTIONS[w.week];
      if (Array.isArray(extras) && Array.isArray(w.miniCheck)) {
        w.miniCheck = w.miniCheck.concat(extras);
      }
      w.tasks = buildRichGoals(w);
      w.goals = w.tasks.map(function (t) { return t.text; });
    });
  }

  applyWeekEnrichment();
})(window);
