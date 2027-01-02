/**
 * ASIES İngilizce — Konu Anlatımı & Sade Özet Zenginleştirme Modülü (eng-enrich-lessons.js)
 * - 8 ünitenin 32 konu anlatımı bölümünü tablo, örnek diyalog ve sık yapılan hata kutularıyla zenginleştirir.
 * - Özet Bilgiler sekmesine "1 Dakikada Ünite Özeti", basit kural satırları ve akılda kalıcı mini kartlar ekler.
 */
(function (global) {
  'use strict';

  const LESSON_ENRICH = {
    'theme-1': {
      quickCheat: [
        'He / She / It öznelerinde geniş zamanda fiile -s / -es gelir; soruda Does gelir ve fiil yalın kalır.',
        'Sıklık zarfları (always, usually, often, sometimes, never) normal fiilden ÖNCE, am/is/are\'dan SONRA yazılır.',
        'Ünlü sesle başlayan tekil isimde "an", ünsüz sesle başlayanda "a"; bilinen şeyde "the" kullanılır.'
      ],
      sections: [
        {
          tableHeaders: ['Özne', 'Olumlu (+)', 'Olumsuz (-)', 'Soru (?)'],
          tableRows: [
            ['I / You / We / They', 'study every day', 'don\'t study', 'Do you study?'],
            ['He / She / It', 'studies every day', 'doesn\'t study', 'Does she study?']
          ],
          dialogue: [
            { spk: 'Ece', en: 'How often do you visit the school library?', tr: 'Okul kütüphanesine ne sıklıkla gidersin?' },
            { spk: 'Kerem', en: 'I usually go twice a week. My sister always reads there.', tr: 'Genellikle haftada iki kez giderim. Kız kardeşim her zaman orada okur.' }
          ],
          watchOut: '"Does she studies?" YANLIŞ ❌ → "Does she study?" DOĞRU ✅ (Does gelince fiildeki -s düşer!)'
        },
        {
          tableHeaders: ['Yapı', 'Ne Zaman Kullanılır?', 'Örnek'],
          tableRows: [
            ['a / an', 'Tekil, ilk kez bahsedilen (ünsüz: a / ünlü: an)', 'a ruler, an eraser, an hour'],
            ['the', 'İkimizin de bildiği belirli bir nesne', 'Close the classroom door.'],
            ['Emir (V1 / Don\'t V1)', 'Kural, yönerge ve uyarı verirken', 'Listen carefully! / Don\'t run!']
          ],
          dialogue: [
            { spk: 'Teacher', en: 'Open your notebooks and write an example sentence.', tr: 'Defterlerinizi açın ve bir örnek cümle yazın.' },
            { spk: 'Ali', en: 'Sure! Don\'t forget to underline the new word, Deniz.', tr: 'Tabii! Yeni kelimenin altını çizmeyi unutma Deniz.' }
          ],
          watchOut: 'a/an seçiminde harfe değil OKUNUŞA bakılır: "an hour" (h okunmaz), "a university" (yu diye okunur).'
        },
        {
          tableHeaders: ['Özne Zamiri', 'Nesne Zamiri (Fiilden Sonra)', 'Örnek'],
          tableRows: [
            ['I / You', 'me / you', 'Please help me. / I hear you.'],
            ['He / She / It', 'him / her / it', 'Ask him. / Give her the book.'],
            ['We / They', 'us / them', 'Join us! / We respect them.']
          ],
          dialogue: [
            { spk: 'Selin', en: 'Who helps you with English projects?', tr: 'İngilizce projelerinde sana kim yardım eder?' },
            { spk: 'Mert', en: 'My teacher helps us every Friday after school.', tr: 'Öğretmenimiz her cuma okuldan sonra bize yardım eder.' }
          ],
          watchOut: '"Help I" YANLIŞ ❌ → "Help me" DOĞRU ✅. Fiilden veya edattan (to, with, for) sonra mutlaka nesne zamiri gelir.'
        },
        {
          tableHeaders: ['Kalıp / Edat', 'Kullanım Alanı', 'Örnek'],
          tableRows: [
            ['May I / Can I + V1?', 'Nazik izin isteme', 'May I borrow your dictionary?'],
            ['Let\'s + V1', 'Birlikte yapma önerisi', 'Let\'s decorate the board!'],
            ['on / in / at', 'on + gün/tarih | in + ay | at + saat', 'on 29 October, in May, at 08:30']
          ],
          dialogue: [
            { spk: 'Defne', en: 'May I hang this flag on the wall for 29 October?', tr: '29 Ekim için bu bayrağı duvara asabilir miyim?' },
            { spk: 'Teacher', en: 'Of course you may! Let\'s make our classroom shine.', tr: 'Elbette asabilirsin! Hadi sınıfımızı pırıl pırıl yapalım.' }
          ],
          watchOut: 'Tarihte gün varsa mutlaka "on" kullanılır: "in 23 April" YANLIŞ ❌ → "on 23 April" DOĞRU ✅.'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Her gün yapılan rutinler için Simple Present; He/She/It varsa fiile -s ekle!',
          miniCards: [
            { en: 'I walk / She walks', tr: 'Ben yürürüm / O yürür' },
            { en: 'Does he study?', tr: 'O ders çalışır mı?' },
            { en: 'always → never', tr: '%100 her zaman → %0 asla' }
          ]
        },
        {
          simpleRule: 'Okunuş ünlü ise "an", ünsüz ise "a"; sınıf kurallarında yalın fiil veya "Don\'t" kullan.',
          miniCards: [
            { en: 'an apple / a desk', tr: 'bir elma / bir sıra' },
            { en: 'Keep the class tidy.', tr: 'Sınıfı düzenli tut.' },
            { en: 'Don\'t shout!', tr: 'Bağırma!' }
          ]
        },
        {
          simpleRule: 'Fiilden önce Özne Zamiri (I, she, they), fiilden sonra Nesne Zamiri (me, her, them) gelir.',
          miniCards: [
            { en: 'Who? / When? / Where?', tr: 'Kim? / Ne zaman? / Nerede?' },
            { en: 'Support them', tr: 'Onları destekle' },
            { en: 'Listen to me', tr: 'Beni dinle' }
          ]
        },
        {
          simpleRule: 'Millî bayram tarihlerinde "on" kullan; okul sorumluluklarını nazikçe paylaş.',
          miniCards: [
            { en: 'on 23 April', tr: '23 Nisan\'da (Çocuk Bayramı)' },
            { en: 'on 29 October', tr: '29 Ekim\'de (Cumhuriyet Bayramı)' },
            { en: 'school assembly', tr: 'okul töreni / toplanması' }
          ]
        },
        {
          simpleRule: 'İzin isterken "May I...?", öneri yaparken "Let\'s..." kullan — ikisinden sonra da fiil yalındır!',
          miniCards: [
            { en: 'May I come in?', tr: 'İçeri girebilir miyim?' },
            { en: 'Let\'s work together!', tr: 'Hadi birlikte çalışalım!' },
            { en: 'at 8:30 / in October', tr: 'saat 8:30\'da / Ekim\'de' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 1. Ünite Altın Kartı',
        simpleRule: 'Bu 4 kalıbı bilirsen 1. ünite sorularının neredeyse tamamını kolayca çözersin!',
        points: [
          'Rutin: Every morning, I greet my teacher. (He/She → greets)',
          'Kural: Raise your hand! / Don\'t run in the corridor!',
          'İzin & Öneri: May I open the window? / Let\'s prepare a poster!',
          'Tarih: on Mondays, on 19 May, in September, at 9 o\'clock.'
        ],
        miniCards: [
          { en: 'responsibility', tr: 'sorumluluk' },
          { en: 'volunteer', tr: 'gönüllü' },
          { en: 'respect', tr: 'saygı göstermek' }
        ]
      }
    },

    'theme-2': {
      quickCheat: [
        'Şu an olan işler: am / is / are + V-ing (now, right now, Look!). Her zamanki rutinler: Simple Present (usually, every day).',
        'Question Tag (Onaylama Sorusu): Cümle olumluysa kuyruk olumsuz, cümle olumsuzsa kuyruk olumlu olur!',
        'Sıfat ismi niteler (careful student), Zarf fiili niteler (study carefully — çoğu -ly ile biter).'
      ],
      sections: [
        {
          tableHeaders: ['Zaman', 'Yapı', 'İpucu Kelimeler', 'Örnek'],
          tableRows: [
            ['Simple Present (Rutin)', 'V1 / V-s', 'always, usually, every day', 'She reads every night.'],
            ['Present Continuous (Şu an)', 'am/is/are + V-ing', 'now, right now, Look!, Listen!', 'She is reading right now.']
          ],
          dialogue: [
            { spk: 'Zeynep', en: 'What are you doing right now, Can?', tr: 'Şu anda ne yapıyorsun Can?' },
            { spk: 'Can', en: 'I usually study math on Tuesdays, but today I am revising English.', tr: 'Salıları genelde matematik çalışırım ama bugün İngilizce tekrar ediyorum.' }
          ],
          watchOut: '"I am study now" YANLIŞ ❌ → "I am studying now" DOĞRU ✅ (am/is/are varsa fiile mutlaka -ing gelir!).'
        },
        {
          tableHeaders: ['Ana Cümle', 'Kuyruk Soru (Question Tag)', 'Türkçe Anlamı'],
          tableRows: [
            ['You like English,', 'don\'t you?', 'İngilizceyi seviyorsun, değil mi?'],
            ['She doesn\'t talk loudly,', 'does she?', 'Yüksek sesle konuşmaz, değil mi?'],
            ['They are working hard,', 'aren\'t they?', 'Çok çalışıyorlar, değil mi?'],
            ['He isn\'t lazy,', 'is he?', 'Tembel değil, değil mi?']
          ],
          dialogue: [
            { spk: 'Beren', en: 'You review your notes every weekend, don\'t you?', tr: 'Notlarını her hafta sonu gözden geçiriyorsun, değil mi?' },
            { spk: 'Emir', en: 'Yes, I do! And we are preparing a quiz together, aren\'t we?', tr: 'Evet! Ve birlikte bir quiz hazırlıyoruz, değil mi?' }
          ],
          watchOut: 'Question Tag içinde her zaman ZAMİR kullanılır: "Ali is smart, isn\'t Ali?" YANLIŞ ❌ → "isn\'t he?" DOĞRU ✅.'
        },
        {
          tableHeaders: ['Tür', 'Kural', 'Örnekler'],
          tableRows: [
            ['Yüzlü Sayılar (100–500)', 'hundred + and + sayı', '245 = two hundred and forty-five'],
            ['Sıra Sayıları (1st–50th)', '1st first, 2nd second, 3rd third, diğerleri -th', '5th fifth, 12th twelfth, 21st twenty-first'],
            ['Zarflar (Adverbs)', 'Sıfat + -ly (fiili anlatır)', 'quiet → quietly, regular → regularly, good → well']
          ],
          dialogue: [
            { spk: 'Teacher', en: 'Read the 12th page silently and answer quietly.', tr: '12. sayfayı sessizce okuyun ve usulca cevaplayın.' },
            { spk: 'Efe', en: 'Got it! This is our 3rd project and I always check carefully.', tr: 'Anlaşıldı! Bu 3. projemiz ve hep dikkatlice kontrol ederim.' }
          ],
          watchOut: '"goodly" diye bir kelime YOKTUR ❌ → "good" sıfatının zarfı "well"dir ✅ (She speaks English well).'
        },
        {
          tableHeaders: ['Öğrenme Stili', 'Nasıl Çalışır?', 'Örnek Cümle'],
          tableRows: [
            ['Visual (Görsel)', 'Zihin haritası, renkli kartlar', 'I learn by drawing mind maps.'],
            ['Auditory (İşitsel)', 'Sesli okuma, dinleme', 'I learn by listening to dialogues.'],
            ['Hands-on (Uygulamalı)', 'Not yazma, oyun ve etkinlik', 'I learn by writing in my notebook.']
          ],
          dialogue: [
            { spk: 'Elif', en: 'How do you remember long English words?', tr: 'Uzun İngilizce kelimeleri nasıl hatırlıyorsun?' },
            { spk: 'Arda', en: 'I learn better by making colourful flashcards and testing myself!', tr: 'Renkli kelime kartları yapıp kendimi test ederek daha iyi öğreniyorum!' }
          ],
          watchOut: '"by" edatından sonra fiil -ing alır: "by write" YANLIŞ ❌ → "by writing" DOĞRU ✅.'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Rutin = Simple Present (every day), Şu an = Present Continuous (am/is/are + V-ing).',
          miniCards: [
            { en: 'Usually → studies', tr: 'Genellikle → çalışır' },
            { en: 'Right now → is studying', tr: 'Şu an → çalışıyor' },
            { en: 'Look! / Listen!', tr: 'Bak! / Dinle! (Şimdiki zaman ipucu)' }
          ]
        },
        {
          simpleRule: 'Onaylama sorusu (Question Tag) ters çalışır: (+) cümleye (-) kuyruk, (-) cümleye (+) kuyruk!',
          miniCards: [
            { en: 'is → isn\'t', tr: 'öyle, değil mi?' },
            { en: 'don\'t → do', tr: 'yapmazsın, değil mi?' },
            { en: 'How often?', tr: 'Ne sıklıkla?' }
          ]
        },
        {
          simpleRule: 'Sıra sayılarında 1st-2nd-3rd özel, 5th (fifth) ve 12th (twelfth) yazımına dikkat et!',
          miniCards: [
            { en: '1st / 2nd / 3rd', tr: 'first / second / third' },
            { en: '12th / 20th', tr: 'twelfth / twentieth' },
            { en: '315', tr: 'three hundred and fifteen' }
          ]
        },
        {
          simpleRule: 'Zarf = "Nasıl?" sorusunun cevabıdır. Çoğu sıfata -ly ekle, "good" yerine "well" yaz!',
          miniCards: [
            { en: 'careful → carefully', tr: 'dikkatli → dikkatlice' },
            { en: 'silent → silently', tr: 'sessiz → sessizce' },
            { en: 'good → well', tr: 'iyi → iyi bir şekilde' }
          ]
        },
        {
          simpleRule: 'Sınıf içinde akıllı çalış: beyin fırtınası yap, not tut, kısa molalar ver.',
          miniCards: [
            { en: 'brainstorming', tr: 'beyin fırtınası' },
            { en: 'by writing notes', tr: 'not yazarak' },
            { en: 'flashcard', tr: 'kelime kartı' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 2. Ünite Altın Kartı',
        simpleRule: 'Zaman ipucuna bak → kuyruk soruyu ters kur → fiili niteleyen kelimeye -ly ekle!',
        points: [
          'Now / Today / Look! görürsen → am/is/are + V-ing seç.',
          'Always / Twice a week görürsen → V1 / V-s seç.',
          'Question Tag: Yardımcı fiili kopyala, işaretini ters çevir, özneyi zamir yap.',
          'Çalışma yöntemi: by + V-ing (by reading, by practising).'
        ],
        miniCards: [
          { en: 'regularly', tr: 'düzenli olarak' },
          { en: 'effective', tr: 'etkili' },
          { en: 'once / twice a week', tr: 'haftada bir / iki kez' }
        ]
      }
    },

    'theme-3': {
      quickCheat: [
        'Sahiplik: I/You/We/They + have got | He/She/It + has got. "Kimin?" = Whose...?',
        '2 şeyi karşılaştırırken (Comparative): kısa sıfat + -er than (taller than) | uzun sıfat: more ... than.',
        'Grup içinde "EN" (Superlative): the + kısa sıfat + -est (the tallest) | uzun sıfat: the most ...'
      ],
      sections: [
        {
          tableHeaders: ['Özne', 'Olumlu (+)', 'Olumsuz (-)', 'Soru (?)'],
          tableRows: [
            ['I / You / We / They', 'have got', 'haven\'t got', 'Have you got...?'],
            ['He / She / It', 'has got', 'hasn\'t got', 'Has she got...?']
          ],
          dialogue: [
            { spk: 'Nehir', en: 'Whose blue backpack is this?', tr: 'Bu mavi sırt çantası kimin?' },
            { spk: 'Yusuf', en: 'It\'s Kerem\'s backpack. He has got a silver watch inside it too.', tr: 'O Kerem\'in çantası. İçinde gümüş bir saati de var.' }
          ],
          watchOut: '"Who backpack" YANLIŞ ❌ → "Whose backpack" DOĞRU ✅ (Who = kim, Whose = kimin).'
        },
        {
          tableHeaders: ['Sıfat Türü', 'Comparative (Daha ...)', 'Örnek Cümle'],
          tableRows: [
            ['Kısa sıfat (1 hece)', 'sıfat + -er + than', 'Ali is taller than Efe.'],
            ['Sonu -y ile biten', '-y düşer → -ier + than', 'My desk is tidier than yours.'],
            ['Uzun sıfat (2+ hece)', 'more + sıfat + than', 'Books are more useful than TV.'],
            ['Düzensizler', 'good→better, bad→worse', 'Today is better than yesterday.']
          ],
          dialogue: [
            { spk: 'Ada', en: 'Is your sister older than you?', tr: 'Ablan senden daha büyük mü?' },
            { spk: 'Kaan', en: 'Yes, she is taller and more patient than me.', tr: 'Evet, benden daha uzun ve daha sabırlı.' }
          ],
          watchOut: '"more taller" YANLIŞ ❌ → Ya "-er" ya "more" kullanılır, ikisi birden ASLA kullanılmaz!'
        },
        {
          tableHeaders: ['Sıfat Türü', 'Superlative (En ...)', 'Örnek Cümle'],
          tableRows: [
            ['Kısa sıfat', 'the + sıfat + -est', 'She is the fastest runner.'],
            ['Sonu -y ile biten', 'the + -iest', 'He is the funniest boy in class.'],
            ['Uzun sıfat', 'the most + sıfat', 'This is the most interesting book.'],
            ['Düzensizler', 'the best / the worst', 'You are the best friend ever!']
          ],
          dialogue: [
            { spk: 'Deniz', en: 'Who is the most organized student in 6-A?', tr: '6-A sınıfındaki en düzenli öğrenci kim?' },
            { spk: 'Sude', en: 'Definitely Mira! She also has the neatest handwriting.', tr: 'Kesinlikle Mira! En düzgün el yazısı da onda.' }
          ],
          watchOut: 'Superlative önünde "the" kelimesini unutma: "best student" yerine "the best student" ✅.'
        },
        {
          tableHeaders: ['Soru Kalıbı', 'Ne Sorar?', 'Örnek Cevap'],
          tableRows: [
            ['What does s/he look like?', 'Dış görünüş (saç, boy, göz)', 'She is tall with wavy brown hair.'],
            ['What is s/he like?', 'Kişilik / karakter', 'He is honest, polite and helpful.'],
            ['What does s/he like?', 'Sevdiği hobiler', 'She likes drawing and cycling.']
          ],
          dialogue: [
            { spk: 'Ege', en: 'What is your new classmate like?', tr: 'Yeni sınıf arkadaşın nasıl biri (karakteri)?' },
            { spk: 'Lina', en: 'She is very kind and cheerful. And she has got curly dark hair.', tr: 'Çok kibar ve neşeli. Ayrıca kıvırcık koyu saçları var.' }
          ],
          watchOut: '"What is he like?" sorusuna "He likes football" deme ❌! Bu soru karakteri sorar: "He is friendly" ✅.'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Sahip olmak için "have got / has got", kimin olduğunu sormak için "Whose...?" kullan!',
          miniCards: [
            { en: 'He has got glasses.', tr: 'Onun gözlüğü var.' },
            { en: 'Whose wallet is it?', tr: 'Bu cüzdan kimin?' },
            { en: 'It is Ela\'s necklace.', tr: 'O, Ela\'nın kolyesi.' }
          ]
        },
        {
          simpleRule: '2 şeyi kıyaslıyorsan cümlede mutlaka "than" olur: kısa → -er, uzun → more!',
          miniCards: [
            { en: 'faster than', tr: '...dan daha hızlı' },
            { en: 'more creative than', tr: '...dan daha yaratıcı' },
            { en: 'good → better', tr: 'iyi → daha iyi' }
          ]
        },
        {
          simpleRule: '3+ kişi/şey içinde "EN" diyorsan önüne "the" koy: kısa → -est, uzun → the most!',
          miniCards: [
            { en: 'the tallest', tr: 'en uzun' },
            { en: 'the most helpful', tr: 'en yardımsever' },
            { en: 'bad → the worst', tr: 'kötü → en kötü' }
          ]
        },
        {
          simpleRule: 'Dış görünüş için "look like", karakter için sadece "is ... like?" sor!',
          miniCards: [
            { en: 'straight / wavy / curly', tr: 'düz / dalgalı / kıvırcık (saç)' },
            { en: 'patient & polite', tr: 'sabırlı ve kibar' },
            { en: 'independent', tr: 'bağımsız, kendi işini gören' }
          ]
        },
        {
          simpleRule: 'Yazım kuralı: sonu -y → -ier/-iest (tidy→tidier), kısa ses + tek ünsüz → çift harf (big→bigger).',
          miniCards: [
            { en: 'big → bigger', tr: 'büyük → daha büyük' },
            { en: 'slim → slimmer', tr: 'ince → daha ince' },
            { en: 'funny → the funniest', tr: 'komik → en komik' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 3. Ünite Altın Kartı',
        simpleRule: '2 kişi = than (-er / more), Tüm sınıf/dünya = the (-est / the most), 2 düzensiz = better/best & worse/worst!',
        points: [
          'Have got (I/You/We/They) vs. Has got (He/She/It).',
          'Comparative: Ali is tidier than Mert. / Science is more exciting than TV.',
          'Superlative: Everest is the highest mountain. / She is the best singer.',
          'Look like = dış görünüş | Be like = kişilik.'
        ],
        miniCards: [
          { en: 'trainers / wallet', tr: 'spor ayakkabı / cüzdan' },
          { en: 'brilliant', tr: 'parlak / harika' },
          { en: 'organized', tr: 'düzenli / planlı' }
        ]
      }
    },

    'theme-4': {
      quickCheat: [
        'Kişisel kesin gelecek planı (randevu/ziyaret): Present Continuous (We are visiting my aunt tomorrow).',
        'Sabit saatli tarife (tren, uçak, okul, müze): Simple Present (The train leaves at 08:00).',
        'Dönüşlü zamirler: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.'
      ],
      sections: [
        {
          tableHeaders: ['Meslek', 'Çalışma Yeri', 'Ne Yapar?'],
          tableRows: [
            ['a dentist / a doctor', 'in a clinic / hospital', 'looks after teeth / patients'],
            ['a professor', 'at a university', 'teaches students & does research'],
            ['a lawyer / an officer', 'in an office / city hall', 'defends rights / serves citizens'],
            ['a journalist', 'for a newspaper / TV', 'writes news and interviews people']
          ],
          dialogue: [
            { spk: 'Mina', en: 'What does your mother do and where do you live?', tr: 'Annen ne iş yapar ve nerede yaşıyorsunuz?' },
            { spk: 'Tuna', en: 'She is a dentist. We live in a detached house with a green garden.', tr: 'O bir diş hekimi. Yeşil bahçeli müstakil bir evde yaşıyoruz.' }
          ],
          watchOut: 'Mesleklerden önce mutlaka "a / an" kullanılır: "He is lawyer" YANLIŞ ❌ → "He is a lawyer" DOĞRU ✅.'
        },
        {
          tableHeaders: ['Gelecek Durumu', 'Hangi Zaman?', 'Örnek'],
          tableRows: [
            ['Kişisel kesin plan / takvim', 'Present Continuous (am/is/are + V-ing)', 'We are having dinner with my uncle tonight.'],
            ['Ulaşım / kurum saat tarifesi', 'Simple Present (V1 / V-s)', 'The bus departs at 07:45 tomorrow.']
          ],
          dialogue: [
            { spk: 'Ömer', en: 'What are you doing this Sunday?', tr: 'Bu pazar ne yapıyorsun?' },
            { spk: 'Asya', en: 'We are visiting my grandparents! Our train leaves at 9 am.', tr: 'Büyükannemleri ziyaret ediyoruz! Trenimiz sabah 9\'da kalkıyor.' }
          ],
          watchOut: 'Tren, uçak, sinema ve ders saatlerinde gelecekten bahsetsek bile Simple Present (leaves, starts, opens) kullanılır!'
        },
        {
          tableHeaders: ['Özne', 'Dönüşlü Zamir', 'Örnek ("kendi başına")'],
          tableRows: [
            ['I / You (tekil)', 'myself / yourself', 'I cooked soup by myself.'],
            ['He / She / It', 'himself / herself / itself', 'She tidied her room herself.'],
            ['We / You (çoğul) / They', 'ourselves / yourselves / themselves', 'We decorated the hall ourselves.']
          ],
          dialogue: [
            { spk: 'Mom', en: 'Who helped you pack your school bag?', tr: 'Okul çantanı hazırlamana kim yardım etti?' },
            { spk: 'Efe', en: 'Nobody! I packed it all by myself before dinner.', tr: 'Hiç kimse! Akşam yemeğinden önce tamamen kendim hazırladım.' }
          ],
          watchOut: 'Çoğul öznelerde "-self" değil "-selves" yazılır: "ourself / themself" YANLIŞ ❌ → "ourselves / themselves" DOĞRU ✅.'
        },
        {
          tableHeaders: ['Bağlaç', 'Anlamı', 'Örnek'],
          tableRows: [
            ['before', '...dan önce', 'Wash your hands before you eat.'],
            ['after', '...dan sonra', 'After I finish homework, I read a book.'],
            ['when', '...dığında / zaman', 'When dad comes home, we drink tea.']
          ],
          dialogue: [
            { spk: 'Dad', en: 'Please close the curtains upstairs before it gets dark.', tr: 'Hava kararmadan önce üst kattaki perdeleri kapat lütfen.' },
            { spk: 'Duru', en: 'Okay! After I close them, I will bring an extra blanket.', tr: 'Tamam! Onları kapattıktan sonra fazladan bir battaniye getireceğim.' }
          ],
          watchOut: '"furniture" (mobilya) sayılamayan bir isimdir: "furnitures" YANLIŞ ❌ → "new furniture" DOĞRU ✅.'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Mesleklerde "a/an" unutma; ev türleri: detached house (müstakil), flat/apartment (daire).',
          miniCards: [
            { en: 'a professor / an officer', tr: 'bir profesör / bir memur' },
            { en: 'upstairs / downstairs', tr: 'üst kat / alt kat' },
            { en: 'curtain / blanket', tr: 'perde / battaniye' }
          ]
        },
        {
          simpleRule: 'Kendi kesin planın = am/is/are + V-ing; tren-uçak-okul tarifesi = Simple Present!',
          miniCards: [
            { en: 'We are visiting tomorrow.', tr: 'Yarın ziyaret ediyoruz.' },
            { en: 'The flight takes off at 8.', tr: 'Uçak 8\'de kalkıyor.' },
            { en: 'The shop opens at 9.', tr: 'Dükkân 9\'da açılır.' }
          ]
        },
        {
          simpleRule: 'İşi kendin yaptıysan sonuna -self (tekil) veya -selves (çoğul) getir!',
          miniCards: [
            { en: 'by myself', tr: 'kendi başıma' },
            { en: 'by herself / himself', tr: 'kendi başına (kız / erkek)' },
            { en: 'by ourselves / themselves', tr: 'kendimiz / kendileri' }
          ]
        },
        {
          simpleRule: 'İki olayı sıraya koymak için before (önce), after (sonra), when (...dığında) kullan.',
          miniCards: [
            { en: 'before bed', tr: 'yatmadan önce' },
            { en: 'after dinner', tr: 'akşam yemeğinden sonra' },
            { en: 'when she arrives', tr: 'o geldiğinde' }
          ]
        },
        {
          simpleRule: 'Ev işlerini paylaşmak ve mobilyaları tanımak 4. ünitenin ana kelime grubudur.',
          miniCards: [
            { en: 'furniture (sayılamaz)', tr: 'mobilya' },
            { en: 'refrigerator', tr: 'buzdolabı' },
            { en: 'tidy the living room', tr: 'oturma odasını toplamak' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 4. Ünite Altın Kartı',
        simpleRule: 'Planın = -ing, Tarife = -s, Kendi işin = -self/-selves, Sıra = before/after/when!',
        points: [
          'Meslek + iş yeri: Dentist → clinic, Professor → university, Lawyer → office.',
          'Kesin ziyaret: I am meeting my cousins this Saturday.',
          'Tarife: The train arrives at 10:15.',
          'Dönüşlü: He fixed his bicycle by himself.'
        ],
        miniCards: [
          { en: 'detached house', tr: 'müstakil ev' },
          { en: 'journalist', tr: 'gazeteci' },
          { en: 'by ourselves', tr: 'kendi kendimize' }
        ]
      }
    },

    'theme-5': {
      quickCheat: [
        'Geçmişte durum ("idi / vardım"): I/He/She/It → was (wasn\'t) | You/We/They → were (weren\'t).',
        'like / love / enjoy / hate + V-ing (Gerund) | want / decide / plan / hope + to + V1 (Infinitive).',
        'Ulaşım: by bus, by tram, by underground — TEK İSTİSNA: on foot (yürüyerek)!'
      ],
      sections: [
        {
          tableHeaders: ['Özne', 'Olumlu (+)', 'Olumsuz (-)', 'Soru (?)'],
          tableRows: [
            ['I / He / She / It', 'was at home', 'wasn\'t busy', 'Was she there?'],
            ['You / We / They', 'were downtown', 'weren\'t late', 'Were you happy?']
          ],
          dialogue: [
            { spk: 'Batu', en: 'Were you at the street festival yesterday evening?', tr: 'Dün akşam sokak festivalinde miydin?' },
            { spk: 'Ece', en: 'Yes, I was! The music was amazing, wasn\'t it?', tr: 'Evet, oradaydım! Müzik harikaydı, değil mi?' }
          ],
          watchOut: '"You was" veya "We was" YANLIŞ ❌ → You/We/They ile her zaman "were" kullanılır ✅.'
        },
        {
          tableHeaders: ['Fiil Grubu', 'Sonrasında Ne Gelir?', 'Örnek'],
          tableRows: [
            ['like, love, enjoy, hate, mind', 'V-ing (Gerund)', 'I love riding the tram.'],
            ['want, decide, plan, need, hope', 'to + V1 (Infinitive)', 'We want to visit the museum.']
          ],
          dialogue: [
            { spk: 'Aras', en: 'Do you enjoy walking downtown?', tr: 'Şehir merkezinde yürümekten hoşlanır mısın?' },
            { spk: 'Nil', en: 'I hate waiting in traffic, so I want to walk in the quiet park.', tr: 'Trafikte beklemekten nefret ederim, bu yüzden sakin parkta yürümek istiyorum.' }
          ],
          watchOut: '"I enjoy to read" YANLIŞ ❌ → "I enjoy reading" DOĞRU ✅. "I want going" YANLIŞ ❌ → "I want to go" DOĞRU ✅.'
        },
        {
          tableHeaders: ['Edat', 'Anlamı', 'Örnek'],
          tableRows: [
            ['next to / opposite', 'yanında / karşısında', 'The bakery is opposite the park.'],
            ['between ... and ...', 'iki yerin arasında', 'The bank is between the café and school.'],
            ['by + araç / on foot', 'araçla / yürüyerek', 'by bus, by train, on foot']
          ],
          dialogue: [
            { spk: 'Tourist', en: 'Excuse me, how can I get to the railway station?', tr: 'Affedersiniz, tren istasyonuna nasıl gidebilirim?' },
            { spk: 'Kaan', en: 'Go straight ahead and turn left. You can get there on foot!', tr: 'Dümdüz git ve sola dön. Oraya yürüyerek gidebilirsin!' }
          ],
          watchOut: '"by foot" YANLIŞ ❌ → "on foot" DOĞRU ✅ (Yürüyerek daima "on foot"tur!).'
        },
        {
          tableHeaders: ['Şehir Merkezi (Downtown)', 'Köy / Kasaba (Village)', 'Karşılaştırma Örneği'],
          tableRows: [
            ['crowded, noisy, busy', 'quiet, peaceful, green', 'Downtown is noisier than a village.'],
            ['skyscrapers, traffic jam', 'clean air, small cottages', 'A village is more peaceful than a city.']
          ],
          dialogue: [
            { spk: 'Yaren', en: 'There was a huge traffic jam near the bridge two hours ago.', tr: 'İki saat önce köprünün yanında büyük bir trafik sıkışıklığı vardı.' },
            { spk: 'Emre', en: 'That\'s why I prefer taking the underground!', tr: 'İşte bu yüzden metroya binmeyi tercih ediyorum!' }
          ],
          watchOut: 'Geçmişte "vardı" demek için tekilde "There was", çoğulda "There were" kullanılır.'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Geçmiş zaman "to be": tekil = was, çoğul ve you = were! İpuçları: yesterday, last, ago.',
          miniCards: [
            { en: 'I was / They were', tr: 'Ben ...idim / Onlar ...idiler' },
            { en: 'There was / There were', tr: 'Vardı (tekil / çoğul)' },
            { en: 'wasn\'t it?', tr: 'öyleydi, değil mi?' }
          ]
        },
        {
          simpleRule: 'Duygu fiilleri (love, enjoy, hate) → V-ing; istek/plan fiilleri (want, decide, plan) → to + V1!',
          miniCards: [
            { en: 'enjoy cycling', tr: 'bisiklet sürmekten hoşlanmak' },
            { en: 'hate waiting', tr: 'beklemekten nefret etmek' },
            { en: 'want to travel', tr: 'seyahat etmek istemek' }
          ]
        },
        {
          simpleRule: 'Tüm araçlar "by" alır (by tram, by underground), sadece yürümek "on foot"tur!',
          miniCards: [
            { en: 'by underground', tr: 'metro ile' },
            { en: 'on foot', tr: 'yürüyerek' },
            { en: 'railway platform', tr: 'tren peronu' }
          ]
        },
        {
          simpleRule: 'Yol tarifi kolay: Go straight (dümdüz git), turn left/right (sola/sağa dön), opposite (karşısında).',
          miniCards: [
            { en: 'next to', tr: 'yanında' },
            { en: 'between A and B', tr: 'A ile B arasında' },
            { en: 'opposite', tr: 'karşısında' }
          ]
        },
        {
          simpleRule: 'Şehir = crowded & noisy (kalabalık ve gürültülü), Köy = peaceful & quiet (huzurlu ve sakin).',
          miniCards: [
            { en: 'traffic jam', tr: 'trafik sıkışıklığı' },
            { en: 'skyscraper', tr: 'gökdelen' },
            { en: 'peaceful', tr: 'huzurlu / sakin' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 5. Ünite Altın Kartı',
        simpleRule: 'Geçmiş durum = was/were, Sevme fiili = -ing, İstek fiili = to + V1, Yürüyerek = on foot!',
        points: [
          'Was/Were: Yesterday, the street was busy and people were cheerful.',
          'Gerund vs Infinitive: I love taking photos. / I decided to buy a ticket.',
          'Yer tarifi: It is between the library and the post office.',
          'Ulaşım: by bus, by tram, by train — on foot!'
        ],
        miniCards: [
          { en: 'downtown', tr: 'şehir merkezi' },
          { en: 'perform', tr: 'sahnelemek' },
          { en: 'rush', tr: 'acele etmek' }
        ]
      }
    },

    'theme-6': {
      quickCheat: [
        'Düzenli fiillerde geçmiş zaman (Simple Past): fiil + -ed! Olumsuz: didn\'t + V1, Soru: Did + özne + V1?',
        'Ülke (Türkiye, Japan, Italy) vs. Milliyet/Dil (Turkish, Japanese, Italian) — her ikisi de BÜYÜK harfle başlar!',
        'somewhere (bir yer, +), anywhere (herhangi bir yer, ?/-), everywhere (her yer), nowhere (hiçbir yer).'
      ],
      sections: [
        {
          tableHeaders: ['Ülke (Country)', 'Milliyet / Dil', 'Başkent'],
          tableRows: [
            ['Türkiye / Italy / Spain', 'Turkish / Italian / Spanish', 'Ankara / Rome / Madrid'],
            ['Japan / France / Greece', 'Japanese / French / Greek', 'Tokyo / Paris / Athens'],
            ['Germany / Egypt / Mexico', 'German / Egyptian / Mexican', 'Berlin / Cairo / Mexico City']
          ],
          dialogue: [
            { spk: 'Aylin', en: 'Where is Yuki from and what language does she speak?', tr: 'Yuki nereli ve hangi dili konuşuyor?' },
            { spk: 'Deniz', en: 'She is from Japan. She is Japanese and speaks Japanese and English.', tr: 'O Japonya\'dan. Japon ve Japonca ile İngilizce konuşuyor.' }
          ],
          watchOut: 'İngilizcede ülke, milliyet ve dil adları cümle ortasında bile BÜYÜK harfle başlar: "french" ❌ → "French" ✅.'
        },
        {
          tableHeaders: ['Biçim', 'Kural', 'Örnek'],
          tableRows: [
            ['Olumlu (+)', 'Özne + fiil-ed', 'We visited the museum yesterday.'],
            ['Olumsuz (-)', 'Özne + didn\'t + V1 (yalın!)', 'She didn\'t visit the castle.'],
            ['Soru (?)', 'Did + özne + V1 (yalın!)', 'Did you cook pasta last night?']
          ],
          dialogue: [
            { spk: 'Selin', en: 'Did you enjoy the cultural festival last weekend?', tr: 'Geçen hafta sonu kültür festivalinden keyif aldın mı?' },
            { spk: 'Mert', en: 'Yes! We watched folk dances and tried traditional dishes.', tr: 'Evet! Halk oyunlarını izledik ve geleneksel yemekler denedik.' }
          ],
          watchOut: '"Did you watched?" veya "didn\'t cooked" YANLIŞ ❌ → Did / didn\'t gelince -ed DÜŞER: "Did you watch?" ✅.'
        },
        {
          tableHeaders: ['Kelime', 'Anlamı', 'Ne Zaman Kullanılır?'],
          tableRows: [
            ['everywhere', 'her yer(de)', 'Olumlu, olumsuz ve soru cümlelerinde'],
            ['somewhere', 'bir yer(de)', 'Olumlu cümlelerde (+): Let\'s go somewhere warm.'],
            ['anywhere', 'herhangi bir yer / hiçbir yer', 'Soru (?) ve olumsuz (-) cümlelerde: Did you go anywhere?'],
            ['nowhere', 'hiçbir yer', 'Olumlu yapılı cümlede olumsuz anlam verir: Nowhere to hide.']
          ],
          dialogue: [
            { spk: 'Waiter', en: 'Would you like a spicy appetizer or sweet dessert?', tr: 'Acılı bir başlangıç mı yoksa tatlı mı istersiniz?' },
            { spk: 'Ece', en: 'I\'d like lentil soup as a starter and grilled fish as the main course, please.', tr: 'Başlangıç olarak mercimek çorbası, ana yemek olarak ızgara balık lütfen.' }
          ],
          watchOut: '"I didn\'t go nowhere" YANLIŞ ❌ (çift olumsuzluk olmaz!) → "I didn\'t go anywhere" DOĞRU ✅.'
        },
        {
          tableHeaders: ['Yazım Kuralı (-ed)', 'Değişim', 'Örnekler'],
          tableRows: [
            ['Normal fiiller', '+ ed', 'watch → watched, cook → cooked'],
            ['Sonu -e ile biten', 'sadece + d', 'bake → baked, taste → tasted, live → lived'],
            ['Ünsüz + y', 'y → ied', 'try → tried, study → studied, carry → carried'],
            ['Kısa ses + tek ünsüz', 'son harf çift + ed', 'stop → stopped, plan → planned']
          ],
          dialogue: [
            { spk: 'Chef', en: 'We baked fresh bread and chopped organic ingredients this morning.', tr: 'Bu sabah taze ekmek pişirdik ve organik malzemeleri doğradık.' },
            { spk: 'Guest', en: 'Could I have the recipe, please? It tastes delicious!', tr: 'Tarifini alabilir miyim lütfen? Tadı nefis!' }
          ],
          watchOut: 'Ünlü + y bitenlerde "y" değişmez: "played", "stayed", "enjoyed" (plaied YANLIŞ ❌).'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Ülke (France) ≠ Milliyet/Dil (French). Hepsi büyük harfle başlar!',
          miniCards: [
            { en: 'Türkiye → Turkish', tr: 'Türkiye → Türk / Türkçe' },
            { en: 'Japan → Japanese', tr: 'Japonya → Japon / Japonca' },
            { en: 'heritage & tradition', tr: 'miras ve gelenek' }
          ]
        },
        {
          simpleRule: 'Geçmiş zaman düzenli fiil = +ed; ama cümlede Did veya didn\'t varsa fiil YALIN kalır!',
          miniCards: [
            { en: 'cooked / tried', tr: 'pişirdi / denedi' },
            { en: 'didn\'t cook', tr: 'pişirmedi (-ed yok!)' },
            { en: 'Did you try...?', tr: 'Denedin mi? (-ed yok!)' }
          ]
        },
        {
          simpleRule: 'Tatları bil: sweet (tatlı), salty (tuzlu), sour (ekşi), spicy (acılı), bitter (acı).',
          miniCards: [
            { en: 'appetizer / main course', tr: 'başlangıç / ana yemek' },
            { en: 'ingredients / recipe', tr: 'malzemeler / yemek tarifi' },
            { en: 'I\'d like ... please.', tr: '... almak istiyorum lütfen.' }
          ]
        },
        {
          simpleRule: 'Yer zamirleri: olumlu = somewhere, soru/olumsuz = anywhere, her yer = everywhere!',
          miniCards: [
            { en: 'somewhere warm', tr: 'sıcak bir yer' },
            { en: 'Did you go anywhere?', tr: 'Bir yere gittin mi?' },
            { en: 'everywhere', tr: 'her yer' }
          ]
        },
        {
          simpleRule: '-ed yazımı: -e → +d (baked), ünsüz+y → -ied (studied), kısa hece → çift harf (stopped).',
          miniCards: [
            { en: 'study → studied', tr: 'çalıştı' },
            { en: 'play → played', tr: 'oynadı (y düşmez)' },
            { en: 'stop → stopped', tr: 'durdu' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 6. Ünite Altın Kartı',
        simpleRule: 'Olumlu geçmiş = -ed, Olumsuz/Soru = didn\'t/Did + V1, Sipariş = I\'d like ..., Yer = some/any/everywhere!',
        points: [
          'Geçmiş zaman soru eki: She cooked soup, didn\'t she? / He didn\'t visit, did he?',
          'Restoranda nazik sipariş: "I\'d like a salad, please." / "Could I have water?"',
          'Kültürel miras kelimeleri: capital, cuisine, tradition, folk dance, festival.',
          'Somewhere (+) vs. Anywhere (? / -).'
        ],
        miniCards: [
          { en: 'cuisine', tr: 'mutfak kültürü' },
          { en: 'delicious', tr: 'lezzetli' },
          { en: 'traditional', tr: 'geleneksel' }
        ]
      }
    },

    'theme-7': {
      quickCheat: [
        'Düzensiz fiiller (Irregular Verbs) olumlu geçmişte 2. hâlini alır (go→went, see→saw); Did/didn\'t gelince 1. hâle döner!',
        'Yasak = mustn\'t (yapmamalısın) | Zorunluluk yok = don\'t have to (yapmak zorunda değilsin) — anlamları ÇOK FARKLIDIR!',
        'Sayılamayan isimle (water, plastic, energy): too much, less, a little | Çoğul sayılanla: many, most, a few.'
      ],
      sections: [
        {
          tableHeaders: ['V1 (Yalın)', 'V2 (Geçmiş - Olumlu)', 'Olumsuz / Soru (V1!)'],
          tableRows: [
            ['go / see / eat', 'went / saw / ate', 'didn\'t go / Did you see?'],
            ['swim / buy / take', 'swam / bought / took', 'didn\'t swim / Did she buy?'],
            ['make / write / have', 'made / wrote / had', 'didn\'t make / Did they have?']
          ],
          dialogue: [
            { spk: 'Kaan', en: 'Where did you go last summer?', tr: 'Geçen yaz nereye gittin?' },
            { spk: 'Defne', en: 'We went to the mountains, swam in a clean river and saw wild deer!', tr: 'Dağlara gittik, temiz bir nehirde yüzdük ve yaban geyikleri gördük!' }
          ],
          watchOut: '"goed", "swimmed", "buyed" diye kelimeler YOKTUR ❌ → went, swam, bought ✅. Soruda: "Did you went?" ❌ → "Did you go?" ✅.'
        },
        {
          tableHeaders: ['Kalıp', 'Anlamı', 'Örnek'],
          tableRows: [
            ['must / have to + V1', 'Zorunluluk / güçlü görev', 'We must protect endangered animals.'],
            ['mustn\'t + V1', 'KESİN YASAK (yapma!)', 'You mustn\'t light a fire in the forest!'],
            ['don\'t have to + V1', 'Gerek yok (istersen yapma)', 'It\'s Sunday; we don\'t have to wake up early.']
          ],
          dialogue: [
            { spk: 'Guide', en: 'Remember: we mustn\'t drop rubbish on the camping trail.', tr: 'Unutmayın: kamp parkuruna çöp atmamalıyız.' },
            { spk: 'Efe', en: 'Yes! And we have to sort plastic and paper into recycling bins.', tr: 'Evet! Ve plastikle kâğıdı geri dönüşüm kutularına ayırmalıyız.' }
          ],
          watchOut: 'Ormanda ateş yakmak için "don\'t have to" DEME ❌! Kesin yasaklarda mutlaka "mustn\'t" kullanılır ✅.'
        },
        {
          tableHeaders: ['Miktar Kelimesi', 'Hangi İsimle?', 'Örnek'],
          tableRows: [
            ['too much / less / a little', 'Sayılamayan (water, plastic, noise)', 'Use less plastic and save water.'],
            ['many / a few', 'Çoğul sayılan (trees, bottles)', 'We planted many trees.'],
            ['most / a lot of', 'Her ikisiyle de kullanılır', 'Most students recycle paper.']
          ],
          dialogue: [
            { spk: 'Ada', en: 'People waste too much water every day!', tr: 'İnsanlar her gün çok fazla su israf ediyor!' },
            { spk: 'Can', en: 'True! If we use less plastic and turn off taps, we can save nature.', tr: 'Doğru! Daha az plastik kullanır ve muslukları kapatırsak doğayı koruyabiliriz.' }
          ],
          watchOut: '"too much bottles" YANLIŞ ❌ → "too many bottles" DOĞRU ✅ (Sayılabilen çoğul = many, sayılamayan = much).'
        },
        {
          tableHeaders: ['Doğa Sorunu', 'Çözüm Önerisi (should / must)', 'Türkçesi'],
          tableRows: [
            ['Air & water pollution', 'We should cycle or take public transport.', 'Bisiklet veya toplu taşıma kullanmalıyız.'],
            ['Deforestation (Ormansızlaşma)', 'We must plant more trees.', 'Daha fazla ağaç dikmeliyiz.'],
            ['Energy waste', 'We should unplug devices and turn off lights.', 'Cihazları fişten çekmeli ve ışıkları kapatmalıyız.']
          ],
          dialogue: [
            { spk: 'Teacher', en: 'What should our class do for Eco-Week?', tr: 'Çevre Haftası için sınıfımız ne yapmalı?' },
            { spk: 'Mira', en: 'We should bring reusable bottles and never waste paper!', tr: 'Tekrar kullanılabilir mataralar getirmeli ve asla kâğıt israf etmemeliyiz!' }
          ],
          watchOut: 'must / mustn\'t / should / have to sonrasında fiil HER ZAMAN yalın (V1) gelir: "must protecting" ❌ → "must protect" ✅.'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Düzensiz fiillerin 2. hâlini ezberle (went, saw, swam, bought); Did/didn\'t varsa 1. hâle dön!',
          miniCards: [
            { en: 'go → went / see → saw', tr: 'gitti / gördü' },
            { en: 'swim → swam / buy → bought', tr: 'yüzdü / satın aldı' },
            { en: 'Did you go? (went yok!)', tr: 'Gittin mi?' }
          ]
        },
        {
          simpleRule: 'Yasak = mustn\'t, Gerek yok = don\'t have to, Güçlü görev = must / have to!',
          miniCards: [
            { en: 'must protect', tr: 'korumalıyız' },
            { en: 'mustn\'t pollute', tr: 'kirletmemeliyiz (yasak!)' },
            { en: 'don\'t have to hurry', tr: 'acele etmek zorunda değilsin' }
          ]
        },
        {
          simpleRule: 'Su, elektrik, plastik gibi sayılamayanlarda "too much / less / a little" kullan!',
          miniCards: [
            { en: 'too much plastic', tr: 'çok fazla plastik' },
            { en: 'use less water', tr: 'daha az su kullan' },
            { en: 'most students', tr: 'öğrencilerin çoğu' }
          ]
        },
        {
          simpleRule: 'Doğa sporları: hiking (yürüyüş), cycling (bisiklet), rafting, sailing (yelken), camping.',
          miniCards: [
            { en: 'protect / save', tr: 'korumak / tasarruf etmek' },
            { en: 'recycle / reusable', tr: 'geri dönüştürmek / tekrar kullanılabilir' },
            { en: 'rubbish / habitat', tr: 'çöp / doğal yaşam alanı' }
          ]
        },
        {
          simpleRule: 'Tavsiye verirken "should / shouldn\'t + V1" kullan; fiile asla -s veya -ing ekleme!',
          miniCards: [
            { en: 'should plant trees', tr: 'ağaç dikmeliyiz' },
            { en: 'shouldn\'t waste energy', tr: 'enerji israf etmemeliyiz' },
            { en: 'turn off the tap', tr: 'musluğu kapat' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 7. Ünite Altın Kartı',
        simpleRule: 'Düzensiz geçmiş = V2, Yasak = mustn\'t, Sayılamayan = less / too much, Çevre tavsiyesi = should!',
        points: [
          'En sık çıkan 8 düzensiz: go-went, see-saw, swim-swam, buy-bought, eat-ate, take-took, make-made, have-had.',
          'You mustn\'t cut down trees. (Kesin yasak)',
          'We must save water and use less plastic.',
          'Outdoor fun: trekking, cycling, rafting, camping, sailing.'
        ],
        miniCards: [
          { en: 'endangered', tr: 'nesli tükenmekte olan' },
          { en: 'pollution', tr: 'kirlilik' },
          { en: 'eco-friendly', tr: 'çevre dostu' }
        ]
      }
    },

    'theme-8': {
      quickCheat: [
        'Önceden planlanmış niyet & gözle görülen kanıt: am / is / are + going to + V1!',
        'Uzak gelecek tahmini (I think, probably, in 2050) & anlık karar / söz: will / won\'t + V1!',
        'Güneş Sistemi sırası: Mercury → Venus → Earth → Mars → Jupiter → Saturn → Uranus → Neptune.'
      ],
      sections: [
        {
          tableHeaders: ['Kullanım', 'Yapı', 'Örnek'],
          tableRows: [
            ['Plan / Niyet', 'am/is/are + going to + V1', 'We are going to build a model rocket.'],
            ['Gözle Görülen Kanıt', 'Look at...! + is going to + V1', 'Look at the dark clouds! It is going to rain.'],
            ['Olumsuz / Soru', 'isn\'t going to / Are you going to...?', 'Are you going to visit the planetarium?']
          ],
          dialogue: [
            { spk: 'Yusuf', en: 'Look at those black clouds in the sky!', tr: 'Gökyüzündeki şu kara bulutlara bak!' },
            { spk: 'Zeynep', en: 'Take your umbrella — it is going to rain very soon!', tr: 'Şemsiyeni al — çok yakında yağmur yağacak!' }
          ],
          watchOut: '"I going to travel" YANLIŞ ❌ → "am / is / are" yardımcı fiilini asla unutma: "I am going to travel" ✅.'
        },
        {
          tableHeaders: ['Kullanım', 'Yapı', 'Örnek'],
          tableRows: [
            ['Tahmin (I think / maybe)', 'will + V1', 'I think people will live on Mars in 2080.'],
            ['Olumsuz gelecek', 'won\'t (will not) + V1', 'Robots won\'t replace real teachers.'],
            ['Question Tag', 'will → won\'t / won\'t → will', 'She won\'t miss the show, will she?']
          ],
          dialogue: [
            { spk: 'Emir', en: 'Will flying electric taxis be common in 2050?', tr: '2050\'de uçan elektrikli taksiler yaygın olacak mı?' },
            { spk: 'Ece', en: 'I think they will! And clean energy will protect our planet.', tr: 'Bence olacaklar! Ve temiz enerji gezegenimizi koruyacak.' }
          ],
          watchOut: '"will to go" veya "will goes" YANLIŞ ❌ → will / won\'t sonrası fiil her zaman YALIN (V1) olur: "will go" ✅.'
        },
        {
          tableHeaders: ['Gezegen / Doğa Olayı', 'Öne Çıkan Özellik', 'Türkçesi'],
          tableRows: [
            ['Mercury / Jupiter', 'Closest to the Sun / Largest planet', 'Merkür (en yakın) / Jüpiter (en büyük)'],
            ['Mars / Saturn', 'The Red Planet / Famous bright rings', 'Mars (Kızıl Gezegen) / Satürn (halkalı)'],
            ['drought / flood / blizzard', 'No rain / Too much water / Heavy snowstorm', 'Kuraklık / Sel / Tipi (kar fırtınası)']
          ],
          dialogue: [
            { spk: 'Ali', en: 'Which planet has the most famous rings in our solar system?', tr: 'Güneş sistemimizde en ünlü halkalara sahip gezegen hangisi?' },
            { spk: 'Lina', en: 'Saturn! And Mars is called the Red Planet because of its rusty dust.', tr: 'Satürn! Mars da pas rengi tozundan dolayı Kızıl Gezegen diye bilinir.' }
          ],
          watchOut: 'Gezegen adları özel isimdir, büyük harfle başlar ve önlerine "the" konmaz: "Mars" ✅ ("the Mars" ❌). Sadece "the Sun" ve "the Moon" "the" alır!'
        },
        {
          tableHeaders: ['Karşılaştırma', 'be going to', 'will'],
          tableRows: [
            ['İpucu Kelimeler', 'already planned, bought tickets, Look!', 'I think, I hope, probably, in 2050'],
            ['Karar Zamanı', 'Konuşmadan ÖNCE karar verildi', 'Konuşma ANINDA karar / söz verildi'],
            ['Örnek', 'I bought paint. I am going to paint my room.', 'The phone is ringing. I will answer it!']
          ],
          dialogue: [
            { spk: 'Sude', en: 'We already bought telescope tickets; we are going to watch Saturn tonight!', tr: 'Teleskop biletlerini çoktan aldık; bu gece Satürn\'ü izleyeceğiz!' },
            { spk: 'Batu', en: 'Awesome! I hope we will see a shooting star too!', tr: 'Harika! Umarım kayan bir yıldız da görürüz!' }
          ],
          watchOut: '"will going to" diye bir yapı ASLA yoktur ❌! Ya "am/is/are going to" ya da sadece "will" seç.'
        }
      ],
      simpleSummaries: [
        {
          simpleRule: 'Önceden planladıysan veya gözünle kanıt görüyorsan (kara bulut!) → am/is/are going to + V1!',
          miniCards: [
            { en: 'am/is/are going to', tr: '...ecek / ...acak (plan & kanıt)' },
            { en: 'Look! It is going to snow.', tr: 'Bak! Kar yağacak.' },
            { en: 'Are you going to join?', tr: 'Katılacak mısın?' }
          ]
        },
        {
          simpleRule: '"I think / probably / in 2050" gibi tahminlerde ve anlık kararlarda → will / won\'t + V1!',
          miniCards: [
            { en: 'I think it will work.', tr: 'Bence işe yarayacak.' },
            { en: 'won\'t = will not', tr: '...meyecek / ...mayacak' },
            { en: 'won\'t she? / will she?', tr: 'öyle değil mi?' }
          ]
        },
        {
          simpleRule: '8 gezegen: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune!',
          miniCards: [
            { en: 'Mars = Red Planet', tr: 'Mars = Kızıl Gezegen' },
            { en: 'Jupiter = largest', tr: 'Jüpiter = en büyük gezegen' },
            { en: 'orbit / gravity / atmosphere', tr: 'yörünge / yer çekimi / atmosfer' }
          ]
        },
        {
          simpleRule: 'Aşırı hava olaylarını ayırt et: kuraklık (drought), sel (flood), tipi (blizzard), kasırga (hurricane).',
          miniCards: [
            { en: 'drought', tr: 'kuraklık (yağmursuz dönem)' },
            { en: 'flood', tr: 'sel / su baskını' },
            { en: 'blizzard / hurricane', tr: 'kar fırtınası / kasırga' }
          ]
        },
        {
          simpleRule: 'Kısa fark: Bilet/malzeme hazırsa "going to", hayal/tahminse "will" seç!',
          miniCards: [
            { en: 'Already planned → going to', tr: 'Plan hazır → going to' },
            { en: 'I think / Hope → will', tr: 'Tahmin / Umut → will' },
            { en: 'the Sun / the Moon', tr: 'Güneş / Ay ("the" alır)' }
          ]
        }
      ],
      extraSimpleSummary: {
        topic: 'Tek Bakışta 8. Ünite Altın Kartı',
        simpleRule: 'Plan/Kanıt = going to, Tahmin/Söz = will, İkisinden sonra da fiil hep YALIN (V1)!',
        points: [
          'going to: We bought materials. We are going to make a solar system model.',
          'will: I think astronauts will discover water on distant moons.',
          'En önemli 4 uzay kelimesi: planet, telescope, astronaut, atmosphere.',
          'En önemli 4 hava olayı: drought, flood, blizzard, hurricane.'
        ],
        miniCards: [
          { en: 'planetarium', tr: 'gözlemevi / gezegenevi' },
          { en: 'astronaut', tr: 'astronot' },
          { en: 'telescope', tr: 'teleskop' }
        ]
      }
    }
  };

  function applyLessonEnrichment() {
    const themes = global.ENG_THEMES;
    if (!Array.isArray(themes)) return;

    themes.forEach(function (t) {
      const data = LESSON_ENRICH[t.id];
      if (!data || t._lessonRichApplied) return;
      t._lessonRichApplied = true;

      t.quickCheat = data.quickCheat || [];

      if (t.lesson && Array.isArray(t.lesson.sections)) {
        t.lesson.sections.forEach(function (sec, idx) {
          const extra = data.sections && data.sections[idx];
          if (!extra) return;
          sec.tableHeaders = extra.tableHeaders;
          sec.tableRows = extra.tableRows;
          sec.dialogue = extra.dialogue;
          sec.watchOut = extra.watchOut;
        });
      }

      if (Array.isArray(t.summaries)) {
        t.summaries.forEach(function (sum, idx) {
          const sExtra = data.simpleSummaries && data.simpleSummaries[idx];
          if (!sExtra) return;
          sum.simpleRule = sExtra.simpleRule;
          sum.miniCards = sExtra.miniCards;
        });
        if (data.extraSimpleSummary) {
          t.summaries.push(data.extraSimpleSummary);
        }
      }
    });
  }

  applyLessonEnrichment();
})(window);
