/**
 * ASIES İngilizce — 36 Haftalık Plan Zenginleştirme Modülü (eng-enrich-weeks.js)
 * - Her haftanın Hızlı Kontrol testini 3 → 10 soruya çıkarır (36 × 10 = 360 soru)
 * - Haftalık çalışma görevlerini 3 → 6 göreve çıkarır (çoğunlukla Not Defterine yazma odaklı)
 */
(function (global) {
  'use strict';

  const WEEK_EXTRA_QUESTIONS = {
    1: [
      { q: 'Our teacher ______ us with a warm smile every morning.', options: ['greet', 'greets', 'greeting', 'are greet'], answer: 1, explain: '"Our teacher" (he/she) öznesiyle geniş zamanda fiil -s alır: greets.' },
      { q: 'A person who helps at school events without money is a ______.', options: ['volunteer', 'headmaster', 'parade', 'blanket'], answer: 0, explain: 'Volunteer = gönüllü.' },
      { q: 'Do your classmates ______ school clubs every Friday?', options: ['joins', 'join', 'joining', 'joined'], answer: 1, explain: '"Do" sorusunda fiil yalın (V1) kalır: join.' },
      { q: 'Ece is super responsible; she ______ forgets her English book.', options: ['always', 'never', 'often', 'usually'], answer: 1, explain: 'Çok sorumlu olduğu için kitabını "asla" (never) unutmaz.' },
      { q: 'Our class ______ always polite and supportive.', options: ['is', 'are', 'do', 'does'], answer: 0, explain: '"Our class" tekil grup öznesiyle "is" kullanılır.' },
      { q: 'Does Kerem ______ morning assembly at 08:20?', options: ['attends', 'attending', 'attend', 'attended'], answer: 2, explain: '"Does" sorusunda ana fiil yalın kalır: attend.' },
      { q: 'We show ______ to our teachers and classmates every day.', options: ['respect', 'drought', 'lorry', 'wallet'], answer: 0, explain: 'Show respect = saygı göstermek.' }
    ],
    2: [
      { q: 'Follow your teacher\'s ______ carefully during science lab.', options: ['instructions', 'parades', 'trainers', 'cuisines'], answer: 0, explain: 'Instructions = yönergeler / talimatlar.' },
      { q: '______ forget to bring your English notebook tomorrow!', options: ['Not', 'Doesn\'t', 'Don\'t', 'Isn\'t'], answer: 2, explain: 'Olumsuz emir cümlesi "Don\'t + V1" ile kurulur.' },
      { q: '______ your desk clean after art class, please.', options: ['Keep', 'Keeps', 'Keeping', 'Kept'], answer: 0, explain: 'Olumlu emir cümlesi yalın fiille başlar: Keep.' },
      { q: 'Students ______ talk loudly inside the quiet library.', options: ['don\'t', 'doesn\'t', 'aren\'t', 'isn\'t'], answer: 0, explain: 'Geniş zaman çoğul olumsuz: don\'t talk.' },
      { q: 'Please ______ your hand before asking a question.', options: ['raise', 'raises', 'raising', 'to raise'], answer: 0, explain: 'Emir cümlesi: Raise your hand.' },
      { q: 'Don\'t ______ in the corridor; walk safely!', options: ['running', 'runs', 'run', 'ran'], answer: 2, explain: '"Don\'t" sonrası yalın fiil gelir: run.' },
      { q: 'We celebrate Children\'s Day ______ 23 April every year.', options: ['in', 'on', 'at', 'by'], answer: 1, explain: 'Tam tarihlerde "on" kullanılır: on 23 April.' }
    ],
    3: [
      { q: 'There is ______ orange notebook and ______ ruler on my desk.', options: ['a / a', 'an / a', 'the / an', 'a / an'], answer: 1, explain: '"orange" ünlü sesle başlar (an), "ruler" ünsüz sesle başlar (a).' },
      { q: 'We love our classmates and we always support ______.', options: ['they', 'them', 'their', 'he'], answer: 1, explain: 'Fiilden sonra nesne zamiri: they → them.' },
      { q: 'Can you help ______ carry these library boxes?', options: ['I', 'my', 'me', 'mine'], answer: 2, explain: '"help" fiilinden sonra nesne zamiri: I → me.' },
      { q: 'Please open ______ classroom door; it is warm inside.', options: ['a', 'an', 'the', 'any'], answer: 2, explain: 'Belirli sınıf kapısı için "the" kullanılır.' },
      { q: 'We have ______ hour before the chess club starts.', options: ['a', 'an', 'the', 'two'], answer: 1, explain: '"hour" okunuşta ünlü sesle başlar: an hour.' },
      { q: 'A: "______ helps you with posters?" — B: "Zeynep helps me."', options: ['Who', 'Where', 'When', 'Why'], answer: 0, explain: 'Kişi sorarken "Who" kullanılır.' },
      { q: 'Mert is absent today; let\'s send ______ today\'s homework notes.', options: ['he', 'him', 'his', 'she'], answer: 1, explain: 'Nesne zamiri: he → him.' }
    ],
    4: [
      { q: 'Our school football team won the spring ______!', options: ['tournament', 'curtain', 'ingredient', 'drought'], answer: 0, explain: 'Tournament = turnuva.' },
      { q: '______ does the morning assembly start on Mondays?', options: ['What time', 'Who', 'Whose', 'Which'], answer: 0, explain: 'Saat sorusu: What time.' },
      { q: 'Student: "______ I clean the smartboard, teacher?"', options: ['May', 'Does', 'Are', 'Am'], answer: 0, explain: 'Nazik izin isteme: May I + V1?' },
      { q: '______ decorate the classroom for 29 October Republic Day!', options: ['Let\'s', 'Does', 'Is', 'Are'], answer: 0, explain: 'Öneri kalıbı: Let\'s + V1.' },
      { q: 'We sing the national anthem proudly at the school ______.', options: ['ceremony', 'blanket', 'recipe', 'blizzard'], answer: 0, explain: 'Ceremony = tören.' },
      { q: 'Schools in Türkiye open ______ September.', options: ['on', 'at', 'in', 'by'], answer: 2, explain: 'Aylardan önce "in" kullanılır: in September.' },
      { q: 'The bell rings ______ 08:30 sharp.', options: ['in', 'on', 'at', 'to'], answer: 2, explain: 'Saatlerden önce "at" kullanılır: at 08:30.' }
    ],
    5: [
      { q: 'Right now, I ______ notes about classroom study habits.', options: ['write', 'writes', 'am writing', 'wrote'], answer: 2, explain: '"Right now" → Present Continuous: am writing.' },
      { q: 'Writing a daily study ______ helps you remember what you learned.', options: ['diary', 'lorry', 'drought', 'wallet'], answer: 0, explain: 'Study diary = çalışma günlüğü.' },
      { q: 'Look! Our teacher ______ a new word puzzle on the smartboard.', options: ['shows', 'show', 'is showing', 'showed'], answer: 2, explain: '"Look!" şu anı gösterir → is showing.' },
      { q: 'I usually study alone, but today I ______ with Deniz.', options: ['revise', 'am revising', 'revises', 'revised'], answer: 1, explain: '"today" geçici/şu anki eylem → am revising.' },
      { q: 'Shh! The students ______ silently in the reading corner right now.', options: ['read', 'reads', 'are reading', 'reading'], answer: 2, explain: '"Shh!" ve "right now" → are reading.' },
      { q: 'What ______ Arda doing at his desk at the moment?', options: ['do', 'does', 'is', 'are'], answer: 2, explain: 'Present Continuous tekil soru: is Arda doing?' },
      { q: 'She learns new words fast by ______ colourful flashcards.', options: ['make', 'making', 'makes', 'made'], answer: 1, explain: '"by" sonrası V-ing: by making.' }
    ],
    6: [
      { q: 'He studies with digital flashcards, ______?', options: ['does he', 'doesn\'t he', 'is he', 'isn\'t he'], answer: 1, explain: 'Olumlu geniş zaman (studies) → olumsuz soru eki: doesn\'t he?' },
      { q: 'Sharing ideas together in a group before a project is ______.', options: ['brainstorming', 'blanket', 'recipe', 'blizzard'], answer: 0, explain: 'Brainstorming = beyin fırtınası.' },
      { q: 'You don\'t skip your homework, ______?', options: ['do you', 'don\'t you', 'are you', 'aren\'t you'], answer: 0, explain: 'Olumsuz "don\'t" → olumlu kuyruk: do you?' },
      { q: 'They are working quietly in pairs, ______?', options: ['are they', 'aren\'t they', 'do they', 'don\'t they'], answer: 1, explain: 'Olumlu "are" → olumsuz kuyruk: aren\'t they?' },
      { q: 'A: "______ do you revise your vocabulary?" — B: "Every evening."', options: ['How often', 'Who', 'Where', 'Whose'], answer: 0, explain: 'Sıklık sorusu: How often?' },
      { q: 'This lesson isn\'t boring at all, ______?', options: ['isn\'t it', 'is it', 'does it', 'doesn\'t it'], answer: 1, explain: 'Olumsuz "isn\'t" → olumlu kuyruk: is it?' },
      { q: 'Drawing a colourful ______ helps visual learners connect ideas.', options: ['mind map', 'traffic jam', 'drought', 'curtain'], answer: 0, explain: 'Mind map = zihin haritası.' }
    ],
    7: [
      { q: 'Which number is "two hundred and sixty-four"?', options: ['246', '264', '364', '204'], answer: 1, explain: 'Two hundred (200) + sixty-four (64) = 264.' },
      { q: 'You should revise your vocabulary ______ if you want to improve.', options: ['regular', 'regularly', 'silent', 'lazy'], answer: 1, explain: 'Fiili niteleyen zarf: regularly.' },
      { q: 'How do you write the ordinal number "12th"?', options: ['twelveth', 'twelfth', 'twelve', 'twentieth'], answer: 1, explain: '12th = twelfth.' },
      { q: 'Selin speaks English very ______ in class presentations.', options: ['good', 'goodly', 'well', 'bestly'], answer: 2, explain: '"good" sıfatının zarf hâli "well"dir.' },
      { q: 'Which number is "three hundred and fifteen"?', options: ['350', '315', '305', '215'], answer: 1, explain: '300 + 15 = 315.' },
      { q: 'Please listen ______ to the audio dialogue.', options: ['careful', 'carefully', 'silent', 'quick'], answer: 1, explain: 'Listen (fiil) + carefully (zarf).' },
      { q: 'Which ordinal number is "21st"?', options: ['twenty-one', 'twenty-first', 'twenty-oneth', 'twelve-first'], answer: 1, explain: '21st = twenty-first.' }
    ],
    8: [
      { q: 'Look! Zeynep ______ her 1st exam rehearsal paper right now.', options: ['checks', 'check', 'is checking', 'checked'], answer: 2, explain: '"Look!" ve "right now" → is checking.' },
      { q: 'They don\'t study noisily in the library, ______?', options: ['do they', 'don\'t they', 'are they', 'aren\'t they'], answer: 0, explain: 'Olumsuz "don\'t" → olumlu soru eki: do they?' },
      { q: 'We celebrate Youth and Sports Day ______ 19 May.', options: ['in', 'on', 'at', 'by'], answer: 1, explain: 'Tam tarihlerde "on" kullanılır.' },
      { q: 'There is ______ eraser and ______ pen in my pencil case.', options: ['a / a', 'an / a', 'a / an', 'the / an'], answer: 1, explain: 'eraser → an; pen → a.' },
      { q: 'Please read the exam instructions ______ before answering.', options: ['careful', 'carefully', 'loud', 'lazy'], answer: 1, explain: 'Fiili niteleyen zarf: carefully.' },
      { q: '______ your teacher give feedback after every weekly quiz?', options: ['Do', 'Does', 'Is', 'Are'], answer: 1, explain: 'Tekil özne + geniş zaman: Does.' },
      { q: 'Can you help ______ revise for the written exam?', options: ['we', 'our', 'us', 'ours'], answer: 2, explain: 'Fiilden sonra nesne zamiri: we → us.' }
    ],
    9: [
      { q: 'I ______ got blue trainers and a dark green backpack.', options: ['has', 'have', 'am', 'does'], answer: 1, explain: '"I" öznesiyle "have got" kullanılır.' },
      { q: 'You put your pocket money and ID card inside your ______.', options: ['wallet', 'necklace', 'bracelet', 'curtain'], answer: 0, explain: 'Wallet = cüzdan.' },
      { q: 'My sister ______ got long straight brown hair.', options: ['have', 'has', 'is', 'does'], answer: 1, explain: 'She → has got.' },
      { q: '______ silver bracelet is this on the desk?', options: ['Who', 'Whose', 'Where', 'When'], answer: 1, explain: 'Sahiplik sorusu: Whose.' },
      { q: 'These sports shoes belong to Kaan. They are ______ trainers.', options: ['Kaan', 'Kaan\'s', 'Kaans', 'he'], answer: 1, explain: 'Sahiplik eki (\'s): Kaan\'s.' },
      { q: '______ you got a spare notebook in your locker?', options: ['Has', 'Have', 'Do', 'Are'], answer: 1, explain: '"You" → Have you got...?' },
      { q: 'He ______ got glasses; he has very sharp eyesight.', options: ['haven\'t', 'hasn\'t', 'isn\'t', 'don\'t'], answer: 1, explain: 'He olumsuz sahiplik → hasn\'t got.' }
    ],
    10: [
      { q: 'Someone who plans everything neatly is ______.', options: ['organized', 'lazy', 'rude', 'messy'], answer: 0, explain: 'Organized = düzenli, planlı.' },
      { q: 'A: "What does your aunt look like?" — B: "______"', options: ['She is very polite.', 'She has got short wavy hair.', 'She likes reading.', 'She is a lawyer.'], answer: 1, explain: '"What does ... look like?" dış görünüşü sorar.' },
      { q: 'A: "What is your best friend like?" — B: "______"', options: ['He has got curly hair.', 'He is kind and patient.', 'He wears trainers.', 'He is 1.60 m tall.'], answer: 1, explain: '"What is ... like?" kişilik/karakter sorar.' },
      { q: 'A student who can manage their tasks alone is ______.', options: ['independent', 'lazy', 'rude', 'messy'], answer: 0, explain: 'Independent = bağımsız.' },
      { q: 'She never interrupts others and always says "please"; she is very ______.', options: ['polite', 'messy', 'selfish', 'angry'], answer: 0, explain: 'Polite = kibar.' },
      { q: 'Which word describes HAIR?', options: ['curly', 'patient', 'honest', 'generous'], answer: 0, explain: 'Curly = kıvırcık (saç).' },
      { q: 'My friend always shares creative ideas; she is really ______.', options: ['imaginative', 'rude', 'lazy', 'bitter'], answer: 0, explain: 'Imaginative = hayal gücü geniş.' }
    ],
    11: [
      { q: 'An airplane is much ______ than a city bus.', options: ['fast', 'faster', 'fastest', 'more fast'], answer: 1, explain: 'İki ulaşım aracını karşılaştırırken: faster than.' },
      { q: 'My room is ______ today than it was yesterday.', options: ['tidier', 'tidy', 'tidiest', 'more tidy'], answer: 0, explain: 'Tidy → tidier than.' },
      { q: 'Reading books is ______ than watching cartoons all evening.', options: ['more useful', 'usefuller', 'most useful', 'useful'], answer: 0, explain: 'Uzun sıfat karşılaştırması: more useful than.' },
      { q: 'My brother\'s English score is ______ than last month\'s score!', options: ['gooder', 'better', 'best', 'more good'], answer: 1, explain: '"good" → better than.' },
      { q: 'A giraffe is ______ than a zebra.', options: ['tall', 'taller', 'tallest', 'more tall'], answer: 1, explain: 'Taller than.' },
      { q: 'Skipping breakfast is ______ than eating a light healthy snack.', options: ['badder', 'worse', 'worst', 'more bad'], answer: 1, explain: '"bad" → worse than.' },
      { q: 'Antalya is ______ in July than Istanbul.', options: ['hoter', 'hotter', 'hottest', 'more hot'], answer: 1, explain: 'Hot → hotter (çift "t").' }
    ],
    12: [
      { q: 'August is usually ______ month of the year in Antalya.', options: ['hotter', 'the hottest', 'most hot', 'hot than'], answer: 1, explain: 'Yılın en sıcak ayı (Superlative): the hottest.' },
      { q: 'That was ______ mistake in the whole game.', options: ['worse', 'the worst', 'baddest', 'more bad'], answer: 1, explain: '"bad" sıfatının superlative biçimi: the worst.' },
      { q: 'Mount Everest is ______ mountain on Earth.', options: ['higher', 'the highest', 'most high', 'highest than'], answer: 1, explain: 'Dünyadaki en yüksek dağ: the highest.' },
      { q: 'Mira is ______ organized student in our entire class.', options: ['more', 'the most', 'most than', 'very'], answer: 1, explain: 'Uzun sıfatla üstünlük: the most organized.' },
      { q: 'Who is ______ swimmer in the 6th grade?', options: ['faster', 'the fastest', 'more fast', 'fastest than'], answer: 1, explain: 'Superlative: the fastest.' },
      { q: 'This storybook is ______ book I have ever read!', options: ['better', 'the best', 'goodest', 'most good'], answer: 1, explain: '"good" → the best.' },
      { q: 'The blue whale is ______ animal in the ocean.', options: ['bigger', 'the biggest', 'most big', 'the bigest'], answer: 1, explain: 'Big → the biggest.' }
    ],
    13: [
      { q: 'She has ______ ideas for our school theatre play.', options: ['brilliant', 'rude', 'lazy', 'sour'], answer: 0, explain: 'Brilliant = harika / parlak.' },
      { q: 'Whose silver necklace is this? — It is ______.', options: ['Defne', 'Defne\'s', 'she', 'her'], answer: 1, explain: 'İyelik (sahiplik): Defne\'s.' },
      { q: 'My cousin is ______ than me, so he plays basketball well.', options: ['tall', 'taller', 'the tallest', 'more tall'], answer: 1, explain: 'İki kişiyi kıyaslama: taller than.' },
      { q: 'She is ______ friendliest student in our club.', options: ['a', 'an', 'the', 'more'], answer: 2, explain: 'Superlative önünde "the" kullanılır: the friendliest.' },
      { q: 'Which spelling is CORRECT for "slim" + -er?', options: ['slimer', 'slimmer', 'slimier', 'more slim'], answer: 1, explain: 'Slim → slimmer.' },
      { q: 'A: "Has Ali got a new backpack?" — B: "Yes, he ______."', options: ['have', 'has', 'is', 'does'], answer: 1, explain: 'Kısa cevap: Yes, he has.' },
      { q: 'My desk is neat, and I think being organized is ______ than being messy.', options: ['better', 'best', 'gooder', 'more good'], answer: 0, explain: 'Good → better than.' }
    ],
    14: [
      { q: 'My father works at a university as a history ______.', options: ['professor', 'dentist', 'blanket', 'curtain'], answer: 0, explain: 'Professor = profesör.' },
      { q: 'A ______ defends people\'s legal rights in court.', options: ['lawyer', 'journalist', 'dentist', 'businessman'], answer: 0, explain: 'Lawyer = avukat.' },
      { q: 'A ______ takes care of people\'s teeth at a clinic.', options: ['dentist', 'professor', 'journalist', 'officer'], answer: 0, explain: 'Dentist = diş hekimi.' },
      { q: 'My aunt interviews people and writes news; she is a ______.', options: ['journalist', 'lawyer', 'dentist', 'blanket'], answer: 0, explain: 'Journalist = gazeteci.' },
      { q: 'My uncle is ______ officer at the city hall.', options: ['a', 'an', 'two', 'some'], answer: 1, explain: '"officer" ünlü sesle başlar: an officer.' },
      { q: 'We live in a ______ with a sunny garden all around it.', options: ['detached house', 'refrigerator', 'curtain', 'platform'], answer: 0, explain: 'Müstakil ev: detached house.' },
      { q: 'Our bedrooms are ______ on the top floor of the house.', options: ['upstairs', 'lawyer', 'dentist', 'blanket'], answer: 0, explain: 'Upstairs = üst katta.' }
    ],
    15: [
      { q: 'We need a warm ______ because it is cold upstairs tonight.', options: ['blanket', 'officer', 'lawyer', 'refrigerator'], answer: 0, explain: 'Blanket = battaniye.' },
      { q: 'My uncle ______ to London next Tuesday for a business meeting.', options: ['is flying', 'flew', 'flies are', 'flying'], answer: 0, explain: 'Kesin gelecek seyahat planı → is flying.' },
      { q: 'Close the ______, please! The sunlight is very bright.', options: ['curtains', 'dentists', 'blankets', 'officers'], answer: 0, explain: 'Curtains = perdeler.' },
      { q: 'We ______ our grandparents this Sunday afternoon.', options: ['are visiting', 'visited', 'visiting', 'visits'], answer: 0, explain: 'Hafta sonu kesin planı → are visiting.' },
      { q: 'Put the fresh milk back into the ______.', options: ['refrigerator', 'curtain', 'blanket', 'lawyer'], answer: 0, explain: 'Refrigerator = buzdolabı.' },
      { q: 'I ______ dinner with my cousins tonight at seven o\'clock.', options: ['am having', 'had', 'has', 'having'], answer: 0, explain: 'Kesin akşam planı → am having.' },
      { q: 'Are you ______ your study room this weekend?', options: ['tidy', 'tidying', 'tidied', 'tidies'], answer: 1, explain: 'Present Continuous soru: Are you tidying?' }
    ],
    16: [
      { q: 'The museum ______ at 9:00 am and ______ at 5:00 pm every day.', options: ['opens / closes', 'is opening / closing', 'open / close', 'opened / closed'], answer: 0, explain: 'Sabit çalışma saatleri Simple Present ile anlatılır: opens / closes.' },
      { q: 'Did you decorate your study desk all by ______?', options: ['yourself', 'himself', 'herself', 'itself'], answer: 0, explain: '"You" (tekil) → yourself.' },
      { q: 'The train to Izmir ______ at 07:30 tomorrow morning.', options: ['leaves', 'leaving', 'left', 'leave'], answer: 0, explain: 'Sabit tren tarifesi → Simple Present: leaves.' },
      { q: 'I prepared my lunchbox all by ______.', options: ['myself', 'yourself', 'himself', 'ourselves'], answer: 0, explain: 'I → myself.' },
      { q: 'My sister baked chocolate cookies by ______!', options: ['himself', 'herself', 'myself', 'themselves'], answer: 1, explain: 'She → herself.' },
      { q: 'The cat cleaned ______ near the warm window.', options: ['himself', 'herself', 'itself', 'ourselves'], answer: 2, explain: 'It → itself.' },
      { q: 'What time ______ the flight to Antalya take off?', options: ['does', 'is', 'are', 'do'], answer: 0, explain: 'Sabit uçuş saati sorusu: does ... take off?' }
    ],
    17: [
      { q: 'This armchair is ______ comfortable than the wooden stool.', options: ['more', 'most', 'er', 'the'], answer: 0, explain: 'Uzun sıfat karşılaştırması: more comfortable than.' },
      { q: 'They painted the garden fence by ______ last weekend.', options: ['themselves', 'ourselves', 'myself', 'himself'], answer: 0, explain: '"They" → themselves.' },
      { q: 'We tidied the kitchen table all by ______.', options: ['ourself', 'ourselves', 'themselves', 'myself'], answer: 1, explain: 'We → ourselves.' },
      { q: 'My cousin is ______ than me, and she is the tallest girl in her class.', options: ['tall', 'taller', 'tallest', 'more tall'], answer: 1, explain: 'İki kişiyi karşılaştırma: taller than.' },
      { q: 'Next Friday, our family ______ a picnic by the lake.', options: ['is having', 'had', 'having', 'has had'], answer: 0, explain: 'Kesin gelecek planı → is having.' },
      { q: 'Always wash your hands ______ you eat dinner.', options: ['before', 'after', 'whose', 'who'], answer: 0, explain: 'Yemekten ÖNCE: before.' },
      { q: 'A: "Whose suitcase is this?" — B: "It is ______."', options: ['my uncle\'s', 'my uncle', 'he', 'him'], answer: 0, explain: 'Sahiplik: my uncle\'s.' }
    ],
    18: [
      { q: 'All the new wooden ______ arrived for our living room.', options: ['furniture', 'dentist', 'journalist', 'officer'], answer: 0, explain: 'Furniture = mobilya.' },
      { q: '______ I finish my homework, I read twenty pages of my novel.', options: ['After', 'Whose', 'Who', 'Where'], answer: 0, explain: 'Ödevimi bitirdikten SONRA → After.' },
      { q: '______ my parents come home from work, we talk about our day.', options: ['When', 'Whose', 'Who', 'Which'], answer: 0, explain: 'Eve geldiklerinde: When.' },
      { q: 'My brother fixed his toy robot all by ______.', options: ['herself', 'himself', 'itself', 'ourselves'], answer: 1, explain: 'He → himself.' },
      { q: 'The winter term ends ______ January.', options: ['in', 'on', 'at', 'by'], answer: 0, explain: 'Aylardan önce "in" kullanılır.' },
      { q: 'This semester was ______ semester ever!', options: ['better', 'the best', 'goodest', 'more good'], answer: 1, explain: 'Superlative: the best.' },
      { q: 'We ______ review our 1st-term notes before the holiday ends.', options: ['always', 'is', 'are', 'does'], answer: 0, explain: 'Sıklık zarfı: always review.' }
    ],
    19: [
      { q: 'I ______ at home yesterday afternoon because I had a cold.', options: ['am', 'was', 'were', 'did'], answer: 1, explain: '"I" + "yesterday" → was.' },
      { q: 'Local artists will ______ traditional music at the city festival.', options: ['perform', 'rush', 'platform', 'lorry'], answer: 0, explain: 'Perform = sahnelemek / performans göstermek.' },
      { q: '______ you at the book fair last Saturday?', options: ['Was', 'Were', 'Did', 'Are'], answer: 1, explain: '"You" + geçmiş "to be": Were.' },
      { q: 'There ______ hundreds of people in the town square last night.', options: ['was', 'were', 'is', 'are'], answer: 1, explain: 'Çoğul + geçmiş: There were.' },
      { q: 'She ______ at the park yesterday; she was at her piano lesson.', options: ['wasn\'t', 'weren\'t', 'isn\'t', 'didn\'t'], answer: 0, explain: 'She olumsuz geçmiş: wasn\'t.' },
      { q: 'The street concert was fantastic, ______?', options: ['was it', 'wasn\'t it', 'weren\'t they', 'didn\'t it'], answer: 1, explain: 'Olumlu "was" → wasn\'t it?' },
      { q: 'We ______ late for the theatre play because we arrived early.', options: ['wasn\'t', 'weren\'t', 'didn\'t', 'aren\'t'], answer: 1, explain: '"We" olumsuz geçmiş: weren\'t.' }
    ],
    20: [
      { q: 'Downtown is much more ______ than a quiet mountain village.', options: ['crowded', 'peaceful', 'silent', 'empty'], answer: 0, explain: 'Crowded = kalabalık.' },
      { q: 'There was a huge ______ on the main bridge this morning.', options: ['traffic jam', 'appetizer', 'blanket', 'blizzard'], answer: 0, explain: 'Traffic jam = trafik sıkışıklığı.' },
      { q: 'Very tall glass buildings in the city centre are ______.', options: ['skyscrapers', 'cottages', 'blankets', 'wallets'], answer: 0, explain: 'Skyscrapers = gökdelenler.' },
      { q: 'My grandparents\' village is very quiet and ______.', options: ['peaceful', 'noisy', 'crowded', 'busy'], answer: 0, explain: 'Peaceful = huzurlu.' },
      { q: 'City avenues are usually ______ than small village lanes.', options: ['noisier', 'quieter', 'more peaceful', 'emptier'], answer: 0, explain: 'Noisy → noisier.' },
      { q: 'A big truck carrying goods along the highway is a ______.', options: ['lorry', 'wallet', 'curtain', 'recipe'], answer: 0, explain: 'Lorry = kamyon.' },
      { q: 'There ______ a colourful street parade two days ago.', options: ['was', 'were', 'is', 'are'], answer: 0, explain: 'Tekil + geçmiş: There was.' }
    ],
    21: [
      { q: 'My classmates love ______ the tram across the historic bridge.', options: ['take', 'to taking', 'taking', 'took'], answer: 2, explain: '"love" sonrası Gerund (V-ing): taking.' },
      { q: 'The bookshop is ______ the library and the bakery.', options: ['between', 'on', 'by', 'under'], answer: 0, explain: 'İki yerin arasında: between.' },
      { q: 'We want ______ the art gallery this afternoon.', options: ['visiting', 'to visit', 'visit', 'visited'], answer: 1, explain: '"want" sonrası to + V1: to visit.' },
      { q: 'My school is nearby, so I always go there ______ foot.', options: ['by', 'on', 'in', 'at'], answer: 1, explain: 'Yürüyerek: on foot.' },
      { q: 'They travel across town ______ underground to avoid traffic.', options: ['on', 'by', 'at', 'between'], answer: 1, explain: 'Ulaşım araçlarıyla "by": by underground.' },
      { q: 'I hate ______ in long queues at busy stations.', options: ['wait', 'waiting', 'waited', 'waits'], answer: 1, explain: '"hate" sonrası V-ing: waiting.' },
      { q: 'The post office is ______ the park — just cross the street.', options: ['opposite', 'between', 'under', 'by'], answer: 0, explain: 'Karşısında: opposite.' }
    ],
    22: [
      { q: 'Don\'t ______! We still have ten minutes before the train arrives.', options: ['rush', 'perform', 'platform', 'railway'], answer: 0, explain: 'Rush = acele etmek.' },
      { q: 'The railway station was very clean yesterday, ______?', options: ['wasn\'t it', 'was it', 'weren\'t they', 'didn\'t it'], answer: 0, explain: 'Olumlu "was" → olumsuz soru eki: wasn\'t it?' },
      { q: 'Go ______ ahead and turn right at the traffic lights.', options: ['straight', 'opposite', 'between', 'crowded'], answer: 0, explain: 'Dümdüz git: Go straight ahead.' },
      { q: 'Passengers wait for their train on ______ 2.', options: ['platform', 'blanket', 'curtain', 'recipe'], answer: 0, explain: 'Peron: platform.' },
      { q: 'She decided ______ a return ticket online.', options: ['to buy', 'buying', 'buy', 'bought'], answer: 0, explain: '"decide" sonrası to + V1: to buy.' },
      { q: 'Do you enjoy ______ through the quiet neighbourhood park?', options: ['walk', 'walking', 'to walk', 'walked'], answer: 1, explain: '"enjoy" sonrası V-ing: walking.' },
      { q: 'The café is ______ the bank; they are right side by side.', options: ['next to', 'between', 'under', 'by foot'], answer: 0, explain: 'Yanında: next to.' }
    ],
    23: [
      { q: 'Paris is the capital of ______, and people there speak ______.', options: ['France / French', 'French / France', 'Italy / Italian', 'Spain / French'], answer: 0, explain: 'Fransa\'nın başkenti Paris, dili Fransızca (French).' },
      { q: 'Celebrating folk dances is a proud cultural ______.', options: ['tradition', 'lorry', 'platform', 'drought'], answer: 0, explain: 'Tradition = gelenek.' },
      { q: 'Tokyo is in ______, and sushi is famous ______ food.', options: ['Japan / Japanese', 'Japanese / Japan', 'China / Japan', 'Italy / Japanese'], answer: 0, explain: 'Ülke: Japan; sıfat: Japanese.' },
      { q: 'Rome is the capital city of ______.', options: ['Italian', 'Italy', 'Spain', 'Greece'], answer: 1, explain: 'İtalya: Italy.' },
      { q: 'Historic castles and traditional music are part of our cultural ______.', options: ['heritage', 'drought', 'traffic', 'wallet'], answer: 0, explain: 'Cultural heritage = kültürel miras.' },
      { q: 'People from Greece are ______.', options: ['Greece', 'Greek', 'German', 'French'], answer: 1, explain: 'Milliyet: Greek.' },
      { q: 'Which word is capitalized CORRECTLY?', options: ['turkish', 'italian', 'Spanish', 'german'], answer: 2, explain: 'Dil ve milliyet adları büyük harfle başlar: Spanish.' }
    ],
    24: [
      { q: 'Chili peppers make this Mexican soup very ______.', options: ['spicy', 'sour', 'tidy', 'polite'], answer: 0, explain: 'Spicy = acılı / baharatlı.' },
      { q: 'Tomatoes, olives, and cheese are fresh ______ for our breakfast.', options: ['ingredients', 'capitals', 'heritages', 'audiences'], answer: 0, explain: 'Ingredients = malzemeler.' },
      { q: 'Lemons taste very ______!', options: ['sour', 'sweet', 'salty', 'spicy'], answer: 0, explain: 'Sour = ekşi.' },
      { q: 'Baklava is a famous ______ dessert from Turkish cuisine.', options: ['sweet', 'sour', 'bitter', 'salty'], answer: 0, explain: 'Sweet = tatlı.' },
      { q: 'Customer: "______ lentil soup and a salad, please."', options: ['I\'d like', 'I liking', 'I liked not', 'I am like'], answer: 0, explain: 'Nazik sipariş: I\'d like...' },
      { q: 'My grandmother wrote her secret cake ______ in a notebook.', options: ['recipe', 'platform', 'lorry', 'drought'], answer: 0, explain: 'Recipe = yemek tarifi.' },
      { q: 'World ______ lets us discover flavours from different countries.', options: ['cuisine', 'blizzard', 'wallet', 'curtain'], answer: 0, explain: 'Cuisine = mutfak kültürü.' }
    ],
    25: [
      { q: 'Yesterday evening, my mother ______ delicious lentil soup.', options: ['cook', 'cooked', 'cooking', 'cooks'], answer: 1, explain: '"Yesterday evening" → Simple Past: cooked.' },
      { q: 'Did you go ______ exciting during your last summer holiday?', options: ['anywhere', 'nowhere', 'nobody', 'nothing'], answer: 0, explain: 'Soru cümlesinde "herhangi bir yere" → anywhere.' },
      { q: '______ you visit the historic castle last Sunday?', options: ['Do', 'Are', 'Did', 'Were'], answer: 2, explain: 'Geçmiş zaman fiil sorusu: Did.' },
      { q: 'We ______ watch TV last night; we played a word game.', options: ['didn\'t', 'don\'t', 'wasn\'t', 'weren\'t'], answer: 0, explain: 'Geçmiş olumsuz: didn\'t + V1.' },
      { q: 'Let\'s travel ______ sunny for the spring holiday!', options: ['somewhere', 'anywhere', 'nowhere', 'nothing'], answer: 0, explain: 'Olumlu öneride "bir yere": somewhere.' },
      { q: 'I searched ______ for my passport and found it on my desk.', options: ['everywhere', 'nowhere', 'anywhere', 'no one'], answer: 0, explain: 'Her yer: everywhere.' },
      { q: 'What is the past tense of "study"?', options: ['studyed', 'studied', 'studid', 'studying'], answer: 1, explain: 'Study → studied.' }
    ],
    26: [
      { q: 'After the appetizer, we ordered grilled fish as our ______.', options: ['main course', 'heritage', 'capital', 'platform'], answer: 0, explain: 'Main course = ana yemek.' },
      { q: 'She didn\'t bake the pie yesterday, ______?', options: ['did she', 'didn\'t she', 'was she', 'does she'], answer: 0, explain: 'Olumsuz "didn\'t" → olumlu soru eki: did she?' },
      { q: 'They enjoyed the cultural concert last weekend, ______?', options: ['did they', 'didn\'t they', 'were they', 'don\'t they'], answer: 1, explain: 'Olumlu geçmiş → didn\'t they?' },
      { q: 'What is the correct past spelling of "stop"?', options: ['stoped', 'stopped', 'stopied', 'stoppen'], answer: 1, explain: 'Stop → stopped.' },
      { q: 'What is the correct past spelling of "play"?', options: ['plaied', 'played', 'playyed', 'plaid'], answer: 1, explain: 'Play → played (ünlü+y değişmez).' },
      { q: 'Did Kerem ______ traditional sushi in Tokyo?', options: ['tried', 'try', 'trying', 'tries'], answer: 1, explain: '"Did" sonrası fiil yalın kalır: try.' },
      { q: 'We didn\'t travel ______ last winter because of the snow.', options: ['anywhere', 'nowhere', 'somewhere', 'everywhere'], answer: 0, explain: 'Olumsuz cümlede "hiçbir yere": anywhere.' }
    ],
    27: [
      { q: 'Riding a bicycle on mountain paths is called ______.', options: ['cycling', 'sailing', 'rafting', 'camping'], answer: 0, explain: 'Cycling = bisiklet sürme.' },
      { q: 'Paddling in a rubber boat down a fast river is ______.', options: ['rafting', 'sailing', 'blizzard', 'cuisine'], answer: 0, explain: 'Rafting = akarsu raftingi.' },
      { q: 'Moving across the sea in a boat powered by wind is ______.', options: ['sailing', 'hiking', 'cycling', 'camping'], answer: 0, explain: 'Sailing = yelken sporu.' },
      { q: 'Walking along scenic forest trails in the hills is ______.', options: ['hiking', 'sailing', 'rafting', 'diving'], answer: 0, explain: 'Hiking = doğa yürüyüşü.' },
      { q: 'Sleeping in a tent under the stars is called ______.', options: ['camping', 'rafting', 'sailing', 'cycling'], answer: 0, explain: 'Camping = kamp yapma.' },
      { q: 'Last weekend, our family ______ to the national park. (go)', options: ['goed', 'went', 'go', 'going'], answer: 1, explain: 'Go → went.' },
      { q: 'We ______ wild deer near the forest stream! (see)', options: ['seed', 'saw', 'see', 'seeing'], answer: 1, explain: 'See → saw.' }
    ],
    28: [
      { q: 'Yesterday morning, we ______ in the clear river near our tent.', options: ['swim', 'swam', 'swimmed', 'swimming'], answer: 1, explain: 'Swim → swam (düzensiz fiil).' },
      { q: 'We must ______ wild forests and never ______ animal habitats.', options: ['protect / destroy', 'destroy / protect', 'drop / burn', 'rush / waste'], answer: 0, explain: 'Protect (korumak) ve destroy (yok etmek).' },
      { q: 'Did you ______ lots of nature photos yesterday?', options: ['took', 'take', 'taken', 'taking'], answer: 1, explain: '"Did" sonrası V1: take.' },
      { q: 'She ______ a great eco-story in her journal last night. (write)', options: ['writed', 'wrote', 'write', 'writing'], answer: 1, explain: 'Write → wrote.' },
      { q: 'They went hiking on Sunday, ______?', options: ['did they', 'didn\'t they', 'were they', 'don\'t they'], answer: 1, explain: 'Olumlu geçmiş ("went") → didn\'t they?' },
      { q: 'Animals that are in danger of disappearing are ______.', options: ['endangered', 'crowded', 'spicy', 'polite'], answer: 0, explain: 'Endangered = nesli tükenmekte olan.' },
      { q: 'We ______ a picnic lunch by the waterfall. (eat)', options: ['eated', 'ate', 'eat', 'eating'], answer: 1, explain: 'Eat → ate.' }
    ],
    29: [
      { q: 'Don\'t throw ______ on the grass; put it in the recycling bin.', options: ['rubbish', 'recipe', 'platform', 'wallet'], answer: 0, explain: 'Rubbish = çöp.' },
      { q: 'We ______ cut down healthy trees in our national parks.', options: ['must', 'mustn\'t', 'have to', 'can'], answer: 1, explain: 'Ağaç kesmek yasaktır → mustn\'t.' },
      { q: 'You ______ light a campfire during a dry summer drought.', options: ['mustn\'t', 'must', 'don\'t have to', 'can'], answer: 0, explain: 'Kesin yasak: mustn\'t.' },
      { q: 'It is Saturday, so we ______ wake up early for school.', options: ['mustn\'t', 'don\'t have to', 'must', 'has to'], answer: 1, explain: 'Zorunluluk yok: don\'t have to.' },
      { q: 'Everyone ______ sort plastic, glass and paper properly.', options: ['must', 'mustn\'t', 'didn\'t', 'was'], answer: 0, explain: 'Güçlü görev: must.' },
      { q: 'Every rafter ______ wear a safety helmet.', options: ['has to', 'have to', 'mustn\'t', 'don\'t have to'], answer: 0, explain: 'Tekil özne ("Every rafter") → has to.' },
      { q: 'We should ______ water by turning off taps tightly.', options: ['save', 'saving', 'saves', 'saved'], answer: 0, explain: '"should" sonrası yalın fiil: save.' }
    ],
    30: [
      { q: 'There is only ______ clean water in the bottle, so let\'s share it.', options: ['a little', 'many', 'few', 'too many'], answer: 0, explain: 'Sayılamayan "water" ile "biraz" anlamında "a little" kullanılır.' },
      { q: '______ students in our school joined the recycling campaign.', options: ['Most', 'A little', 'Too much', 'Less'], answer: 0, explain: 'Çoğul "students" ile "Most" (Çoğu) kullanılır.' },
      { q: 'We should use ______ plastic every day to protect the oceans.', options: ['less', 'many', 'a few', 'too many'], answer: 0, explain: 'Sayılamayan "plastic" ile "daha az": less.' },
      { q: 'Cars and factories release ______ smoke into the air.', options: ['too much', 'too many', 'a few', 'many'], answer: 0, explain: 'Sayılamayan "smoke" ile "aşırı fazla": too much.' },
      { q: 'There are ______ plastic bottles on the beach; let\'s collect them!', options: ['too many', 'too much', 'a little', 'less'], answer: 0, explain: 'Sayılabilen çoğul ("bottles") → too many.' },
      { q: 'Cutting down forests causes serious ______.', options: ['deforestation', 'appetizer', 'celebration', 'platform'], answer: 0, explain: 'Deforestation = ormansızlaşma.' },
      { q: 'We planted ______ young trees in our schoolyard.', options: ['many', 'much', 'a little', 'less'], answer: 0, explain: 'Sayılabilen çoğul ("trees") → many.' }
    ],
    31: [
      { q: 'Last Saturday, our family ______ reusable cloth bags for shopping.', options: ['buy', 'bought', 'buyed', 'buying'], answer: 1, explain: 'Buy → bought (düzensiz geçmiş zaman).' },
      { q: 'Turning off unused lights helps us ______ electricity.', options: ['save', 'destroy', 'pollute', 'drop'], answer: 0, explain: 'Save electricity = elektrik tasarrufu yapmak.' },
      { q: 'We ______ use single-use plastic straws; metal or bamboo ones are better.', options: ['should', 'shouldn\'t', 'must', 'have to'], answer: 1, explain: 'Olumsuz tavsiye: shouldn\'t.' },
      { q: 'Solar and wind energy are clean and ______.', options: ['eco-friendly', 'spicy', 'crowded', 'noisy'], answer: 0, explain: 'Eco-friendly = çevre dostu.' },
      { q: 'She didn\'t buy a plastic bottle yesterday, ______?', options: ['did she', 'didn\'t she', 'was she', 'does she'], answer: 0, explain: 'Olumsuz "didn\'t" → olumlu kuyruk: did she?' },
      { q: 'Yesterday, our class ______ 30 saplings to the park. (bring)', options: ['bringed', 'brought', 'brang', 'bringing'], answer: 1, explain: 'Bring → brought.' },
      { q: 'We mustn\'t ______ rivers and lakes with factory waste.', options: ['pollute', 'protect', 'save', 'recycle'], answer: 0, explain: 'Pollute = kirletmek.' }
    ],
    32: [
      { q: 'Which planet is known as the "Red Planet"?', options: ['Venus', 'Mars', 'Saturn', 'Neptune'], answer: 1, explain: 'Mars Kızıl Gezegen olarak bilinir.' },
      { q: 'A long dry period with almost no rain is a ______.', options: ['drought', 'flood', 'blizzard', 'hurricane'], answer: 0, explain: 'Drought = kuraklık.' },
      { q: 'Which planet is the LARGEST in our solar system?', options: ['Mercury', 'Mars', 'Jupiter', 'Venus'], answer: 2, explain: 'Jupiter en büyük gezegendir.' },
      { q: 'Which planet is famous for its bright icy rings?', options: ['Saturn', 'Mercury', 'Mars', 'Earth'], answer: 0, explain: 'Saturn halkalarıyla ünlüdür.' },
      { q: 'A heavy snowstorm with freezing winds is a ______.', options: ['blizzard', 'drought', 'flood', 'breeze'], answer: 0, explain: 'Blizzard = kar fırtınası / tipi.' },
      { q: 'Overflowing rivers after heavy rain cause a ______.', options: ['flood', 'drought', 'orbit', 'gravity'], answer: 0, explain: 'Flood = sel.' },
      { q: 'Which planet is CLOSEST to the Sun?', options: ['Mercury', 'Neptune', 'Saturn', 'Mars'], answer: 0, explain: 'Mercury Güneş\'e en yakın gezegendir.' }
    ],
    33: [
      { q: 'Our science club ______ build a model rocket next week; we bought the materials.', options: ['is going to', 'will going', 'was going', 'went to'], answer: 0, explain: 'Malzemeler alınmış kesin plan → is going to.' },
      { q: 'Earth\'s ______ holds the oxygen we breathe every day.', options: ['atmosphere', 'drought', 'lorry', 'curtain'], answer: 0, explain: 'Atmosphere = atmosfer.' },
      { q: '______ you going to watch the meteor shower tonight?', options: ['Do', 'Are', 'Is', 'Will'], answer: 1, explain: 'Are you going to...?' },
      { q: 'Look at those black clouds! It ______ rain very soon.', options: ['is going to', 'are going to', 'will going', 'did'], answer: 0, explain: 'Gözle görülen kanıt → is going to.' },
      { q: 'Every planet moves around the Sun in its own ______.', options: ['orbit', 'wallet', 'recipe', 'blanket'], answer: 0, explain: 'Orbit = yörünge.' },
      { q: 'Astronomers look at distant galaxies through a ______.', options: ['telescope', 'curtain', 'lorry', 'platform'], answer: 0, explain: 'Telescope = teleskop.' },
      { q: 'We are going to ______ the planetarium this Sunday.', options: ['visiting', 'visits', 'visit', 'visited'], answer: 2, explain: '"going to" sonrası yalın fiil: visit.' }
    ],
    34: [
      { q: 'I think electric flying taxis ______ reduce city traffic in 2050.', options: ['will', 'is going', 'did', 'were'], answer: 0, explain: '"I think" + uzak gelecek tahmini → will + V1.' },
      { q: 'She won\'t miss the astronomy club meeting, ______?', options: ['will she', 'won\'t she', 'does she', 'is she'], answer: 0, explain: 'Olumsuz "won\'t" → olumlu soru eki: will she?' },
      { q: 'Humans will visit Mars one day, ______?', options: ['will they', 'won\'t they', 'don\'t they', 'aren\'t they'], answer: 1, explain: 'Olumlu "will" → won\'t they?' },
      { q: 'I promise I ______ always save energy and recycle.', options: ['will', 'did', 'was', 'am'], answer: 0, explain: 'Söz verirken "will" kullanılır.' },
      { q: 'Robots ______ replace real human friendship in the future.', options: ['won\'t', 'aren\'t', 'didn\'t', 'wasn\'t'], answer: 0, explain: 'Olumsuz gelecek tahmini: won\'t.' },
      { q: 'The force that pulls objects toward Earth is ______.', options: ['gravity', 'blizzard', 'drought', 'traffic'], answer: 0, explain: 'Gravity = yer çekimi.' },
      { q: 'I hope scientists will ______ clean fuel for all vehicles.', options: ['inventing', 'invents', 'invent', 'invented'], answer: 2, explain: '"will" sonrası yalın fiil: invent.' }
    ],
    35: [
      { q: 'Look at the dark storm clouds! There ______ be a heavy rainstorm.', options: ['is going to', 'will going', 'did', 'was'], answer: 0, explain: 'Gözle görülen kanıtlı tahmin → is going to.' },
      { q: 'Last summer, we ______ to the planetarium and ______ Saturn through a telescope.', options: ['went / saw', 'go / see', 'goed / seed', 'will go / see'], answer: 0, explain: 'Go → went, see → saw (düzensiz fiiller).' },
      { q: 'We ______ cut down forests if we want a healthy planet.', options: ['must', 'mustn\'t', 'have to', 'can'], answer: 1, explain: 'Yasak: mustn\'t.' },
      { q: 'Did you enjoy ______ the stars from the mountain camp?', options: ['watch', 'watching', 'to watch', 'watched'], answer: 1, explain: '"enjoy" sonrası V-ing: watching.' },
      { q: 'A huge spinning ocean storm is called a ______.', options: ['hurricane', 'drought', 'orbit', 'gravity'], answer: 0, explain: 'Hurricane = kasırga.' },
      { q: 'There isn\'t ______ rain during a severe drought.', options: ['much', 'many', 'a few', 'too many'], answer: 0, explain: 'Sayılamayan "rain" ile olumsuzda "much".' },
      { q: 'She baked a space-themed cake all by ______.', options: ['himself', 'herself', 'myself', 'themselves'], answer: 1, explain: 'She → herself.' }
    ],
    36: [
      { q: 'My brother is ______ than me, and he is ______ swimmer in our school.', options: ['taller / the fastest', 'tallest / faster', 'more tall / most fast', 'tall / fast'], answer: 0, explain: 'İki kişi: taller than; tüm okulda en üstün: the fastest.' },
      { q: 'We ______ protect nature today so future generations ______ live happily.', options: ['must / will', 'mustn\'t / won\'t', 'didn\'t / were', 'was / did'], answer: 0, explain: 'Doğayı korumalıyız (must), böylece gelecek nesiller mutlu yaşayacak (will).' },
      { q: 'Right now, we ______ celebrating the end of 6th-grade English!', options: ['is', 'are', 'was', 'did'], answer: 1, explain: '"We" + "Right now" → are celebrating.' },
      { q: 'You completed all 36 weeks of English, ______?', options: ['did you', 'didn\'t you', 'are you', 'don\'t you'], answer: 1, explain: 'Olumlu geçmiş ("completed") → didn\'t you?' },
      { q: 'We always go to our neighbourhood park ______ foot.', options: ['by', 'on', 'in', 'at'], answer: 1, explain: 'Yürüyerek: on foot.' },
      { q: 'I think learning English ______ open wonderful doors for us!', options: ['will', 'was', 'did', 'were'], answer: 0, explain: '"I think" + gelecek tahmini: will.' },
      { q: 'Look at our progress! We learned so much all by ______!', options: ['ourselves', 'ourself', 'himself', 'itself'], answer: 0, explain: 'We → ourselves.' }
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
          ? '📝 Bu haftanın 20 Soruluk (100 Puanlık) Yazılı Provasını ve 10 soruluk Hafta Hızlı Kontrolünü tamamla.'
          : (w.badgeType === 'seal'
            ? '🏅 Ünite sonu Kelime Etkinliğini ve 10 soruluk Hafta Hızlı Kontrolünü tamamlayarak sonraki ünitenin haftalarını aç!'
            : '⚡ Aşağıdaki 10 soruluk ' + w.week + '. Hafta Hızlı Kontrolünü çözerek haftayı tamamla.')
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
