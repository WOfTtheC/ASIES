/**
 * ASIES İngilizce — 6. Sınıf Müfredat Veri Bankası (Bölüm 2: Tema 5 - Tema 8)
 * Kaynaklar:
 *  - 2026-2027 6. Sınıf MEB İngilizce Ders Kitabı (Türkiye Yüzyılı Maarif Modeli)
 *  - MultiEnglish Year 6 Workbook (ÇKÇKL)
 *  - 6. Sınıf Unit 3: Downtown Çalışma Fasikülü (Tema 5'e entegreli)
 */
(function (global) {
  'use strict';

  global.ENG_THEMES = global.ENG_THEMES || [];

  const THEMES_PART_2 = [
    /* =====================================================================
       THEME 5: LIFE IN THE NEIGHBOURHOOD, CITY & SOCIAL LIFE (+ DOWNTOWN!)
       ===================================================================== */
    {
      id: 'theme-5',
      number: 5,
      code: 'THEME 5',
      title: 'Life in the Neighbourhood, City & Social Life',
      trTitle: 'Mahalle, Şehir ve Sosyal Yaşam',
      icon: '🏙️',
      badge: 'MEB + ÇKÇKL + Downtown',
      shortDesc: 'Şehir festivalleri, ulaşım araçları, şehir-köy yaşamı (Downtown), was/were ve yer-zaman edatları.',
      subThemes: [
        'Festivals and events in the city',
        'Transportation & Downtown vs. Village life',
        'Past of "to be" (was/were), Gerunds/Infinitives & Prepositions'
      ],
      sideFigures: ['globe', 'compass', 'star', 'book'],
      lesson: {
        intro:
          'Bu temada mahalle ve şehirdeki festivalleri, toplu taşıma araçlarını, <em>Downtown</em> şehir-köy farklarını, <strong>was / were</strong> ile geçmiş durumları, <strong>Gerund / Infinitive</strong> kalıplarını ve yer-zaman edatlarını öğreneceğiz.',
        sections: [
          {
            id: 't5-was-were',
            title: '1. Simple Past of "to be" (was / were) & Question Tags',
            body:
              'Geçmişteki bir durumu, yeri veya olayı anlatırken <strong>am/is → was</strong>, <strong>are → were</strong> kullanırız. Onaylama sorusu olarak <strong>wasn\'t / weren\'t</strong> ekleriz.',
            formula: 'I/He/She/It + was (wasn\'t)  |  You/We/They + were (weren\'t)  |  There was a festival, wasn\'t there?',
            examples: [
              { en: 'Yesterday, I was at my grandparents\' farm in the village.', tr: 'Dün büyükannemlerin köydeki çiftliğindeydim.' },
              { en: 'Was there a traffic jam downtown this morning? — Yes, there was!', tr: 'Bu sabah şehir merkezinde trafik sıkışıklığı var mıydı? — Evet, vardı!' },
              { en: 'The local music festival was crowded, wasn\'t it?', tr: 'Yerel müzik festivali kalabalıktı, değil mi?' }
            ],
            tip: 'Why (Neden) sorularına "Because..." ile cevap veririz: "Why weren\'t you at the concert? — Because I was with my family."'
          },
          {
            id: 't5-gerunds-infinitives',
            title: '2. Gerunds (V-ing) & Infinitives (to + V1)',
            body:
              'Sevdiğimiz veya sevmediğimiz etkinlikleri anlatırken <strong>like, love, enjoy, hate + V-ing</strong>; planlarımızı ve isteklerimizi anlatırken <strong>want, plan, try, decide + to V1</strong> kullanırız.',
            formula: 'like / love / enjoy / hate + V-ing   |   want / plan / try / need + to + V1',
            examples: [
              { en: 'Melike likes listening to live music at city festivals.', tr: 'Melike şehir festivallerinde canlı müzik dinlemeyi sever.' },
              { en: 'Everybody is rushing and trying to catch the tram.', tr: 'Herkes acele ediyor ve tramvayı yakalamaya çalışıyor.' },
              { en: 'Alex enjoys feeding animals on his peaceful farm.', tr: 'Alex huzurlu çiftliğinde hayvanları beslemekten keyif alır.' }
            ],
            tip: 'Downtown karşılaştırması: Şehir merkezi (downtown) crowded, noisy, busy, expensive; köy/kasaba (village/town) quiet, peaceful, cheap, relaxing!'
          },
          {
            id: 't5-prepositions',
            title: '3. Prepositions of Place, Time & Means of Transport',
            body:
              'Yer bildirirken <strong>in, on, at, next to, opposite, between, behind, in front of, across, through</strong>; ulaşım araçlarında <strong>by + araç</strong> (<em>by bus, by tram, by underground</em>) ama yürürken <strong>on foot</strong> kullanırız.',
            formula: 'Time: at 7:00 / on Sunday / in July  |  Transport: by tram, by bus, by ferry — ON FOOT!',
            examples: [
              { en: 'The railway station is opposite the shopping centre, next to the park.', tr: 'Tren istasyonu alışveriş merkezinin karşısında, parkın bitişiğindedir.' },
              { en: 'Maria always goes to her office by car, but I go to school on foot.', tr: 'Maria ofisine hep arabayla gider ama ben okula yürüyerek giderim.' },
              { en: 'The street festival starts at 5:00 pm on Saturday.', tr: 'Sokak festivali cumartesi saat 17:00\'de başlar.' }
            ],
            tip: 'Dikkat! "by foot" YANLIŞTIR; yürüyerek demek için her zaman "on foot" kullanılır!'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t5-was-were',
          topic: 'Was / Were & Question Tags',
          points: [
            'I / He / She / It → was / wasn\'t ("The street was busy.")',
            'You / We / They → were / weren\'t ("The musicians were amazing.")',
            'There was (tekil) / There were (çoğul) → "There were many spectators at the match."',
            'Question Tags: "It was exciting, wasn\'t it?" / "They weren\'t late, were they?"'
          ]
        },
        {
          id: 'sum-t5-downtown',
          topic: 'Downtown vs. Village & Ulaşım',
          points: [
            'Şehir (City / Downtown): crowded (kalabalık), traffic jam (trafik sıkışıklığı), noisy (gürültülü), skyscrapers (gökdelenler), shopping centres, busy.',
            'Köy / Kasaba (Village / Town): quiet (sessiz), peaceful (huzurlu), farmhouse (çiftlik evi), feed animals, fresh air.',
            'Ulaşım: tram (tramvay), underground/metro (metro), lorry (kamyon), motorcycle, ferry, public transport. Kalıp: by bus / by tram / on foot.'
          ]
        },
        {
          id: 'sum-t5-gerunds',
          topic: 'Gerunds (V-ing) & Infinitives (to V1)',
          points: [
            'V-ing alanlar: like, love, enjoy, hate ("I enjoy skating in the park.")',
            'to + V1 alanlar: want, plan, try, hope, decide ("We want to organize a festival.")'
          ]
        },
        {
          id: 'sum-t5-preps',
          topic: 'Yer ve Zaman Edatları (Prepositions)',
          points: [
            'Yer: next to (bitişiğinde), opposite (karşısında), between (arasında), behind (arkasında), in front of (önünde), across (karşıdan karşıya), through (içinden).',
            'Zaman: AT + saat (at 8:00, at noon) | ON + gün/tarih (on Monday) | IN + ay/mevsim/yıl (in summer, in 2026).'
          ]
        }
      ],
      keywords: [
        { word: 'festival', tr: 'festival / şenlik', pos: 'noun', pron: '/ˈfes.tɪ.vəl/', ex: 'There was a colourful music festival downtown.' },
        { word: 'audience', tr: 'seyirci / dinleyici kitlesi', pos: 'noun', pron: '/ˈɔː.di.əns/', ex: 'The audience applauded the young musicians.' },
        { word: 'crowded', tr: 'kalabalık', pos: 'adjective', pron: '/ˈkraʊ.dɪd/', ex: 'Big cities are more crowded than small villages.' },
        { word: 'traffic jam', tr: 'trafik sıkışıklığı', pos: 'noun', pron: '/ˈtræf.ɪk dʒæm/', ex: 'There is always a traffic jam in the morning.' },
        { word: 'peaceful', tr: 'huzurlu / sakin', pos: 'adjective', pron: '/ˈpiːs.fəl/', ex: 'Life on a farm is quiet and peaceful.' },
        { word: 'tram', tr: 'tramvay', pos: 'noun', pron: '/træm/', ex: 'People are rushing to catch the tram.' },
        { word: 'underground', tr: 'metro', pos: 'noun', pron: '/ˌʌn.dəˈɡraʊnd/', ex: 'Going by underground is faster than by car.' },
        { word: 'public transport', tr: 'toplu taşıma', pos: 'noun', pron: '/ˌpʌb.lɪk ˈtræn.spɔːt/', ex: 'Using public transport reduces traffic.' },
        { word: 'platform', tr: 'peron / platform', pos: 'noun', pron: '/ˈplæt.fɔːm/', ex: 'Wait behind the yellow line on the platform.' },
        { word: 'perform', tr: 'sahnelemek / performans sergilemek', pos: 'verb', pron: '/pəˈfɔːm/', ex: 'Local bands perform on the main stage.' },
        { word: 'rush', tr: 'acele etmek', pos: 'verb', pron: '/rʌʃ/', ex: 'Everybody is rushing to work at 8 am.' },
        { word: 'railway', tr: 'demiryolu', pos: 'noun', pron: '/ˈreɪl.weɪ/', ex: 'The railway station is next to the square.' },
        { word: 'lorry', tr: 'kamyon', pos: 'noun', pron: '/ˈlɒr.i/', ex: 'A big lorry is carrying goods to the market.' },
        { word: 'downtown', tr: 'şehir merkezi', pos: 'noun / adv.', pron: '/ˌdaʊnˈtaʊn/', ex: 'There are many cinemas and cafés downtown.' }
      ],
      paragraph: {
        title: 'City Festival vs. Peaceful Village',
        subtitle: 'Renkli kelimelere tıklayarak hemen sözlük kartını açabilirsin.',
        text:
          'Yesterday {was} an exciting day in our neighbourhood! There was a big local music {festival} {downtown}, opposite the {railway} station. The streets were very {crowded}, and there was a long {traffic jam} in the afternoon. So, Kayhan and I decided to go there by {underground} instead of by car! Everybody was {rushing} on the {platform} to catch the train. When we arrived, a creative youth band was ready to {perform}, and the {audience} was cheering happily. The concert was fantastic, {wasn\'t} it? Melike wasn\'t with us because she was at her grandparents\' {peaceful} farmhouse in the village. She enjoys feeding the animals there, while we love using {public transport} and exploring city events!',
        dictionary: {
          was: { tr: 'idi (be fiilinin geçmiş hâli)', pos: 'fiil', ex: 'Yesterday was sunny and warm.' },
          festival: { tr: 'festival, şenlik', pos: 'isim', ex: 'Our city organizes a book festival every spring.' },
          downtown: { tr: 'şehir merkezi', pos: 'isim / zarf', ex: 'Downtown is livelier than the countryside.' },
          railway: { tr: 'demiryolu', pos: 'isim', ex: 'Meet me near the railway station.' },
          crowded: { tr: 'kalabalık', pos: 'sıfat', ex: 'The shopping centre is crowded on Sundays.' },
          'traffic jam': { tr: 'trafik sıkışıklığı', pos: 'isim', ex: 'We were late because of a traffic jam.' },
          underground: { tr: 'metro', pos: 'isim', ex: 'The underground is clean and fast.' },
          rushing: { tr: 'acele etme', pos: 'fiil (-ing)', ex: 'Why is everyone rushing this morning?' },
          platform: { tr: 'peron, platform', pos: 'isim', ex: 'The train arrives at Platform 2.' },
          perform: { tr: 'sahne almak, sergilemek', pos: 'fiil', ex: 'Musicians perform live in the park.' },
          audience: { tr: 'seyirci, izleyici', pos: 'isim', ex: 'The audience loved the folk dance.' },
          'wasn\'t': { tr: 'değil miydi? (Question Tag)', pos: 'soru eki', ex: 'The show was great, wasn\'t it?' },
          peaceful: { tr: 'huzurlu, sakin', pos: 'sıfat', ex: 'I love the peaceful sound of birds.' },
          'public transport': { tr: 'toplu taşıma', pos: 'isim', ex: 'Buses and trams are public transport.' },
          'on foot': { tr: 'yürüyerek', pos: 'kalıp', ex: 'I go to school on foot every morning.' }
        }
      },
      interactiveParagraph: {
        title: 'Şehirde mi, Köyde mi? Kendi Hikâyeni Seç! (Interactive Paragraph)',
        instruction: 'Her bölümde tercih ettiğin cümleyi seçerek kendi mahalle & şehir paragrafını oluştur.',
        intro: 'Last Saturday, I had an unforgettable weekend experience!',
        slots: [
          {
            label: '1. Neredeydin? (was / were)',
            options: [
              'I {was} {downtown} at a lively street {festival} with my best friends.',
              'I {was} in a quiet, {peaceful} village at my grandparents\' farmhouse.',
              'My family and I were at the city square, right next to the historic {railway} station.'
            ]
          },
          {
            label: '2. Nasıl Gittin? (Ulaşım & Edatlar)',
            options: [
              'There was a big {traffic jam} on the main road, so we went by {underground}.',
              'We took the {tram} and walked across the park {on foot} to reach the stage.',
              'The streets weren\'t {crowded} at all, so we rode our bikes along the river.'
            ]
          },
          {
            label: '3. Ne Yapmayı Sevdin? (Gerund / Infinitive + Tag)',
            options: [
              'I really enjoy watching local musicians {perform} in front of a cheerful {audience}.',
              'I love feeding the farm animals and relaxing in nature—it was wonderful, {wasn\'t} it?',
              'Next month, we plan to organize a neighbourhood bike day for all our friends!'
            ]
          }
        ],
        outro: 'Whether in a busy city or a quiet town, spending time together makes every place special.'
      },
      quickCheck: [
        {
          q: 'There ______ a huge traffic jam downtown yesterday morning.',
          options: ['were', 'was', 'are', 'is'],
          answer: 1,
          explanation: '"a huge traffic jam" tekil ve "yesterday" geçmiş zaman olduğu için "was" kullanılır.'
        },
        {
          q: 'I live near my school, so I always go to school ______.',
          options: ['by foot', 'in foot', 'on foot', 'with foot'],
          answer: 2,
          explanation: 'Yürüyerek gitmek her zaman "on foot" kalıbıyla söylenir.'
        },
        {
          q: 'The festival musicians were very talented, ______?',
          options: ['wasn\'t they', 'were they', 'weren\'t they', 'aren\'t they'],
          answer: 2,
          explanation: '"were" ile kurulan olumlu cümlenin soru eki "weren\'t they?" olur.'
        },
        {
          q: 'Where ______ you and your cousins last Sunday afternoon?',
          options: ['was', 'were', 'did', 'are'],
          answer: 1,
          explanation: '"You and your cousins" çoğul olduğu için geçmiş zamanda "were" kullanılır.'
        },
        {
          q: 'My sister really enjoys ______ around the peaceful village.',
          options: ['cycle', 'to cycle', 'cycling', 'cycled'],
          answer: 2,
          explanation: '"Enjoy" fiilinden sonra gelen fiil -ing (Gerund) alır: enjoys cycling.'
        },
        {
          q: 'We decided ______ the underground because downtown was too crowded.',
          options: ['take', 'to take', 'taking', 'took'],
          answer: 1,
          explanation: '"Decide" fiilinden sonra "to + V1" (Infinitive) kullanılır: decided to take.'
        },
        {
          q: 'Passengers are waiting on ______ 3 for the morning tram.',
          options: ['platform', 'audience', 'lorry', 'festival'],
          answer: 0,
          explanation: 'Tren veya tramvay beklenen yer "platform" (peron) demektir.'
        },
        {
          q: 'Living in a village is usually more ______ than living downtown.',
          options: ['crowded', 'traffic jam', 'peaceful', 'noisy'],
          answer: 2,
          explanation: 'Köy yaşamı şehir merkezine göre daha "peaceful" (huzurlu/sakin) olur.'
        },
        {
          q: 'The bakery is ______ the pharmacy and the bookshop.',
          options: ['between', 'under', 'on', 'by'],
          answer: 0,
          explanation: 'İki yerin "arasında" demek için "between" yer edatı kullanılır.'
        },
        {
          q: 'My father goes to the city centre ______ train every weekday.',
          options: ['on', 'in', 'by', 'at'],
          answer: 2,
          explanation: 'Ulaşım araçlarıyla "by" edatı kullanılır: by train.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'was/were, gerund/infinitive ve edatları doğru şekilde tamamla.',
          items: [
            { before: 'Where', after: '(be) you and your cousins last Sunday?', answers: ['were'], explanation: '"you and your cousins" çoğul olduğu için geçmiş zamanda "were" kullanılır.' },
            { before: 'Kayhan enjoys', after: '(skate) in the neighbourhood park.', answers: ['skating'], explanation: '"enjoy" fiilinden sonra V-ing (gerund) gelir: skating.' },
            { before: 'We want', after: '(catch) the 9:00 am tram.', answers: ['to catch'], explanation: '"want" fiilinden sonra "to + V1" (infinitive) gelir: to catch.' },
            { before: 'The café is', after: 'the bakery and the library. (between / under)', answers: ['between'], explanation: 'İki yerin "arasında" demek için "between" kullanılır.' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme',
          instruction: 'Karışık kelimeleri doğru sıraya sürükleyerek cümleleri tamamla.',
          puzzles: [
            {
              prompt: 'Anlam: Dün şehir merkezinde neden değildin?',
              words: ['weren\'t', 'Why', 'you', 'downtown', 'yesterday?'],
              correct: ['Why', 'weren\'t', 'you', 'downtown', 'yesterday?'],
              explanation: 'Soru sırası: Why + weren\'t + özne + yer + zaman?'
            },
            {
              prompt: 'Anlam: Kütüphane alışveriş merkezinin karşısındadır.',
              words: ['opposite', 'The library', 'the shopping centre.', 'is'],
              correct: ['The library', 'is', 'opposite', 'the shopping centre.'],
              explanation: 'Yer edatı "opposite" (karşısında) "is" fiilinden hemen sonra gelir.'
            },
            {
              prompt: 'Anlam: Ben büyük şehirde yaşamaktan keyif almıyorum.',
              words: ['living', 'I', 'don\'t', 'enjoy', 'in a big city.'],
              correct: ['I', 'don\'t', 'enjoy', 'living', 'in a big city.'],
              explanation: 'enjoy + V-ing (living).'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Alıştırma (Downtown Entegreli)',
          instruction: 'Şehir-köy yaşamı ve dil bilgisi sorularında doğru seçeneği seç.',
          items: [
            {
              q: 'George: "I live in a big city. There is always a traffic jam and the streets are ______."',
              options: ['quiet', 'crowded', 'peaceful', 'empty'],
              answer: 1,
              explanation: 'Downtown fasikülü tarzı soru: Trafik sıkışıklığı olan büyük şehir sokakları "crowded" (kalabalık) olur.'
            },
            {
              q: 'Charlie: "Our village is very ______ and relaxing. We have a farmhouse and feed animals."',
              options: ['noisy', 'crowded', 'peaceful', 'polluted'],
              answer: 2,
              explanation: 'Köy ve çiftlik hayatı "peaceful" (huzurlu) ve dinlendiricidir.'
            },
            {
              q: 'The street concert starts ______ 6:30 pm ______ Saturday.',
              options: ['in / on', 'at / on', 'on / at', 'at / in'],
              answer: 1,
              explanation: 'Saatlerden önce "at" (at 6:30 pm), günlerden önce "on" (on Saturday) gelir.'
            },
            {
              q: 'Going to work by ______ helps avoid traffic jams under the city.',
              options: ['lorry', 'underground', 'motorcycle', 'car'],
              answer: 1,
              explanation: 'Şehrin altından giderek trafikten kaçınan araç: underground (metro).'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Yazma',
          instruction: 'Geçmiş durumlar, ulaşım ve şehir/köy yaşamı hakkında kendi cümlelerini yaz.',
          items: [
            {
              prompt: '1) Dün nerede olduğunu "was / were" kullanarak yaz.',
              hint: 'Örnek: Yesterday, I was at the park with my friends.',
              mustIncludeAny: ['was', 'were'],
              minWords: 4,
              modelAnswer: 'Yesterday afternoon, I was at a local music festival downtown.',
              explanation: 'Geçmişte nerede olduğunu anlatırken I/he/she/it ile "was", we/you/they ile "were" kullan.'
            },
            {
              prompt: '2) Şehir yaşamı ile köy yaşamını karşılaştıran veya hangisini sevdiğini (like/enjoy + V-ing) anlatan bir cümle yaz.',
              hint: 'Örnek: I enjoy living in a quiet town because it is more peaceful than a city.',
              mustIncludeAny: ['city', 'village', 'town', 'downtown', 'farm', 'crowded', 'peaceful', 'quiet', 'enjoy', 'like'],
              minWords: 5,
              modelAnswer: 'I like living in a small town because it is quieter and more peaceful than a big city.',
              explanation: 'like/enjoy sonrasında fiile -ing getirmeyi unutma (living, visiting, feeding).'
            },
            {
              prompt: '3) Okula veya şehir merkezine hangi ulaşım aracıyla gittiğini (by bus / by tram / by underground / on foot) yaz.',
              hint: 'Örnek: I usually go to school on foot, but I go downtown by tram.',
              mustIncludeAny: ['by bus', 'by tram', 'by car', 'by train', 'by underground', 'by metro', 'by bike', 'on foot'],
              minWords: 4,
              modelAnswer: 'I go to school on foot every morning, and we go downtown by underground.',
              explanation: 'Araçlarla "by + araç", yürüyerek giderken "on foot" kullanılır.'
            }
          ]
        }
      },
      timedTest: [
        { q: 'City A has 15.7 million people and 4.2 million cars. City B has 2.2 million people. City A is ______ than City B.', options: ['quieter', 'more crowded', 'less busy', 'smaller'], answer: 1, explanation: 'Downtown fasikülü tarzı karşılaştırma: Nüfusu ve aracı çok daha fazla olan City A "more crowded" (daha kalabalık) olur.' },
        { q: 'Melike ______ at the concert yesterday because she was with her grandparents.', options: ['was', 'wasn\'t', 'were', 'weren\'t'], answer: 1, explanation: 'Büyükannesinde olduğu için konserde "değildi" → wasn\'t.' },
        { q: 'Everybody is trying ______ the morning tram.', options: ['catch', 'catching', 'to catch', 'catches'], answer: 2, explanation: '"try" fiilinden sonra "to + V1" gelir: trying to catch.' },
        { q: 'The cinema is ______ the park and the post office.', options: ['between', 'under', 'through', 'on'], answer: 0, explanation: 'İki yerin ("the park and the post office") ortasında = between.' },
        { q: 'There weren\'t many cars on the village road, ______?', options: ['was there', 'were there', 'weren\'t there', 'are there'], answer: 1, explanation: 'Olumsuz "weren\'t there" cümlesinin soru eki olumlu "were there?" olur.' },
        { q: 'Alex lives on a farm and enjoys ______ the animals every morning.', options: ['feed', 'to feed', 'feeding', 'feeds'], answer: 2, explanation: '"enjoy" fiilinden sonra V-ing (gerund) gelir: feeding.' },
        { q: 'A: "______ were you late for the parade?" — B: "Because there was a traffic jam."', options: ['Where', 'Who', 'Why', 'When'], answer: 2, explanation: '"Because..." ile verilen sebep cevabının sorusu "Why" (Neden) olur.' },
        { q: 'The musicians are going to ______ on the festival stage at 8 pm.', options: ['perform', 'park', 'rush', 'drive'], answer: 0, explanation: 'Sahnede performans sergilemek = perform.' },
        { q: 'My school is only five minutes away, so I go there ______.', options: ['by foot', 'on foot', 'in foot', 'at foot'], answer: 1, explanation: 'Yürüyerek = on foot.' },
        { q: 'The street fair takes place ______ July every summer.', options: ['at', 'on', 'in', 'between'], answer: 2, explanation: 'Aylardan önce her zaman "in" edatı kullanılır: in July.' }
      ]
    },

    /* =====================================================================
       THEME 6: LIFE IN THE WORLD & CULTURE
       ===================================================================== */
    {
      id: 'theme-6',
      number: 6,
      code: 'THEME 6',
      title: 'Life in the World & Culture',
      trTitle: 'Dünyada Yaşam ve Kültür',
      icon: '🌍',
      badge: 'MEB + ÇKÇKL',
      shortDesc: 'Ülkeler, milliyetler, diller, dünya mutfakları ve Simple Past Tense (düzenli fiiller).',
      subThemes: [
        'Countries, nationalities and languages',
        'World cuisines, street food & cultural events',
        'Simple Past Tense (Regular verbs) & Question tags'
      ],
      sideFigures: ['globe', 'tea', 'compass', 'star'],
      lesson: {
        intro:
          'Bu temada dünya ülkelerini, milliyetleri ve dilleri; farklı kültürlerin yemeklerini ve sokak lezzetlerini (<em>spicy, sour, crunchy, crispy, homemade</em>); geçmişte tamamlanan olayları <strong>Simple Past Tense (Düzenli Fiiller -ed)</strong> ile anlatmayı öğreneceğiz.',
        sections: [
          {
            id: 't6-countries',
            title: '1. Countries, Nationalities & Languages',
            body:
              'Ülkeleri, o ülkede yaşayan milletleri ve konuştukları dilleri doğru eşleştirmek çok önemlidir. Hepsi İngilizcede <strong>büyük harfle</strong> başlar!',
            formula: 'Türkiye → Turkish | Germany → German | France → French | Italy → Italian | Greece → Greek | Denmark → Danish | Poland → Polish | Sweden → Swedish | India → Indian | The Netherlands → Dutch',
            examples: [
              { en: 'Chef Civan lived in Spain and learned Spanish traditions.', tr: 'Şef Civan İspanya\'da yaşadı ve İspanyol geleneklerini öğrendi.' },
              { en: 'They speak Swedish in Sweden and Dutch in the Netherlands.', tr: 'İsveç\'te İsveççe, Hollanda\'da Felemenkçe konuşurlar.' },
              { en: 'We met friendly people from different nations at the festival.', tr: 'Festivalde farklı milletlerden samimi insanlarla tanıştık.' }
            ],
            tip: 'Başkent = capital, miras = heritage, gelenek = tradition, mutfak kültürü = cuisine!'
          },
          {
            id: 't6-past-regular',
            title: '2. Simple Past Tense (Regular Verbs: -ed) & Question Tags',
            body:
              'Geçmişte belirli bir zamanda başlayıp biten eylemleri anlatmak için düzenli fiillerin sonuna <strong>-d / -ed / -ied</strong> ekleriz. Olumsuzda <strong>didn\'t + V1</strong>, soruda <strong>Did + Özne + V1?</strong> kullanılır. Soru eki <strong>didn\'t / did</strong> olur.',
            formula: 'cooked / tasted / enjoyed / tried (try→tried)  |  didn\'t cook  |  Did you taste...?  |  You enjoyed it, didn\'t you?',
            examples: [
              { en: 'We tasted spicy and sour street food at the pop-up market yesterday.', tr: 'Dün geçici sokak pazarında baharatlı ve ekşi sokak yemeği tattık.' },
              { en: 'Chef Civan cooked crunchy chicken, didn\'t he?', tr: 'Şef Civan çıtır tavuk pişirdi, değil mi?' },
              { en: 'Did she visit the historic capital last summer? — Yes, she did.', tr: 'Geçen yaz tarihî başkenti ziyaret etti mi? — Evet, etti.' }
            ],
            tip: 'Dikkat! "didn\'t" ve "Did" varsa fiilden "-ed" takısı DÜŞER: "Did you taste?" (Did you tasted ❌ YANLIŞ!).'
          },
          {
            id: 't6-food-indefinite',
            title: '3. Describing Food & Indefinite Pronouns (everywhere / anywhere / somewhere / nowhere)',
            body:
              'Yemeklerin tadını ve dokusunu anlatırken <strong>flavourful, crispy, crunchy, spicy, sour, bitter, homemade</strong> sıfatlarını kullanırız. Yer belirsizliği için <strong>everywhere</strong> (her yerde), <strong>somewhere</strong> (bir yerde), <strong>anywhere</strong> (herhangi bir yerde / olumsuzda hiçbir yerde) kullanırız.',
            formula: 'Appetizer (Başlangıç) → Main course (Ana yemek) → Dessert (Tatlı)',
            examples: [
              { en: 'You can find crunchy chicken everywhere, but you can\'t taste this recipe anywhere else!', tr: 'Çıtır tavuğu her yerde bulabilirsin ama bu tarifi başka hiçbir yerde tadamazsın!' },
              { en: 'The homemade ingredients made the dish high-quality and flavourful.', tr: 'Ev yapımı malzemeler yemeği kaliteli ve lezzetli yaptı.' }
            ],
            tip: 'Olumlu cümlede "somewhere / everywhere", soru ve olumsuz cümlede "anywhere" kullanılır!'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t6-nations',
          topic: 'Ülkeler, Milliyetler ve Diller',
          points: [
            'Türkiye – Turkish | Germany – German | Austria – Austrian | Italy – Italian.',
            'France – French | Greece – Greek | India – Indian | Spain – Spanish.',
            'Denmark – Danish | Poland – Polish | Sweden – Swedish | The Netherlands – Dutch.'
          ]
        },
        {
          id: 'sum-t6-past',
          topic: 'Simple Past Tense (Düzenli Fiiller) & Tags',
          points: [
            'Olumlu: Özne + V-ed (cook → cooked, taste → tasted, share → shared, study → studied, travel → travelled).',
            'Olumsuz: Özne + didn\'t + V1 ("They didn\'t try bitter soup.")',
            'Soru: Did + Özne + V1? ("Did you enjoy the street food?")',
            'Question Tag: "We shared our cultures, didn\'t we?" / "He didn\'t move to France, did he?"'
          ]
        },
        {
          id: 'sum-t6-cuisine',
          topic: 'Dünya Mutfağı & Tat Sıfatları',
          points: [
            'Bölümler: appetizer / starter (aperatif), main course (ana yemek), dessert (tatlı), ingredient (malzeme), recipe (tarif).',
            'Tat & Doku: spicy (baharatlı), sour (ekşi), bitter (acı/kekre), sweet (tatlı), crispy / crunchy (çıtır), flavourful (lezzetli), homemade (ev yapımı).'
          ]
        },
        {
          id: 'sum-t6-indefinite',
          topic: 'Everywhere / Anywhere / Somewhere / Nowhere',
          points: [
            'everywhere: her yerde ("Street food is popular everywhere.")',
            'somewhere: bir yerde (olumlu) ("Let\'s eat somewhere nice.")',
            'anywhere: olumsuz & soruda ("You can\'t find this dish anywhere else.")',
            'nowhere: hiçbir yerde (olumlu fiille olumsuz anlam).'
          ]
        }
      ],
      keywords: [
        { word: 'cuisine', tr: 'mutfak (kültürü)', pos: 'noun', pron: '/kwɪˈziːn/', ex: 'Turkish cuisine is famous all around the world.' },
        { word: 'ingredient', tr: 'malzeme / içerik', pos: 'noun', pron: '/ɪnˈɡriː.di.ənt/', ex: 'Fresh ingredients make every dish delicious.' },
        { word: 'tradition', tr: 'gelenek', pos: 'noun', pron: '/trəˈdɪʃ.ən/', ex: 'Every nation has its own rich traditions.' },
        { word: 'heritage', tr: 'kültürel miras', pos: 'noun', pron: '/ˈher.ɪ.tɪdʒ/', ex: 'We must protect our historical heritage.' },
        { word: 'flavourful', tr: 'lezzetli / aromalı', pos: 'adjective', pron: '/ˈfleɪ.və.fəl/', ex: 'The street food was high-quality and flavourful.' },
        { word: 'crunchy', tr: 'çıtır çıtır', pos: 'adjective', pron: '/ˈkrʌn.tʃi/', ex: 'Chef Civan cooked crunchy chicken at the market.' },
        { word: 'spicy', tr: 'baharatlı / acı', pos: 'adjective', pron: '/ˈspaɪ.si/', ex: 'Indian food is often very spicy.' },
        { word: 'sour', tr: 'ekşi', pos: 'adjective', pron: '/saʊə/', ex: 'Lemons give a fresh sour taste to salads.' },
        { word: 'appetizer', tr: 'aperatif / başlangıç', pos: 'noun', pron: '/ˈæp.ə.taɪ.zə/', ex: 'We ordered warm soup as an appetizer.' },
        { word: 'main course', tr: 'ana yemek', pos: 'noun', pron: '/ˌmeɪn ˈkɔːs/', ex: 'Grilled fish was the main course.' },
        { word: 'capital', tr: 'başkent', pos: 'noun', pron: '/ˈkæp.ɪ.təl/', ex: 'Ankara is the capital of Türkiye.' },
        { word: 'homemade', tr: 'ev yapımı', pos: 'adjective', pron: '/ˌhəʊmˈmeɪd/', ex: 'Homemade pastries are healthier and tastier.' },
        { word: 'experience', tr: 'deneyim / deneyimlemek', pos: 'noun / verb', pron: '/ɪkˈspɪə.ri.əns/', ex: 'We experienced Danish culture last summer.' },
        { word: 'recipe', tr: 'yemek tarifi', pos: 'noun', pron: '/ˈres.ə.pi/', ex: 'This recipe won first place in a food competition.' }
      ],
      paragraph: {
        title: 'Chef Civan at the World Food Festival',
        subtitle: 'Renkli kelimelere tıklayarak Türkçe karşılıklarını ve örneklerini gör!',
        text:
          'Last weekend, our city hosted an international food festival! People from many nations—Turkish, Italian, German, Polish, Danish, and Indian—{shared} their rich {traditions} and {cuisine}. Chef Civan lived in Spain two years ago and {learned} amazing secrets about cooking. At his pop-up stall, he {cooked} a special {recipe}: {sour} and {crunchy} chicken with fresh {homemade} {ingredients}! Jason and Aylin {tasted} both the {appetizer} and the {main course}. "Wow! It is so {flavourful} and a bit {spicy}!" Jason shouted. We {experienced} wonderful dishes from {everywhere} in the world, didn\'t we? Learning about another country\'s cultural {heritage} is always unforgettable.',
        dictionary: {
          shared: { tr: 'paylaştı (share → shared)', pos: 'fiil (past)', ex: 'We shared our stories at dinner.' },
          traditions: { tr: 'gelenekler', pos: 'isim', ex: 'Festivals keep old traditions alive.' },
          cuisine: { tr: 'mutfak kültürü', pos: 'isim', ex: 'Italian cuisine is famous for pasta.' },
          learned: { tr: 'öğrendi (learn → learned)', pos: 'fiil (past)', ex: 'He learned three languages abroad.' },
          cooked: { tr: 'pişirdi (cook → cooked)', pos: 'fiil (past)', ex: 'My mum cooked lentil soup yesterday.' },
          recipe: { tr: 'tarif', pos: 'isim', ex: 'Can you share your cake recipe?' },
          sour: { tr: 'ekşi', pos: 'sıfat', ex: 'This green apple is a bit sour.' },
          crunchy: { tr: 'çıtır çıtır', pos: 'sıfat', ex: 'I love crunchy roasted nuts.' },
          homemade: { tr: 'ev yapımı', pos: 'sıfat', ex: 'We drank homemade lemonade.' },
          ingredients: { tr: 'malzemeler', pos: 'isim', ex: 'Check all the ingredients before cooking.' },
          tasted: { tr: 'tattı (taste → tasted)', pos: 'fiil (past)', ex: 'She tasted sushi for the first time.' },
          appetizer: { tr: 'aperatif, başlangıç', pos: 'isim', ex: 'Hummus is a popular appetizer.' },
          'main course': { tr: 'ana yemek', pos: 'isim', ex: 'What did you order for the main course?' },
          flavourful: { tr: 'çok lezzetli', pos: 'sıfat', ex: 'Herbs make the dish flavourful.' },
          spicy: { tr: 'baharatlı, acı', pos: 'sıfat', ex: 'Do you like spicy street food?' },
          experienced: { tr: 'deneyimledi', pos: 'fiil (past)', ex: 'They experienced a new culture.' },
          everywhere: { tr: 'her yerde', pos: 'zamir', ex: 'Music was playing everywhere.' },
          heritage: { tr: 'kültürel miras', pos: 'isim', ex: 'Historic buildings are our heritage.' }
        }
      },
      interactiveParagraph: {
        title: 'Dünya Mutfağı Gezi Günlüğün! (Interactive Paragraph)',
        instruction: 'Seçeneklerle kendi kültürel gezi ve yemek paragrafını oluştur.',
        intro: 'Last summer, I visited a wonderful World Culture & Food Fair!',
        slots: [
          {
            label: '1. Hangi Ülke Standını Gezdin?',
            options: [
              'First, I visited the Italian and Greek stalls and {learned} about their ancient {heritage}.',
              'First, I talked to friendly Swedish and Danish students who {shared} their colourful {traditions}.',
              'First, I explored the Indian and Turkish booths where traditional music played {everywhere}.'
            ]
          },
          {
            label: '2. Ne Tattın? (Simple Past)',
            options: [
              'Then, I {tasted} a {spicy} and {flavourful} {main course} made with fresh {homemade} {ingredients}.',
              'Then, I tried a {crunchy} street food {appetizer} with a slightly {sour} sauce.',
              'Then, I watched a chef who {cooked} a famous award-winning {recipe} right in front of us!'
            ]
          },
          {
            label: '3. Kapanış & Soru Eki',
            options: [
              'I really {experienced} the beauty of world {cuisine}, and I enjoyed every minute, didn\'t I?',
              'My friends didn\'t want to leave the fair early, did they?',
              'You can\'t find such amazing flavours anywhere else in the city!'
            ]
          }
        ],
        outro: 'Discovering different cultures and dishes brings the whole world closer together!'
      },
      quickCheck: [
        {
          q: 'People in Denmark are ______ and they speak Danish.',
          options: ['Dutch', 'Danish', 'Polish', 'Swedish'],
          answer: 1,
          explanation: 'Denmark (Danimarka) → Danish (Danimarkalı / Danca). Dutch Hollanda\'dır.'
        },
        {
          q: 'A: "Did you ______ the crispy street food yesterday?" — B: "Yes, it was delicious!"',
          options: ['tasted', 'tasting', 'taste', 'tastes'],
          answer: 2,
          explanation: '"Did" yardımcı fiilinden sonra ana fiil her zaman yalın (V1) gelir: taste.'
        },
        {
          q: 'Chef Civan cooked crunchy chicken at the festival, ______?',
          options: ['did he', 'didn\'t he', 'wasn\'t he', 'doesn\'t he'],
          answer: 1,
          explanation: 'Simple Past olumlu ("cooked") cümlenin soru eki "didn\'t he?" olur.'
        },
        {
          q: 'Tokyo is the ______ city of Japan, and people there speak ______.',
          options: ['heritage / Japan', 'capital / Japanese', 'cuisine / Japanish', 'recipe / English'],
          answer: 1,
          explanation: 'Tokyo Japonya\'nın başkenti (capital) ve dili Japoncadır (Japanese).'
        },
        {
          q: 'We ______ traditional Turkish baklava in Gaziantep last month.',
          options: ['try', 'tried', 'trying', 'tries'],
          answer: 1,
          explanation: '"Last month" geçmiş zamandır; düzenli fiil "try → tried" şeklinde çekimlenir.'
        },
        {
          q: 'She didn\'t ______ the chili peppers because they were too spicy.',
          options: ['liked', 'likes', 'like', 'liking'],
          answer: 2,
          explanation: '"Didn\'t" yardımcı fiilinden sonra ana fiil her zaman yalın (V1) kalır: didn\'t like.'
        },
        {
          q: 'Fresh lemonade tastes ______ when you don\'t add much sugar.',
          options: ['sour', 'crowded', 'polite', 'independent'],
          answer: 0,
          explanation: 'Limonun tadı "sour" (ekşi) sıfatıyla anlatılır.'
        },
        {
          q: 'Flour, olive oil, and tomatoes are the main ______ of this pizza.',
          options: ['capitals', 'ingredients', 'traditions', 'audiences'],
          answer: 1,
          explanation: 'Bir yemeği oluşturan malzemelere "ingredients" denir.'
        },
        {
          q: 'We searched ______ for the ancient recipe book, and found it in the attic!',
          options: ['everywhere', 'nowhere', 'nothing', 'anyone'],
          answer: 0,
          explanation: '"Her yerde aradık" anlamında "everywhere" belgisiz zamiri kullanılır.'
        },
        {
          q: 'Before the ______, the waiter served us warm lentil soup as an appetizer.',
          options: ['main course', 'heritage', 'platform', 'drought'],
          answer: 0,
          explanation: 'Başlangıçtan (appetizer) sonra gelen yemek "main course" (ana yemek) demektir.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'Düzenli fiilleri Simple Past Tense (-ed) hâline getir veya uygun kelimeyi yaz.',
          items: [
            { before: 'We', after: '(visit) the Italian food stall yesterday afternoon.', answers: ['visited'], explanation: 'visit → visited (düzenli fiil).' },
            { before: 'She', after: '(try) a traditional Greek appetizer at the fair.', answers: ['tried'], explanation: 'Ünsüz + y ile biten fiillerde y düşer, -ied gelir: try → tried.' },
            { before: 'They didn\'t', after: '(enjoy) the bitter drink. (enjoy / enjoyed)', answers: ['enjoy'], explanation: '"didn\'t" sonrası fiil yalın (V1) kalır: enjoy.' },
            { before: 'People from The Netherlands are', after: '. (Dutch / Danish)', answers: ['dutch', 'Dutch'], explanation: 'Hollanda (The Netherlands) milliyeti ve dili: Dutch.' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme',
          instruction: 'Kelimeleri sürükleyip doğru Simple Past cümleleri oluştur.',
          puzzles: [
            {
              prompt: 'Anlam: Geçen yıl İspanya\'ya taşındık.',
              words: ['to Spain', 'moved', 'We', 'last year.'],
              correct: ['We', 'moved', 'to Spain', 'last year.'],
              explanation: 'Simple Past dizilimi: Özne + V-ed + yer + zaman.'
            },
            {
              prompt: 'Anlam: O baharatlı yemeği sevdin mi?',
              words: ['you', 'Did', 'the spicy dish?', 'like'],
              correct: ['Did', 'you', 'like', 'the spicy dish?'],
              explanation: 'Soru: Did + özne + V1 (like) + nesne?'
            },
            {
              prompt: 'Anlam: Ev yapımı tatlıyı paylaştılar, değil mi?',
              words: ['shared', 'They', 'the homemade dessert,', 'didn\'t they?'],
              correct: ['They', 'shared', 'the homemade dessert,', 'didn\'t they?'],
              explanation: 'Olumlu geçmiş zaman cümlesi + "didn\'t they?" soru eki.'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Alıştırma',
          instruction: 'Ülkeler, yemekler ve Simple Past kurallarına göre doğru cevabı seç.',
          items: [
            {
              q: 'Which country–nationality pair is WRONG?',
              options: ['Poland – Polish', 'Germany – German', 'Sweden – Swiss', 'Greece – Greek'],
              answer: 2,
              explanation: 'Sweden (İsveç) → Swedish! "Swiss" İsviçre (Switzerland) içindir.'
            },
            {
              q: 'You can find street food stalls ______, but you can\'t taste this special recipe ______ else.',
              options: ['everywhere / anywhere', 'nowhere / everywhere', 'anywhere / somewhere', 'everywhere / nowhere'],
              answer: 0,
              explanation: 'Olumlu cümlede "everywhere" (her yerde), olumsuz cümlede ("can\'t") "anywhere" kullanılır.'
            },
            {
              q: 'We didn\'t ______ to the pop-up market last night because it rained.',
              options: ['walked', 'walking', 'walk', 'walks'],
              answer: 2,
              explanation: '"didn\'t" sonrası fiil yalın (V1) kullanılır: walk.'
            },
            {
              q: 'Soup and salad before the main dish are called a(n) ______.',
              options: ['dessert', 'appetizer', 'heritage', 'capital'],
              answer: 1,
              explanation: 'Ana yemekten önce yenilen başlangıç yemeği: appetizer (veya starter).'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Kültür & Yemek Yazımı',
          instruction: 'Simple Past Tense (düzenli fiiller) kullanarak kendi cümlelerini yaz.',
          items: [
            {
              prompt: '1) Dün veya geçen hafta sonu pişirdiğin ya da tattığın bir yemeği Simple Past (tasted / cooked / enjoyed / tried) ile yaz.',
              hint: 'Örnek: Yesterday, I tasted delicious homemade pizza with my family.',
              mustIncludeAny: ['tasted', 'cooked', 'enjoyed', 'tried', 'ordered', 'loved', 'liked', 'shared'],
              minWords: 5,
              modelAnswer: 'Last weekend, we cooked a flavourful homemade soup and enjoyed it together.',
              explanation: 'Düzenli fiillere -d/-ed/-ied ekleyerek geçmiş zaman kurabilirsin.'
            },
            {
              prompt: '2) Ziyaret etmek istediğin veya bildiğin bir ülke, başkenti ya da dili hakkında bir cümle yaz.',
              hint: 'Örnek: People speak Italian in Italy, and Rome is its capital.',
              mustIncludeAny: ['turkey', 'türkiye', 'italy', 'italian', 'spain', 'spanish', 'germany', 'german', 'france', 'french', 'greece', 'greek', 'india', 'indian', 'sweden', 'denmark', 'poland', 'capital', 'speak', 'language'],
              minWords: 5,
              modelAnswer: 'People speak Spanish in Spain, and I love learning about their culture.',
              explanation: 'Ülke, millet ve dil adlarını her zaman büyük harfle başlat.'
            },
            {
              prompt: '3) Simple Past Tense ile sonunda soru eki ("didn\'t you?" / "didn\'t she?" / "did they?") olan bir cümle yaz.',
              hint: 'Örnek: You watched the culture festival, didn\'t you?',
              mustIncludeAny: ['didn\'t', 'did you', 'did he', 'did she', 'did they', 'did we'],
              minWords: 5,
              modelAnswer: 'You enjoyed the crunchy Turkish pastry, didn\'t you?',
              explanation: 'Olumlu geçmiş zaman cümlesine "didn\'t + özne?" eklenir.'
            }
          ]
        }
      },
      timedTest: [
        { q: 'People in Poland are ______ and speak Polish.', options: ['Polian', 'Polish', 'Dutch', 'Danish'], answer: 1, explanation: 'Poland → Polish.' },
        { q: 'Last Friday, Chef Civan ______ a delicious Turkish main course.', options: ['cook', 'cooks', 'cooked', 'cooking'], answer: 2, explanation: '"Last Friday" geçmiş zaman göstergesidir; düzenli fiil -ed alır: cooked.' },
        { q: 'Did they ______ the traditional folk music at the fair?', options: ['enjoyed', 'enjoy', 'enjoying', 'enjoys'], answer: 1, explanation: '"Did" ile başlayan sorularda fiil yalın (V1) olur: enjoy.' },
        { q: 'Aylin tasted the crunchy chicken, ______?', options: ['did she', 'doesn\'t she', 'didn\'t she', 'wasn\'t she'], answer: 2, explanation: '"tasted" (Simple Past, olumlu) → soru eki: "didn\'t she?"' },
        { q: 'Lemons and vinegar taste ______.', options: ['sweet', 'sour', 'spicy', 'crunchy'], answer: 1, explanation: 'Limon ve sirke ekşi (sour) tattadır.' },
        { q: 'Which one is the capital of Germany?', options: ['Vienna', 'Athens', 'Berlin', 'Copenhagen'], answer: 2, explanation: 'Almanya\'nın başkenti Berlin\'dir.' },
        { q: 'We looked ______ for a street food stall, and finally found one!', options: ['nowhere', 'everywhere', 'anything', 'nobody'], answer: 1, explanation: 'Her yerde aradık = looked everywhere.' },
        { q: 'Flour, eggs, milk, and sugar are the main ______ of a cake.', options: ['nations', 'capitals', 'ingredients', 'competitions'], answer: 2, explanation: 'Yemeği oluşturan malzemeler = ingredients.' },
        { q: 'He ______ move to Austria last year; he stayed in Türkiye.', options: ['don\'t', 'doesn\'t', 'didn\'t', 'wasn\'t'], answer: 2, explanation: 'Geçmiş zamanda olumsuz fiil cümlesi "didn\'t + V1" ile kurulur.' },
        { q: 'Food prepared at home instead of a factory is called ______.', options: ['homemade', 'bitter', 'foreign', 'official'], answer: 0, explanation: 'Ev yapımı = homemade.' }
      ]
    },

    /* =====================================================================
       THEME 7: LIFE IN NATURE & GLOBAL PROBLEMS
       ===================================================================== */
    {
      id: 'theme-7',
      number: 7,
      code: 'THEME 7',
      title: 'Life in Nature & Global Problems',
      trTitle: 'Doğada Yaşam ve Küresel Sorunlar',
      icon: '🌿',
      badge: 'MEB + ÇKÇKL',
      shortDesc: 'Doğa sporları, çevre sorunları ve çözümleri, düzensiz geçmiş zaman fiilleri, must / have to.',
      subThemes: [
        'Activities in nature (camping, rafting, cycling, sailing)',
        'Environmental problems & eco-friendly solutions',
        'Simple Past (Irregular verbs), must / have to & quantifiers'
      ],
      sideFigures: ['leaf', 'globe', 'compass', 'owl'],
      lesson: {
        intro:
          'Bu temada doğa etkinliklerini (<em>camping, rafting, sailing, snowboarding, cycling</em>), çevre kirliliği ve iklim değişikliği gibi küresel sorunları, düzensiz geçmiş zaman fiillerini (<strong>Irregular Verbs</strong>) ve zorunluluk bildiren <strong>must / have to</strong> yapılarını öğreneceğiz.',
        sections: [
          {
            id: 't7-past-irregular',
            title: '1. Simple Past Tense (Irregular Verbs) & Question Tags',
            body:
              'Bazı fiiller geçmiş zamanda "-ed" almaz, tamamen değişir! Bunlara <strong>düzensiz fiiller (Irregular Verbs)</strong> denir. Ancak olumsuzda (<em>didn\'t + V1</em>) ve soruda (<em>Did + V1?</em>) yine yalın hâle dönerler.',
            formula: 'go→went | see→saw | eat→ate | become→became | make→made | take→took | give→gave | buy→bought | swim→swam',
            examples: [
              { en: 'On our last school camping trip, we saw too much rubbish in the forest.', tr: 'Son okul kamp gezimizde ormanda çok fazla çöp gördük.' },
              { en: 'They went to a summer nature camp and swam in the lake, didn\'t they?', tr: 'Yaz doğa kampına gittiler ve gölde yüzdüler, değil mi?' },
              { en: 'Energy consumption became less eco-friendly over the years.', tr: 'Enerji tüketimi yıllar içinde daha az çevre dostu hâle geldi.' }
            ],
            tip: 'Düzensiz fiilleri gruplayarak ezberlemek çok kolaydır: go-went, see-saw, eat-ate, drink-drank, swim-swam!'
          },
          {
            id: 't7-must-have-to',
            title: '2. Obligation & Necessity: must / mustn\'t & have to / don\'t have to',
            body:
              'Doğayı korumak için güçlü zorunluluk ve kuralları anlatırken <strong>must</strong> ve <strong>have to / has to</strong> kullanırız. Yasakları belirtirken <strong>mustn\'t</strong> (kesinlikle yapmamalısın) kullanırız.',
            formula: 'We must recycle plastic.  |  We mustn\'t cut down trees!  |  She has to save water.  |  You don\'t have to buy plastic bags.',
            examples: [
              { en: 'We must turn off the lights when we leave the room.', tr: 'Odadan çıkarken ışıkları kapatmalıyız.' },
              { en: 'People mustn\'t throw plastic rubbish into the sea!', tr: 'İnsanlar denize plastik çöp atmamalıdır!' },
              { en: 'Everyone has to use less energy to prevent climate change.', tr: 'İklim değişikliğini önlemek için herkes daha az enerji kullanmak zorundadır.' }
            ],
            tip: '"mustn\'t" = YASAK (yapmamalısın!), "don\'t have to" = GEREK YOK (yapmak zorunda değilsin) — aradaki farka dikkat!'
          },
          {
            id: 't7-quantifiers-nature',
            title: '3. Nature Activities & Quantifiers (too much, less, a little, most)',
            body:
              'Çevre sorunlarını ve çözümlerini konuşurken miktar belirteçlerinden yararlanırız: <strong>too much</strong> (gereğinden fazla), <strong>less</strong> (daha az), <strong>a little</strong> (biraz), <strong>most</strong> (çoğu).',
            formula: 'use less plastic / save more energy / too much smoke / plant more trees / start a campaign',
            examples: [
              { en: 'Black smoke from factories causes air pollution.', tr: 'Fabrikalardan çıkan siyah duman hava kirliliğine yol açar.' },
              { en: 'We should plant trees and start an eco-friendly campaign at school.', tr: 'Ağaç dikmeli ve okulda doğa dostu bir kampanya başlatmalıyız.' }
            ],
            tip: 'Doğa sporları: rafting, sailing (yelken), cycling (bisiklet), skiing (kayak), snowboarding, hiking (doğa yürüyüşü), camping.'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t7-irregular',
          topic: 'Düzensiz Fiiller (Irregular Verbs)',
          points: [
            'go → went | see → saw | eat → ate | drink → drank | swim → swam.',
            'become → became | make → made | take → took | give → gave | find → found.',
            'Olumsuz & Soru: "We didn\'t see any smoke." / "Did you go rafting?" (Fiil V1 olur!).'
          ]
        },
        {
          id: 'sum-t7-obligation',
          topic: 'Must / Mustn\'t vs. Have to / Has to',
          points: [
            'must + V1: Güçlü gereklilik & içsel sorumluluk ("We must protect forests.")',
            'mustn\'t + V1: Kesin yasak ("We mustn\'t waste water or pollute rivers.")',
            'have to / has to + V1: Dış kural/zorunluluk ("He has to recycle paper.")',
            'don\'t / doesn\'t have to + V1: Gerek yok ("You don\'t have to drive; you can cycle.")'
          ]
        },
        {
          id: 'sum-t7-problems',
          topic: 'Çevre Sorunları & Çözümler',
          points: [
            'Sorunlar: air/water pollution (kirlilik), climate change (iklim değişikliği), rubbish (çöp), plastic waste, smoke (duman), cutting down trees.',
            'Çözümler: recycle (geri dönüştürmek), reduce (azaltmak), reuse (tekrar kullanmak), plant trees (ağaç dikmek), save water/energy, protect nature.'
          ]
        },
        {
          id: 'sum-t7-activities',
          topic: 'Doğa Etkinlikleri & Miktar İfadeleri',
          points: [
            'Etkinlikler: camping, hiking, cycling, rafting, sailing, skiing, snowboarding.',
            'Miktarlar: too much (aşırı fazla), a little (az/biraz), less (daha az), least (en az), most (en çok).'
          ]
        }
      ],
      keywords: [
        { word: 'protect', tr: 'korumak', pos: 'verb', pron: '/prəˈtekt/', ex: 'Everyone must protect forests and wildlife.' },
        { word: 'pollution', tr: 'kirlilik', pos: 'noun', pron: '/pəˈluː.ʃən/', ex: 'Public transport helps reduce air pollution.' },
        { word: 'recycle', tr: 'geri dönüştürmek', pos: 'verb', pron: '/ˌriːˈsaɪ.kəl/', ex: 'We have to recycle plastic, glass, and paper.' },
        { word: 'reduce', tr: 'azaltmak', pos: 'verb', pron: '/rɪˈdjuːs/', ex: 'Turn off unused lights to reduce energy waste.' },
        { word: 'rubbish', tr: 'çöp', pos: 'noun', pron: '/ˈrʌb.ɪʃ/', ex: 'Never leave rubbish in the forest after camping.' },
        { word: 'destroy', tr: 'yok etmek / zarar vermek', pos: 'verb', pron: '/dɪˈstrɔɪ/', ex: 'Forest fires destroy animals\' habitats.' },
        { word: 'prevent', tr: 'önlemek', pos: 'verb', pron: '/prɪˈvent/', ex: 'We must act now to prevent climate change.' },
        { word: 'eco-friendly', tr: 'çevre dostu', pos: 'adjective', pron: '/ˌiː.kəʊˈfrend.li/', ex: 'Use reusable, eco-friendly shopping bags.' },
        { word: 'campaign', tr: 'kampanya', pos: 'noun', pron: '/kæmˈpeɪn/', ex: 'Toprak and Mustafa started a green campaign.' },
        { word: 'rafting', tr: 'rafting (akarsu sporu)', pos: 'noun', pron: '/ˈrɑːf.tɪŋ/', ex: 'They went rafting on a fast mountain river.' },
        { word: 'sailing', tr: 'yelken sporu', pos: 'noun', pron: '/ˈseɪ.lɪŋ/', ex: 'My uncle loves sailing on sunny windy days.' },
        { word: 'cycling', tr: 'bisiklete binme', pos: 'noun', pron: '/ˈsaɪ.klɪŋ/', ex: 'Cycling to school is healthy and green.' },
        { word: 'smoke', tr: 'duman', pos: 'noun', pron: '/sməʊk/', ex: 'They saw thick black smoke near the factory.' },
        { word: 'save', tr: 'tasarruf etmek / kurtarmak', pos: 'verb', pron: '/seɪv/', ex: 'Close the tap while brushing teeth to save water.' }
      ],
      paragraph: {
        title: 'Our Green Campaign in the Forest',
        subtitle: 'Kelimelere tıklayarak anlamlarını ve örnek kullanımlarını gör!',
        text:
          'Last weekend, our class {went} on a camping trip in the pine forest! We loved {cycling} along the green trails and watching people try {rafting} on the river. However, when we walked deeper into the woods, we {saw} too much plastic {rubbish} on the ground and black {smoke} in the distance. It really made us sad because waste can {destroy} nature and increase {pollution}. Back at school, Toprak and Betty {made} a brave decision: we started an {eco-friendly} {campaign}! "We {must} {recycle} our bottles and {reduce} waste," Fatih said. "And we {mustn\'t} cut down trees or waste water. Everyone has to {protect} our planet to {prevent} climate change!" We planted thirty young trees together, didn\'t we?',
        dictionary: {
          went: { tr: 'gitti (go → went)', pos: 'fiil (past)', ex: 'We went hiking in the mountains.' },
          cycling: { tr: 'bisiklete binme', pos: 'isim', ex: 'Cycling produces zero air pollution.' },
          rafting: { tr: 'rafting', pos: 'isim', ex: 'Rafting is an exciting water adventure.' },
          saw: { tr: 'gördü (see → saw)', pos: 'fiil (past)', ex: 'They saw wild birds in the forest.' },
          rubbish: { tr: 'çöp', pos: 'isim', ex: 'Pick up all your rubbish before leaving.' },
          smoke: { tr: 'duman', pos: 'isim', ex: 'Factory smoke harms clean air.' },
          destroy: { tr: 'yok etmek, mahvetmek', pos: 'fiil', ex: 'Pollution destroys sea life.' },
          pollution: { tr: 'kirlilik', pos: 'isim', ex: 'Let\'s stop plastic pollution!' },
          made: { tr: 'yaptı (make → made)', pos: 'fiil (past)', ex: 'She made posters for the campaign.' },
          'eco-friendly': { tr: 'çevre dostu', pos: 'sıfat', ex: 'Solar energy is eco-friendly.' },
          campaign: { tr: 'kampanya', pos: 'isim', ex: 'Join our tree-planting campaign!' },
          must: { tr: '-meli / -malı (zorunluluk)', pos: 'kip fiili', ex: 'We must save clean water.' },
          recycle: { tr: 'geri dönüştürmek', pos: 'fiil', ex: 'Sort paper and plastic to recycle.' },
          reduce: { tr: 'azaltmak', pos: 'fiil', ex: 'We have to reduce plastic use.' },
          'mustn\'t': { tr: '-memeli (kesin yasak)', pos: 'kip fiili', ex: 'You mustn\'t light fires in dry forests.' },
          protect: { tr: 'korumak', pos: 'fiil', ex: 'Protect animals and their habitats.' },
          prevent: { tr: 'önlemek', pos: 'fiil', ex: 'Recycling helps prevent waste.' }
        }
      },
      interactiveParagraph: {
        title: 'Doğa Koruyucusu Hikâyeni Oluştur! (Interactive Paragraph)',
        instruction: 'Doğa aktiviteni ve çevre çözümünü seçerek kendi paragrafını tamamla.',
        intro: 'Last summer, I learned how important it is to care for our Earth.',
        slots: [
          {
            label: '1. Doğa Maceran (Irregular Past)',
            options: [
              'My family and I {went} camping in the forest and enjoyed {cycling} every morning.',
              'We {went} to the seaside where my cousin tried {sailing} and we {saw} clean blue water.',
              'My friends and I {went} on a mountain trip and tried {rafting} on a sparkling river!'
            ]
          },
          {
            label: '2. Karşılaştığın Sorun',
            options: [
              'Unfortunately, we {saw} too much plastic {rubbish} near the picnic area, didn\'t we?',
              'We noticed dark {smoke} from a nearby road, which increases air {pollution}.',
              'We realized that careless behaviour can easily {destroy} beautiful habitats.'
            ]
          },
          {
            label: '3. Çözüm Sözün (must / mustn\'t / have to)',
            options: [
              'So we {must} {recycle} paper and plastic, and we {mustn\'t} throw rubbish on the ground!',
              'Everyone has to {reduce} energy waste and turn off lights to {save} our planet.',
              'Next week, we are starting an {eco-friendly} {campaign} to plant trees and {protect} nature!'
            ]
          }
        ],
        outro: 'Small eco-friendly steps today will keep our planet green and alive tomorrow!'
      },
      quickCheck: [
        {
          q: 'We ______ throw plastic bottles into the forest! It harms animals.',
          options: ['must', 'mustn\'t', 'have to', 'should'],
          answer: 1,
          explanation: 'Ormana plastik şişe atmak kesinlikle yapılmaması gereken bir yasaktır → mustn\'t.'
        },
        {
          q: 'Last weekend, Toprak and his friends ______ a lot of rubbish during their camping trip.',
          options: ['see', 'seed', 'saw', 'seeing'],
          answer: 2,
          explanation: '"see" düzensiz bir fiildir; Simple Past hâli "saw" olur.'
        },
        {
          q: 'They went to the summer camp together, ______?',
          options: ['did they', 'didn\'t they', 'weren\'t they', 'don\'t they'],
          answer: 1,
          explanation: '"went" olumlu geçmiş zaman olduğu için soru eki "didn\'t they?" olur.'
        },
        {
          q: 'Yesterday, our eco-club ______ 30 young pine trees near the river.',
          options: ['plant', 'planted', 'planting', 'plants'],
          answer: 1,
          explanation: '"Yesterday" geçmiş zamandır → planted.'
        },
        {
          q: 'Did Mert ______ his bicycle along the forest trail last Saturday?',
          options: ['rode', 'rides', 'ride', 'riding'],
          answer: 2,
          explanation: '"Did" ile kurulan soruda fiil 1. hâlinde (V1) kalır: Did Mert ride?'
        },
        {
          q: 'We ______ turn off the lights when we leave a room to save energy.',
          options: ['must', 'mustn\'t', 'didn\'t', 'weren\'t'],
          answer: 0,
          explanation: 'Enerji tasarrufu yapmamız gereken güçlü bir sorumluluktur → must.'
        },
        {
          q: 'You ______ buy a ticket for the public park; it is completely free.',
          options: ['mustn\'t', 'don\'t have to', 'must', 'has to'],
          answer: 1,
          explanation: 'Bir şeyin yasak değil, sadece "gerekli olmadığını" söylemek için "don\'t have to" kullanılır.'
        },
        {
          q: 'Factories release ______ smoke into the air and cause air pollution.',
          options: ['too much', 'many', 'few', 'a'],
          answer: 0,
          explanation: '"Smoke" (duman) sayılamayan bir isim olduğu için "too much" kullanılır.'
        },
        {
          q: 'We should use ______ plastic and ______ paper, glass, and metal.',
          options: ['more / destroy', 'less / recycle', 'many / drop', 'few / pollute'],
          answer: 1,
          explanation: 'Daha az plastik (less plastic) kullanıp geri dönüştürmeliyiz (recycle).'
        },
        {
          q: 'Going ______ on fast-flowing rivers is an exciting nature sport.',
          options: ['rafting', 'curtain', 'appetizer', 'rehearsal'],
          answer: 0,
          explanation: 'Hızlı akan nehirlerde yapılan doğa sporu "rafting"dir.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'Düzensiz fiilleri ve must/mustn\'t/have to yapılarını doğru yerleştir.',
          items: [
            { before: 'Last summer, we', after: '(go) sailing on the Aegean Sea.', answers: ['went'], explanation: 'go → went (düzensiz fiil).' },
            { before: 'We', after: '(must / mustn\'t) turn off the tap while brushing our teeth to save water.', answers: ['must'], explanation: 'Su tasarrufu için musluğu kapatmalıyız: must.' },
            { before: 'People', after: '(must / mustn\'t) cut down healthy trees in the forest.', answers: ['mustn\'t', 'mustnt'], explanation: 'Ağaç kesmemeliyiz (yasak): mustn\'t.' },
            { before: 'Energy consumption', after: '(become) a big global issue over the years.', answers: ['became'], explanation: 'become → became (düzensiz fiil).' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme',
          instruction: 'Kelimeleri sürükleyerek doğayı koruma kuralları ve geçmiş zaman cümleleri kur.',
          puzzles: [
            {
              prompt: 'Anlam: Doğayı korumak için daha fazla geri dönüşüm yapmalıyız.',
              words: ['recycle', 'We', 'more', 'must', 'to protect nature.'],
              correct: ['We', 'must', 'recycle', 'more', 'to protect nature.'],
              explanation: 'Özne + must + yalın fiil (recycle).'
            },
            {
              prompt: 'Anlam: Geçen pazar ormanda siyah duman gördüler.',
              words: ['saw', 'They', 'black smoke', 'in the forest', 'last Sunday.'],
              correct: ['They', 'saw', 'black smoke', 'in the forest', 'last Sunday.'],
              explanation: 'see → saw; yer ("in the forest") zamandan ("last Sunday") önce gelir.'
            },
            {
              prompt: 'Anlam: Su israf etmemelisin!',
              words: ['waste', 'You', 'mustn\'t', 'water!'],
              correct: ['You', 'mustn\'t', 'waste', 'water!'],
              explanation: 'mustn\'t + V1 (waste).'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Alıştırma',
          instruction: 'En doğru seçeneği işaretle.',
          items: [
            {
              q: 'She has a whole week for her poster, so she ______ finish it tonight.',
              options: ['mustn\'t', 'doesn\'t have to', 'has to', 'must'],
              answer: 1,
              explanation: 'Bir haftası olduğu için bu gece bitirmek ZORUNDA DEĞİL → doesn\'t have to.'
            },
            {
              q: 'Which of the following is a winter nature sport?',
              options: ['sailing', 'rafting', 'snowboarding', 'swimming'],
              answer: 2,
              explanation: 'Snowboarding (kar kayağı) bir kış doğa sporudur.'
            },
            {
              q: 'We must use ______ plastic and plant ______ trees.',
              options: ['more / less', 'less / more', 'too much / least', 'most / less'],
              answer: 1,
              explanation: 'Daha az (less) plastik kullanmalı, daha çok (more) ağaç dikmeliyiz.'
            },
            {
              q: 'Did you ______ your reusable bag to the supermarket yesterday?',
              options: ['took', 'taken', 'take', 'takes'],
              answer: 2,
              explanation: '"Did" ile kurulan soruda fiil yalın (V1) kalır: take.'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Çevre Manifestosu',
          instruction: 'Doğayı korumak için kendi kurallarını ve geçmiş bir doğa anını İngilizce yaz.',
          items: [
            {
              prompt: '1) Çevreyi korumak için yapmamız gereken bir şeyi "must" veya "have to" ile yaz.',
              hint: 'Örnek: We must recycle plastic and save energy.',
              mustIncludeAny: ['must ', 'have to', 'has to'],
              minWords: 5,
              modelAnswer: 'We must recycle paper and plastic, and we have to use less electricity.',
              explanation: 'must ve have to sonrasında fiil daima yalın (V1) gelir.'
            },
            {
              prompt: '2) Doğaya zarar verdiği için yapmamamız gereken bir şeyi "mustn\'t" ile yaz.',
              hint: 'Örnek: We mustn\'t throw rubbish into the sea.',
              mustIncludeAny: ['mustn\'t', 'must not'],
              minWords: 5,
              modelAnswer: 'People mustn\'t waste clean water or cut down forest trees.',
              explanation: 'Yasak cümlelerinde "mustn\'t + V1" kullanılır.'
            },
            {
              prompt: '3) Düzensiz bir geçmiş zaman fiili (went / saw / ate / swam / made) kullanarak bir doğa etkinliğini anlat.',
              hint: 'Örnek: Last summer, we went camping and saw a deer in the forest.',
              mustIncludeAny: ['went', 'saw', 'ate', 'swam', 'made', 'took', 'found', 'became'],
              minWords: 5,
              modelAnswer: 'Last summer, my family went to the mountains and saw clear blue lakes.',
              explanation: 'Olumlu geçmiş zaman cümlesinde düzensiz fiilin 2. hâli (V2) kullanılır.'
            }
          ]
        }
      },
      timedTest: [
        { q: 'We ______ turn off the lights when we leave a room to save energy.', options: ['must', 'mustn\'t', 'didn\'t', 'aren\'t'], answer: 0, explanation: 'Enerji tasarrufu için ışıkları kapatmalıyız: must.' },
        { q: 'Last month, our school ______ on a nature trip and planted 50 trees.', options: ['go', 'goes', 'went', 'going'], answer: 2, explanation: '"Last month" geçmiş zamandır; go → went.' },
        { q: 'People ______ pollute rivers with factory waste.', options: ['must', 'mustn\'t', 'have to', 'can'], answer: 1, explanation: 'Nehirleri kirletmek yasaktır: mustn\'t.' },
        { q: 'They saw black smoke in the forest, ______?', options: ['did they', 'didn\'t they', 'were they', 'don\'t they'], answer: 1, explanation: '"saw" olumlu geçmiş zaman fiilidir → soru eki "didn\'t they?"' },
        { q: 'Using public transport instead of private cars helps ______ air pollution.', options: ['increase', 'destroy', 'reduce', 'waste'], answer: 2, explanation: 'Toplu taşıma hava kirliliğini "azaltmaya" (reduce) yardımcı olur.' },
        { q: 'What is the past form of "eat"?', options: ['eated', 'ate', 'eaten', 'eating'], answer: 1, explanation: 'eat → ate (düzensiz fiil).' },
        { q: 'Moving across a lake in a boat using the wind is called ______.', options: ['sailing', 'snowboarding', 'cycling', 'hiking'], answer: 0, explanation: 'Rüzgâr gücüyle yelkenli sürmek = sailing.' },
        { q: 'My sister ______ recycle her plastic bottles; it is an important rule at her school.', options: ['have to', 'has to', 'having to', 'musts'], answer: 1, explanation: 'He/She/It öznesinde "has to" kullanılır ("musts" diye bir çekim yoktur!).' },
        { q: 'There is ______ rubbish on the beach; let\'s clean it up!', options: ['too much', 'many', 'few', 'a'], answer: 0, explanation: '"rubbish" sayılamayan (uncountable) bir isim olduğu için "too much" kullanılır.' },
        { q: 'We didn\'t ______ any plastic bags during our eco-friendly camping trip.', options: ['used', 'uses', 'use', 'using'], answer: 2, explanation: '"didn\'t" sonrası fiil yalın (V1) gelir: use.' }
      ]
    },

    /* =====================================================================
       THEME 8: LIFE IN THE UNIVERSE & FUTURE
       ===================================================================== */
    {
      id: 'theme-8',
      number: 8,
      code: 'THEME 8',
      title: 'Life in the Universe & Future',
      trTitle: 'Evrende Yaşam ve Gelecek',
      icon: '🚀',
      badge: 'MEB + ÇKÇKL',
      shortDesc: 'Gezegenler, Güneş Sistemi, aşırı hava olayları, gelecek yaşamı ve will / be going to.',
      subThemes: [
        'Planets, the Solar System & extreme weather',
        'Life on Earth in the future (robots, solar energy, smart cities)',
        'Future: be going to vs. will / won\'t & Question tags'
      ],
      sideFigures: ['planet', 'rocket', 'star', 'compass'],
      lesson: {
        intro:
          'Son temamızda Güneş Sistemi\'ndeki gezegenleri, aşırı hava olaylarını (<em>storm, drought, flood, hurricane, blizzard</em>), gelecekteki yaşam hayallerimizi ve <strong>be going to</strong> ile <strong>will / won\'t</strong> farkını öğreneceğiz!',
        sections: [
          {
            id: 't8-going-to',
            title: '1. "be going to" — Gelecek Planları, Niyetler ve Kanıtlı Tahminler',
            body:
              'Önceden karar verilmiş gelecek planlarını ve niyetlerini ya da şu anki açık bir kanıta dayanan tahminleri anlatmak için <strong>am / is / are + going to + V1</strong> kullanırız.',
            formula: 'Özne + am/is/are + going to + V1   |   Look at those dark clouds! It is going to rain!',
            examples: [
              { en: 'Asya and Miray are going to study together at the library after school.', tr: 'Asya ve Miray okuldan sonra kütüphanede birlikte çalışacaklar (plan).' },
              { en: 'Today, our teacher is going to talk about our solar system.', tr: 'Bugün öğretmenimiz güneş sistemimizden bahsedecek.' },
              { en: 'We are going to meet at 4 o\'clock, aren\'t we?', tr: 'Saat 4\'te buluşacağız, değil mi?' }
            ],
            tip: 'Şu an gözle görülür bir işaret/kanıt varsa (kara bulutlar, kayan ayak vb.) "will" değil, "be going to" kullanılır!'
          },
          {
            id: 't8-will-wont',
            title: '2. Simple Future Tense (will / won\'t) & Question Tags',
            body:
              'Gelecek hakkında kişisel tahminlerimizi, umutlarımızı (<em>I think, I believe, I hope, maybe, probably</em>) ve anlık kararlarımızı <strong>will / won\'t + V1</strong> ile ifade ederiz. Soru eki: <strong>will ↔ won\'t</strong>!',
            formula: 'I think cars will fly in the sky.  |  They won\'t be late, will they?  |  You will join us, won\'t you?',
            examples: [
              { en: 'I believe the sun will be our main clean energy source in the future.', tr: 'Gelecekte güneşin ana temiz enerji kaynağımız olacağına inanıyorum.' },
              { en: 'Maybe people will build smart houses on Mars one day!', tr: 'Belki bir gün insanlar Mars\'ta akıllı evler inşa edecek!' },
              { en: 'Transportation will be easier in the future, won\'t it?', tr: 'Gelecekte ulaşım daha kolay olacak, değil mi?' }
            ],
            tip: '"I think / I hope / I believe / I\'m sure / maybe" gördüğünde aklına hemen "will / won\'t" gelsin!'
          },
          {
            id: 't8-planets-weather',
            title: '3. Solar System Planets & Extreme Weather Events',
            body:
              'Güneş\'e en yakından en uzağa 8 gezegen: <strong>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune</strong>. Dünya\'nın doğal uydusu <strong>the Moon</strong>\'dur.',
            formula: 'Mercury • Venus • Earth • Mars • Jupiter (largest) • Saturn • Uranus • Neptune (farthest)',
            examples: [
              { en: 'Jupiter is the largest planet in our solar system, and Earth is the only planet with known life.', tr: 'Jüpiter güneş sistemimizdeki en büyük gezegendir ve Dünya bilinen tek yaşam olan gezegendir.' },
              { en: 'Climate change can cause extreme weather like floods, droughts, blizzards, and hurricanes.', tr: 'İklim değişikliği sel, kuraklık, tipi ve kasırga gibi aşırı hava olaylarına yol açabilir.' }
            ],
            tip: 'Aşırı hava olayları: storm (fırtına), thunderstorm (gök gürültülü fırtına), lightning (şimşek), flood (sel), drought (kuraklık), blizzard (kar fırtınası/tipi), hurricane (kasırga).'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t8-going-to-will',
          topic: 'Be Going To vs. Will / Won\'t',
          points: [
            'be going to + V1: Önceden kararlaştırılmış plan/niyet ("We are going to finish our science project.") & kanıtlı tahmin ("Look at the lightning! There is going to be a storm.").',
            'will / won\'t + V1: Tahminler, umutlar, inançlar ("I think / I hope / I believe robots will help us.") ve anlık kararlar.',
            'Her ikisinden sonra da fiil YALIN (V1) gelir!'
          ]
        },
        {
          id: 'sum-t8-tags',
          topic: 'Gelecek Zaman Soru Ekleri (Question Tags)',
          points: [
            'will → won\'t: "You will read this book, won\'t you?"',
            'won\'t → will: "They won\'t forget the meeting, will they?"',
            'am/is/are going to → isn\'t / aren\'t: "He is going to buy a telescope, isn\'t he?"'
          ]
        },
        {
          id: 'sum-t8-planets',
          topic: 'Güneş Sistemi & Gezegenler',
          points: [
            'Sıralama: 1. Mercury (Merkür), 2. Venus (Venüs), 3. Earth (Dünya), 4. Mars, 5. Jupiter (Jüpiter), 6. Saturn (Satürn), 7. Uranus (Uranüs), 8. Neptune (Neptün).',
            'Anahtar kavramlar: universe (evren), atmosphere (atmosfer), Moon (Ay), Sun (Güneş), solar energy (güneş enerjisi), exist (var olmak).'
          ]
        },
        {
          id: 'sum-t8-weather',
          topic: 'Aşırı Hava Olayları & Gelecek Teknolojisi',
          points: [
            'Hava olayları: flood (sel), drought (kuraklık), hurricane (kasırga), blizzard (tipi), thunderstorm (fırtına), lightning (şimşek).',
            'Gelecek: invent (icat etmek), predict (tahmin etmek), expert (uzman), development (gelişim), population (nüfus), source (kaynak), knowledge (bilgi).'
          ]
        }
      ],
      keywords: [
        { word: 'universe', tr: 'evren', pos: 'noun', pron: '/ˈjuː.nɪ.vɜːs/', ex: 'Scientists explore planets across the universe.' },
        { word: 'planet', tr: 'gezegen', pos: 'noun', pron: '/ˈplæn.ɪt/', ex: 'Earth is a blue planet full of life.' },
        { word: 'atmosphere', tr: 'atmosfer', pos: 'noun', pron: '/ˈæt.mə.sfɪə/', ex: 'Earth\'s atmosphere protects us from harmful rays.' },
        { word: 'predict', tr: 'tahmin etmek', pos: 'verb', pron: '/prɪˈdɪkt/', ex: 'Experts predict cleaner cities in 2050.' },
        { word: 'invent', tr: 'icat etmek', pos: 'verb', pron: '/ɪnˈvent/', ex: 'Young scientists will invent eco-friendly robots.' },
        { word: 'source', tr: 'kaynak', pos: 'noun', pron: '/sɔːs/', ex: 'The sun is a clean source of energy.' },
        { word: 'population', tr: 'nüfus', pos: 'noun', pron: '/ˌpɒp.jəˈleɪ.ʃən/', ex: 'The growing population of Earth needs clean water.' },
        { word: 'expert', tr: 'uzman', pos: 'noun', pron: '/ˈek.spɜːt/', ex: 'A space expert visited our school conference hall.' },
        { word: 'development', tr: 'gelişim / kalkınma', pos: 'noun', pron: '/dɪˈvel.əp.mənt/', ex: 'New technology helps the development of cities.' },
        { word: 'drought', tr: 'kuraklık', pos: 'noun', pron: '/draʊt/', ex: 'Saving water helps fight against drought.' },
        { word: 'flood', tr: 'sel', pos: 'noun', pron: '/flʌd/', ex: 'Heavy rain caused a flood in the valley.' },
        { word: 'hurricane', tr: 'kasırga', pos: 'noun', pron: '/ˈhʌr.ɪ.kən/', ex: 'A strong hurricane brings huge winds.' },
        { word: 'blizzard', tr: 'kar fırtınası / tipi', pos: 'noun', pron: '/ˈblɪz.əd/', ex: 'Stay indoors during a winter blizzard.' },
        { word: 'knowledge', tr: 'bilgi', pos: 'noun', pron: '/ˈnɒl.ɪdʒ/', ex: 'Technology and knowledge will build a bright future.' }
      ],
      paragraph: {
        title: 'Sezen\'s Dream for a Bright Future',
        subtitle: 'Renkli kelimelere tıklayarak anlamlarını ve örneklerini incele!',
        text:
          'Hello, my name is Sezen and I love reading books about the {universe} and future life! Tomorrow, my classmates and I {are going to} prepare a poster about our solar system—from {Mercury} to {Neptune}. I am not an {expert}, but I {predict} that life in 2050 {will} be extremely exciting! I believe scientists will {invent} helpful robots for cooking and cleaning, and electric cars will fly cleanly in the sky. Because Earth\'s {population} is growing, using the sun as our main energy {source} will be great for our {atmosphere} and nature. With strong {knowledge} and smart {development}, we will also protect our {planet} from extreme weather like {droughts} and {floods}. The future will be bright and peaceful, {won\'t} it?',
        dictionary: {
          universe: { tr: 'evren', pos: 'isim', ex: 'There are billions of stars in the universe.' },
          'are going to': { tr: '-ecek / -acak (planlanmış gelecek)', pos: 'gelecek yapısı', ex: 'We are going to study at the library.' },
          Mercury: { tr: 'Merkür (Güneş\'e en yakın gezegen)', pos: 'özel isim', ex: 'Mercury is the closest planet to the Sun.' },
          Neptune: { tr: 'Neptün (en uzak gezegen)', pos: 'özel isim', ex: 'Neptune is a cold, blue ice giant.' },
          expert: { tr: 'uzman', pos: 'isim', ex: 'Ask an expert about solar panels.' },
          predict: { tr: 'tahmin etmek', pos: 'fiil', ex: 'What do you predict about schools in 2050?' },
          will: { tr: '-ecek / -acak (tahmin/umut)', pos: 'kip fiili', ex: 'Technology will make life easier.' },
          invent: { tr: 'icat etmek', pos: 'fiil', ex: 'Who will invent the next big clean machine?' },
          population: { tr: 'nüfus', pos: 'isim', ex: 'Big cities have a large population.' },
          source: { tr: 'kaynak', pos: 'isim', ex: 'Wind is a renewable energy source.' },
          atmosphere: { tr: 'atmosfer', pos: 'isim', ex: 'Clean energy keeps the atmosphere safe.' },
          knowledge: { tr: 'bilgi', pos: 'isim', ex: 'Reading books increases our knowledge.' },
          development: { tr: 'gelişim', pos: 'isim', ex: 'Science supports the development of medicine.' },
          planet: { tr: 'gezegen', pos: 'isim', ex: 'Let\'s take good care of our planet Earth.' },
          droughts: { tr: 'kuraklıklar', pos: 'isim (çoğul)', ex: 'Planting trees helps reduce droughts.' },
          floods: { tr: 'seller', pos: 'isim (çoğul)', ex: 'Smart cities build safe drains for floods.' },
          'won\'t': { tr: 'değil mi? (will → won\'t soru eki)', pos: 'soru eki', ex: 'Robots will help us, won\'t they?' },
          Jupiter: { tr: 'Jüpiter (Güneş Sistemi\'nin en büyük gezegeni)', pos: 'özel isim', ex: 'Jupiter is the largest planet in our solar system.' }
        }
      },
      interactiveParagraph: {
        title: '2050 Gelecek Vizyonunu Oluştur! (Interactive Paragraph)',
        instruction: 'Gelecek planlarını ve 2050 tahminlerini seçerek kendi bilim kurgu paragrafını yaz.',
        intro: 'Welcome to my future diary! Today, I want to share my dreams for the year 2050.',
        slots: [
          {
            label: '1. Bu Haftaki Planın (be going to)',
            options: [
              'First, my friends and I {are going to} build a solar system model with {Mercury}, Earth, Mars, and {Jupiter}!',
              'This Friday, our class is going to watch a space documentary with a real astronomy {expert}.',
              'Tonight, I am going to design my own eco-friendly smart city poster for our school science fair.'
            ]
          },
          {
            label: '2. 2050 Tahminin (will / won\'t)',
            options: [
              'I think scientists {will} {invent} flying solar cars, so there won\'t be any traffic jams!',
              'I believe people {will} use only the sun and wind as an energy {source} to protect our {atmosphere}.',
              'Maybe humans {will} visit Mars and live in bright glass domes across the {universe}!'
            ]
          },
          {
            label: '3. Umut & Onaylama Sorusu (Question Tag)',
            options: [
              'With science and {knowledge}, we will prevent {droughts} and {floods}, {won\'t} we?',
              'Robots will help students during lessons, and learning will be even more fun, {won\'t} it?',
              'People won\'t forget to protect our beautiful {planet} Earth, will they?'
            ]
          }
        ],
        outro: 'A bright and green future starts with our imagination today!'
      },
      quickCheck: [
        {
          q: 'Look at those huge dark clouds and lightning! There ______ be a thunderstorm!',
          options: ['will', 'is going to', 'are going to', 'won\'t'],
          answer: 1,
          explanation: 'Kara bulutlar ve şimşek gibi şu anki açık kanıta dayanan tahminde "be going to" kullanılır: is going to.'
        },
        {
          q: 'I hope new clean technology ______ help the Earth in the future.',
          options: ['will', 'is going', 'did', 'was'],
          answer: 0,
          explanation: '"I hope" ile yapılan gelecek umut ve tahminlerinde "will + V1" kullanılır.'
        },
        {
          q: 'Transportation will be cleaner in the future, ______?',
          options: ['will it', 'won\'t it', 'isn\'t it', 'doesn\'t it'],
          answer: 1,
          explanation: '"will" ile kurulan olumlu cümlenin soru eki "won\'t it?" olur.'
        },
        {
          q: 'We bought our museum tickets! We ______ see the space exhibition tomorrow.',
          options: ['are going to', 'is going to', 'will going to', 'went to'],
          answer: 0,
          explanation: 'Bilet alınmış kesin gelecek planı → We are going to + V1.'
        },
        {
          q: 'I think robots ______ help astronauts explore distant planets in 2060.',
          options: ['will', 'are going', 'were', 'did'],
          answer: 0,
          explanation: '"I think" ile yapılan uzak gelecek tahminlerinde "will + V1" kullanılır.'
        },
        {
          q: 'Which planet is famous for its bright rings and is the sixth planet from the Sun?',
          options: ['Mercury', 'Mars', 'Saturn', 'Venus'],
          answer: 2,
          explanation: 'Parlak halkalarıyla bilinen Güneş\'ten 6. gezegen Satürn\'dür (Saturn).'
        },
        {
          q: 'When there is no rain for a very long time, farmers suffer from a ______.',
          options: ['flood', 'drought', 'blizzard', 'hurricane'],
          answer: 1,
          explanation: 'Uzun süre yağmur yağmamasıyla oluşan kuraklık "drought" demektir.'
        },
        {
          q: 'Heavy snow and freezing strong winds together create a dangerous ______.',
          options: ['drought', 'blizzard', 'planet', 'source'],
          answer: 1,
          explanation: 'Şiddetli kar fırtınası / tipi "blizzard" olarak adlandırılır.'
        },
        {
          q: 'Scientists ______ that solar energy will be our main power ______.',
          options: ['predict / source', 'destroy / rubbish', 'rush / platform', 'bake / recipe'],
          answer: 0,
          explanation: 'Predict = tahmin etmek, power source = enerji kaynağı.'
        },
        {
          q: 'People ______ waste fresh water in eco-friendly smart cities of the future.',
          options: ['won\'t', 'wasn\'t', 'aren\'t', 'doesn\'t'],
          answer: 0,
          explanation: 'Gelecek zamanda olumsuz tahmin "won\'t + V1" (will not) ile kurulur.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'will / won\'t, be going to ve gezegen bilgileriyle boşlukları doldur.',
          items: [
            { before: 'I think electric cars', after: '(be) more common in 2040.', answers: ['will be'], explanation: '"I think" ile gelecek tahmini: will be.' },
            { before: 'Asya and Batu have a plan: they', after: '(study) at the library after school. (going to)', answers: ['are going to study'], explanation: 'Önceden planlanmış niyet (They): are going to study.' },
            { before: 'They won\'t be late for the space show,', after: 'they?', answers: ['will'], explanation: 'Olumsuz "won\'t" cümlesinin soru eki olumlu "will" olur.' },
            { before: 'The largest planet in our solar system is', after: '.', answers: ['jupiter', 'Jupiter'], explanation: 'Güneş Sistemi\'ndeki en büyük gezegen Jüpiter\'dir.' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme',
          instruction: 'Kelimeleri sürükleyip doğru gelecek zaman cümleleri oluştur.',
          puzzles: [
            {
              prompt: 'Anlam: Bence bir gün insanlar başka gezegenlerde yaşayacak.',
              words: ['will', 'I think', 'live', 'people', 'on other planets', 'one day.'],
              correct: ['I think', 'people', 'will', 'live', 'on other planets', 'one day.'],
              explanation: 'I think + özne + will + V1 + yer + zaman.'
            },
            {
              prompt: 'Anlam: Bugün güneş sistemimiz hakkında konuşacağız.',
              words: ['going to', 'We', 'about', 'are', 'talk', 'our solar system.'],
              correct: ['We', 'are', 'going to', 'talk', 'about', 'our solar system.'],
              explanation: 'We + are + going to + V1 (talk).'
            },
            {
              prompt: 'Anlam: Bilim insanları temiz enerji icat edecek, değil mi?',
              words: ['will', 'Scientists', 'clean energy,', 'invent', 'won\'t they?'],
              correct: ['Scientists', 'will', 'invent', 'clean energy,', 'won\'t they?'],
              explanation: 'Olumlu "will" cümlesi + "won\'t they?" soru eki.'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Alıştırma',
          instruction: 'En uygun seçeneği seç.',
          items: [
            {
              q: 'A long period of time with very little or no rain is called a ______.',
              options: ['flood', 'blizzard', 'drought', 'hurricane'],
              answer: 2,
              explanation: 'Uzun süre yağmur yağmaması sonucu oluşan kuraklık: drought.'
            },
            {
              q: 'Which planet is closest to the Sun?',
              options: ['Mars', 'Mercury', 'Venus', 'Neptune'],
              answer: 1,
              explanation: 'Güneş\'e en yakın gezegen Merkür\'dür (Mercury).'
            },
            {
              q: 'Mr. Kaya is going to announce the winner today, ______?',
              options: ['won\'t he', 'isn\'t he', 'doesn\'t he', 'is he'],
              answer: 1,
              explanation: '"is going to" ile kurulan cümlenin soru eki "isn\'t he?" olur.'
            },
            {
              q: 'Using the sun as an energy ______ is great for a cleaner future.',
              options: ['blizzard', 'source', 'flood', 'smoke'],
              answer: 1,
              explanation: 'Enerji kaynağı = energy source.'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Gelecek Tahminleri',
          instruction: 'Gelecek planlarını ve 2050 tahminlerini İngilizce yaz.',
          items: [
            {
              prompt: '1) Bu hafta sonu yapmayı planladığın bir şeyi "am going to" kullanarak yaz.',
              hint: 'Örnek: I am going to read a book about planets this weekend.',
              mustIncludeAny: ['going to'],
              minWords: 5,
              modelAnswer: 'I am going to visit the science museum with my family this Saturday.',
              explanation: 'Kişisel planlar için "I am going to + V1" yapısını kullan.'
            },
            {
              prompt: '2) Gelecekteki teknoloji, robotlar veya okul hayatı hakkında "will" veya "won\'t" ile bir tahmin yaz.',
              hint: 'Örnek: I think robots will help us with homework in the future.',
              mustIncludeAny: ['will ', 'won\'t'],
              minWords: 5,
              modelAnswer: 'I believe cars will fly in the sky and run on solar energy in the future.',
              explanation: 'Tahminler için "I think / I believe + özne + will/won\'t + V1" kullanılır.'
            },
            {
              prompt: '3) Bir gezegen veya aşırı hava olayı (Earth, Mars, Jupiter, flood, drought, storm) içeren bir cümle yaz.',
              hint: 'Örnek: Earth is our home planet and we must protect its atmosphere.',
              mustIncludeAny: ['earth', 'mars', 'jupiter', 'saturn', 'mercury', 'venus', 'uranus', 'neptune', 'moon', 'sun', 'planet', 'flood', 'drought', 'storm', 'hurricane', 'blizzard'],
              minWords: 5,
              modelAnswer: 'Mars is called the Red Planet, and astronauts will explore it one day.',
              explanation: 'Gezegen adları özel isim olduğu için daima büyük harfle başlar.'
            }
          ]
        }
      },
      timedTest: [
        { q: 'I believe the sun ______ the main clean energy source in 2050.', options: ['is going', 'will be', 'was', 'being'], answer: 1, explanation: '"I believe" ile gelecek tahmini: will be.' },
        { q: 'Asya and Miray planned everything: they ______ study at the library after school.', options: ['will', 'are going to', 'is going to', 'going to'], answer: 1, explanation: 'Önceden planlanmış eylem + çoğul özne ("they"): are going to.' },
        { q: 'You will join our science project team, ______?', options: ['will you', 'won\'t you', 'aren\'t you', 'don\'t you'], answer: 1, explanation: '"You will..." olumlu cümlesinin soru eki "won\'t you?" olur.' },
        { q: 'Which planet is the FARTHEST from the Sun in our solar system?', options: ['Saturn', 'Uranus', 'Neptune', 'Mars'], answer: 2, explanation: 'Güneş\'e en uzak 8. gezegen Neptün\'dür (Neptune).' },
        { q: 'A severe snowstorm with very strong winds is a ______.', options: ['drought', 'blizzard', 'flood', 'sunshine'], answer: 1, explanation: 'Şiddetli kar fırtınası / tipi = blizzard.' },
        { q: 'They ______ forget to protect nature, will they?', options: ['will', 'won\'t', 'aren\'t', 'don\'t'], answer: 1, explanation: 'Soru eki olumlu ("will they?") olduğuna göre ana cümle olumsuz ("won\'t") olmalıdır.' },
        { q: 'Scientists hope to ______ smart machines that clean the oceans.', options: ['invent', 'destroy', 'waste', 'flood'], answer: 0, explanation: 'Yeni bir makine icat etmek = invent.' },
        { q: 'Look at the black sky and thunder! It ______ rain heavily in a minute.', options: ['will', 'is going to', 'are going to', 'rains'], answer: 1, explanation: 'Gözle görülür kanıt ("black sky and thunder") varsa "is going to" kullanılır.' },
        { q: 'Earth is the ______ planet from the Sun.', options: ['first', 'second', 'third', 'fourth'], answer: 2, explanation: '1. Mercury, 2. Venus, 3. Earth (üçüncü = third).' },
        { q: 'Technology and ______ will help build a safer world for the growing population.', options: ['drought', 'knowledge', 'rubbish', 'blizzard'], answer: 1, explanation: 'MEB metnindeki (Turan\'ın blogu) iki anahtar kavram: technology and knowledge (teknoloji ve bilgi).' }
      ]
    }
  ];

  global.ENG_THEMES = global.ENG_THEMES.concat(THEMES_PART_2);
})(window);
