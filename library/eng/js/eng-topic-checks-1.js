/**
 * ASIES İngilizce — Konu Bazlı "Konuyu Öğrendim mi?" Soruları (Bölüm 1: Theme 1–4)
 * Her ünitede öğrenilen 4 konu × 10 soru = 40 soru/ünite (160 soru)
 */
(function (global) {
  'use strict';

  const TOPIC_CHECKS_PART1 = {
    'theme-1': [
      {
        id: 't1_top1',
        shortTitle: 'Geniş Zaman & Sıklık Zarfları',
        icon: '⏰',
        questions: [
          { q: 'My sister ______ her English vocabulary notebook every evening.', options: ['review', 'reviews', 'reviewing', 'are review'], answer: 1, explanation: '"My sister" (she) öznesiyle geniş zamanda fiil -s alır: reviews.' },
          { q: '______ your classmates walk to school together in the mornings?', options: ['Does', 'Is', 'Do', 'Are'], answer: 2, explanation: '"Your classmates" çoğul (they) olduğu için soru "Do" ile başlar.' },
          { q: 'Efe is very punctual; he is ______ late for morning assembly.', options: ['always', 'usually', 'never', 'often'], answer: 2, explanation: 'Dakik (punctual) olduğu için törene "asla" (never) geç kalmaz.' },
          { q: 'Our teacher ______ us check our homework before the bell rings.', options: ['always helps', 'helps always', 'always help', 'helping always'], answer: 0, explanation: 'Sıklık zarfı (always) normal fiilden (helps) önce gelir.' },
          { q: 'Does Deniz ______ the school library on Wednesdays?', options: ['visits', 'visiting', 'visit', 'visited'], answer: 2, explanation: '"Does" sorusunda ana fiil yalın (V1) kalır: visit.' },
          { q: 'I ______ forget my ruler because I pack my bag every night.', options: ['always', 'rarely', 'usually', 'often'], answer: 1, explanation: 'Her gece çantasını hazırladığı için cetvelini nadiren (rarely) unutur.' },
          { q: 'The headmaster ______ a motivating speech every Monday morning.', options: ['give', 'gives', 'giving', 'are giving'], answer: 1, explanation: 'Tekil özne ("The headmaster") → gives.' },
          { q: 'We ______ wear casual clothes on uniform days.', options: ['doesn\'t', 'aren\'t', 'don\'t', 'isn\'t'], answer: 2, explanation: '"We" öznesiyle geniş zaman olumsuz: don\'t + V1.' },
          { q: 'Which sentence has the CORRECT word order?', options: ['She is happy always at school.', 'She always is happy at school.', 'She is always happy at school.', 'Always she is happy at school.'], answer: 2, explanation: 'Sıklık zarfı "am/is/are" fiilinden SONRA gelir: She is always happy.' },
          { q: 'How often ______ the science club meet during the term?', options: ['do', 'does', 'is', 'are'], answer: 1, explanation: '"The science club" tekil (it) olduğu için "does" kullanılır.' }
        ]
      },
      {
        id: 't1_top2',
        shortTitle: 'Articles (a/an/the) & Emir Cümleleri',
        icon: '📏',
        questions: [
          { q: 'There is ______ orange highlighter and ______ notebook on my desk.', options: ['a / a', 'an / a', 'the / an', 'a / an'], answer: 1, explanation: '"orange" ünlü sesle başlar (an), "notebook" ünsüz sesle başlar (a).' },
          { q: 'Please close ______ classroom window; the wind is very strong today.', options: ['a', 'an', 'the', 'any'], answer: 2, explanation: 'Herkesin bildiği belirli sınıf penceresi için "the" kullanılır.' },
          { q: '______ run in the school corridor! You might fall down.', options: ['Not', 'Doesn\'t', 'Don\'t', 'Isn\'t'], answer: 2, explanation: 'Olumsuz emir (yasaklama): Don\'t + V1.' },
          { q: 'We have ______ hour before the afternoon art workshop begins.', options: ['a', 'an', 'the', 'two'], answer: 1, explanation: '"hour" kelimesinde "h" okunmadığı için ünlü sesle başlar: an hour.' },
          { q: '______ your hand politely before you speak in class.', options: ['Raising', 'Raises', 'Raise', 'To raise'], answer: 2, explanation: 'Olumlu emir cümlesi yalın fiille başlar: Raise.' },
          { q: 'My older brother studies robotics at ______ university in Ankara.', options: ['a', 'an', 'the', 'two'], answer: 0, explanation: '"university" /yu:/ ünsüz sesiyle başladığı için "a" alır.' },
          { q: '______ tidy up your desk after the painting activity, please.', options: ['Always', 'Doesn\'t', 'Is', 'Are'], answer: 0, explanation: 'Emir cümlesinin başına "Always" gelebilir: Always tidy up!' },
          { q: 'I borrowed ______ interesting encyclopedia from ______ school library.', options: ['a / a', 'an / the', 'the / an', 'an / an'], answer: 1, explanation: 'interesting → an; belirli okul kütüphanesi → the.' },
          { q: '______ shout in the reading corner; your friends are studying.', options: ['Don\'t', 'No', 'Not', 'Aren\'t'], answer: 0, explanation: 'Olumsuz emir cümlesi: Don\'t shout!' },
          { q: 'Look at ______ smartboard and copy the example sentences neatly.', options: ['a', 'an', 'the', 'some'], answer: 2, explanation: 'Sınıftaki belirli akıllı tahta: the smartboard.' }
        ]
      },
      {
        id: 't1_top3',
        shortTitle: 'Özne/Nesne Zamirleri & Wh- Soruları',
        icon: '💬',
        questions: [
          { q: 'Can you pass ______ that English dictionary, please?', options: ['I', 'my', 'me', 'mine'], answer: 2, explanation: 'Fiilden sonra nesne zamiri gelir: I → me.' },
          { q: 'Our teachers work hard, so we always listen to ______ carefully.', options: ['they', 'their', 'them', 'theirs'], answer: 2, explanation: '"to" edatından sonra nesne zamiri: they → them.' },
          { q: 'A: "______ is the class president this year?" — B: "Zeynep is."', options: ['Who', 'Where', 'When', 'What time'], answer: 0, explanation: 'Kişi sorarken "Who" (Kim) kullanılır.' },
          { q: 'A: "______ do you put your art supplies?" — B: "In the blue locker."', options: ['When', 'Who', 'Where', 'Why'], answer: 2, explanation: 'Yer sorarken "Where" (Nerede) kullanılır.' },
          { q: 'Kerem is my lab partner. I always share my notes with ______.', options: ['he', 'him', 'his', 'she'], answer: 1, explanation: '"with" edatından sonra nesne zamiri: he → him.' },
          { q: 'A: "______ does the first lesson start?" — B: "At half past eight."', options: ['What time', 'Who', 'Whose', 'Where'], answer: 0, explanation: 'Saat sorusu: What time.' },
          { q: 'Selin forgot her ruler, so I lent ______ my spare one.', options: ['she', 'her', 'hers', 'him'], answer: 1, explanation: '"lent" fiilinden sonra nesne zamiri: she → her.' },
          { q: 'A: "______ do you like the robotics club?" — B: "Because we build cool projects!"', options: ['Where', 'Why', 'When', 'Who'], answer: 1, explanation: '"Because" ile verilen sebep yanıtının sorusu "Why"dır.' },
          { q: 'We are preparing a poster. Would you like to join ______?', options: ['we', 'our', 'us', 'ours'], answer: 2, explanation: '"join" fiilinden sonra nesne zamiri: we → us.' },
          { q: 'This textbook is very clear. I read ______ every afternoon.', options: ['him', 'her', 'it', 'them'], answer: 2, explanation: 'Tekil cansız nesne ("textbook") için nesne zamiri: it.' }
        ]
      },
      {
        id: 't1_top4',
        shortTitle: 'Okul Kulüpleri, Nazik İzinler & Tarihler',
        icon: '🇹🇷',
        questions: [
          { q: 'Student: "______ I open the window, teacher? It is warm inside."', options: ['May', 'Does', 'Are', 'Am'], answer: 0, explanation: 'Nazik izin isteme kalıbı: May I + V1?' },
          { q: 'We celebrate National Sovereignty and Children\'s Day ______ 23 April.', options: ['in', 'on', 'at', 'by'], answer: 1, explanation: 'Gün + ay içeren tam tarihlerde "on" kullanılır: on 23 April.' },
          { q: '______ practise the dialogue together before the presentation!', options: ['Let\'s', 'Does', 'Are', 'Is'], answer: 0, explanation: 'Birlikte yapma önerisi: Let\'s + V1.' },
          { q: 'Schools in Türkiye usually open ______ September.', options: ['on', 'at', 'in', 'under'], answer: 2, explanation: 'Tek başına ay adlarıyla "in" kullanılır: in September.' },
          { q: 'The flag ceremony starts ______ 08:20 sharp in the schoolyard.', options: ['in', 'on', 'at', 'to'], answer: 2, explanation: 'Kesin saatlerden önce "at" kullanılır: at 08:20.' },
          { q: 'A student who helps organize school events without pay is a ______.', options: ['volunteer', 'blanket', 'drought', 'recipe'], answer: 0, explanation: 'Volunteer = gönüllü.' },
          { q: 'Which national day do we celebrate on 29 October?', options: ['Youth and Sports Day', 'Republic Day', 'Victory Day', 'Children\'s Day'], answer: 1, explanation: '29 Ekim = Cumhuriyet Bayramı (Republic Day).' },
          { q: 'Can I ______ your pencil sharpener for a second?', options: ['borrowing', 'borrows', 'borrow', 'borrowed'], answer: 2, explanation: '"Can I" sonrasında fiil yalın (V1) gelir: borrow.' },
          { q: 'We have chess club practice ______ Friday afternoons.', options: ['in', 'at', 'on', 'of'], answer: 2, explanation: 'Gün adlarıyla her zaman "on" kullanılır.' },
          { q: 'Good teamwork means we listen to and ______ every club member.', options: ['respect', 'pollute', 'rush', 'drop'], answer: 0, explanation: 'Respect = saygı duymak.' }
        ]
      }
    ],

    'theme-2': [
      {
        id: 't2_top1',
        shortTitle: 'Present Continuous vs. Simple Present',
        icon: '🔄',
        questions: [
          { q: 'Look! Our English teacher ______ a colourful mind map on the board right now.', options: ['draws', 'draw', 'is drawing', 'drew'], answer: 2, explanation: '"Look!" ve "right now" şu anı gösterir → is drawing.' },
          { q: 'I usually ______ alone, but today I ______ with my study partner.', options: ['study / am revising', 'am studying / revise', 'studies / revises', 'studied / revise'], answer: 0, explanation: 'Usually = Simple Present (study); today = Present Continuous (am revising).' },
          { q: 'Shh! Be quiet! The students ______ a listening test at the moment.', options: ['take', 'takes', 'are taking', 'took'], answer: 2, explanation: '"Shh!" ve "at the moment" → are taking.' },
          { q: 'How many pages ______ Ela read every evening before sleep?', options: ['is', 'are', 'do', 'does'], answer: 3, explanation: '"every evening" geniş zaman rutinidir; Ela (she) → does.' },
          { q: 'Right now, Arda and Mert ______ flashcards for their quiz.', options: ['make', 'are making', 'makes', 'is making'], answer: 1, explanation: 'Çoğul özne + "Right now" → are making.' },
          { q: 'We ______ English four hours a week at our school.', options: ['are having', 'have', 'has', 'having'], answer: 1, explanation: 'Haftalık sabit ders programı → Simple Present: have.' },
          { q: 'Listen! Someone ______ the violin in the music room.', options: ['plays', 'play', 'is playing', 'played'], answer: 2, explanation: '"Listen!" şu an devam eden eylemi gösterir → is playing.' },
          { q: 'My deskmate ______ like noisy study rooms; he prefers silence.', options: ['isn\'t', 'aren\'t', 'doesn\'t', 'don\'t'], answer: 2, explanation: 'Genel tercih (Simple Present) + tekil özne → doesn\'t.' },
          { q: 'What ______ you writing in your study diary right now?', options: ['do', 'does', 'are', 'is'], answer: 2, explanation: '"writing" + "right now" → What are you writing?' },
          { q: 'Our class never ______ homework on time — wait, we always finish it early! So we ______ skip homework.', options: ['never', 'always', 'usually', 'now'], answer: 0, explanation: 'Ödevi erken bitirdiğimiz için "asla" (never) aksatmayız.' }
        ]
      },
      {
        id: 't2_top2',
        shortTitle: 'Question Tags & How Often?',
        icon: '❓',
        questions: [
          { q: 'You review your English notebook every week, ______?', options: ['do you', 'don\'t you', 'are you', 'aren\'t you'], answer: 1, explanation: 'Olumlu geniş zaman ("You review") → olumsuz kuyruk: don\'t you?' },
          { q: 'Selin doesn\'t talk during silent reading, ______?', options: ['does she', 'doesn\'t she', 'is she', 'isn\'t she'], answer: 0, explanation: 'Olumsuz "doesn\'t" → olumlu kuyruk: does she?' },
          { q: 'The students are brainstorming great ideas, ______?', options: ['are they', 'aren\'t they', 'do they', 'don\'t they'], answer: 1, explanation: 'Olumlu "are" → olumsuz kuyruk: aren\'t they?' },
          { q: 'A: "______ do you practise speaking English?" — B: "Three times a week."', options: ['How often', 'Who', 'Where', 'Whose'], answer: 0, explanation: 'Sıklık ("Three times a week") sorusu: How often?' },
          { q: 'This digital quiz isn\'t difficult at all, ______?', options: ['isn\'t it', 'is it', 'does it', 'doesn\'t it'], answer: 1, explanation: 'Olumsuz "isn\'t" → olumlu kuyruk: is it?' },
          { q: 'Can studies very carefully before exams, ______?', options: ['does he', 'doesn\'t he', 'isn\'t he', 'is he'], answer: 1, explanation: 'Olumlu "studies" (he) → doesn\'t he?' },
          { q: 'We aren\'t making too much noise, ______?', options: ['aren\'t we', 'are we', 'do we', 'don\'t we'], answer: 1, explanation: 'Olumsuz "aren\'t we" → olumlu kuyruk: are we?' },
          { q: 'Your twin brothers love word puzzles, ______?', options: ['do they', 'don\'t they', 'aren\'t they', 'doesn\'t he'], answer: 1, explanation: 'Çoğul özne ("twin brothers" = they) + olumlu "love" → don\'t they?' },
          { q: 'A: "How often do you check your mistake box?" — B: "______ a day!"', options: ['Once', 'One time of', 'First', 'Every once'], answer: 0, explanation: 'Günde bir kez = Once a day.' },
          { q: 'Our smartboard is working perfectly today, ______?', options: ['is it', 'isn\'t it', 'does it', 'doesn\'t it'], answer: 1, explanation: 'Olumlu "is working" → isn\'t it?' }
        ]
      },
      {
        id: 't2_top3',
        shortTitle: 'Sayılar (100–500), Sıra Sayıları & Zarflar',
        icon: '🔢',
        questions: [
          { q: 'Which number is "four hundred and seventy-two"?', options: ['427', '472', '372', '470'], answer: 1, explanation: 'Four hundred (400) + seventy-two (72) = 472.' },
          { q: 'How do you write the ordinal number "12th" in English?', options: ['twelveth', 'twelve', 'twelfth', 'twentieth'], answer: 2, explanation: '12th = twelfth (v → f değişimi olur).' },
          { q: 'Please read the paragraph ______ so you don\'t disturb others.', options: ['silent', 'silently', 'noise', 'loud'], answer: 1, explanation: '"read" fiilini durum zarfı niteler: silently.' },
          { q: 'My best friend speaks English very ______.', options: ['good', 'goodly', 'well', 'bestly'], answer: 2, explanation: '"good" sıfatının düzensiz zarf hâli "well"dir.' },
          { q: 'Which ordinal number matches "23rd"?', options: ['twenty-three', 'twenty-threeth', 'twenty-third', 'thirty-second'], answer: 2, explanation: '23rd = twenty-third.' },
          { q: 'If you revise ______, you will remember every new word easily.', options: ['regular', 'regularly', 'quick', 'careful'], answer: 1, explanation: 'Fiili ("revise") zarf niteler: regularly.' },
          { q: 'There are 308 pages in this book. How do we say 308?', options: ['three hundred and eight', 'three hundred and eighty', 'thirty-eight', 'three thousand eight'], answer: 0, explanation: '308 = three hundred and eight.' },
          { q: 'We finished in ______ place in the spelling bee! (5th)', options: ['fiveth', 'fifth', 'fifteen', 'fifty'], answer: 1, explanation: '5th = fifth.' },
          { q: 'Always check your answers ______ before you hand in your paper.', options: ['careful', 'carefully', 'care', 'caring'], answer: 1, explanation: 'Check (fiil) + carefully (zarf).' },
          { q: 'Which number is "two hundred and nineteen"?', options: ['290', '209', '219', '319'], answer: 2, explanation: 'Two hundred (200) + nineteen (19) = 219.' }
        ]
      },
      {
        id: 't2_top4',
        shortTitle: 'Öğrenme Stilleri & Etkili Çalışma',
        icon: '🧠',
        questions: [
          { q: 'I remember new English words best by ______ them in my notebook.', options: ['write', 'writes', 'writing', 'wrote'], answer: 2, explanation: '"by" edatından sonra fiil -ing alır: by writing.' },
          { q: 'Visual learners love studying with colourful charts and ______.', options: ['mind maps', 'traffic jams', 'blankets', 'droughts'], answer: 0, explanation: 'Görsel öğrenenler zihin haritalarıyla (mind maps) iyi öğrenir.' },
          { q: 'Before writing a story, our group does ______ to gather fresh ideas.', options: ['brainstorming', 'rafting', 'blizzard', 'wallet'], answer: 0, explanation: 'Fikir üretme tekniği: brainstorming.' },
          { q: 'An auditory learner improves fast by ______ to English podcasts.', options: ['listen', 'listens', 'listening', 'listened'], answer: 2, explanation: 'by + V-ing: by listening.' },
          { q: 'Taking short five-minute rests makes your study session more ______.', options: ['effective', 'silently', 'lazily', 'messily'], answer: 0, explanation: '"study session" bir isimdir; onu sıfat niteler: effective (etkili).' },
          { q: 'Which tool has a large touchscreen in modern classrooms?', options: ['smartboard', 'curtain', 'lorry', 'appetizer'], answer: 0, explanation: 'Smartboard = akıllı tahta.' },
          { q: 'Making small ______ with English on one side and Turkish on the other helps memory.', options: ['flashcards', 'skyscrapers', 'hurricanes', 'dentists'], answer: 0, explanation: 'Flashcards = kelime kartları.' },
          { q: 'She prefers studying in a quiet corner because loud music ______ her.', options: ['distracts', 'protects', 'celebrates', 'bakes'], answer: 0, explanation: 'Distract = dikkatini dağıtmak.' },
          { q: 'Writing a weekly study ______ lets you see your own progress clearly.', options: ['diary', 'platform', 'necklace', 'cuisine'], answer: 0, explanation: 'Study diary = çalışma günlüğü.' },
          { q: 'Hands-on learners learn best by ______ real experiments and games.', options: ['do', 'doing', 'does', 'did'], answer: 1, explanation: 'by + V-ing: by doing.' }
        ]
      }
    ],

    'theme-3': [
      {
        id: 't3_top1',
        shortTitle: 'Have got / Has got & Whose...?',
        icon: '🎒',
        questions: [
          { q: 'My cousin ______ got wavy brown hair and bright green eyes.', options: ['have', 'has', 'is', 'does'], answer: 1, explanation: '"My cousin" (he/she) → has got.' },
          { q: '______ silver watch is lying on the library table?', options: ['Who', 'Whose', 'Where', 'What'], answer: 1, explanation: 'Sahiplik sorusu ("Kimin saati?"): Whose.' },
          { q: 'I ______ got two spare pencils, so you can borrow one!', options: ['has', 'am', 'have', 'do'], answer: 2, explanation: '"I" öznesiyle → have got.' },
          { q: '______ your sister got a colourful backpack for school?', options: ['Have', 'Has', 'Does', 'Is'], answer: 1, explanation: '"Your sister" (she) → Has ... got?' },
          { q: 'These blue trainers belong to Emre. They are ______ trainers.', options: ['Emre', 'Emre\'s', 'Emres', 'he'], answer: 1, explanation: 'İyelik eki (\'s): Emre\'s trainers.' },
          { q: 'We ______ got any homework left; we finished it all!', options: ['hasn\'t', 'haven\'t', 'aren\'t', 'doesn\'t'], answer: 1, explanation: '"We" olumsuz sahiplik: haven\'t got.' },
          { q: 'You keep your student ID card and pocket money inside a ______.', options: ['wallet', 'necklace', 'curtain', 'platform'], answer: 0, explanation: 'Wallet = cüzdan.' },
          { q: 'A: "Have they got matching team jackets?" — B: "Yes, they ______."', options: ['has', 'do', 'have', 'are'], answer: 2, explanation: '"Have they got...?" kısa cevabı: Yes, they have.' },
          { q: 'She wears a lovely silver ______ around her wrist.', options: ['bracelet', 'trainers', 'lorry', 'drought'], answer: 0, explanation: 'Bileğe takılan takı: bracelet (bileklik).' },
          { q: 'My grandfather ______ got glasses, so he reads clearly without them.', options: ['haven\'t', 'hasn\'t', 'isn\'t', 'don\'t'], answer: 1, explanation: '"My grandfather" (he) olumsuz → hasn\'t got.' }
        ]
      },
      {
        id: 't3_top2',
        shortTitle: 'Comparative Adjectives (Karşılaştırma)',
        icon: '⚖️',
        questions: [
          { q: 'A high-speed train is much ______ than a city bus.', options: ['fast', 'faster', 'fastest', 'more fast'], answer: 1, explanation: 'Kısa sıfatla iki şeyi karşılaştırma: faster than.' },
          { q: 'My study desk is ______ than my brother\'s desk because I tidy it daily.', options: ['tidy', 'tidier', 'tidiest', 'more tidy'], answer: 1, explanation: 'Sonu -y ile biten "tidy" → tidier than.' },
          { q: 'Reading adventure novels is ______ than scrolling on a phone.', options: ['more imaginative', 'imaginativer', 'most imaginative', 'imaginative'], answer: 0, explanation: 'Uzun sıfatla karşılaştırma: more imaginative than.' },
          { q: 'Today\'s English quiz score is ______ than my score last month!', options: ['gooder', 'better', 'best', 'more good'], answer: 1, explanation: '"good" düzensizdir → better than.' },
          { q: 'Eating too much junk food is ______ than eating fresh fruit.', options: ['badder', 'more bad', 'worse', 'the worst'], answer: 2, explanation: '"bad" düzensizdir → worse than.' },
          { q: 'An elephant is ______ than a giraffe.', options: ['heavy', 'heavier', 'heaviest', 'more heavy'], answer: 1, explanation: 'Heavy → heavier than.' },
          { q: 'These new trainers are ______ than my old boots.', options: ['comfortable', 'comfortabler', 'more comfortable', 'most comfortable'], answer: 2, explanation: 'Uzun sıfat: more comfortable than.' },
          { q: 'Summer in Antalya is ______ than summer in Erzurum.', options: ['hoter', 'hotter', 'hottest', 'more hot'], answer: 1, explanation: 'Kısa ünlü + tek ünsüz (hot) → son harf çift: hotter.' },
          { q: 'My older sister is two years ______ than me.', options: ['old', 'older', 'oldest', 'more old'], answer: 1, explanation: 'Older than.' },
          { q: 'Which sentence is GRAMMATICALLY CORRECT?', options: ['Ali is more taller than Mert.', 'Ali is taller than Mert.', 'Ali is tallest than Mert.', 'Ali is tall than Mert.'], answer: 1, explanation: 'Hem "more" hem "-er" aynı anda kullanılmaz: taller than ✅.' }
        ]
      },
      {
        id: 't3_top3',
        shortTitle: 'Superlative Adjectives (En Üstünlük)',
        icon: '🏆',
        questions: [
          { q: 'Mount Everest is ______ mountain in the world.', options: ['higher', 'the highest', 'most high', 'highest'], answer: 1, explanation: 'Dünyadaki en yüksek dağ (Superlative): the highest.' },
          { q: 'Sude is ______ and kindest student in our entire class.', options: ['more helpful', 'the most helpful', 'helpfullest', 'most helpful than'], answer: 1, explanation: 'Uzun sıfatla üstünlük: the most helpful.' },
          { q: 'That rainy day was ______ weather of our whole camping trip.', options: ['worse', 'baddest', 'the worst', 'more bad'], answer: 2, explanation: '"bad" → superlative: the worst.' },
          { q: 'Who is ______ runner in the 6th grade?', options: ['faster', 'more fast', 'the fastest', 'fastest than'], answer: 2, explanation: '6. sınıftaki en hızlı koşucu: the fastest.' },
          { q: 'My grandmother makes ______ lentil soup in the whole city!', options: ['better', 'the best', 'goodest', 'most good'], answer: 1, explanation: '"good" → superlative: the best.' },
          { q: 'Cem tells great jokes; he is ______ boy in our school club.', options: ['funnier', 'the funniest', 'most funny', 'funny'], answer: 1, explanation: 'Sonu -y ile biten "funny" → the funniest.' },
          { q: 'The blue whale is ______ animal on planet Earth.', options: ['bigger', 'the bigest', 'the biggest', 'most big'], answer: 2, explanation: 'Big → the biggest (çift "g").' },
          { q: 'This puzzle was ______ challenge in the whole workbook!', options: ['the most exciting', 'more exciting', 'excitingest', 'the exciting'], answer: 0, explanation: 'Uzun sıfat: the most exciting.' },
          { q: 'August is usually ______ month of the year in southern Türkiye.', options: ['hotter', 'the hottest', 'most hot', 'the hotest'], answer: 1, explanation: 'Hot → the hottest (çift "t").' },
          { q: 'She has ______ notebook in class — every page is neat and colourful.', options: ['tidier', 'the tidiest', 'most tidy', 'the tidy'], answer: 1, explanation: 'Tidy → the tidiest.' }
        ]
      },
      {
        id: 't3_top4',
        shortTitle: 'Dış Görünüş vs. Kişilik & Sıfat Yazımı',
        icon: '🪞',
        questions: [
          { q: 'A: "What does your science teacher look like?" — B: "______"', options: ['He is very patient.', 'He is tall with short dark hair.', 'He likes astronomy.', 'He teaches on Mondays.'], answer: 1, explanation: '"What does ... look like?" dış görünüşü sorar.' },
          { q: 'A: "What is your best friend like?" — B: "______"', options: ['She has got curly hair.', 'She is honest, cheerful and polite.', 'She wears glasses.', 'She is 1.55 m tall.'], answer: 1, explanation: '"What is ... like?" kişilik/karakter sorar.' },
          { q: 'A person who can do daily tasks by themselves without constant help is ______.', options: ['independent', 'lazy', 'rude', 'messy'], answer: 0, explanation: 'Independent = bağımsız, kendi işini görebilen.' },
          { q: 'Someone who plans their time and keeps their desk neat is ______.', options: ['organized', 'careless', 'noisy', 'sour'], answer: 0, explanation: 'Organized = düzenli, planlı.' },
          { q: 'Which spelling is CORRECT for the comparative of "slim"?', options: ['slimer', 'slimmer', 'more slim', 'slimier'], answer: 1, explanation: 'Kısa ünlü + tek ünsüz (slim) → slimmer.' },
          { q: 'My friend always thinks of smart, creative solutions; she is ______.', options: ['brilliant', 'rude', 'lazy', 'bitter'], answer: 0, explanation: 'Brilliant = parlak / çok zeki.' },
          { q: 'Which word describes HAIR texture?', options: ['wavy', 'polite', 'generous', 'punctual'], answer: 0, explanation: 'Wavy = dalgalı (saç).' },
          { q: 'He never gets angry while explaining difficult questions; he is very ______.', options: ['patient', 'messy', 'selfish', 'shy'], answer: 0, explanation: 'Patient = sabırlı.' },
          { q: 'Which comparative spelling is CORRECT for "easy"?', options: ['easyer', 'easier', 'more easy', 'easiest'], answer: 1, explanation: 'Ünsüz + y (easy) → easier.' },
          { q: 'A: "What does Berk like doing on weekends?" — B: "______"', options: ['He is tall and slim.', 'He is polite.', 'He likes cycling in the park.', 'He has got blue eyes.'], answer: 2, explanation: '"What does ... like doing?" sevdiği hobileri sorar.' }
        ]
      }
    ],

    'theme-4': [
      {
        id: 't4_top1',
        shortTitle: 'Aile Meslekleri, İş Yerleri & Ev Türleri',
        icon: '🏡',
        questions: [
          { q: 'My aunt teaches history and does research at a university. She is a ______.', options: ['professor', 'dentist', 'blanket', 'curtain'], answer: 0, explanation: 'Üniversitede ders veren akademisyen: professor.' },
          { q: 'A ______ looks after people\'s teeth in a clinic.', options: ['lawyer', 'dentist', 'journalist', 'officer'], answer: 1, explanation: 'Diş hekimi: dentist.' },
          { q: 'We live in a lovely ______ with a big flower garden around it.', options: ['detached house', 'refrigerator', 'curtain', 'platform'], answer: 0, explanation: 'Bahçeli müstakil ev: detached house.' },
          { q: 'My uncle writes articles and interviews people for a newspaper. He is a ______.', options: ['journalist', 'dentist', 'blanket', 'lawyer'], answer: 0, explanation: 'Gazeteci: journalist.' },
          { q: 'My father is ______ officer at the city municipality.', options: ['a', 'an', 'two', 'many'], answer: 1, explanation: '"officer" ünlü sesle başlar → an officer.' },
          { q: 'A ______ defends people\'s legal rights in court.', options: ['lawyer', 'dentist', 'professor', 'chef'], answer: 0, explanation: 'Avukat: lawyer.' },
          { q: 'Our house has two floors. My bedroom is ______ on the second floor.', options: ['upstairs', 'downstairs', 'lawyer', 'blanket'], answer: 0, explanation: 'Üst katta: upstairs.' },
          { q: 'It is chilly tonight; please bring an extra ______ from the cupboard.', options: ['blanket', 'dentist', 'journalist', 'officer'], answer: 0, explanation: 'Blanket = battaniye.' },
          { q: 'We keep milk, vegetables and fruit cold inside the ______.', options: ['refrigerator', 'curtain', 'armchair', 'bookshelf'], answer: 0, explanation: 'Refrigerator = buzdolabı.' },
          { q: 'My parents bought new wooden ______ for our living room.', options: ['furniture', 'furnitures', 'a furniture', 'officers'], answer: 0, explanation: '"furniture" sayılamayan isimdir; -s almaz.' }
        ]
      },
      {
        id: 't4_top2',
        shortTitle: 'Gelecek Planları (-ing) vs. Sabit Tarifeler',
        icon: '📅',
        questions: [
          { q: 'We already bought the gifts! We ______ our grandparents tomorrow afternoon.', options: ['visit', 'are visiting', 'visited', 'visiting'], answer: 1, explanation: 'Kesin kişisel gelecek planı → Present Continuous: are visiting.' },
          { q: 'The high-speed train to Eskişehir ______ at 08:15 tomorrow morning.', options: ['is leaving', 'leaves', 'left', 'leaving'], answer: 1, explanation: 'Sabit ulaşım tarifesi → Simple Present: leaves.' },
          { q: 'Look at our family calendar: Aunt Leyla ______ dinner with us tonight at 7 pm.', options: ['is having', 'had', 'have', 'has having'], answer: 0, explanation: 'Takvimde kesinleşmiş akşam planı → is having.' },
          { q: 'What time ______ the science museum open on Saturdays?', options: ['is', 'are', 'does', 'do'], answer: 2, explanation: 'Müzenin sabit açılış saati → Simple Present: does ... open?' },
          { q: 'Next Saturday, my brother ______ his football friends at the park.', options: ['is meeting', 'met', 'meets are', 'meeting'], answer: 0, explanation: 'Kişisel hafta sonu planı → is meeting.' },
          { q: 'Our school bus always ______ at 07:40 in front of our apartment.', options: ['arrive', 'arrives', 'is arriving', 'arrived'], answer: 1, explanation: 'Sabit tarife / rutin → arrives.' },
          { q: 'Flight TK241 ______ off at 14:30 next Friday.', options: ['takes', 'taking', 'took', 'take'], answer: 0, explanation: 'Uçuş tarifesi (Simple Present) → takes off.' },
          { q: 'I can\'t come to the cinema tonight because I ______ my cousin with math.', options: ['am helping', 'helped', 'helps', 'helping'], answer: 0, explanation: 'Bu akşam için kesinleşmiş plan → am helping.' },
          { q: 'The evening concert ______ at 20:00 sharp, so let\'s be early.', options: ['starts', 'starting', 'started', 'start'], answer: 0, explanation: 'Resmî program saati → Simple Present: starts.' },
          { q: 'Are you ______ your bedroom this weekend?', options: ['decorate', 'decorates', 'decorating', 'decorated'], answer: 2, explanation: 'Present Continuous soru: Are you decorating...?' }
        ]
      },
      {
        id: 't4_top3',
        shortTitle: 'Dönüşlü Zamirler (Reflexive Pronouns)',
        icon: '🤝',
        questions: [
          { q: 'I prepared my school backpack all by ______.', options: ['myself', 'yourself', 'himself', 'ourselves'], answer: 0, explanation: 'I → myself.' },
          { q: 'Ece baked a delicious apple pie by ______!', options: ['himself', 'herself', 'myself', 'themselves'], answer: 1, explanation: 'She (Ece) → herself.' },
          { q: 'My brother fixed his bicycle chain all by ______.', options: ['herself', 'himself', 'itself', 'ourselves'], answer: 1, explanation: 'He (brother) → himself.' },
          { q: 'We decorated the entire living room by ______.', options: ['ourself', 'ourselves', 'themselves', 'myself'], answer: 1, explanation: 'We → ourselves (çoğul: -selves).' },
          { q: 'The little kitten cleaned ______ on the warm rug.', options: ['himself', 'herself', 'itself', 'themselves'], answer: 2, explanation: 'It (kitten) → itself.' },
          { q: 'The children really enjoyed ______ at the family picnic.', options: ['himself', 'ourselves', 'themselves', 'themself'], answer: 2, explanation: 'They (children) → themselves.' },
          { q: 'Did you paint this lovely picture all by ______, Deniz?', options: ['yourself', 'myself', 'himself', 'ourselves'], answer: 0, explanation: 'Tekil "you" → yourself.' },
          { q: 'Class, please check your own essays by ______ before submitting!', options: ['yourself', 'yourselves', 'ourselves', 'himself'], answer: 1, explanation: 'Çoğul "you" (tüm sınıf) → yourselves.' },
          { q: 'Be careful with that sharp knife or you might cut ______.', options: ['myself', 'yourself', 'himself', 'itself'], answer: 1, explanation: 'You → yourself.' },
          { q: 'My parents built the wooden garden bench by ______.', options: ['ourselves', 'himself', 'themselves', 'herself'], answer: 2, explanation: 'My parents (they) → themselves.' }
        ]
      },
      {
        id: 't4_top4',
        shortTitle: 'Ev İşleri & Zaman Bağlaçları (before/after/when)',
        icon: '🕒',
        questions: [
          { q: 'Always wash your hands ______ you sit down for dinner.', options: ['before', 'after', 'whose', 'who'], answer: 0, explanation: 'Yemeğe oturmadan ÖNCE → before.' },
          { q: '______ I finish my homework, I help my dad set the table.', options: ['After', 'Whose', 'Where', 'Who'], answer: 0, explanation: 'Ödevimi bitirdikten SONRA → After.' },
          { q: '______ my mother comes home from the clinic, we drink warm tea together.', options: ['When', 'Whose', 'Which', 'Who'], answer: 0, explanation: 'Eve geldiğinde (zaman) → When.' },
          { q: 'Please close the ______; the afternoon sunlight is too bright on the TV.', options: ['curtains', 'dentists', 'blankets', 'officers'], answer: 0, explanation: 'Curtains = perdeler.' },
          { q: 'I tidy my desk and pack my books ______ I go to bed.', options: ['before', 'after', 'under', 'between'], answer: 0, explanation: 'Yatmadan ÖNCE çanta hazırlanır → before.' },
          { q: 'Sharing daily ______ like washing dishes makes family life happier.', options: ['chores', 'droughts', 'planets', 'parades'], answer: 0, explanation: 'Chores = ev işleri.' },
          { q: '______ it rains heavily, we play board games in the living room.', options: ['When', 'Whose', 'Who', 'Where'], answer: 0, explanation: 'Yağmur yağdığında → When.' },
          { q: 'Brush your teeth ______ breakfast and again at night.', options: ['after', 'whose', 'who', 'where'], answer: 0, explanation: 'Kahvaltıdan SONRA → after.' },
          { q: 'My grandparents sit in the garden ______ the weather is sunny.', options: ['when', 'whose', 'who', 'which'], answer: 0, explanation: 'Hava güneşli olduğunda → when.' },
          { q: 'We vacuum the carpet and dust the shelves every Sunday ______ our guests arrive.', options: ['before', 'after', 'who', 'whose'], answer: 0, explanation: 'Misafirler gelmeden ÖNCE temizlik yapılır → before.' }
        ]
      }
    ]
  };

  function attachPart1() {
    const themes = global.ENG_THEMES;
    if (!Array.isArray(themes)) return;
    themes.forEach(function (t) {
      if (TOPIC_CHECKS_PART1[t.id]) {
        t.quickCheckTopics = TOPIC_CHECKS_PART1[t.id];
      }
    });
  }

  attachPart1();
})(window);
