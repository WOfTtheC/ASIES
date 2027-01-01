/**
 * ASIES İngilizce — Konu Bazlı "Konuyu Öğrendim mi?" Soruları (Bölüm 2: Theme 5–8)
 * Her ünitede öğrenilen 4 konu × 10 soru = 40 soru/ünite (160 soru)
 */
(function (global) {
  'use strict';

  const TOPIC_CHECKS_PART2 = {
    'theme-5': [
      {
        id: 't5_top1',
        shortTitle: 'Simple Past "to be" (was / were) & Question Tags',
        icon: '🕰️',
        questions: [
          { q: 'I ______ at the city library yesterday afternoon.', options: ['am', 'was', 'were', 'are'], answer: 1, explanation: '"I" + "yesterday" → was.' },
          { q: '______ your classmates at the street festival last Sunday?', options: ['Was', 'Were', 'Did', 'Are'], answer: 1, explanation: '"Your classmates" çoğul (they) + geçmiş → Were.' },
          { q: 'There ______ hundreds of cheerful visitors at the square last night.', options: ['was', 'were', 'is', 'are'], answer: 1, explanation: 'Çoğul ("hundreds of visitors") + geçmiş → There were.' },
          { q: 'The historic bridge was brightly lit yesterday, ______?', options: ['was it', 'wasn\'t it', 'weren\'t they', 'didn\'t it'], answer: 1, explanation: 'Olumlu "was" → olumsuz kuyruk: wasn\'t it?' },
          { q: 'We ______ late for the tram because we left home early.', options: ['wasn\'t', 'weren\'t', 'didn\'t', 'aren\'t'], answer: 1, explanation: '"We" olumsuz geçmiş "to be": weren\'t.' },
          { q: 'The street musicians weren\'t tired at all, ______?', options: ['were they', 'weren\'t they', 'was he', 'did they'], answer: 0, explanation: 'Olumsuz "weren\'t" → olumlu kuyruk: were they?' },
          { q: 'There ______ a huge traffic jam on the boulevard two hours ago.', options: ['were', 'was', 'are', 'is'], answer: 1, explanation: 'Tekil ("a huge traffic jam") + geçmiş → There was.' },
          { q: 'Where ______ you born, Kerem? — In Izmir!', options: ['was', 'were', 'did', 'are'], answer: 1, explanation: '"You" öznesiyle her zaman "were" kullanılır.' },
          { q: 'My sister ______ at home last night; she was at her aunt\'s house.', options: ['wasn\'t', 'weren\'t', 'isn\'t', 'didn\'t'], answer: 0, explanation: '"My sister" (she) olumsuz geçmiş → wasn\'t.' },
          { q: 'The city museum was crowded on Saturday, ______?', options: ['wasn\'t it', 'was it', 'isn\'t it', 'weren\'t it'], answer: 0, explanation: 'Olumlu "was" → wasn\'t it?' }
        ]
      },
      {
        id: 't5_top2',
        shortTitle: 'Gerunds (V-ing) & Infinitives (to + V1)',
        icon: '🧩',
        questions: [
          { q: 'My brother hates ______ in a long morning traffic jam.', options: ['wait', 'waits', 'waiting', 'waited'], answer: 2, explanation: '"hate" sonrası Gerund (V-ing): waiting.' },
          { q: 'We want ______ the historic clock tower this afternoon.', options: ['visiting', 'to visit', 'visit', 'visited'], answer: 1, explanation: '"want" sonrası Infinitive (to + V1): to visit.' },
          { q: 'Do you enjoy ______ photos of old streets and bridges?', options: ['take', 'to take', 'taking', 'took'], answer: 2, explanation: '"enjoy" sonrası her zaman V-ing: taking.' },
          { q: 'They decided ______ the underground instead of driving.', options: ['to take', 'taking', 'take', 'took'], answer: 0, explanation: '"decide" sonrası to + V1: to take.' },
          { q: 'Elif loves ______ her bicycle along the peaceful seaside path.', options: ['ride', 'riding', 'to riding', 'rode'], answer: 1, explanation: '"love" sonrası V-ing: riding.' },
          { q: 'I hope ______ a famous street artist perform next weekend.', options: ['seeing', 'to see', 'see', 'saw'], answer: 1, explanation: '"hope" sonrası to + V1: to see.' },
          { q: 'My classmates like ______ the nostalgic tram downtown.', options: ['riding', 'rode', 'rides', 'to riding'], answer: 0, explanation: '"like" sonrası V-ing: riding.' },
          { q: 'We need ______ two return tickets at the railway station.', options: ['buying', 'buy', 'to buy', 'bought'], answer: 2, explanation: '"need" sonrası to + V1: to buy.' },
          { q: 'She plans ______ a new bookshop near the central park.', options: ['to explore', 'exploring', 'explore', 'explored'], answer: 0, explanation: '"plan" sonrası to + V1: to explore.' },
          { q: 'I don\'t mind ______ to the neighbourhood library on sunny days.', options: ['walk', 'to walk', 'walking', 'walked'], answer: 2, explanation: '"don\'t mind" sonrası V-ing: walking.' }
        ]
      },
      {
        id: 't5_top3',
        shortTitle: 'Yer Edatları & Ulaşım Araçları',
        icon: '🚇',
        questions: [
          { q: 'The bookshop is ______ the bakery and the post office.', options: ['between', 'under', 'on', 'by'], answer: 0, explanation: 'İki yerin arasında: between ... and ...' },
          { q: 'Our school is very close, so I usually go there ______ foot.', options: ['by', 'on', 'in', 'at'], answer: 1, explanation: 'Yürüyerek daima "on foot"tur!' },
          { q: 'My parents travel across the city ______ underground every morning.', options: ['on', 'by', 'at', 'between'], answer: 1, explanation: 'Araçlarla "by" kullanılır: by underground.' },
          { q: 'The railway station is right ______ the city park — just cross the street.', options: ['opposite', 'between', 'under', 'in'], answer: 0, explanation: 'Yolun karşısında: opposite.' },
          { q: 'Passengers wait for their train on ______ 4.', options: ['platform', 'blanket', 'recipe', 'drought'], answer: 0, explanation: 'Tren peronu: platform.' },
          { q: 'A large truck that carries heavy goods on highways is a ______.', options: ['lorry', 'wallet', 'curtain', 'planet'], answer: 0, explanation: 'Lorry = kamyon.' },
          { q: 'The café is ______ the museum; they share the same wall.', options: ['next to', 'between', 'under', 'through'], answer: 0, explanation: 'Hemen yanında: next to.' },
          { q: 'Don\'t ______! We still have fifteen minutes before the ferry departs.', options: ['rush', 'perform', 'protect', 'bake'], answer: 0, explanation: 'Rush = acele etmek.' },
          { q: 'We went to the island ______ ferry and enjoyed the sea breeze.', options: ['on', 'by', 'at', 'under'], answer: 1, explanation: 'by + ulaşım aracı: by ferry.' },
          { q: 'The bus stop is right ______ the shopping mall entrance.', options: ['in front of', 'between', 'by', 'on foot'], answer: 0, explanation: 'Girişin önünde: in front of.' }
        ]
      },
      {
        id: 't5_top4',
        shortTitle: 'Yol Tarifi & Şehir Merkezi vs. Köy',
        icon: '🗺️',
        questions: [
          { q: 'Go ______ ahead and turn left at the traffic lights.', options: ['straight', 'opposite', 'between', 'peaceful'], answer: 0, explanation: 'Dümdüz git = Go straight ahead.' },
          { q: 'Downtown is much more ______ than a quiet mountain village.', options: ['crowded', 'silent', 'empty', 'peaceful'], answer: 0, explanation: 'Şehir merkezi daha kalabalıktır: crowded.' },
          { q: 'I love visiting my grandparents\' village because the air is clean and ______.', options: ['peaceful', 'noisy', 'crowded', 'busy'], answer: 0, explanation: 'Peaceful = huzurlu, sakin.' },
          { q: 'Very tall modern buildings in big cities are called ______.', options: ['skyscrapers', 'cottages', 'blankets', 'ingredients'], answer: 0, explanation: 'Gökdelenler: skyscrapers.' },
          { q: 'Local musicians will ______ traditional songs at the square tonight.', options: ['perform', 'rush', 'drop', 'pollute'], answer: 0, explanation: 'Perform = sahnelemek / konser vermek.' },
          { q: 'A: "Excuse me, ______ can I get to the post office?" — B: "Turn right here."', options: ['how', 'who', 'whose', 'when'], answer: 0, explanation: 'Yol tarifi sorusu: How can I get to...?' },
          { q: 'City streets are usually ______ than country roads during rush hour.', options: ['noisier', 'quieter', 'more peaceful', 'emptier'], answer: 0, explanation: 'İş çıkışında şehir yolları daha gürültülüdür: noisier.' },
          { q: 'Which time expression belongs to the PAST?', options: ['two days ago', 'right now', 'every Monday', 'tomorrow'], answer: 0, explanation: '"two days ago" (iki gün önce) geçmiş zaman zarfıdır.' },
          { q: 'Turn ______ at the corner and you will see the library on your left.', options: ['right', 'straight', 'opposite', 'between'], answer: 0, explanation: 'Köşeden sağa dön: Turn right.' },
          { q: 'Living in a village is ______ than living downtown because there is less traffic.', options: ['more peaceful', 'noisier', 'more crowded', 'busier'], answer: 0, explanation: 'Köy yaşamı daha huzurludur: more peaceful.' }
        ]
      }
    ],

    'theme-6': [
      {
        id: 't6_top1',
        shortTitle: 'Ülkeler, Milliyetler & Diller',
        icon: '🌍',
        questions: [
          { q: 'Paris is the capital of ______, and people there speak ______.', options: ['France / French', 'French / France', 'Italy / French', 'Spain / Spanish'], answer: 0, explanation: 'Ülke: France; dil: French.' },
          { q: 'Tokyo is in ______. People from Tokyo are ______.', options: ['Japanese / Japan', 'Japan / Japanese', 'China / Japanese', 'Korea / Japan'], answer: 1, explanation: 'Ülke: Japan; milliyet: Japanese.' },
          { q: 'Rome is the capital city of ______, famous for ______ cuisine.', options: ['Italian / Italy', 'Italy / Italian', 'Spain / Italian', 'Greece / Italy'], answer: 1, explanation: 'Ülke: Italy; sıfat/mutfak: Italian.' },
          { q: 'Where is Diego from? He is ______ and speaks Spanish.', options: ['Spain', 'Spanish', 'Germany', 'French'], answer: 1, explanation: '"He is + milliyet": Spanish.' },
          { q: 'Folk dances and historic monuments are part of a nation\'s cultural ______.', options: ['heritage', 'drought', 'lorry', 'wallet'], answer: 0, explanation: 'Cultural heritage = kültürel miras.' },
          { q: 'Ankara is the ______ city of Türkiye.', options: ['capital', 'cuisine', 'appetizer', 'platform'], answer: 0, explanation: 'Capital city = başkent.' },
          { q: 'People from Greece are ______ and live near the Aegean Sea.', options: ['Greek', 'Greece', 'German', 'Egyptian'], answer: 0, explanation: 'Yunanistan → milliyet: Greek.' },
          { q: 'Which word is written CORRECTLY in English?', options: ['turkish', 'french', 'Japanese', 'italian'], answer: 2, explanation: 'Ülke, dil ve milliyet adları daima büyük harfle başlar: Japanese.' },
          { q: 'People from Egypt are ______ and are proud of the Great Pyramids.', options: ['Egypt', 'Egyptian', 'Mexican', 'German'], answer: 1, explanation: 'Mısır → milliyet: Egyptian.' },
          { q: 'Celebrating traditional festivals keeps our ______ alive.', options: ['traditions', 'traffic jams', 'blizzards', 'curtains'], answer: 0, explanation: 'Traditions = gelenekler.' }
        ]
      },
      {
        id: 't6_top2',
        shortTitle: 'Simple Past (Düzenli Fiiller: -ed) & Tags',
        icon: '📜',
        questions: [
          { q: 'Yesterday evening, my mother ______ delicious traditional lentil soup.', options: ['cook', 'cooked', 'cooking', 'cooks'], answer: 1, explanation: '"Yesterday evening" + düzenli fiil → cooked.' },
          { q: '______ you visit the ethnography museum last weekend?', options: ['Do', 'Are', 'Did', 'Were'], answer: 2, explanation: 'Geçmiş zaman fiil sorusu "Did" ile başlar.' },
          { q: 'We ______ watch the parade yesterday because it started late.', options: ['didn\'t', 'don\'t', 'wasn\'t', 'weren\'t'], answer: 0, explanation: 'Geçmiş zaman fiil olumsuzu: didn\'t + V1.' },
          { q: 'Did Selin ______ the spicy Mexican tacos at the festival?', options: ['tried', 'try', 'trying', 'tries'], answer: 1, explanation: '"Did" gelince ana fiil yalın (V1) kalır: try.' },
          { q: 'They visited Topkapı Palace last summer, ______?', options: ['did they', 'didn\'t they', 'were they', 'don\'t they'], answer: 1, explanation: 'Olumlu geçmiş ("visited") → olumsuz kuyruk: didn\'t they?' },
          { q: 'She didn\'t bake the chocolate cake yesterday, ______?', options: ['did she', 'didn\'t she', 'was she', 'does she'], answer: 0, explanation: 'Olumsuz "didn\'t" → olumlu kuyruk: did she?' },
          { q: 'The audience loudly ______ after the amazing folk dance show.', options: ['clapped', 'claps', 'clapping', 'clap'], answer: 0, explanation: 'Geçmiş zaman düzenli fiil: clapped.' },
          { q: 'He ______ play the guitar at the school concert last Friday.', options: ['didn\'t', 'isn\'t', 'doesn\'t', 'wasn\'t'], answer: 0, explanation: 'Geçmiş olumsuz: didn\'t play.' },
          { q: 'Last month, our class ______ a short play about world cultures.', options: ['perform', 'performed', 'performing', 'performs'], answer: 1, explanation: '"Last month" → performed.' },
          { q: 'Which sentence is GRAMMATICALLY CORRECT?', options: ['Did you enjoyed the dish?', 'I didn\'t liked the soup.', 'Did you enjoy the dish?', 'She didn\'t cooked pasta.'], answer: 2, explanation: 'Did / didn\'t sonrasında fiil yalın kalır: Did you enjoy?' }
        ]
      },
      {
        id: 't6_top3',
        shortTitle: 'Yemek Tatları & Yer Zamirleri (every/any/some/nowhere)',
        icon: '🍲',
        questions: [
          { q: 'Chili peppers make this curry dish very ______!', options: ['spicy', 'sweet', 'tidy', 'polite'], answer: 0, explanation: 'Spicy = acılı, baharatlı.' },
          { q: 'Lemons and unripe plums taste very ______.', options: ['sour', 'salty', 'sweet', 'spicy'], answer: 0, explanation: 'Sour = ekşi.' },
          { q: 'Did you travel ______ exciting during your last summer holiday?', options: ['anywhere', 'nowhere', 'nobody', 'somewhere not'], answer: 0, explanation: 'Soru cümlesinde "herhangi bir yere" → anywhere.' },
          { q: 'I looked ______ for my recipe notebook, and finally found it on the shelf!', options: ['everywhere', 'nowhere', 'anywhere', 'no one'], answer: 0, explanation: 'Her yere baktım: everywhere.' },
          { q: 'Let\'s go ______ warm and sunny for the spring break!', options: ['somewhere', 'anywhere', 'nowhere', 'nothing'], answer: 0, explanation: 'Olumlu öneri cümlesinde "bir yere" → somewhere.' },
          { q: 'After the soup ______, we ordered grilled fish as our main course.', options: ['appetizer', 'heritage', 'capital', 'platform'], answer: 0, explanation: 'Appetizer = başlangıç yemeği.' },
          { q: 'Fresh tomatoes, olive oil and herbs are essential ______ for this salad.', options: ['ingredients', 'capitals', 'monuments', 'audiences'], answer: 0, explanation: 'Ingredients = yemek malzemeleri.' },
          { q: 'We didn\'t go ______ yesterday because it rained all afternoon.', options: ['anywhere', 'nowhere', 'somewhere', 'everywhere'], answer: 0, explanation: 'Olumsuz "didn\'t" cümlesinde "hiçbir yere" → anywhere.' },
          { q: 'Baklava is a world-famous ______ Turkish dessert.', options: ['sweet', 'sour', 'bitter', 'salty'], answer: 0, explanation: 'Sweet = tatlı.' },
          { q: 'There was ______ to sit because the festival square was completely full.', options: ['nowhere', 'anywhere', 'everywhere', 'somewhere'], answer: 0, explanation: 'Olumlu yapıda "hiçbir yer": nowhere.' }
        ]
      },
      {
        id: 't6_top4',
        shortTitle: '-ed Yazım Kuralları & Nazik Sipariş Verme',
        icon: '🍽️',
        questions: [
          { q: 'What is the correct past tense spelling of "study"?', options: ['studyed', 'studied', 'studid', 'studying'], answer: 1, explanation: 'Ünsüz + y → -ied: studied.' },
          { q: 'What is the correct past tense spelling of "play"?', options: ['plaied', 'played', 'playyed', 'plaid'], answer: 1, explanation: 'Ünlü + y bitenlerde "y" değişmez: played.' },
          { q: 'What is the correct past tense spelling of "stop"?', options: ['stoped', 'stopped', 'stopied', 'stoppen'], answer: 1, explanation: 'Kısa ünlü + tek ünsüz → son harf çift: stopped.' },
          { q: 'What is the correct past tense spelling of "bake"?', options: ['bakeed', 'baked', 'bakked', 'bakied'], answer: 1, explanation: 'Sonu -e ile bitenlere sadece -d eklenir: baked.' },
          { q: 'Customer: "______ I have a glass of fresh lemonade, please?"', options: ['Could', 'Did', 'Was', 'Am'], answer: 0, explanation: 'Restoranda nazik sipariş: Could I have...?' },
          { q: 'Waiter: "What would you like to order?" — Guest: "______ lentil soup, please."', options: ['I\'d like', 'I liking', 'I liked not', 'I am like'], answer: 0, explanation: 'Nazik sipariş kalıbı: I\'d like (I would like).' },
          { q: 'What is the correct past tense spelling of "try"?', options: ['tryed', 'tried', 'trid', 'tryd'], answer: 1, explanation: 'Ünsüz + y → -ied: tried.' },
          { q: 'We ______ our trip to Cappadocia carefully last month. (plan)', options: ['planed', 'planned', 'planied', 'planning'], answer: 1, explanation: 'Plan → planned (çift "n").' },
          { q: 'She ______ a heavy tray of traditional tea glasses to the table. (carry)', options: ['carryed', 'carried', 'carrid', 'carries'], answer: 1, explanation: 'Carry → carried.' },
          { q: 'Guest: "Could we have the ______, please? The meal was wonderful!"', options: ['bill', 'blizzard', 'wallet', 'platform'], answer: 0, explanation: 'Restoranda hesap: the bill.' }
        ]
      }
    ],

    'theme-7': [
      {
        id: 't7_top1',
        shortTitle: 'Düzensiz Fiiller (Simple Past) & Question Tags',
        icon: '🌿',
        questions: [
          { q: 'Last summer, we ______ to a national park in the Black Sea region.', options: ['go', 'went', 'goed', 'going'], answer: 1, explanation: 'Go → went (düzensiz fiil).' },
          { q: 'Yesterday morning, they ______ in the crystal-clear river.', options: ['swim', 'swimmed', 'swam', 'swimming'], answer: 2, explanation: 'Swim → swam.' },
          { q: 'During our forest hike, we ______ three cute red squirrels.', options: ['see', 'seed', 'saw', 'seeing'], answer: 2, explanation: 'See → saw.' },
          { q: 'My family ______ reusable cloth bags for shopping last Saturday.', options: ['buy', 'buyed', 'bought', 'buying'], answer: 2, explanation: 'Buy → bought.' },
          { q: 'Did you ______ any wild birds on the nature trail?', options: ['saw', 'see', 'seen', 'seeing'], answer: 1, explanation: '"Did" sorusunda fiil 1. hâline (V1) döner: see.' },
          { q: 'She ate organic apples at the picnic, ______?', options: ['did she', 'didn\'t she', 'was she', 'does she'], answer: 1, explanation: 'Olumlu geçmiş ("ate") → didn\'t she?' },
          { q: 'We ______ a campfire because lighting fires in the forest is forbidden.', options: ['didn\'t make', 'didn\'t made', 'wasn\'t make', 'don\'t made'], answer: 0, explanation: 'Olumsuz geçmiş: didn\'t + V1 (make).' },
          { q: 'Ali ______ lots of photos of rare mountain flowers yesterday.', options: ['take', 'taked', 'took', 'taking'], answer: 2, explanation: 'Take → took.' },
          { q: 'They didn\'t go rafting last weekend, ______?', options: ['did they', 'didn\'t they', 'were they', 'do they'], answer: 0, explanation: 'Olumsuz "didn\'t" → olumlu kuyruk: did they?' },
          { q: 'We ______ a wonderful eco-friendly picnic by the lake. (have)', options: ['haved', 'had', 'has', 'having'], answer: 1, explanation: 'Have → had.' }
        ]
      },
      {
        id: 't7_top2',
        shortTitle: 'Zorunluluk & Yasak (must / mustn\'t / have to)',
        icon: '🚫',
        questions: [
          { q: 'You ______ light a fire in a dry forest; it can cause a wildfire!', options: ['must', 'mustn\'t', 'don\'t have to', 'can'], answer: 1, explanation: 'Kesin yasaklarda "mustn\'t" kullanılır.' },
          { q: 'We ______ protect endangered animals and their natural habitats.', options: ['must', 'mustn\'t', 'doesn\'t have to', 'didn\'t'], answer: 0, explanation: 'Güçlü zorunluluk/görev: must.' },
          { q: 'It is Sunday today, so students ______ wake up at 7 am.', options: ['mustn\'t', 'don\'t have to', 'must', 'has to'], answer: 1, explanation: 'Zorunluluk yok (gerek yok) = don\'t have to.' },
          { q: 'You ______ drop plastic bottles on the beach; put them in the recycling bin.', options: ['mustn\'t', 'must', 'have to', 'should'], answer: 0, explanation: 'Plaja çöp atmak yasaktır: mustn\'t.' },
          { q: 'Every camper ______ wear a helmet and life jacket during rafting.', options: ['has to', 'have to', 'mustn\'t', 'don\'t have to'], answer: 0, explanation: '"Every camper" tekil özne → has to.' },
          { q: 'We ______ cut down healthy trees in national parks.', options: ['must', 'mustn\'t', 'have to', 'can'], answer: 1, explanation: 'Ağaç kesmek yasaktır → mustn\'t.' },
          { q: 'My sister ______ bring her own tent because the camp provides tents.', options: ['mustn\'t', 'doesn\'t have to', 'don\'t have to', 'must'], answer: 1, explanation: '"My sister" (she) + gerek yok → doesn\'t have to.' },
          { q: 'We must ______ energy by switching off unused lights.', options: ['saving', 'saves', 'save', 'saved'], answer: 2, explanation: '"must" sonrası fiil yalın (V1) gelir: save.' },
          { q: 'Visitors ______ feed wild bears; it is dangerous for both humans and bears.', options: ['mustn\'t', 'don\'t have to', 'must', 'have to'], answer: 0, explanation: 'Tehlikeli yasak: mustn\'t.' },
          { q: 'I ______ finish my eco-poster tonight because the exhibition is tomorrow.', options: ['have to', 'mustn\'t', 'don\'t have to', 'has to'], answer: 0, explanation: '"I" öznesiyle dış zorunluluk: have to.' }
        ]
      },
      {
        id: 't7_top3',
        shortTitle: 'Doğa Sporları & Miktar İfadeleri (Quantifiers)',
        icon: '🚴',
        questions: [
          { q: 'We should use ______ plastic and recycle more paper.', options: ['less', 'many', 'a few', 'too many'], answer: 0, explanation: 'Sayılamayan "plastic" ile "daha az": less.' },
          { q: 'Factories produce ______ smoke and pollute the fresh air.', options: ['too much', 'too many', 'a few', 'many'], answer: 0, explanation: 'Sayılamayan "smoke" ile "aşırı fazla": too much.' },
          { q: 'There is only ______ clean water left in my bottle.', options: ['a little', 'many', 'a few', 'too many'], answer: 0, explanation: 'Sayılamayan "water" ile "biraz": a little.' },
          { q: '______ students in our school joined the tree-planting campaign.', options: ['Most', 'A little', 'Too much', 'Less'], answer: 0, explanation: 'Çoğul "students" ile "Çoğu": Most.' },
          { q: 'Paddling in a rubber boat down a fast mountain river is called ______.', options: ['rafting', 'cycling', 'sailing', 'hiking'], answer: 0, explanation: 'Akarsu raftingi: rafting.' },
          { q: 'Riding a bicycle on forest trails is ______.', options: ['cycling', 'sailing', 'rafting', 'camping'], answer: 0, explanation: 'Bisiklet sürme: cycling.' },
          { q: 'Moving across the sea using the wind in a boat is ______.', options: ['sailing', 'hiking', 'camping', 'cycling'], answer: 0, explanation: 'Yelken sporu: sailing.' },
          { q: 'Don\'t throw ______ on the grass; keep the park spotless!', options: ['rubbish', 'recipe', 'wallet', 'platform'], answer: 0, explanation: 'Rubbish = çöp.' },
          { q: 'There are ______ plastic bags in the ocean — we must stop using them!', options: ['too many', 'too much', 'a little', 'less'], answer: 0, explanation: 'Sayılabilen çoğul ("plastic bags") → too many.' },
          { q: 'Walking for a long distance through hills and forests is ______.', options: ['hiking', 'sailing', 'rafting', 'surfing'], answer: 0, explanation: 'Doğa yürüyüşü: hiking.' }
        ]
      },
      {
        id: 't7_top4',
        shortTitle: 'Düzensiz Fiil Pratiği & Çevre Tavsiyeleri (should)',
        icon: '♻️',
        questions: [
          { q: 'We ______ turn off the tap while brushing our teeth.', options: ['should', 'shouldn\'t', 'mustn\'t', 'didn\'t'], answer: 0, explanation: 'İyi çevre tavsiyesi: should.' },
          { q: 'People ______ waste electricity by leaving computers on all night.', options: ['should', 'shouldn\'t', 'must', 'have to'], answer: 1, explanation: 'Olumsuz tavsiye ("yapmamalı"): shouldn\'t.' },
          { q: 'What is the past tense (V2) of "write"?', options: ['writed', 'wrote', 'written', 'writes'], answer: 1, explanation: 'Write → wrote.' },
          { q: 'What is the past tense (V2) of "give"?', options: ['gived', 'gave', 'given', 'gives'], answer: 1, explanation: 'Give → gave.' },
          { q: 'To reduce air pollution, we should ______ public transport or bicycles.', options: ['using', 'uses', 'use', 'used'], answer: 2, explanation: '"should" sonrası fiil yalın (V1) gelir: use.' },
          { q: 'Cutting down too many forests causes ______.', options: ['deforestation', 'appetizer', 'celebration', 'tournament'], answer: 0, explanation: 'Deforestation = ormansızlaşma.' },
          { q: 'Last week, our eco-club ______ 50 saplings in the school garden. (bring)', options: ['bringed', 'brought', 'brang', 'bringing'], answer: 1, explanation: 'Bring → brought.' },
          { q: 'Using solar and wind power is an ______ way to produce electricity.', options: ['eco-friendly', 'noisy', 'spicy', 'lazy'], answer: 0, explanation: 'Eco-friendly = çevre dostu.' },
          { q: 'We should ______ glass, metal and paper into separate bins.', options: ['sort', 'destroy', 'pollute', 'drop'], answer: 0, explanation: 'Sort = ayrıştırmak.' },
          { q: 'What is the past tense (V2) of "drink"?', options: ['drinked', 'drank', 'drunk', 'drinks'], answer: 1, explanation: 'Drink → drank.' }
        ]
      }
    ],

    'theme-8': [
      {
        id: 't8_top1',
        shortTitle: '"be going to" — Planlar & Kanıtlı Tahminler',
        icon: '🚀',
        questions: [
          { q: 'Look at those dark storm clouds! It ______ rain any minute now.', options: ['is going to', 'will going', 'was going', 'went to'], answer: 0, explanation: 'Gözle görülen kanıt (kara bulutlar) → is going to.' },
          { q: 'We bought cardboard and paint; we ______ build a solar system model tomorrow.', options: ['are going to', 'is going to', 'went to', 'will going'], answer: 0, explanation: 'Malzemeler alınmış kesin plan + "We" → are going to.' },
          { q: '______ you going to visit the science planetarium this Saturday?', options: ['Do', 'Are', 'Is', 'Will'], answer: 1, explanation: '"you" öznesiyle be going to sorusu: Are you going to...?' },
          { q: 'Watch out! That cup is on the edge of the table — it ______ fall!', options: ['is going to', 'are going to', 'did', 'was'], answer: 0, explanation: 'Gözle görülen yakın olay → is going to fall.' },
          { q: 'My sister ______ study astronomy when she finishes high school.', options: ['is going to', 'are going to', 'am going to', 'going to'], answer: 0, explanation: '"My sister" (she) → is going to.' },
          { q: 'I ______ forget my telescope tonight; it is already in my bag!', options: ['am not going to', 'isn\'t going to', 'aren\'t going to', 'not going to'], answer: 0, explanation: '"I" olumsuz: am not going to.' },
          { q: 'Are they going to ______ the meteor shower from the hilltop?', options: ['watching', 'watches', 'watch', 'watched'], answer: 2, explanation: '"going to" sonrası fiil yalın (V1) gelir: watch.' },
          { q: 'He has already packed his suitcase; he ______ fly to Ankara tonight.', options: ['is going to', 'are going to', 'am going to', 'was'], answer: 0, explanation: 'Hazır plan + "He" → is going to.' },
          { q: 'Look at the icy road! The cyclist ______ slip if he doesn\'t slow down.', options: ['is going to', 'are going to', 'will going', 'did'], answer: 0, explanation: 'Somut kanıta dayalı tahmin → is going to.' },
          { q: 'Which sentence is GRAMMATICALLY CORRECT?', options: ['I going to read about Mars.', 'I am going to read about Mars.', 'I am going read about Mars.', 'I will going to read about Mars.'], answer: 1, explanation: 'Tam yapı: am/is/are + going to + V1.' }
        ]
      },
      {
        id: 't8_top2',
        shortTitle: 'Simple Future (will / won\'t) & Question Tags',
        icon: '🔮',
        questions: [
          { q: 'I think clean electric flying taxis ______ reduce city traffic in 2050.', options: ['will', 'are going', 'did', 'were'], answer: 0, explanation: '"I think" + uzak gelecek tahmini → will.' },
          { q: 'Robots ______ replace kind human teachers in our classrooms.', options: ['won\'t', 'aren\'t', 'didn\'t', 'wasn\'t'], answer: 0, explanation: 'Olumsuz gelecek tahmini: won\'t (will not).' },
          { q: 'She won\'t miss the astronomy club show, ______?', options: ['will she', 'won\'t she', 'does she', 'is she'], answer: 0, explanation: 'Olumsuz "won\'t" → olumlu kuyruk: will she?' },
          { q: 'People will explore distant moons one day, ______?', options: ['will they', 'won\'t they', 'don\'t they', 'aren\'t they'], answer: 1, explanation: 'Olumlu "will" → olumsuz kuyruk: won\'t they?' },
          { q: 'A: "The classroom projector isn\'t working." — B: "Don\'t worry, I ______ call the technician right now!"', options: ['will', 'was', 'did', 'am going'], answer: 0, explanation: 'Konuşma anında verilen anlık yardım kararı → will.' },
          { q: 'I hope astronauts will ______ water on Europa in the future.', options: ['discovering', 'discovers', 'discover', 'discovered'], answer: 2, explanation: '"will" sonrası fiil daima yalın (V1) olur: discover.' },
          { q: '______ humans build green dome cities on Mars by 2090?', options: ['Will', 'Did', 'Are', 'Does'], answer: 0, explanation: 'Gelecek tahmini sorusu: Will + özne + V1?' },
          { q: 'I promise I ______ always protect nature and save water.', options: ['will', 'did', 'was', 'am'], answer: 0, explanation: 'Söz verirken ("I promise") → will kullanılır.' },
          { q: 'Probably, solar panels ______ power almost every home in the future.', options: ['will', 'were', 'did', 'is going to'], answer: 0, explanation: '"Probably" (muhtemelen) → will.' },
          { q: 'What is the short negative form of "will not"?', options: ['willn\'t', 'won\'t', 'wouldn\'t', 'wasn\'t'], answer: 1, explanation: 'will not = won\'t.' }
        ]
      },
      {
        id: 't8_top3',
        shortTitle: 'Güneş Sistemi Gezegenleri & Aşırı Hava Olayları',
        icon: '🪐',
        questions: [
          { q: 'Which planet is famous as the "Red Planet"?', options: ['Venus', 'Mars', 'Saturn', 'Neptune'], answer: 1, explanation: 'Mars, Kızıl Gezegen (Red Planet) olarak bilinir.' },
          { q: 'Which is the LARGEST planet in our solar system?', options: ['Mercury', 'Earth', 'Jupiter', 'Mars'], answer: 2, explanation: 'Jüpiter (Jupiter) Güneş Sistemindeki en büyük gezegendir.' },
          { q: 'Which planet is famous for its bright, wide icy rings?', options: ['Saturn', 'Mercury', 'Venus', 'Mars'], answer: 0, explanation: 'Satürn (Saturn) parlak halkalarıyla ünlüdür.' },
          { q: 'A very long dry period with almost no rainfall is called a ______.', options: ['drought', 'flood', 'blizzard', 'hurricane'], answer: 0, explanation: 'Drought = kuraklık.' },
          { q: 'A severe snowstorm with freezing strong winds is a ______.', options: ['blizzard', 'drought', 'flood', 'sunshine'], answer: 0, explanation: 'Blizzard = tipi / kar fırtınası.' },
          { q: 'When heavy rain makes rivers overflow into streets, it causes a ______.', options: ['flood', 'drought', 'orbit', 'telescope'], answer: 0, explanation: 'Flood = sel / su baskını.' },
          { q: 'Earth\'s ______ holds the oxygen we breathe and protects us from meteors.', options: ['atmosphere', 'drought', 'platform', 'wallet'], answer: 0, explanation: 'Atmosphere = atmosfer.' },
          { q: 'Which planet is CLOSEST to the Sun?', options: ['Neptune', 'Mercury', 'Saturn', 'Uranus'], answer: 1, explanation: 'Merkür (Mercury) Güneş\'e en yakın gezegendir.' },
          { q: 'Astronomers use a powerful ______ to observe distant stars and planets.', options: ['telescope', 'blanket', 'lorry', 'refrigerator'], answer: 0, explanation: 'Telescope = teleskop.' },
          { q: 'A massive tropical storm with spinning winds over the ocean is a ______.', options: ['hurricane', 'drought', 'orbit', 'gravity'], answer: 0, explanation: 'Hurricane = kasırga.' }
        ]
      },
      {
        id: 't8_top4',
        shortTitle: '"be going to" vs. "will" & Uzay Bilgileri',
        icon: '🌌',
        questions: [
          { q: 'We already bought our museum tickets. We ______ visit the space hall tomorrow.', options: ['are going to', 'will', 'did', 'were'], answer: 0, explanation: 'Biletler önceden alınmış (hazır plan) → are going to.' },
          { q: 'I think space tourism ______ become safer in the next fifty years.', options: ['will', 'is going', 'was', 'did'], answer: 0, explanation: '"I think" ile kişisel uzak tahmin → will.' },
          { q: 'The force that keeps planets in orbit and keeps us on the ground is ______.', options: ['gravity', 'drought', 'blizzard', 'cuisine'], answer: 0, explanation: 'Gravity = yer çekimi.' },
          { q: 'Every planet travels around the Sun in its own curved path called an ______.', options: ['orbit', 'appetizer', 'curtain', 'platform'], answer: 0, explanation: 'Orbit = yörünge.' },
          { q: 'Oh, it\'s getting cold! I ______ close the window right now.', options: ['will', 'am going', 'was', 'did'], answer: 0, explanation: 'Konuşma anındaki ani karar → will.' },
          { q: 'Look! That astronaut is floating because there is very little gravity in ______.', options: ['space', 'traffic', 'drought', 'blanket'], answer: 0, explanation: 'Uzayda (space) yer çekimi çok azdır.' },
          { q: 'Which planet is the FARTHEST from the Sun in our solar system?', options: ['Mercury', 'Venus', 'Neptune', 'Mars'], answer: 2, explanation: 'Neptün (Neptune) Güneş\'e en uzak gezegendir.' },
          { q: 'Look at the weather radar — a huge snowstorm ______ hit the northern coast tonight!', options: ['is going to', 'will going', 'did', 'were'], answer: 0, explanation: 'Hava radarındaki somut kanıt → is going to.' },
          { q: 'Which phrase correctly uses "the"?', options: ['the Mars', 'the Saturn', 'the Sun and the Moon', 'the Jupiter'], answer: 2, explanation: 'Gezegen adları "the" almaz; "the Sun" ve "the Moon" alır.' },
          { q: 'A place with a dome ceiling where you watch realistic star shows is a ______.', options: ['planetarium', 'bakery', 'courtroom', 'railway'], answer: 0, explanation: 'Planetarium = gezegenevi / gözlemevi.' }
        ]
      }
    ]
  };

  function attachPart2() {
    const themes = global.ENG_THEMES;
    if (!Array.isArray(themes)) return;
    themes.forEach(function (t) {
      if (TOPIC_CHECKS_PART2[t.id]) {
        t.quickCheckTopics = TOPIC_CHECKS_PART2[t.id];
      }
    });
  }

  attachPart2();
})(window);
