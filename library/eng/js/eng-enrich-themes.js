/**
 * ASIES İngilizce — Tema Zenginleştirme Modülü (eng-enrich-themes.js)
 * - Her temanın Konu Sonu Testini 10 → 20 soruya çıkarır (8 × 20 = 160 soru)
 * - Konu anlatımına 4. derinleştirme bölümü, özetlere 5. kart ekler
 * - 4 etkinliği (Boşluk Doldurma, Kelime Sürükleme, Seçenekli, Açık Uçlu) zenginleştirir
 */
(function (global) {
  'use strict';

  const THEME_EXTRAS = {
    'theme-1': {
      extraSection: {
        title: '4. School Clubs, Teamwork & Classroom Polite Requests (Can I / May I...?)',
        body: 'Okul kulüplerinde sorumluluk paylaşırken ve öğretmenimizden nazikçe izin isterken <strong>Can I / May I + V1?</strong> ve <strong>Let’s + V1</strong> kalıplarını kullanırız. Millî bayram hazırlıklarında tarihleri söylerken <em>on + gün/tarih</em> (on 29 October, on Mondays) yapısına dikkat ederiz.',
        formula: 'May I / Can I + V1 ...?  |  Let’s + V1 (Hadi ... yapalım)  |  on + 23 April / Mondays',
        examples: [
          { en: 'May I open the window, teacher? — Yes, of course you may.', tr: 'Pencereyi açabilir miyim öğretmenim? — Evet, elbette açabilirsin.' },
          { en: 'Let’s decorate our classroom with red and white flags for 29 October!', tr: 'Hadi 29 Ekim için sınıfımızı kırmızı-beyaz bayraklarla süsleyelim!' },
          { en: 'Every member of the drama club supports each other during rehearsals.', tr: 'Tiyatro kulübünün her üyesi provalar sırasında birbirini destekler.' }
        ],
        tip: '"May I...?" kalıbı öğretmen ve büyüklere karşı "Can I...?" kalıbından daha naziktir. Tarihlerde ay+gün varsa mutlaka "on" kullanılır (on 19 May).'
      },
      extraSummary: {
        topic: 'Nazik İzinler, Tarihler & Okul Kulüpleri',
        points: [
          'Nazik izin isteme: "May I borrow your dictionary?" / "Can I clean the board?"',
          'Öneri yapma: "Let’s practise the national anthem together!" (Let’s + yalın fiil).',
          'Gün ve tam tarihlerde "on", sadece aylarda "in", saatlerde "at" kullanılır: on 23 April, in October, at 8:30.',
          'Okul sorumlulukları: keep the class tidy, respect classmates, follow instructions, join a school club.'
        ]
      },
      extraFillBlank: [
        { before: 'Our class celebrates Republic Day', after: '29 October every year. (in / on / at)', answers: ['on'], explanation: 'Gün + ay içeren tam tarihlerde "on" kullanılır: on 29 October.' },
        { before: 'Teacher, may I', after: '(borrow) a ruler from Deniz?', answers: ['borrow'], explanation: '"May I" sonrasında fiil yalın (V1) gelir: borrow.' },
        { before: 'The school bell usually', after: '(ring) at half past eight.', answers: ['rings'], explanation: '"The school bell" (it) öznesiyle geniş zamanda fiil -s alır: rings.' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: Ders sırasında lütfen dikkatlice dinleyin.', words: ['carefully', 'Please', 'during', 'listen', 'the lesson.'], correct: ['Please', 'listen', 'carefully', 'during', 'the lesson.'], explanation: 'Nazik emir cümlesi: Please + fiil + zarf + zaman.' },
        { prompt: 'Anlam: Öğretmenimiz bize her zaman projelerde destek olur.', words: ['supports', 'Our teacher', 'always', 'with projects.', 'us'], correct: ['Our teacher', 'always', 'supports', 'us', 'with projects.'], explanation: 'Sıklık zarfı (always) normal fiilden (supports) önce gelir.' }
      ],
      extraMC: [
        { q: 'Student: "______ I clean the smartboard before the lesson starts?"', options: ['May', 'Does', 'Are', 'Am'], answer: 0, explanation: 'Nazik izin isterken "May I + V1?" kullanılır.' },
        { q: 'We always show respect ______ our teachers and classmates.', options: ['to', 'under', 'between', 'behind'], answer: 0, explanation: 'Show respect to = ...\'a saygı göstermek.' },
        { q: '______ decorate the school hall with balloons for Children’s Day!', options: ['Let’s', 'Doesn’t', 'Are', 'Is'], answer: 0, explanation: 'Birlikte iş yapma önerisi: Let’s + V1.' }
      ],
      extraOpenEnded: [
        { prompt: '4. Okulundaki bir kulüpte hangi görevi üstlendiğini Simple Present ile yaz.', hint: 'Örn: I am in the science club and I prepare posters every week.', mustIncludeAny: ['club', 'every', 'always', 'usually', 'school'], minWords: 5, modelAnswer: 'I am in the music club and I practise the guitar every Friday.', explanation: 'Geniş zaman ile düzenli okul kulübü görevi anlatılır.' },
        { prompt: '5. Öğretmeninden nazikçe izin isteyen 1 İngilizce soru cümlesi yaz.', hint: 'May I ...? veya Can I ...? kalıbını kullan.', mustIncludeAny: ['may i', 'can i'], minWords: 4, modelAnswer: 'May I borrow a pencil from my classmate, teacher?', explanation: 'May I / Can I + yalın fiil ile nazik izin sorusu kurulur.' }
      ],
      extraTimedTest: [
        { q: 'We have a science club meeting ______ Wednesday afternoons.', options: ['in', 'on', 'at', 'by'], answer: 1, explanation: 'Gün adlarıyla her zaman "on" edatı kullanılır: on Wednesday afternoons.' },
        { q: 'My deskmate ______ forgets his homework; he is super responsible.', options: ['never', 'always', 'often', 'usually'], answer: 0, explanation: 'Çok sorumlu olduğu için ödevini "asla" (never) unutmaz.' },
        { q: '______ your headmaster speak during the Monday morning assembly?', options: ['Do', 'Does', 'Is', 'Are'], answer: 1, explanation: '"Your headmaster" tekil (he/she) olduğu için geniş zaman sorusu "Does" ile başlar.' },
        { q: 'I saw ______ interesting poster about the chess tournament on ______ noticeboard.', options: ['a / a', 'an / the', 'the / an', 'an / an'], answer: 1, explanation: '"interesting" ünlü sesle başlar (an); bilinen okul panosu olduğu için "the" kullanılır.' },
        { q: 'Can you help ______ carry these library books, please?', options: ['I', 'my', 'me', 'mine'], answer: 2, explanation: 'Fiilden sonra ("help") nesne zamiri kullanılır: I → me.' },
        { q: '______ talk loudly in the library! Other students are reading.', options: ['Not', 'Doesn’t', 'Don’t', 'Isn’t'], answer: 2, explanation: 'Olumsuz emir cümlesi: Don’t + V1.' },
        { q: 'Which national day do we celebrate on 19 May?', options: ['Republic Day', 'Victory Day', 'Commemoration of Atatürk, Youth and Sports Day', 'Children’s Day'], answer: 2, explanation: '19 Mayıs = Atatürk’ü Anma, Gençlik ve Spor Bayramı.' },
        { q: 'A: "______ is responsible for watering the classroom plants?" — B: "Yusuf is."', options: ['Who', 'Where', 'When', 'How often'], answer: 0, explanation: 'Kişi sorarken "Who" (Kim) kullanılır.' },
        { q: 'Students wear neat uniforms and sing proudly at the school ______.', options: ['ceremony', 'blanket', 'recipe', 'drought'], answer: 0, explanation: 'Ceremony = okul töreni.' },
        { q: 'Ece and I are in the same group. The teacher always gives ______ helpful advice.', options: ['we', 'us', 'our', 'they'], answer: 1, explanation: '"We" öznesinin nesne zamiri hâli "us"tır.' }
      ]
    },

    'theme-2': {
      extraSection: {
        title: '4. Effective Study Strategies & Time Expressions (Now vs. Usually)',
        body: 'İngilizcede bir cümlenin hangi zamanda olduğunu anlamak için <strong>zaman zarflarına</strong> (time markers) bakarız. Ayrıca öğrenme stillerimizi (visual, auditory, hands-on) anlatırken <em>by + V-ing</em> ("by drawing mind maps", "by listening to dialogues") yapısını kullanabiliriz.',
        formula: 'Simple Present: every day, twice a week, usually  |  Present Continuous: now, right now, at the moment, Look!',
        examples: [
          { en: 'I learn new words better by writing them in my notebook.', tr: 'Yeni kelimeleri defterime yazarak daha iyi öğreniyorum.' },
          { en: 'Right now, our class is brainstorming ideas for the English poster.', tr: 'Şu anda sınıfımız İngilizce poster için beyin fırtınası yapıyor.' },
          { en: 'He usually studies alone, but today he is revising with his partner.', tr: 'Genellikle yalnız çalışır ama bugün arkadaşıyla tekrar yapıyor.' }
        ],
        tip: 'Aynı cümlede "usually ... but today ..." görürsen ilk taraf Simple Present, ikinci taraf Present Continuous olur!'
      },
      extraSummary: {
        topic: 'Zaman İpuçları & Öğrenme Yöntemleri',
        points: [
          'Simple Present ipuçları: always, every day, on Fridays, once/twice a week, regularly.',
          'Present Continuous ipuçları: now, right now, at the moment, today, Look!, Listen!, Shh!',
          'Sıra sayıları istisnaları: 1st (first), 2nd (second), 3rd (third), 5th (fifth), 12th (twelfth), 20th (twentieth).',
          'Zarflar fiili niteler: study regularly, read silently, listen carefully, work effectively.'
        ]
      },
      extraFillBlank: [
        { before: 'Listen! The students', after: '(practise) a new English dialogue right now.', answers: ['are practising', 'are practicing'], explanation: '"Listen!" ve "right now" şu anı gösterir → are practising.' },
        { before: 'She reads twenty pages', after: '(regular) every evening.', answers: ['regularly'], explanation: 'Fiili niteleyen zarf: regular → regularly.' },
        { before: 'You don’t skip your homework,', after: 'you?', answers: ['do'], explanation: 'Olumsuz "don’t" cümlesinin soru eki olumlu olur: do you?' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: Şu anda tahtada yeni bir kelime oyunu oynuyoruz.', words: ['playing', 'We', 'a word game', 'are', 'now.'], correct: ['We', 'are', 'playing', 'a word game', 'now.'], explanation: 'Şimdiki zaman dizilişi: Özne + are + V-ing + nesne + zaman.' },
        { prompt: 'Anlam: İngilizce notlarını ne sıklıkla gözden geçiriyorsun?', words: ['do you', 'How often', 'your notes?', 'review'], correct: ['How often', 'do you', 'review', 'your notes?'], explanation: 'Sıklık sorusu: How often + do + özne + fiil?' }
      ],
      extraMC: [
        { q: 'I usually ______ paper flashcards, but today I ______ a digital quiz app.', options: ['use / am trying', 'am using / try', 'uses / tries', 'used / tried'], answer: 0, explanation: '"Usually" → Simple Present (use); "today" → Present Continuous (am trying).' },
        { q: 'Which ordinal number is "41st"?', options: ['forty-one', 'forty-first', 'fourty-first', 'forty-oneth'], answer: 1, explanation: '41st = forty-first (40 = forty, "u" harfi yok!).' },
        { q: 'They are doing a group brainstorming session, ______?', options: ['are they', 'aren’t they', 'do they', 'don’t they'], answer: 1, explanation: 'Olumlu "are doing" → olumsuz Question Tag: aren’t they?' }
      ],
      extraOpenEnded: [
        { prompt: '4. Şu anda sınıfında veya masanda ne yaptığını Present Continuous ile yaz.', hint: 'I am ...ing right now kalıbını kullan.', mustIncludeAny: ['am ', 'is ', 'are ', 'ing'], minWords: 5, modelAnswer: 'I am revising my English vocabulary notes right now.', explanation: 'Şu an yapılan eylem am/is/are + V-ing ile anlatılır.' },
        { prompt: '5. Sonunda Question Tag (onaylama sorusu) bulunan 1 cümle yaz.', hint: 'Örn: You like English lessons, don’t you?', mustIncludeAny: ['don\'t', 'doesn\'t', 'isn\'t', 'aren\'t', 'do you', 'is he', 'are you'], minWords: 5, modelAnswer: 'You review your notebook every week, don’t you?', explanation: 'Olumlu ana cümleye olumsuz kuyruk soru eklenir.' }
      ],
      extraTimedTest: [
        { q: 'Look at the screen! Our teacher ______ an interactive map right now.', options: ['shows', 'show', 'is showing', 'showed'], answer: 2, explanation: '"Look!" ve "right now" → Present Continuous: is showing.' },
        { q: 'How often ______ Selin take short rests while studying?', options: ['do', 'does', 'is', 'are'], answer: 1, explanation: '"Selin" (she) öznesiyle geniş zaman sorusu "does" alır.' },
        { q: 'He doesn’t study noisily, ______?', options: ['does he', 'doesn’t he', 'is he', 'isn’t he'], answer: 0, explanation: 'Olumsuz "doesn’t" → olumlu Question Tag: does he?' },
        { q: 'Which number is "three hundred and nineteen"?', options: ['390', '319', '309', '219'], answer: 1, explanation: 'Three hundred (300) + nineteen (19) = 319.' },
        { q: 'The 12th day of the month is written as ______.', options: ['twelveth', 'twelve', 'twelfth', 'twentieth'], answer: 2, explanation: '12th = twelfth (v → f değişimi olur).' },
        { q: 'Taking neat notes is a very ______ learning method.', options: ['effective', 'silently', 'regularly', 'quickly'], answer: 0, explanation: '"learning method" bir isimdir; ismi sıfat niteler: effective.' },
        { q: 'Before writing an essay, our group does ______ to collect creative ideas.', options: ['brainstorming', 'drought', 'parade', 'blanket'], answer: 0, explanation: 'Fikir üretme tekniği: brainstorming (beyin fırtınası).' },
        { q: 'We ______ English three times a week at school.', options: ['are having', 'have', 'has', 'having'], answer: 1, explanation: '"Three times a week" düzenli rutindir → Simple Present: have.' },
        { q: 'Our classroom smartboard has a large ______ so we can drag words easily.', options: ['touchscreen', 'wallet', 'curtain', 'platform'], answer: 0, explanation: 'Touchscreen = dokunmatik ekran.' },
        { q: 'Please speak ______ so everyone at the back of the classroom can hear you.', options: ['clear', 'clearly', 'silent', 'lazy'], answer: 1, explanation: 'Fiili ("speak") durum zarfı niteler: clearly.' }
      ]
    },

    'theme-3': {
      extraSection: {
        title: '4. Describing Appearance vs. Personality & Spelling Rules (-er / -est)',
        body: 'Sıfatları karşılaştırma (Comparative) ve üstünlük (Superlative) yaparken yazım kurallarına dikkat ederiz: sonu <strong>ünsüz + y</strong> ile bitenler <em>-ier / -iest</em> olur (tidy → tidier → the tidiest); <strong>kısa ünlü + tek ünsüz</strong> bitenlerde son harf çift yazılır (big → bigger → the biggest, slim → slimmer).',
        formula: 'What does s/he look like? (Dış görünüş)  |  What is s/he like? (Kişilik)  |  good → better → the best',
        examples: [
          { en: 'My cousin is slimmer than me, and she has got wavy brown hair.', tr: 'Kuzenim benden daha zayıf ve dalgalı kahverengi saçları var.' },
          { en: 'He is the funniest and most helpful student in our class.', tr: 'O, sınıfımızdaki en komik ve en yardımsever öğrencidir.' },
          { en: 'A bad habit is worse than a small mistake, so let’s stay organized!', tr: 'Kötü bir alışkanlık küçük bir hatadan daha kötüdür, o yüzden düzenli olalım!' }
        ],
        tip: 'Sıfatın sonu "e" ile bitiyorsa (polite, brave) sadece -r / -st eklenir: politer / the politest (veya more polite / the most polite).'
      },
      extraSummary: {
        topic: 'Düzensiz Sıfatlar & Yazım Kuralları',
        points: [
          'Düzensizler: good → better → the best | bad → worse → the worst | far → farther → the farthest.',
          'Sonu -y ile bitenler: lazy → lazier → the laziest | tidy → tidier → the tidiest | funny → funnier.',
          'Çift ünsüz kuralı: big → bigger → the biggest | hot → hotter | slim → slimmer.',
          'Eşya sahipliği: "Whose necklace is this?" — "It is Zeynep’s necklace." (\'s sahiplik eki).'
        ]
      },
      extraFillBlank: [
        { before: 'My brother’s handwriting is', after: '(bad) than mine, so he practises every day.', answers: ['worse'], explanation: '"bad" düzensizdir; comparative hâli "worse" olur.' },
        { before: 'This silver', after: 'belongs to my mother. (necklace / lazy)', answers: ['necklace'], explanation: 'Gümüş kolye = silver necklace.' },
        { before: 'Deniz is the', after: '(clever) puzzle solver in our school club.', answers: ['cleverest', 'most clever'], explanation: 'Superlative: the cleverest (veya the most clever).' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: En yakın arkadaşım çok sabırlı ve kibardır.', words: ['very', 'My best friend', 'polite.', 'patient and', 'is'], correct: ['My best friend', 'is', 'very', 'patient and', 'polite.'], explanation: 'Kişilik tanımı: Özne + is + very + sıfatlar.' },
        { prompt: 'Anlam: Bu spor ayakkabılar eskilerinden daha rahattır.', words: ['more comfortable', 'These trainers', 'the old ones.', 'are', 'than'], correct: ['These trainers', 'are', 'more comfortable', 'than', 'the old ones.'], explanation: 'Uzun sıfatla karşılaştırma: are + more comfortable + than.' }
      ],
      extraMC: [
        { q: 'Which sentence asks about a person’s PHYSICAL APPEARANCE?', options: ['What is he like?', 'What does he look like?', 'What does he like doing?', 'Whose jacket is this?'], answer: 1, explanation: '"What does he look like?" dış görünüşü sorar.' },
        { q: 'Today’s math puzzle was ______ puzzle of the entire month!', options: ['the hardest', 'harder', 'more hard', 'most hardest'], answer: 0, explanation: 'Ayın en zor bulmacası (Superlative): the hardest.' },
        { q: 'A: "______ you got a spare notebook?" — B: "Yes, I have."', options: ['Has', 'Have', 'Do', 'Are'], answer: 1, explanation: '"You" öznesiyle "Have you got...?" sorusu sorulur.' }
      ],
      extraOpenEnded: [
        { prompt: '4. İki aile bireyini veya iki arkadaşını Comparative (-er / more ... than) ile karşılaştır.', hint: 'Örn: My sister is more organized than me.', mustIncludeAny: ['than', 'better', 'taller', 'more '], minWords: 5, modelAnswer: 'My older brother is taller and more patient than me.', explanation: 'İki kişiyi karşılaştırırken -er / more ... than kullanılır.' },
        { prompt: '5. Sınıfındaki veya ailendeki "en" özelliği anlatan 1 Superlative cümle yaz.', hint: 'the -est veya the most ... kullan.', mustIncludeAny: ['the most', 'the best', 'est'], minWords: 5, modelAnswer: 'My grandmother is the kindest and most patient person in our family.', explanation: 'Grup içi üstünlük "the -est / the most ..." ile kurulur.' }
      ],
      extraTimedTest: [
        { q: 'My sister ______ got straight blonde hair, but I ______ got curly hair.', options: ['has / have', 'have / has', 'is / am', 'does / do'], answer: 0, explanation: 'She → has got; I → have got.' },
        { q: 'A: "______ trainers are near the door?" — B: "They are Ali’s."', options: ['Who', 'Whose', 'What', 'Where'], answer: 1, explanation: 'Sahiplik sorusu: Whose.' },
        { q: 'Reading books makes you ______ than watching TV all day.', options: ['more imaginative', 'imaginativer', 'most imaginative', 'the imaginative'], answer: 0, explanation: 'Uzun sıfatla iki şeyi karşılaştırma: more imaginative than.' },
        { q: 'My desk is ______ than my brother’s desk because I organize it daily.', options: ['tidy', 'tidier', 'tidiest', 'more tidy'], answer: 1, explanation: 'Sonu -y ile biten "tidy" → tidier than.' },
        { q: 'Which word describes someone who can do things by themselves without help?', options: ['independent', 'lazy', 'rude', 'messy'], answer: 0, explanation: 'Independent = bağımsız, kendi işini görebilen.' },
        { q: 'This is ______ movie I have ever watched — I really didn’t like it.', options: ['worse', 'the worst', 'baddest', 'more bad'], answer: 1, explanation: '"bad" sıfatının superlative hâli "the worst"tür.' },
        { q: 'A: "What is your science teacher like?" — B: "______"', options: ['He has got glasses.', 'He is wearing a blue coat.', 'He is brilliant and patient.', 'He is 1.80 m tall.'], answer: 2, explanation: '"What is ... like?" karakter/kişilik sorar.' },
        { q: 'Keep your money and student ID card safely inside your ______.', options: ['wallet', 'bracelet', 'necklace', 'trainers'], answer: 0, explanation: 'Wallet = cüzdan.' },
        { q: 'An elephant is much ______ than a zebra.', options: ['heavy', 'heavier', 'the heaviest', 'more heavy'], answer: 1, explanation: 'Heavy → heavier than.' },
        { q: 'Who is ______ runner in the 6th grade?', options: ['faster', 'more fast', 'the fastest', 'fastest than'], answer: 2, explanation: '6. sınıftaki en hızlı koşucu (Superlative): the fastest.' }
      ]
    },

    'theme-4': {
      extraSection: {
        title: '4. Talking About Workplaces, Daily Chores & Time Conjunctions (before / after / when)',
        body: 'Aile bireylerinin nerede çalıştığını anlatırken <strong>work in / at + workplace</strong> (in a hospital, at a university, in an office) kullanırız. Evdeki işleri sıraya koyarken <strong>before</strong> (önce), <strong>after</strong> (sonra) ve <strong>when</strong> (…dığında) bağlaçları cümleleri akıcı hâle getirir.',
        formula: 'before / after / when + cümle  |  a + ünsüz meslek (a dentist) / an + ünlü meslek (an officer)',
        examples: [
          { en: 'My aunt is a professor; she teaches history at a university.', tr: 'Teyzem bir profesördür; bir üniversitede tarih öğretir.' },
          { en: 'After we finish dinner, we tidy the kitchen table by ourselves.', tr: 'Akşam yemeğini bitirdikten sonra mutfak masasını kendimiz toplarız.' },
          { en: 'When my father comes home, we drink warm tea in the living room.', tr: 'Babam eve geldiğinde oturma odasında sıcak çay içeriz.' }
        ],
        tip: 'Çoğul dönüşlü zamirler "-selves" ile biter: ourselves, yourselves, themselves; tekiller "-self" ile biter: myself, yourself, himself, herself, itself.'
      },
      extraSummary: {
        topic: 'Meslek–İş Yeri Eşleştirmeleri & Zaman Bağlaçları',
        points: [
          'Professor → university | Dentist → clinic/hospital | Lawyer → courtroom/office | Journalist → newspaper/TV.',
          'Kesin kişisel plan (Present Continuous): "We are visiting our cousins tomorrow."',
          'Sabit tarife / çizelge (Simple Present): "The bus departs at 07:30."',
          'Zaman bağlaçları: before (önce), after (sonra), when (…dığında), while (…iken).'
        ]
      },
      extraFillBlank: [
        { before: 'My mother is', after: 'officer at the city hall. (a / an)', answers: ['an'], explanation: '"officer" ünlü sesle başladığı için "an" alır.' },
        { before: 'The cat cleaned', after: 'on the warm sofa. (it → reflexive)', answers: ['itself'], explanation: 'It → itself.' },
        { before: 'We are', after: '(decorate) our living room this Saturday.', answers: ['decorating'], explanation: 'Yakın gelecekteki kesin plan: are decorating.' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: Ankara treni yarın sabah saat 9’da kalkıyor.', words: ['leaves', 'The train', 'at 9 am', 'to Ankara', 'tomorrow.'], correct: ['The train', 'to Ankara', 'leaves', 'at 9 am', 'tomorrow.'], explanation: 'Sabit tarife: Simple Present (leaves).' },
        { prompt: 'Anlam: Kardeşimle kahvaltıyı kendimiz hazırladık.', words: ['prepared', 'We', 'breakfast', 'by ourselves.', 'the'], correct: ['We', 'prepared', 'the', 'breakfast', 'by ourselves.'], explanation: 'We → by ourselves.' }
      ],
      extraMC: [
        { q: 'My grandparents’ house has two floors. Their bedrooms are ______.', options: ['upstairs', 'lawyer', 'blanket', 'officer'], answer: 0, explanation: 'Upstairs = üst katta.' },
        { q: '______ I go to bed, I always close the curtains and read a book.', options: ['Before', 'After', 'Because', 'Whose'], answer: 0, explanation: 'Yatmadan ÖNCE → Before.' },
        { q: 'Look at our calendar! We ______ dinner with Aunt Leyla tonight at 7 pm.', options: ['are having', 'had', 'has', 'having'], answer: 0, explanation: 'Takvimde kesinleşmiş akşam planı → Present Continuous: are having.' }
      ],
      extraOpenEnded: [
        { prompt: '4. Evindeki en sevdiğin odayı ve içindeki 2 eşyayı İngilizce anlat.', hint: 'furniture, curtain, blanket, desk, upstairs gibi kelimeler kullan.', mustIncludeAny: ['room', 'curtain', 'blanket', 'furniture', 'desk', 'bed', 'upstairs', 'downstairs'], minWords: 6, modelAnswer: 'My favourite room is my bedroom upstairs because it has soft blue curtains and a big desk.', explanation: 'Ev bölümleri ve eşyalarıyla betimleme.' },
        { prompt: '5. Ailenle bu hafta sonu yapacağın kesin bir planı Present Continuous ile yaz.', hint: 'We are ...ing this weekend.', mustIncludeAny: ['am ', 'are ', 'is ', 'ing'], minWords: 5, modelAnswer: 'We are visiting my grandparents in their detached house this Sunday.', explanation: 'Kesin gelecek planları Present Continuous ile ifade edilir.' }
      ],
      extraTimedTest: [
        { q: 'A ______ teaches students and does research at a university.', options: ['professor', 'dentist', 'businessman', 'curtain'], answer: 0, explanation: 'Üniversitede ders veren akademisyen: professor.' },
        { q: 'My cousin lives in a ______ with a lovely flower garden all around it.', options: ['detached house', 'refrigerator', 'curtain', 'journalist'], answer: 0, explanation: 'Bahçeli müstakil ev: detached house.' },
        { q: 'It is chilly tonight. Can you give me an extra ______?', options: ['blanket', 'lawyer', 'officer', 'apartment'], answer: 0, explanation: 'Blanket = battaniye.' },
        { q: 'She packed her suitcase all by ______ before the trip.', options: ['himself', 'herself', 'myself', 'ourselves'], answer: 1, explanation: '"She" → herself.' },
        { q: 'What time ______ the flight to Antalya take off tomorrow?', options: ['is', 'does', 'are', 'do'], answer: 1, explanation: 'Sabit uçuş tarifesi sorusu Simple Present ile kurulur: does ... take off?' },
        { q: 'We bought new wooden ______ for our living room.', options: ['furniture', 'officer', 'dentist', 'upstairs'], answer: 0, explanation: 'Furniture = mobilya (sayılamayan isimdir).' },
        { q: 'Next Friday, my uncle ______ his new office downtown.', options: ['is opening', 'opened', 'opens are', 'open'], answer: 0, explanation: 'Önceden planlanmış açılış → Present Continuous: is opening.' },
        { q: 'The children enjoyed ______ at the family picnic.', options: ['himself', 'herself', 'themselves', 'ourselves'], answer: 2, explanation: '"The children" (they) → themselves.' },
        { q: 'Close the ______, please! The sunlight is very bright.', options: ['curtains', 'dentists', 'blankets', 'professors'], answer: 0, explanation: 'Curtains = perdeler.' },
        { q: '______ my parents arrive home from work, we cook dinner together.', options: ['When', 'Whose', 'Who', 'Where'], answer: 0, explanation: '"Eve geldiklerinde" anlamında zaman bağlacı: When.' }
      ]
    },

    'theme-5': {
      extraSection: {
        title: '4. Giving Directions, Downtown vs. Village & Past Time Expressions',
        body: 'Şehirde yol tarif ederken <strong>Go straight ahead, turn left/right, it is opposite / next to / between...</strong> kalıplarını kullanırız. Geçmişte nerede olduğumuzu anlatırken <em>yesterday, last weekend, two hours ago, in 2024</em> zaman zarflarıyla <strong>was / were</strong> kullanırız.',
        formula: 'I/He/She/It + was/wasn’t  |  You/We/They + were/weren’t  |  next to / opposite / between ... and ...',
        examples: [
          { en: 'Go straight ahead and turn left; the railway station is opposite the park.', tr: 'Dümdüz ilerle ve sola dön; tren istasyonu parkın karşısındadır.' },
          { en: 'Downtown is noisier and more crowded than a village, so I prefer peaceful parks.', tr: 'Şehir merkezi köyden daha gürültülü ve kalabalıktır, bu yüzden sakin parkları tercih ederim.' },
          { en: 'Were you at the street festival two days ago? — Yes, it was fantastic!', tr: 'İki gün önce sokak festivalinde miydin? — Evet, harikaydı!' }
        ],
        tip: '"between" her zaman iki yerle kullanılır ("between the bank and the post office"); tek yerin yanında demek için "next to" kullanılır.'
      },
      extraSummary: {
        topic: 'Yol Tarifi, Ulaşım Edatları & Downtown vs. Village',
        points: [
          'Yer edatları: next to (yanında), opposite (karşısında), between ... and ... (arasında), in front of (önünde), behind (arkasında).',
          'Ulaşım: by bus, by tram, by underground, by train — İSTİSNA: on foot (yürüyerek).',
          'Downtown sıfatları: crowded, busy, noisy, high skyscrapers, traffic jam.',
          'Village sıfatları: peaceful, quiet, green, clean air, less traffic.'
        ]
      },
      extraFillBlank: [
        { before: 'There', after: '(be) hundreds of cheerful people at the city festival last night.', answers: ['were'], explanation: '"hundreds of people" çoğul + "last night" geçmiş → were.' },
        { before: 'My brother hates', after: '(wait) in a long traffic jam.', answers: ['waiting'], explanation: '"hate" fiilinden sonra V-ing (gerund) gelir: waiting.' },
        { before: 'We usually travel across the city', after: 'underground. (by / on / in)', answers: ['by'], explanation: 'Ulaşım araçlarıyla "by" kullanılır: by underground.' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: Dün akşam şehir merkezinde büyük bir konser vardı.', words: ['a big concert', 'There', 'downtown', 'was', 'last night.'], correct: ['There', 'was', 'a big concert', 'downtown', 'last night.'], explanation: 'Tekil geçmiş var oluş: There was + isim + yer + zaman.' },
        { prompt: 'Anlam: Bu hafta sonu köyü ziyaret etmek istiyoruz.', words: ['to visit', 'We', 'the village', 'want', 'this weekend.'], correct: ['We', 'want', 'to visit', 'the village', 'this weekend.'], explanation: 'want + to + V1 (infinitive).' }
      ],
      extraMC: [
        { q: 'The metro train arrived at ______ 2 right on time.', options: ['platform', 'audience', 'lorry', 'festival'], answer: 0, explanation: 'Metro/tren peronu: platform.' },
        { q: 'She plans ______ a traditional dance at the neighbourhood festival.', options: ['performing', 'to perform', 'perform', 'performed'], answer: 1, explanation: '"plan" fiilinden sonra "to + V1" (infinitive) gelir: to perform.' },
        { q: 'There weren’t many lorries on the village road, ______?', options: ['were there', 'weren’t there', 'was there', 'are there'], answer: 0, explanation: 'Olumsuz "weren’t there" → olumlu Question Tag: were there?' }
      ],
      extraOpenEnded: [
        { prompt: '4. Şehir merkezi (downtown) ile köy (village) yaşamını 1 Comparative cümleyle karşılaştır.', hint: 'crowded, peaceful, quieter, busier kelimelerinden birini kullan.', mustIncludeAny: ['than', 'downtown', 'village', 'peaceful', 'crowded'], minWords: 6, modelAnswer: 'A village is more peaceful and quieter than downtown.', explanation: 'Karşılaştırma sıfatlarıyla şehir ve köy yaşamı kıyaslanır.' },
        { prompt: '5. Geçen hafta sonu nerede olduğunu "was / were" kullanarak yaz.', hint: 'I was at ... / We were in ... last weekend.', mustIncludeAny: ['was', 'were'], minWords: 5, modelAnswer: 'My family and I were at the peaceful seaside park last Sunday.', explanation: 'Geçmişte bulunulan yer was/were ile anlatılır.' }
      ],
      extraTimedTest: [
        { q: 'My friends and I ______ at the book fair downtown last Saturday.', options: ['was', 'were', 'are', 'is'], answer: 1, explanation: '"My friends and I" (we) + "last Saturday" → were.' },
        { q: 'The park ______ very quiet yesterday morning because it rained.', options: ['was', 'were', 'did', 'is'], answer: 0, explanation: '"The park" tekil + "yesterday" → was.' },
        { q: 'We love ______ to live music with a friendly audience.', options: ['listen', 'to listening', 'listening', 'listened'], answer: 2, explanation: '"love" fiilinden sonra V-ing (gerund) gelir: listening.' },
        { q: 'Don’t ______! The next tram comes in three minutes.', options: ['rush', 'perform', 'platform', 'railway'], answer: 0, explanation: 'Rush = acele etmek / telaşlanmak.' },
        { q: 'The cinema is ______ the post office; you just cross the street.', options: ['opposite', 'between', 'under', 'by'], answer: 0, explanation: 'Caddenin tam karşısında: opposite.' },
        { q: 'A big heavy vehicle that transports boxes on highways is a ______.', options: ['lorry', 'tram', 'bicycle', 'audience'], answer: 0, explanation: 'Lorry = kamyon.' },
        { q: 'I hope ______ the historic railway museum next month.', options: ['visiting', 'to visit', 'visit', 'visited'], answer: 1, explanation: '"hope" fiilinden sonra "to + V1" gelir: hope to visit.' },
        { q: 'Morning ______ hour downtown is always super busy.', options: ['rush', 'peaceful', 'quiet', 'festival'], answer: 0, explanation: 'Rush hour = trafiğin en yoğun olduğu iş/okul gidiş-dönüş saati.' },
        { q: 'The street theatre wasn’t boring at all, ______?', options: ['was it', 'wasn’t it', 'were they', 'did it'], answer: 0, explanation: 'Olumsuz "wasn’t" → olumlu Question Tag: was it?' },
        { q: 'Taking ______ reduces traffic jams and keeps the city air cleaner.', options: ['public transport', 'lorry', 'audience', 'rush'], answer: 0, explanation: 'Public transport = toplu taşıma.' }
      ]
    },

    'theme-6': {
      extraSection: {
        title: '4. Spelling Rules of Regular Past Verbs (-ed) & Ordering Food Politely',
        body: 'Düzenli fiillere geçmiş zaman eki <strong>-ed</strong> eklerken şu kurallara dikkat ederiz: sonu <em>-e</em> ile bitenlere sadece <strong>-d</strong> (taste → tasted), <em>ünsüz + y</em> bitenlere <strong>-ied</strong> (try → tried, study → studied), kısa ünlü + tek ünsüzde son harf çiftleşir (stop → stopped). Restoranda sipariş verirken <strong>Would you like...? / I’d like...</strong> kalıplarını kullanırız.',
        formula: 'V + -ed / -d / -ied  |  didn’t + V1  |  Did + özne + V1?  |  I’d like ... please.',
        examples: [
          { en: 'Waiter: "Would you like an appetizer before your main course?" — "Yes, I’d like tomato soup, please."', tr: 'Garson: "Ana yemeğinizden önce başlangıç ister misiniz?" — "Evet, domates çorbası isterim lütfen."' },
          { en: 'We explored the historic bazaar and tasted homemade pastries everywhere.', tr: 'Tarihi çarşıyı keşfettik ve her yerde ev yapımı hamur işleri tattık.' },
          { en: 'Did she enjoy the spicy Mexican tacos? — No, she preferred the crunchy salad.', tr: 'Acılı Meksika takosunu sevdi mi? — Hayır, çıtır salatayı tercih etti.' }
        ],
        tip: 'Olumsuz ve soru cümlelerinde "did / didn’t" geçmiş zamanı zaten taşıdığı için ana fiile ASLA -ed eklenmez ("Did you cook?", "I didn’t cook").'
      },
      extraSummary: {
        topic: 'Restoran İfadeleri & Düzenli Fiil -ed Kuralları',
        points: [
          'Fiil sonu -e → +d (bake → baked, taste → tasted) | ünsüz + y → -ied (try → tried, carry → carried).',
          'Belgisiz yer zamirleri: everywhere (her yer), somewhere (bir yer), anywhere (herhangi bir yer — soru/olumsuz), nowhere (hiçbir yer).',
          'Yemek sırası: appetizer (başlangıç) → main course (ana yemek) → dessert (tatlı).',
          'Ülke–Milliyet örnekleri: Italy/Italian, Spain/Spanish, Japan/Japanese, France/French, Egypt/Egyptian, Türkiye/Turkish.'
        ]
      },
      extraFillBlank: [
        { before: 'My grandmother', after: '(bake) delicious homemade bread yesterday.', answers: ['baked'], explanation: 'Bake → baked (sonu -e ile biter, sadece -d alır).' },
        { before: 'Did you find that spice', after: 'in the market? (anywhere / nowhere)', answers: ['anywhere'], explanation: 'Soru cümlelerinde "herhangi bir yerde" anlamında "anywhere" kullanılır.' },
        { before: 'People in Spain are', after: 'and speak Spanish.', answers: ['Spanish'], explanation: 'Spain → Spanish.' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: Dün akşam Japon restoranında suşi denemedik.', words: ['try', 'We', 'sushi', 'didn’t', 'last night.'], correct: ['We', 'didn’t', 'try', 'sushi', 'last night.'], explanation: 'Olumsuz geçmiş zaman: Özne + didn’t + V1 + nesne + zaman.' },
        { prompt: 'Anlam: Bu tarifin malzemeleri çok tazedir.', words: ['of this recipe', 'The ingredients', 'very fresh.', 'are'], correct: ['The ingredients', 'of this recipe', 'are', 'very fresh.'], explanation: 'Özne + are + sıfat.' }
      ],
      extraMC: [
        { q: 'People in Egypt are ______ and their capital city is Cairo.', options: ['Egyptish', 'Egyptian', 'Egyptese', 'French'], answer: 1, explanation: 'Egypt → Egyptian.' },
        { q: 'This homemade soup has herbs and spices; it is super ______!', options: ['flavourful', 'crowded', 'rude', 'blizzard'], answer: 0, explanation: 'Flavourful = lezzetli, aromalı.' },
        { q: 'They didn’t travel abroad last summer, ______?', options: ['did they', 'didn’t they', 'were they', 'do they'], answer: 0, explanation: 'Olumsuz "didn’t" → olumlu Question Tag: did they?' }
      ],
      extraOpenEnded: [
        { prompt: '4. Geçen hafta yediğin veya pişirdiğin bir yemeği Simple Past (-ed) ile anlat.', hint: 'cooked, tasted, tried, baked, liked fiillerinden birini kullan.', mustIncludeAny: ['cooked', 'tasted', 'tried', 'baked', 'liked', 'enjoyed'], minWords: 5, modelAnswer: 'Last weekend, I baked a crunchy apple pie with my mother and we loved it.', explanation: 'Düzenli fiillerle geçmiş zaman anlatımı.' },
        { prompt: '5. Ziyaret etmek istediğin bir ülkeyi, milliyetini ve mutfağını tanıtan 1 cümle yaz.', hint: 'Örn: I want to visit Italy and taste Italian cuisine.', mustIncludeAny: ['cuisine', 'food', 'country', 'capital', 'visit'], minWords: 6, modelAnswer: 'I want to visit Japan and taste traditional Japanese cuisine in Tokyo.', explanation: 'Ülke, milliyet ve mutfak kültürü kelimeleriyle cümle kurma.' }
      ],
      extraTimedTest: [
        { q: 'Rome is the ______ of Italy, and people there speak ______.', options: ['capital / Italian', 'cuisine / Italy', 'recipe / Italic', 'heritage / French'], answer: 0, explanation: 'İtalya’nın başkenti Roma, dili İtalyanca (Italian).' },
        { q: 'We ______ many historic mosques and museums in İstanbul last spring.', options: ['visit', 'visited', 'visiting', 'visits'], answer: 1, explanation: '"Last spring" geçmiş zaman → visited.' },
        { q: 'A: "Did your sister ______ the traditional recipe?" — B: "Yes, she did!"', options: ['followed', 'follows', 'follow', 'following'], answer: 2, explanation: '"Did" sonrasında fiil yalın (V1) olur: follow.' },
        { q: 'Fresh toasted bread and potato chips are usually very ______.', options: ['crunchy', 'sour', 'peaceful', 'tidy'], answer: 0, explanation: 'Crunchy = çıtır.' },
        { q: 'I want to travel ______ warm and sunny next winter.', options: ['somewhere', 'nowhere', 'anything', 'nobody'], answer: 0, explanation: 'Olumlu cümlede "bir yere" → somewhere.' },
        { q: 'There was ______ to sit because the street food festival was full!', options: ['nowhere', 'everywhere', 'somewhere', 'anyone'], answer: 0, explanation: 'Oturacak "hiçbir yer" yoktu → nowhere.' },
        { q: 'My aunt shared her secret baklava ______ with me.', options: ['recipe', 'platform', 'headmaster', 'drought'], answer: 0, explanation: 'Recipe = yemek tarifi.' },
        { q: 'They didn’t ______ the sour lemon sauce.', options: ['enjoyed', 'enjoy', 'enjoys', 'enjoying'], answer: 1, explanation: '"didn’t" + V1: didn’t enjoy.' },
        { q: 'Visiting Cappadocia in a hot-air balloon was an unforgettable ______.', options: ['experience', 'ingredient', 'appetizer', 'lorry'], answer: 0, explanation: 'Experience = deneyim, tecrübe.' },
        { q: 'Turkish ______ is famous all around the world for its rich flavours.', options: ['cuisine', 'platform', 'tournament', 'blizzard'], answer: 0, explanation: 'Cuisine = mutfak kültürü.' }
      ]
    },

    'theme-7': {
      extraSection: {
        title: '4. Essential Irregular Verbs Table & Giving Eco-Friendly Advice (should / must)',
        body: '6. sınıfta en sık karşılaşılan düzensiz fiiller (Irregular Verbs) geçmiş zamanda tamamen farklı biçimlere dönüşür. Ayrıca çevre koruma önerilerinde <strong>should / shouldn’t</strong> (tavsiye) ve <strong>must / mustn’t</strong> (zorunluluk/yasak) arasındaki farkı bilmek önemlidir.',
        formula: 'go→went | see→saw | take→took | swim→swam | make→made | eat→ate | drink→drank | find→found | give→gave | write→wrote',
        examples: [
          { en: 'We went camping in Kazdağları, swam in the clear stream, and took amazing photos.', tr: 'Kazdağları’nda kampa gittik, berrak derede yüzdük ve harika fotoğraflar çektik.' },
          { en: 'We mustn’t pollute rivers, and we should use reusable water bottles.', tr: 'Nehirleri kesinlikle kirletmemeliyiz ve tekrar kullanılabilir su şişeleri kullanmalıyız.' },
          { en: 'She found a little rubbish on the trail and put it in the recycling bin.', tr: 'Patikada biraz çöp buldu ve geri dönüşüm kutusuna attı.' }
        ],
        tip: 'Unutma: "didn’t" ve "Did" cümlede varsa düzensiz fiil de 1. hâline döner! ("I went" → "I didn’t go", "Did you go?").'
      },
      extraSummary: {
        topic: 'Düzensiz Fiiller (V1 → V2) & Çevre Kuralları',
        points: [
          'Sık kullanılan düzensizler: go→went, see→saw, take→took, swim→swam, eat→ate, make→made, buy→bought, bring→brought, ride→rode.',
          'must (zorunlu) vs. mustn’t (kesin yasak) vs. have to (dış kural) vs. don’t have to (gerek yok, serbest).',
          'Miktar ifadeleri: too much (gereğinden fazla — sayılamaz), less (daha az), a little (biraz), most (çoğu).',
          'Doğa sporları: go camping, go rafting, go sailing, go cycling, go hiking.'
        ]
      },
      extraFillBlank: [
        { before: 'Last summer, we', after: '(swim) in the clean blue bay.', answers: ['swam'], explanation: 'Swim → swam (düzensiz fiil).' },
        { before: 'You', after: 'drop rubbish in the national park! (must / mustn’t)', answers: ['mustn\'t', 'mustn’t', 'must not'], explanation: 'Milli parkta çöp atmak yasaktır → mustn’t.' },
        { before: 'We only have a', after: 'clean water left, so let’s save it! (little / few)', answers: ['little'], explanation: '"water" sayılamaz olduğu için "a little" kullanılır.' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: Geçen hafta sonu orman patikasında bisiklet sürdük.', words: ['our bikes', 'We', 'on the forest trail', 'rode', 'last weekend.'], correct: ['We', 'rode', 'our bikes', 'on the forest trail', 'last weekend.'], explanation: 'ride → rode (düzensiz geçmiş zaman).' },
        { prompt: 'Anlam: Gezegenimizi korumak için enerji tasarrufu yapmalıyız.', words: ['save energy', 'We', 'our planet.', 'must', 'to protect'], correct: ['We', 'must', 'save energy', 'to protect', 'our planet.'], explanation: 'must + V1 + amaç (to protect).' }
      ],
      extraMC: [
        { q: 'Last month, our class ______ reusable bags for the recycling campaign.', options: ['make', 'maked', 'made', 'making'], answer: 2, explanation: 'Make → made (düzensiz).' },
        { q: '______ people agree that we need to protect endangered animals.', options: ['Most', 'A little', 'Too much', 'Less'], answer: 0, explanation: 'Çoğul "people" ile "Most people" (Çoğu insan) kullanılır.' },
        { q: 'She didn’t ______ any plastic bottles on the beach because volunteers cleaned it.', options: ['found', 'find', 'finds', 'finding'], answer: 1, explanation: '"didn’t" + V1: didn’t find.' }
      ],
      extraOpenEnded: [
        { prompt: '4. Doğayı korumak için 1 "must" ve 1 "mustn’t" kuralı yaz.', hint: 'Örn: We must recycle paper. We mustn’t cut down trees.', mustIncludeAny: ['must', 'mustn'], minWords: 6, modelAnswer: 'We must recycle plastic and glass, and we mustn’t throw rubbish into rivers.', explanation: 'Zorunluluk (must) ve yasak (mustn’t) kuralları.' },
        { prompt: '5. Geçmişte yaptığın bir doğa gezisini en az 2 düzensiz fiil (went, saw, swam, took, ate...) ile anlat.', hint: 'Last summer, we went to ... and saw ...', mustIncludeAny: ['went', 'saw', 'took', 'swam', 'ate', 'rode', 'made', 'found'], minWords: 6, modelAnswer: 'Last weekend, we went to the lake, took lovely photos, and saw wild ducks.', explanation: 'Düzensiz fiillerle geçmiş doğa deneyimi.' }
      ],
      extraTimedTest: [
        { q: 'My cousins ______ to Abant Lake and ______ lots of nature photos.', options: ['went / took', 'goed / taked', 'go / take', 'going / taking'], answer: 0, explanation: 'Go → went, take → took (düzensiz fiiller).' },
        { q: 'Did you ______ in the sea during your camping holiday?', options: ['swam', 'swim', 'swims', 'swimming'], answer: 1, explanation: '"Did" sorusunda fiil 1. hâlde kalır: swim.' },
        { q: 'Deforestation can ______ the habitats of many wild animals.', options: ['destroy', 'recycle', 'save', 'protect'], answer: 0, explanation: 'Destroy = yok etmek / tahrip etmek.' },
        { q: 'We ______ waste water when we brush our teeth; turn off the tap!', options: ['must', 'mustn’t', 'have to', 'didn’t'], answer: 1, explanation: 'Su israfı yapmamalıyız → mustn’t.' },
        { q: 'Tomorrow is Sunday, so students ______ wear their school uniforms.', options: ['mustn’t', 'don’t have to', 'must', 'has to'], answer: 1, explanation: 'Pazar günü üniforma giymeye gerek yok → don’t have to.' },
        { q: 'There is ______ plastic waste in the oceans today.', options: ['too much', 'many', 'few', 'a'], answer: 0, explanation: '"plastic waste" sayılamaz olduğu için "too much" kullanılır.' },
        { q: 'Moving across the lake using the wind on a boat is called ______.', options: ['sailing', 'cycling', 'campaign', 'smoke'], answer: 0, explanation: 'Sailing = yelken sporu.' },
        { q: 'Our school organized an ______ campaign to collect old batteries.', options: ['eco-friendly', 'sour', 'crowded', 'rude'], answer: 0, explanation: 'Eco-friendly = çevre dostu.' },
        { q: 'He didn’t see any smoke near the campsite, ______?', options: ['did he', 'didn’t he', 'was he', 'does he'], answer: 0, explanation: 'Olumsuz "didn’t" → olumlu Question Tag: did he?' },
        { q: 'Using public transport helps ______ air pollution in big cities.', options: ['prevent', 'destroy', 'drop', 'burn'], answer: 0, explanation: 'Prevent = önlemek.' }
      ]
    },

    'theme-8': {
      extraSection: {
        title: '4. Comparing "be going to" vs. "will" & Solar System Facts',
        body: 'İngilizcede gelecek zaman seçerken niyetimize bakarız: <strong>be going to</strong> önceden alınmış kararlar ve <em>gözle görülen kanıtlı</em> tahminler içindir. <strong>will / won’t</strong> ise <em>I think, I hope, I believe, probably, maybe</em> gibi ifadelerle yapılan kişisel tahminler ve konuşma anındaki kararlar içindir.',
        formula: 'Kanıt / Plan → am/is/are going to + V1  |  I think / hope / probably → will / won’t + V1',
        examples: [
          { en: 'Mercury is the closest planet to the Sun, and Neptune is the farthest.', tr: 'Merkür Güneş’e en yakın gezegendir ve Neptün en uzak olandır.' },
          { en: 'Look at the temperature dropping below zero! There is going to be a blizzard.', tr: 'Sıfırın altına düşen sıcaklığa bak! Kar fırtınası (tipi) olacak.' },
          { en: 'I believe experts will discover more water sources on other planets.', tr: 'Uzmanların diğer gezegenlerde daha fazla su kaynağı keşfedeceğine inanıyorum.' }
        ],
        tip: 'Gezegen sırası kodlaması: My Very Educated Mother Just Served Us Noodles (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune)!'
      },
      extraSummary: {
        topic: 'Gezegen Sırası & "will" vs. "be going to" Farkı',
        points: [
          '8 Gezegen: Mercury, Venus, Earth, Mars, Jupiter (en büyük), Saturn (halkalı), Uranus, Neptune (en uzak).',
          'be going to: kesin plan ("We bought tickets, we are going to visit...") & görünen kanıt ("Look at the dark clouds!").',
          'will / won’t: kişisel tahmin ("I think / hope / believe / probably"), uzak gelecek (in 2050) ve anlık karar.',
          'Aşırı hava olayları: drought (kuraklık), flood (sel), hurricane (kasırga), blizzard (tipi/kar fırtınası).'
        ]
      },
      extraFillBlank: [
        { before: 'I hope scientists', after: '(invent) clean flying buses in the future.', answers: ['will invent'], explanation: '"I hope" + gelecek umudu → will invent.' },
        { before: 'Watch out! That robot is carrying too many boxes; it is', after: 'drop them!', answers: ['going to'], explanation: 'Gözle görülen anlık kanıt → is going to drop.' },
        { before: 'The red planet next to Earth is called', after: '.', answers: ['Mars'], explanation: 'Kızıl Gezegen = Mars.' }
      ],
      extraDragDrop: [
        { prompt: 'Anlam: Bence insanlar 2050’de güneş enerjisi kullanacak.', words: ['will use', 'I think', 'solar energy', 'people', 'in 2050.'], correct: ['I think', 'people', 'will use', 'solar energy', 'in 2050.'], explanation: 'I think + özne + will + V1 + nesne + zaman.' },
        { prompt: 'Anlam: Yarın akşam teleskopla yıldızları izleyeceğiz.', words: ['going to', 'We', 'the stars', 'are', 'watch', 'tomorrow night.'], correct: ['We', 'are', 'going to', 'watch', 'the stars', 'tomorrow night.'], explanation: 'Planlı gelecek: We are going to watch...' }
      ],
      extraMC: [
        { q: 'A huge rotating storm with extremely strong winds over oceans is a ______.', options: ['hurricane', 'drought', 'planet', 'source'], answer: 0, explanation: 'Hurricane = kasırga.' },
        { q: 'Experts say the world’s ______ will grow in the next thirty years.', options: ['population', 'blizzard', 'wallet', 'curtain'], answer: 0, explanation: 'Population = nüfus.' },
        { q: 'She won’t forget her telescope for the astronomy night, ______?', options: ['will she', 'won’t she', 'is she', 'does she'], answer: 0, explanation: 'Olumsuz "won’t" → olumlu Question Tag: will she?' }
      ],
      extraOpenEnded: [
        { prompt: '4. 2050 yılında dünyamızın nasıl olacağına dair "will / won’t" ile 2 tahmin yaz.', hint: 'I think people will ... and they won’t ...', mustIncludeAny: ['will', 'won\'t', 'won’t'], minWords: 7, modelAnswer: 'I think cities will use solar energy and people won’t pollute the atmosphere.', explanation: 'Uzak gelecek tahminleri will / won’t ile yapılır.' },
        { prompt: '5. Önümüzdeki hafta veya yaz tatili için kesin bir planını "be going to" ile yaz.', hint: 'I am going to ... / We are going to ...', mustIncludeAny: ['going to'], minWords: 6, modelAnswer: 'Next summer, my family and I are going to visit a science and space museum.', explanation: 'Kesin gelecek planı am/is/are going to + V1 ile anlatılır.' }
      ],
      extraTimedTest: [
        { q: '______ is the closest planet to the Sun.', options: ['Mercury', 'Jupiter', 'Neptune', 'Saturn'], answer: 0, explanation: 'Güneş’e en yakın gezegen Merkür’dür (Mercury).' },
        { q: 'After three days of heavy rain, the river overflowed and caused a ______.', options: ['flood', 'drought', 'blizzard', 'planet'], answer: 0, explanation: 'Aşırı yağmur sonrası su baskını: flood (sel).' },
        { q: 'My sister has already packed her bag; she ______ join the space camp tomorrow.', options: ['is going to', 'will', 'was', 'did'], answer: 0, explanation: 'Çantasını hazırlamış (önceden karar/kanıt) → is going to.' },
        { q: 'I believe artificial intelligence ______ help doctors cure many illnesses.', options: ['will', 'is going', 'did', 'were'], answer: 0, explanation: '"I believe" + kişisel tahmin → will + V1.' },
        { q: 'Earth’s ______ protects living things from harmful sun rays.', options: ['atmosphere', 'drought', 'lorry', 'recipe'], answer: 0, explanation: 'Atmosphere = atmosfer.' },
        { q: 'Astronomers use powerful telescopes to study the distant ______.', options: ['universe', 'appetizer', 'platform', 'blanket'], answer: 0, explanation: 'Universe = evren.' },
        { q: 'Scientific ______ helps us build cleaner and smarter cities.', options: ['development', 'blizzard', 'rubbish', 'traffic'], answer: 0, explanation: 'Development = gelişim / ilerleme.' },
        { q: 'We are going to build a Solar System model for science class, ______?', options: ['aren’t we', 'are we', 'won’t we', 'don’t we'], answer: 0, explanation: 'Olumlu "We are going to..." → olumsuz Question Tag: aren’t we?' },
        { q: 'An ______ in climate science visited our school to talk about renewable energy.', options: ['expert', 'hurricane', 'flood', 'drought'], answer: 0, explanation: 'Expert = uzman.' },
        { q: 'Reading science books expands our ______ about space and nature.', options: ['knowledge', 'pollution', 'lorry', 'curtain'], answer: 0, explanation: 'Knowledge = bilgi.' }
      ]
    }
  };

  function applyThemeEnrichment() {
    const themes = global.ENG_THEMES;
    if (!Array.isArray(themes)) return;

    themes.forEach(function (t) {
      const ex = THEME_EXTRAS[t.id];
      if (!ex || t._enriched) return;
      t._enriched = true;

      if (ex.extraSection && t.lesson && Array.isArray(t.lesson.sections)) {
        t.lesson.sections.push(ex.extraSection);
      }
      if (ex.extraSummary && Array.isArray(t.summaries)) {
        t.summaries.push(ex.extraSummary);
      }
      if (ex.extraFillBlank && t.activities && t.activities.fillBlank && Array.isArray(t.activities.fillBlank.items)) {
        t.activities.fillBlank.items = t.activities.fillBlank.items.concat(ex.extraFillBlank);
      }
      if (ex.extraDragDrop && t.activities && t.activities.dragDrop && Array.isArray(t.activities.dragDrop.puzzles)) {
        t.activities.dragDrop.puzzles = t.activities.dragDrop.puzzles.concat(ex.extraDragDrop);
      }
      if (ex.extraMC && t.activities && t.activities.multipleChoice && Array.isArray(t.activities.multipleChoice.items)) {
        t.activities.multipleChoice.items = t.activities.multipleChoice.items.concat(ex.extraMC);
      }
      if (ex.extraOpenEnded && t.activities && t.activities.openEnded && Array.isArray(t.activities.openEnded.items)) {
        t.activities.openEnded.items = t.activities.openEnded.items.concat(ex.extraOpenEnded);
      }
      if (ex.extraTimedTest && Array.isArray(t.timedTest)) {
        t.timedTest = t.timedTest.concat(ex.extraTimedTest);
      }
    });
  }

  applyThemeEnrichment();
})(window);
