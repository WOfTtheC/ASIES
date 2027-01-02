/**
 * ASIES İngilizce — Etkinlik İçeriği Zenginleştirme Modülü (eng-enrich-activities.js)
 * Her temada 4 etkinliği büyütür:
 *  - Boşluk Doldurma: 7 → 10 madde (toplam 80)
 *  - Kelime Sürükleme: 5 → 8 bulmaca (toplam 64)
 *  - Seçenekli Etkinlik: 7 → 10 soru (toplam 80)
 *  - Açık Uçlu Yazma: 5 → 7 görev (toplam 56)
 */
(function (global) {
  'use strict';

  const ACTIVITY_MORE = {
    'theme-1': {
      fillBlank: [
        { before: 'Every Monday morning, we sing the', after: 'in the schoolyard. (national anthem / wallet)', answers: ['national anthem'], explanation: 'Millî marş = national anthem.' },
        { before: 'My classmates always', after: '(greet) our headmaster politely.', answers: ['greet'], explanation: 'Çoğul özne ("My classmates") ile geniş zamanda fiil yalın kalır: greet.' },
        { before: 'Please follow all classroom', after: 'carefully. (instructions / parades)', answers: ['instructions'], explanation: 'Yönergeler / talimatlar = instructions.' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Okulda kurallara uymak bizim sorumluluğumuzdur.', words: ['our responsibility', 'Following', 'is', 'school rules', 'at school.'], correct: ['Following', 'school rules', 'is', 'our responsibility', 'at school.'], explanation: 'Özne (Following school rules) + is + tamamlayıcı.' },
        { prompt: 'Anlam: 23 Nisan’da sınıfımızı bayraklarla süsleriz.', words: ['with flags', 'We', 'on 23 April.', 'decorate', 'our classroom'], correct: ['We', 'decorate', 'our classroom', 'with flags', 'on 23 April.'], explanation: 'Özne + fiil + nesne + araç + tarih.' },
        { prompt: 'Anlam: Kütüphanede yüksek sesle konuşma!', words: ['loudly', 'Don’t', 'in the', 'talk', 'library!'], correct: ['Don’t', 'talk', 'loudly', 'in the', 'library!'], explanation: 'Olumsuz emir: Don’t + V1 + zarf + yer.' }
      ],
      multipleChoice: [
        { q: 'Which sentence is a polite request to a teacher?', options: ['Open the door now!', 'May I open the window, please?', 'Don’t open the window!', 'You open it always.'], answer: 1, explanation: '"May I ..., please?" en nazik izin isteme kalıbıdır.' },
        { q: 'Our school choir practises every Tuesday for the big ______.', options: ['ceremony', 'blanket', 'lorry', 'drought'], answer: 0, explanation: 'Tören = ceremony.' },
        { q: 'Ece is very helpful; everyone in class trusts ______.', options: ['she', 'her', 'hers', 'him'], answer: 1, explanation: 'Fiilden sonra nesne zamiri: she → her.' }
      ],
      openEnded: [
        { prompt: '6. 23 Nisan, 19 Mayıs veya 29 Ekim bayramlarından birini nasıl kutladığımızı 1 cümleyle yaz.', hint: 'We celebrate ... on ... / We sing ...', mustIncludeAny: ['celebrate', 'april', 'may', 'october', 'flag', 'anthem', 'parade'], minWords: 6, modelAnswer: 'We celebrate Republic Day on 29 October with flags, songs, and parades.', explanation: 'Millî bayram kutlamasını Simple Present + tarih edatı (on) ile anlatırız.' },
        { prompt: '7. Sınıfını temiz ve düzenli tutmak için arkadaşlarına 1 olumlu, 1 olumsuz emir cümlesi yaz.', hint: 'Keep ... / Don’t ...', mustIncludeAny: ['don\'t', 'don’t', 'keep', 'clean', 'put', 'listen'], minWords: 6, modelAnswer: 'Keep your desk clean and don’t throw paper on the floor.', explanation: 'Olumlu emir V1 ile, olumsuz emir Don’t + V1 ile kurulur.' }
      ]
    },

    'theme-2': {
      fillBlank: [
        { before: 'We are', after: '(revise) our English unit for tomorrow’s quiz right now.', answers: ['revising'], explanation: '"right now" → Present Continuous: are revising.' },
        { before: 'He reads his study', after: 'every night before sleeping. (diary / lorry)', answers: ['diary'], explanation: 'Çalışma günlüğü = study diary.' },
        { before: 'She doesn’t skip her lessons,', after: 'she?', answers: ['does'], explanation: 'Olumsuz "doesn’t" → olumlu Question Tag: does she?' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Kütüphanede sessizce ders çalışıyoruz.', words: ['silently', 'We', 'in the library.', 'are studying'], correct: ['We', 'are studying', 'silently', 'in the library.'], explanation: 'Şimdiki zaman: Özne + are studying + zarf + yer.' },
        { prompt: 'Anlam: Her gün yeni kelimeler tekrar etmeliyiz.', words: ['new words', 'We', 'every day.', 'revise', 'regularly'], correct: ['We', 'regularly', 'revise', 'new words', 'every day.'], explanation: 'Özne + zarf + fiil + nesne + zaman.' },
        { prompt: 'Anlam: Öğretmenimiz bize faydalı geri bildirim veriyor.', words: ['helpful feedback', 'Our teacher', 'us', 'gives', 'after class.'], correct: ['Our teacher', 'gives', 'us', 'helpful feedback', 'after class.'], explanation: 'Özne + fiil + dolaylı nesne + doğrudan nesne + zaman.' }
      ],
      multipleChoice: [
        { q: 'Which ordinal number is "15th"?', options: ['fifteen', 'fifteenth', 'fiveteenth', 'fiftieth'], answer: 1, explanation: '15th = fifteenth.' },
        { q: 'Look! The students ______ brainstorming around the big table.', options: ['do', 'does', 'are doing', 'did'], answer: 2, explanation: '"Look!" şu anı gösterir → are doing.' },
        { q: 'Taking a ten-minute ______ between study sessions refreshes your mind.', options: ['rest', 'parade', 'drought', 'wallet'], answer: 0, explanation: 'Rest = dinlenme / mola.' }
      ],
      openEnded: [
        { prompt: '6. İngilizce kelimeleri hangi yöntemle daha kolay öğrendiğini 1 cümleyle yaz.', hint: 'I learn new words by ... / My favourite method is ...', mustIncludeAny: ['learn', 'method', 'revise', 'flashcard', 'notebook', 'read', 'listen'], minWords: 6, modelAnswer: 'I learn new English words effectively by writing them in my notebook regularly.', explanation: 'Öğrenme stratejisi ve durum zarfı kullanımı.' },
        { prompt: '7. "usually ... but today ..." kalıbını kullanarak kendi bir alışkanlığını ve bugünkü farkını yaz.', hint: 'I usually study at ..., but today I am ...', mustIncludeAny: ['usually', 'today', 'am ', 'is ', 'are '], minWords: 7, modelAnswer: 'I usually revise alone in my room, but today I am studying with my friend.', explanation: 'Simple Present ve Present Continuous karşılaştırması.' }
      ]
    },

    'theme-3': {
      fillBlank: [
        { before: 'My grandfather is the', after: '(patient) listener in our whole family.', answers: ['most patient'], explanation: 'Uzun sıfatla üstünlük (Superlative): the most patient.' },
        { before: 'Have you', after: '(get) a blue jacket for the school trip?', answers: ['got'], explanation: 'Have you got...? sahiplik sorusudur.' },
        { before: 'A turtle is much', after: '(slow) than a cheetah.', answers: ['slower'], explanation: 'Kısa sıfat karşılaştırması: slower than.' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Bu cüzdan kimin? — O Kerem’in cüzdanı.', words: ['is', 'Whose', 'wallet', 'this?'], correct: ['Whose', 'wallet', 'is', 'this?'], explanation: 'Sahiplik sorusu: Whose + isim + is + this?' },
        { prompt: 'Anlam: Aysel sınıfımızdaki en düzenli öğrencidir.', words: ['the most organized', 'Aysel', 'in our class.', 'is', 'student'], correct: ['Aysel', 'is', 'the most organized', 'student', 'in our class.'], explanation: 'Superlative dizilişi: Özne + is + the most + sıfat + isim + yer.' },
        { prompt: 'Anlam: Kuzenimin kıvırcık saçları ve yeşil gözleri var.', words: ['has got', 'My cousin', 'green eyes.', 'curly hair and'], correct: ['My cousin', 'has got', 'curly hair and', 'green eyes.'], explanation: 'Dış görünüş tanımı: has got + sıfat + isim.' }
      ],
      multipleChoice: [
        { q: 'Mount Everest is ______ mountain in the world.', options: ['higher', 'the highest', 'more high', 'highest than'], answer: 1, explanation: 'Dünyadaki en yüksek dağ (Superlative): the highest.' },
        { q: 'She wears a pretty handmade ______ around her wrist.', options: ['bracelet', 'wallet', 'trainers', 'curtain'], answer: 0, explanation: 'Bileğe takılan aksesuar: bracelet (bileklik).' },
        { q: 'Being polite is always ______ than being rude.', options: ['gooder', 'more good', 'better', 'the best'], answer: 2, explanation: 'Good → better than.' }
      ],
      openEnded: [
        { prompt: '6. En yakın arkadaşının hem dış görünüşünü (has got) hem de kişiliğini (is) 2 kısa cümleyle tanıt.', hint: 'He/She has got ... He/She is ...', mustIncludeAny: ['has got', 'is ', 'polite', 'clever', 'patient', 'hair', 'eyes'], minWords: 8, modelAnswer: 'My best friend has got short brown hair. She is very clever, tidy, and polite.', explanation: 'Dış görünüş (has got) ve kişilik (is + sıfat) bir arada kullanılır.' },
        { prompt: '7. "good → better → the best" yapılarından birini kullanarak bir cümle yaz.', hint: 'Örn: Reading is better than ... / ... is the best ...', mustIncludeAny: ['better', 'the best'], minWords: 5, modelAnswer: 'Playing chess with friends is better than staring at a phone.', explanation: 'Düzensiz "good" sıfatının karşılaştırma/üstünlük kullanımı.' }
      ]
    },

    'theme-4': {
      fillBlank: [
        { before: 'My aunt is a', after: 'and she takes care of children’s teeth. (dentist / lawyer)', answers: ['dentist'], explanation: 'Diş hekimi = dentist.' },
        { before: 'We are', after: '(have) a big family brunch tomorrow at 10 am.', answers: ['having'], explanation: 'Kesin yakın gelecek planı: are having.' },
        { before: 'The school bus', after: '(arrive) at our street at 7:50 every morning.', answers: ['arrives'], explanation: 'Sabit zaman çizelgesi: Simple Present (arrives).' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Teyzem bir üniversitede profesör olarak çalışıyor.', words: ['a professor', 'My aunt', 'at a university.', 'works as'], correct: ['My aunt', 'works as', 'a professor', 'at a university.'], explanation: 'Meslek ve çalışma yeri: works as + meslek + yer.' },
        { prompt: 'Anlam: Yatak odam üst katta ve çok aydınlık.', words: ['is upstairs', 'My bedroom', 'very bright.', 'and'], correct: ['My bedroom', 'is upstairs', 'and', 'very bright.'], explanation: 'Ev bölümü betimlemesi.' },
        { prompt: 'Anlam: Yemekten sonra masayı kendimiz toplarız.', words: ['by ourselves.', 'After dinner,', 'the table', 'we tidy'], correct: ['After dinner,', 'we tidy', 'the table', 'by ourselves.'], explanation: 'Zaman bağlacı + özne + fiil + nesne + dönüşlü zamir.' }
      ],
      multipleChoice: [
        { q: 'Which word is a piece of kitchen appliance that keeps food cold?', options: ['Refrigerator', 'Blanket', 'Curtain', 'Armchair'], answer: 0, explanation: 'Refrigerator = buzdolabı.' },
        { q: 'My sister made a wooden birdhouse all by ______.', options: ['himself', 'herself', 'myself', 'themselves'], answer: 1, explanation: '"My sister" (she) → herself.' },
        { q: 'A ______ writes articles and reports daily events for TV or newspapers.', options: ['journalist', 'dentist', 'lawyer', 'professor'], answer: 0, explanation: 'Journalist = gazeteci.' }
      ],
      openEnded: [
        { prompt: '6. Ailendeki bir kişinin mesleğini ve nerede çalıştığını İngilizce yaz.', hint: 'My ... is a/an ... He/She works in/at ...', mustIncludeAny: ['is a', 'is an', 'works', 'office', 'school', 'hospital', 'university', 'lawyer', 'dentist', 'teacher'], minWords: 7, modelAnswer: 'My mother is a dentist and she works in a modern clinic downtown.', explanation: 'Meslek + a/an + iş yeri anlatımı.' },
        { prompt: '7. "before" veya "after" bağlacı ile evdeki bir rutinini yaz.', hint: 'After I come home, I ... / Before I sleep, I ...', mustIncludeAny: ['before', 'after'], minWords: 6, modelAnswer: 'After I finish my homework, I help my parents set the table.', explanation: 'Zaman bağlaçlarıyla günlük ev rutini.' }
      ]
    },

    'theme-5': {
      fillBlank: [
        { before: 'The street dancers', after: '(be) wonderful at last night’s festival!', answers: ['were'], explanation: 'Çoğul özne + "last night" → were.' },
        { before: 'I want', after: '(ride) the historic red tram along the avenue.', answers: ['to ride'], explanation: '"want" fiilinden sonra "to + V1" gelir: to ride.' },
        { before: 'She walks to the neighbourhood library', after: 'foot. (on / by)', answers: ['on'], explanation: 'Yürüyerek = on foot.' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Geçen Pazar köyde hava çok huzurluydu.', words: ['very peaceful', 'The village', 'last Sunday.', 'was'], correct: ['The village', 'was', 'very peaceful', 'last Sunday.'], explanation: 'Tekil özne + was + sıfat + zaman.' },
        { prompt: 'Anlam: Trafik sıkışıklığından kaçınmak için metroya biniyoruz.', words: ['to avoid', 'We take', 'traffic jams.', 'the underground'], correct: ['We take', 'the underground', 'to avoid', 'traffic jams.'], explanation: 'Özne + fiil + nesne + amaç.' },
        { prompt: 'Anlam: Şehir merkezinde yürümekten keyif alıyorum.', words: ['walking', 'I enjoy', 'downtown', 'in the evening.'], correct: ['I enjoy', 'walking', 'downtown', 'in the evening.'], explanation: 'enjoy + V-ing (Gerund).' }
      ],
      multipleChoice: [
        { q: 'The spectators who watch a live show or concert are the ______.', options: ['audience', 'lorry', 'platform', 'railway'], answer: 0, explanation: 'Audience = izleyici / seyirci topluluğu.' },
        { q: 'He goes to the train station ______ bus every morning.', options: ['by', 'on', 'in', 'at'], answer: 0, explanation: 'Ulaşım araçlarıyla "by" kullanılır: by bus.' },
        { q: 'Yesterday’s festival wasn’t crowded, ______?', options: ['was it', 'wasn’t it', 'were they', 'did it'], answer: 0, explanation: 'Olumsuz "wasn’t" → olumlu Question Tag: was it?' }
      ],
      openEnded: [
        { prompt: '6. Okula veya kütüphaneye hangi ulaşım aracıyla gittiğini "by ..." veya "on foot" ile yaz.', hint: 'I go to school by bus / on foot...', mustIncludeAny: ['by ', 'on foot'], minWords: 5, modelAnswer: 'I usually go to school on foot, but on rainy days I go by tram.', explanation: 'Ulaşım edatları: by + araç / on foot.' },
        { prompt: '7. "enjoy + V-ing" veya "want + to V1" kalıbıyla mahallende yapmayı sevdiğin bir etkinliği yaz.', hint: 'I enjoy ...ing / I want to ...', mustIncludeAny: ['enjoy', 'want to', 'love', 'like'], minWords: 6, modelAnswer: 'I enjoy cycling in our peaceful neighbourhood park with my friends.', explanation: 'Gerund (V-ing) veya Infinitive (to + V1) kullanımı.' }
      ]
    },

    'theme-6': {
      fillBlank: [
        { before: 'We', after: '(explore) a famous Italian street market last July.', answers: ['explored'], explanation: 'Düzenli fiil: explore → explored.' },
        { before: 'Did you', after: '(taste) the homemade apple pie?', answers: ['taste'], explanation: '"Did" sorusunda fiil yalın (V1) olur: taste.' },
        { before: 'People in France are', after: 'and live in cities like Paris.', answers: ['French'], explanation: 'France → French.' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Geçen yaz geleneksel Japon yemeklerini denedik.', words: ['traditional', 'We tried', 'last summer.', 'Japanese food'], correct: ['We tried', 'traditional', 'Japanese food', 'last summer.'], explanation: 'Simple Past: Özne + tried + sıfat + isim + zaman.' },
        { prompt: 'Anlam: Ana yemekten önce sıcak çorba sipariş ettik.', words: ['warm soup', 'We ordered', 'the main course.', 'before'], correct: ['We ordered', 'warm soup', 'before', 'the main course.'], explanation: 'Özne + fiil + nesne + zaman ifadesi.' },
        { prompt: 'Anlam: Turistler kültürel mirası her yerde fotoğrafladı.', words: ['cultural heritage', 'Tourists', 'everywhere.', 'photographed'], correct: ['Tourists', 'photographed', 'cultural heritage', 'everywhere.'], explanation: 'Özne + V-ed + nesne + yer zamiri.' }
      ],
      multipleChoice: [
        { q: 'Which word means "made at home, not bought from a factory"?', options: ['Homemade', 'Spicy', 'Sour', 'Crowded'], answer: 0, explanation: 'Homemade = ev yapımı.' },
        { q: 'We looked ______ for the missing map, and finally found it on the desk.', options: ['everywhere', 'nowhere', 'nobody', 'nothing'], answer: 0, explanation: 'Everywhere = her yerde.' },
        { q: 'They enjoyed the cultural heritage tour, ______?', options: ['didn’t they', 'did they', 'weren’t they', 'don’t they'], answer: 0, explanation: 'Olumlu "enjoyed" → didn’t they?' }
      ],
      openEnded: [
        { prompt: '6. En sevdiğin yemeği 2 tat sıfatı (spicy, sour, crunchy, flavourful, homemade...) kullanarak tanıt.', hint: 'My favourite dish is ... It is ...', mustIncludeAny: ['spicy', 'sour', 'crunchy', 'flavourful', 'homemade', 'delicious'], minWords: 6, modelAnswer: 'My favourite dish is homemade börek because it is crunchy and flavourful.', explanation: 'Yemek ve tat sıfatlarıyla betimleme.' },
        { prompt: '7. Geçen tatilde yapmadığın bir şeyi "didn’t + V1" ile yaz.', hint: 'Last holiday, I didn’t ...', mustIncludeAny: ['didn\'t', 'didn’t', 'did not'], minWords: 5, modelAnswer: 'Last summer, we didn’t travel abroad, but we explored our own city.', explanation: 'Olumsuz geçmiş zaman: didn’t + V1.' }
      ]
    },

    'theme-7': {
      fillBlank: [
        { before: 'Last weekend, our scout group', after: '(go) camping near the waterfall.', answers: ['went'], explanation: 'Go → went (düzensiz fiil).' },
        { before: 'We', after: 'recycle glass, paper, and metal bottles. (must / mustn’t)', answers: ['must'], explanation: 'Geri dönüşüm güçlü bir sorumluluktur → must.' },
        { before: 'People should use', after: 'plastic to keep the oceans clean. (less / many)', answers: ['less'], explanation: 'Sayılamayan "plastic" ile "daha az": less.' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Geçen ay ormanda çok fazla çöp gördük.', words: ['a lot of', 'We saw', 'in the forest', 'rubbish', 'last month.'], correct: ['We saw', 'a lot of', 'rubbish', 'in the forest', 'last month.'], explanation: 'see → saw (düzensiz geçmiş zaman).' },
        { prompt: 'Anlam: Nehirleri kirletmemeli ve suyu korumalıyız.', words: ['pollute rivers', 'We mustn’t', 'save water.', 'and we must'], correct: ['We mustn’t', 'pollute rivers', 'and we must', 'save water.'], explanation: 'mustn’t + V1 ve must + V1 yapısı.' },
        { prompt: 'Anlam: Okulumuz çevre dostu bir kampanya başlattı.', words: ['an eco-friendly', 'Our school', 'campaign.', 'started'], correct: ['Our school', 'started', 'an eco-friendly', 'campaign.'], explanation: 'Simple Past olumlu cümle.' }
      ],
      multipleChoice: [
        { q: 'Which verb is the IRREGULAR past form of "take"?', options: ['taked', 'took', 'taken', 'taking'], answer: 1, explanation: 'Take → took.' },
        { q: 'You ______ bring a tent; the camp already provides cabins for everyone.', options: ['mustn’t', 'don’t have to', 'must', 'has to'], answer: 1, explanation: 'Gerek yok anlamında "don’t have to" kullanılır.' },
        { q: 'Dirty gas coming out of factory chimneys is called ______.', options: ['smoke', 'rafting', 'sailing', 'cycling'], answer: 0, explanation: 'Smoke = duman.' }
      ],
      openEnded: [
        { prompt: '6. Okulunda çevre dostu bir kampanya başlatsan hangi sloganı yazardın? ("must / save / recycle" kullan)', hint: 'We must ... to protect our Earth!', mustIncludeAny: ['must', 'save', 'recycle', 'protect', 'reduce', 'eco'], minWords: 5, modelAnswer: 'We must reduce plastic waste and recycle every day to protect nature!', explanation: 'Çevre kampanyası sloganı.' },
        { prompt: '7. "too much", "less" veya "a little" kullanarak çevreyle ilgili 1 cümle yaz.', hint: 'We should use less ... / Factories produce too much ...', mustIncludeAny: ['too much', 'less', 'a little', 'most'], minWords: 5, modelAnswer: 'People should use less energy and recycle more paper at home.', explanation: 'Miktar belirteçleriyle çevre bilinci cümlesi.' }
      ]
    },

    'theme-8': {
      fillBlank: [
        { before: 'I believe astronauts', after: '(explore) Mars in the near future.', answers: ['will explore'], explanation: '"I believe" + gelecek tahmini → will explore.' },
        { before: 'Look at those icy winds! There is', after: 'be a blizzard tonight.', answers: ['going to'], explanation: 'Açık kanıtlı tahmin: is going to.' },
        { before: 'The largest planet in our Solar System is', after: '.', answers: ['Jupiter'], explanation: 'En büyük gezegen: Jupiter.' }
      ],
      dragDrop: [
        { prompt: 'Anlam: Yarın arkadaşlarımla uzay müzesini ziyaret edeceğiz.', words: ['are going to', 'My friends and I', 'the space museum', 'visit', 'tomorrow.'], correct: ['My friends and I', 'are going to', 'visit', 'the space museum', 'tomorrow.'], explanation: 'Planlı gelecek: are going to + V1.' },
        { prompt: 'Anlam: Bence robotlar gelecekte insanlara yardım edecek.', words: ['will help', 'I think', 'in the future.', 'robots', 'people'], correct: ['I think', 'robots', 'will help', 'people', 'in the future.'], explanation: 'I think + özne + will + V1.' },
        { prompt: 'Anlam: Güneş enerjisi temiz bir enerji kaynağıdır.', words: ['a clean', 'Solar energy', 'energy source.', 'is'], correct: ['Solar energy', 'is', 'a clean', 'energy source.'], explanation: 'Tanım cümlesi.' }
      ],
      multipleChoice: [
        { q: 'Which planet is the FARTHEST from the Sun in our Solar System?', options: ['Mercury', 'Earth', 'Jupiter', 'Neptune'], answer: 3, explanation: 'Güneş’e en uzak gezegen Neptün’dür (Neptune).' },
        { q: 'A long period without any rain that dries up rivers is a ______.', options: ['drought', 'flood', 'blizzard', 'hurricane'], answer: 0, explanation: 'Drought = kuraklık.' },
        { q: 'Scientists will find cleaner energy sources, ______?', options: ['will they', 'won’t they', 'don’t they', 'aren’t they'], answer: 1, explanation: 'Olumlu "will" → olumsuz Question Tag: won’t they?' }
      ],
      openEnded: [
        { prompt: '6. Güneş Sistemindeki en sevdiğin gezegeni ve neden sevdiğini 1 cümleyle yaz.', hint: 'My favourite planet is ... because ...', mustIncludeAny: ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'planet'], minWords: 6, modelAnswer: 'My favourite planet is Saturn because it has bright icy rings around it.', explanation: 'Gezegen bilgisi + neden-sonuç (because).' },
        { prompt: '7. Bir aşırı hava olayından (drought, flood, hurricane, blizzard) bahseden 1 gelecek cümlesi yaz.', hint: 'If we protect Earth, there won’t be ... / Look at the clouds, there is going to be ...', mustIncludeAny: ['drought', 'flood', 'hurricane', 'blizzard', 'will', 'won', 'going to'], minWords: 6, modelAnswer: 'I hope scientists will predict hurricanes early to keep everyone safe.', explanation: 'Aşırı hava olayları ve gelecek zaman kullanımı.' }
      ]
    }
  };

  function applyMoreActivities() {
    const themes = global.ENG_THEMES;
    if (!Array.isArray(themes)) return;

    themes.forEach(function (t) {
      const m = ACTIVITY_MORE[t.id];
      if (!m || t._activitiesBoosted) return;
      t._activitiesBoosted = true;

      if (m.fillBlank && t.activities && t.activities.fillBlank) {
        t.activities.fillBlank.items = t.activities.fillBlank.items.concat(m.fillBlank);
      }
      if (m.dragDrop && t.activities && t.activities.dragDrop) {
        t.activities.dragDrop.puzzles = t.activities.dragDrop.puzzles.concat(m.dragDrop);
      }
      if (m.multipleChoice && t.activities && t.activities.multipleChoice) {
        t.activities.multipleChoice.items = t.activities.multipleChoice.items.concat(m.multipleChoice);
      }
      if (m.openEnded && t.activities && t.activities.openEnded) {
        t.activities.openEnded.items = t.activities.openEnded.items.concat(m.openEnded);
      }
    });
  }

  applyMoreActivities();
})(window);
