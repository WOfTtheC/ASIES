/**
 * ASIES — 6. Sınıf Fen Bilimleri 36 Haftalık Yıllık Plan Veri Bankası (2026–2027 MEB TYMM)
 * 1. Dönem: Hafta 1–18 | 2. Dönem: Hafta 19–36 (+ Ara Tatiller & Yarıyıl Tatili)
 * Hafta 1–8: Zengin neden-sonuç zinciri, soru-cevap, SVG şema ve testler.
 * Hafta 9–36: Gerçek MEB kazanımları (FB.6.x.y), kısa özet ve kontrol soruları.
 */
(function (global) {
  'use strict';

  const FEN_UNITS = [
    { id: 'u1', number: 1, title: 'Güneş Sistemi ve Tutulmalar', weeks: [1, 3] },
    { id: 'u2', number: 2, title: 'Kuvvetin Etkisinde Hareket', weeks: [4, 7] },
    { id: 'u3', number: 3, title: 'Canlılarda Sistemler', weeks: [7, 13] },
    { id: 'u4', number: 4, title: 'Işığın Yansıması ve Renkler', weeks: [13, 19] },
    { id: 'u5', number: 5, title: 'Maddenin Ayırt Edici Özellikleri', weeks: [19, 27] },
    { id: 'u6', number: 6, title: 'Elektriğin İletimi ve Direnç', weeks: [27, 32] },
    { id: 'u7', number: 7, title: 'Sürdürülebilir Yaşam ve Etkileşim', weeks: [32, 36] }
  ];

  const FEN_HOLIDAYS = [
    { afterWeek: 9, label: '1. Dönem Ara Tatili', dates: '16–20 Kasım 2026' },
    { afterWeek: 18, label: 'Yarıyıl Tatili', dates: '25 Ocak–5 Şubat 2027' },
    { afterWeek: 22, label: '2. Dönem Ara Tatili & Ramazan Bayramı', dates: '8–12 Mart 2027' },
    { afterWeek: 31, label: 'Kurban Bayramı Tatili', dates: '16–19 Mayıs 2027' }
  ];

  const SVG_PLANETS = `
    <svg viewBox="0 0 760 200" class="fen-diagram-svg" role="img" aria-label="Güneş sistemi iç ve dış gezegenler">
      <rect x="0" y="0" width="760" height="200" rx="14" class="svg-space-bg"/>
      <circle cx="42" cy="100" r="34" fill="#F4A236"/><text x="42" y="152" text-anchor="middle" class="svg-label-strong">Güneş</text>
      <rect x="92" y="22" width="210" height="156" rx="10" class="svg-zone-inner"/>
      <text x="197" y="40" text-anchor="middle" class="svg-zone-title">İç (Karasal) Gezegenler</text>
      <circle cx="118" cy="100" r="7" fill="#9E978E"/><text x="118" y="132" text-anchor="middle" class="svg-label">Merkür</text>
      <circle cx="164" cy="100" r="11" fill="#D9A86C"/><text x="164" y="132" text-anchor="middle" class="svg-label">Venüs</text>
      <circle cx="215" cy="100" r="12" fill="#4E8CC2"/><text x="215" y="132" text-anchor="middle" class="svg-label">Dünya</text>
      <circle cx="268" cy="100" r="9" fill="#C45D3E"/><text x="268" y="132" text-anchor="middle" class="svg-label">Mars</text>
      <g class="svg-asteroids"><circle cx="322" cy="56" r="2.2"/><circle cx="328" cy="80" r="2"/><circle cx="320" cy="106" r="2.4"/><circle cx="327" cy="134" r="1.9"/></g>
      <text x="325" y="168" text-anchor="middle" class="svg-label-muted">Asteroit</text>
      <rect x="348" y="22" width="396" height="156" rx="10" class="svg-zone-outer"/>
      <text x="546" y="40" text-anchor="middle" class="svg-zone-title">Dış (Gazsal) Gezegenler</text>
      <circle cx="402" cy="100" r="25" fill="#C99667"/><text x="402" y="146" text-anchor="middle" class="svg-label">Jüpiter</text>
      <ellipse cx="496" cy="100" rx="33" ry="9" fill="none" stroke="#DFC97B" stroke-width="3.2" transform="rotate(-14 496 100)"/>
      <circle cx="496" cy="100" r="19" fill="#D8BF84"/><text x="496" y="146" text-anchor="middle" class="svg-label">Satürn</text>
      <circle cx="592" cy="100" r="14" fill="#7AC0C8"/><text x="592" y="146" text-anchor="middle" class="svg-label">Uranüs</text>
      <circle cx="682" cy="100" r="14" fill="#4672B8"/><text x="682" y="146" text-anchor="middle" class="svg-label">Neptün</text>
    </svg>`;

  const SVG_ECLIPSES = `
    <svg viewBox="0 0 760 220" class="fen-diagram-svg" role="img" aria-label="Güneş ve Ay tutulması şeması">
      <rect x="0" y="0" width="760" height="220" rx="14" class="svg-space-bg"/>
      <text x="20" y="26" class="svg-zone-title">Güneş Tutulması (Yeni Ay • Gündüz • Dar Alan)</text>
      <circle cx="65" cy="66" r="20" fill="#F4A236"/><text x="65" y="100" text-anchor="middle" class="svg-label">Güneş</text>
      <polygon points="248,58 388,64 388,68 248,74" fill="rgba(20,25,30,0.68)"/>
      <circle cx="248" cy="66" r="8" fill="#B8B2A6"/><text x="248" y="92" text-anchor="middle" class="svg-label">Ay</text>
      <circle cx="395" cy="66" r="17" fill="#4E8CC2"/><text x="395" y="100" text-anchor="middle" class="svg-label">Dünya</text>
      <text x="565" y="70" text-anchor="middle" class="svg-label-muted">Güneş → Ay → Dünya</text>
      <line x1="20" y1="116" x2="740" y2="116" stroke="rgba(200,185,150,0.35)" stroke-dasharray="5 5"/>
      <text x="20" y="142" class="svg-zone-title">Ay Tutulması (Dolunay • Gece • Geniş Alan)</text>
      <circle cx="65" cy="178" r="20" fill="#F4A236"/><text x="65" y="210" text-anchor="middle" class="svg-label">Güneş</text>
      <polygon points="260,160 410,168 410,188 260,196" fill="rgba(20,25,30,0.68)"/>
      <circle cx="260" cy="178" r="17" fill="#4E8CC2"/><text x="260" y="210" text-anchor="middle" class="svg-label">Dünya</text>
      <circle cx="395" cy="178" r="8" fill="#9E6254"/><text x="395" y="210" text-anchor="middle" class="svg-label">Ay</text>
      <text x="565" y="182" text-anchor="middle" class="svg-label-muted">Güneş → Dünya → Ay</text>
    </svg>`;

  const SVG_FORCE = `
    <svg viewBox="0 0 760 190" class="fen-diagram-svg" role="img" aria-label="Bileşke kuvvet şeması">
      <rect x="0" y="0" width="760" height="190" rx="14" class="svg-paper-bg"/>
      <text x="190" y="26" text-anchor="middle" class="svg-zone-title">Aynı Yönlü Kuvvetler (Toplanır)</text>
      <rect x="135" y="70" width="70" height="48" rx="8" fill="#8FA668" stroke="#566A3A" stroke-width="2"/>
      <text x="170" y="99" text-anchor="middle" fill="#FCF9EE" font-weight="700" font-size="14">Cisim</text>
      <line x1="208" y1="84" x2="295" y2="84" stroke="#566A3A" stroke-width="3.5"/><polygon points="295,78 308,84 295,90" fill="#566A3A"/>
      <text x="255" y="75" text-anchor="middle" class="svg-label-dark">F₁ = 12 N</text>
      <line x1="208" y1="106" x2="275" y2="106" stroke="#6F854C" stroke-width="3.5"/><polygon points="275,100 288,106 275,112" fill="#6F854C"/>
      <text x="245" y="126" text-anchor="middle" class="svg-label-dark">F₂ = 8 N</text>
      <text x="190" y="164" text-anchor="middle" class="svg-label-strong-dark">R = 12 + 8 = 20 N (Doğu)</text>
      <line x1="380" y1="18" x2="380" y2="172" stroke="rgba(140,130,109,0.35)" stroke-dasharray="5 5"/>
      <text x="570" y="26" text-anchor="middle" class="svg-zone-title">Zıt Yönlü Kuvvetler (Çıkarılır)</text>
      <rect x="535" y="70" width="70" height="48" rx="8" fill="#DFC97B" stroke="#8C6D2E" stroke-width="2"/>
      <text x="570" y="99" text-anchor="middle" fill="#3A3428" font-weight="700" font-size="14">Cisim</text>
      <line x1="532" y1="94" x2="455" y2="94" stroke="#B84A39" stroke-width="3.5"/><polygon points="455,88 442,94 455,100" fill="#B84A39"/>
      <text x="488" y="82" text-anchor="middle" class="svg-label-dark">F₁ = 15 N</text>
      <line x1="608" y1="94" x2="660" y2="94" stroke="#566A3A" stroke-width="3.5"/><polygon points="660,88 673,94 660,100" fill="#566A3A"/>
      <text x="642" y="82" text-anchor="middle" class="svg-label-dark">F₂ = 6 N</text>
      <text x="570" y="164" text-anchor="middle" class="svg-label-strong-dark">R = 15 − 6 = 9 N (Batı)</text>
    </svg>`;

  const SVG_SPEED = `
    <svg viewBox="0 0 760 190" class="fen-diagram-svg" role="img" aria-label="Sürat ve hız karşılaştırması ile yol-zaman grafiği">
      <rect x="0" y="0" width="760" height="190" rx="14" class="svg-paper-bg"/>
      <text x="190" y="26" text-anchor="middle" class="svg-zone-title">Yol – Zaman Grafiği (Sabit Sürat)</text>
      <line x1="75" y1="150" x2="310" y2="150" stroke="#3A3428" stroke-width="2"/>
      <line x1="75" y1="150" x2="75" y2="42" stroke="#3A3428" stroke-width="2"/>
      <line x1="75" y1="150" x2="290" y2="52" stroke="#566A3A" stroke-width="3.5"/>
      <text x="70" y="40" text-anchor="end" class="svg-label-dark">Yol</text>
      <text x="312" y="166" text-anchor="end" class="svg-label-dark">Zaman</text>
      <text x="190" y="176" text-anchor="middle" class="svg-label-strong-dark">Sürat = Alınan Yol / Zaman (Skaler)</text>
      <line x1="380" y1="18" x2="380" y2="172" stroke="rgba(140,130,109,0.35)" stroke-dasharray="5 5"/>
      <text x="570" y="26" text-anchor="middle" class="svg-zone-title">Sürat vs Hız Farkı</text>
      <rect x="420" y="50" width="300" height="44" rx="10" fill="rgba(143,166,104,0.2)" stroke="#6F854C"/>
      <text x="570" y="77" text-anchor="middle" class="svg-label-dark">Sürat: Yalnız büyüklük (Örn: 20 m/s)</text>
      <rect x="420" y="108" width="300" height="44" rx="10" fill="rgba(223,201,123,0.28)" stroke="#8C6D2E"/>
      <text x="570" y="135" text-anchor="middle" class="svg-label-dark">Hız: Büyüklük + Yön (Örn: 20 m/s Doğu)</text>
    </svg>`;

  const SVG_REPRO = `
    <svg viewBox="0 0 760 190" class="fen-diagram-svg" role="img" aria-label="Eşeyli ve eşeysiz üreme ile çimlenme faktörleri">
      <rect x="0" y="0" width="760" height="190" rx="14" class="svg-paper-bg"/>
      <text x="190" y="26" text-anchor="middle" class="svg-zone-title">Eşeysiz vs Eşeyli Üreme</text>
      <rect x="45" y="46" width="135" height="104" rx="10" fill="rgba(143,166,104,0.2)" stroke="#6F854C"/>
      <text x="112" y="72" text-anchor="middle" class="svg-label-strong-dark">Eşeysiz Üreme</text>
      <text x="112" y="98" text-anchor="middle" class="svg-label-dark">Tek ata canlı</text>
      <text x="112" y="120" text-anchor="middle" class="svg-label-dark">Kalıtsal çeşitlilik yok</text>
      <rect x="200" y="46" width="145" height="104" rx="10" fill="rgba(223,201,123,0.28)" stroke="#8C6D2E"/>
      <text x="272" y="72" text-anchor="middle" class="svg-label-strong-dark">Eşeyli Üreme</text>
      <text x="272" y="98" text-anchor="middle" class="svg-label-dark">Dişi + Erkek üreme hücresi</text>
      <text x="272" y="120" text-anchor="middle" class="svg-label-dark">Kalıtsal çeşitlilik var</text>
      <line x1="380" y1="18" x2="380" y2="172" stroke="rgba(140,130,109,0.35)" stroke-dasharray="5 5"/>
      <text x="570" y="26" text-anchor="middle" class="svg-zone-title">Bitkide Çimlenme İçin 3 Şart</text>
      <circle cx="465" cy="98" r="34" fill="rgba(78,140,194,0.2)" stroke="#4E8CC2" stroke-width="2"/><text x="465" y="103" text-anchor="middle" class="svg-label-dark">Su (Nem)</text>
      <circle cx="570" cy="98" r="34" fill="rgba(244,162,54,0.22)" stroke="#D96B27" stroke-width="2"/><text x="570" y="103" text-anchor="middle" class="svg-label-dark">Uygun Sıcaklık</text>
      <circle cx="675" cy="98" r="34" fill="rgba(143,166,104,0.25)" stroke="#566A3A" stroke-width="2"/><text x="675" y="103" text-anchor="middle" class="svg-label-dark">Oksijen (Hava)</text>
      <text x="570" y="164" text-anchor="middle" class="svg-label-strong-dark">Dikkat: Çimlenme aşamasında IŞIK gerekmez!</text>
    </svg>`;

  const FEN_WEEKS = [
    // ==================== 1. DÖNEM: 1. ÜNİTE (Hafta 1–3) ====================
    {
      week: 1, term: 1, dateRange: '14–18 Eylül', unitId: 'u1', unitName: '1. Ünite: Güneş Sistemi ve Tutulmalar',
      topic: 'Güneş Sistemi', rich: true,
      outcomes: [{ code: 'FB.6.1.1', text: 'Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme' }],
      summary: '8 gezegenin Güneş’e yakınlıktan uzaklığa göre iç (karasal) ve dış (gazsal) gruplara ayrılmasının fiziksel nedenlerini keşfediyoruz.',
      causes: [
        { cause: 'Güneş’e yakın bölgedeki yüksek sıcaklık', process: 'Hafif gazların tutulmasını zorlaştırır; kaya ve metaller yoğunlaşır.', effect: 'İlk 4 gezegen (Merkür, Venüs, Dünya, Mars) küçük, kayalık ve halkasızdır.' },
        { cause: 'Venüs’ün çok yoğun karbondioksit atmosferi', process: 'Güneş ışınlarından gelen ısıyı sera etkisiyle hapseder.', effect: 'Merkür Güneş’e daha yakın olsa da en sıcak gezegen Venüs’tür.' },
        { cause: 'Jüpiter’in dev kütle çekimi', process: 'Mars ile Jüpiter arasındaki kayaçların birleşip gezegen olmasını engeller.', effect: 'İki gezegen arasında Asteroit Kuşağı oluşur.' }
      ],
      svg: SVG_PLANETS, svgCaption: 'Şekil 1: Güneş’e uzaklık sırasına göre İç Gezegenler, Asteroit Kuşağı ve Dış Gezegenler',
      qa: [
        { q: 'İç ve dış gezegenleri ayıran sınır nerededir?', a: 'Mars ile Jüpiter arasındaki Asteroit Kuşağı iç (karasal) ve dış (gazsal) gezegenleri birbirinden ayırır.' },
        { q: 'Hangi gezegenlerin halkası ve çok sayıda uydusu vardır?', a: 'Dış gezegenlerin tamamı (Jüpiter, Satürn, Uranüs, Neptün) gazsal yapıdadır, halkalıdır ve çok sayıda doğal uyduya sahiptir.' }
      ],
      quiz: [
        { q: 'Aşağıdakilerden hangisi iç (karasal) gezegenlerden biri DEĞİLDİR?', options: ['Merkür', 'Venüs', 'Mars', 'Uranüs'], answer: 3, explain: 'Uranüs, Asteroit Kuşağı’nın dışındaki gazsal gezegenlerden biridir.' },
        { q: 'Merkür Güneş’e en yakın gezegen olmasına rağmen neden Venüs daha sıcaktır?', options: ['Venüs’ün halkası olduğu için', 'Venüs’ün yoğun CO₂ atmosferi sera etkisi yaptığı için', 'Merkür’ün uydusu çok olduğu için', 'Venüs kendi ışığını ürettiği için'], answer: 1, explain: 'Venüs’teki yoğun karbondioksit atmosferi ısıyı dışarı bırakmaz.' },
        { q: 'Asteroit Kuşağı hangi iki gezegen arasında yer alır?', options: ['Dünya – Mars', 'Mars – Jüpiter', 'Jüpiter – Satürn', 'Venüs – Dünya'], answer: 1, explain: 'Asteroit Kuşağı, Mars ile Jüpiter’in yörüngeleri arasındadır.' }
      ]
    },
    {
      week: 2, term: 1, dateRange: '21–25 Eylül', unitId: 'u1', unitName: '1. Ünite: Güneş Sistemi ve Tutulmalar',
      topic: 'Güneş Sistemi • Güneş ve Ay Tutulmaları', rich: true,
      outcomes: [
        { code: 'FB.6.1.2', text: 'Güneş sistemi ile ilgili bilimsel model oluşturabilme' },
        { code: 'FB.6.1.3', text: 'Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme' }
      ],
      summary: 'Güneş sistemi modeli kurarken ölçek–uzaklık ilişkisini ve ışığın doğrusal yayılmasıyla oluşan Güneş/Ay tutulmalarının temel mantığını inceliyoruz.',
      causes: [
        { cause: 'Gezegen büyüklüklerinin ve yörünge mesafelerinin farklılığı', process: 'Model oluştururken gezegenlerin çap ve Güneş’e uzaklık oranları dikkate alınır.', effect: 'Gerçekçi bir Güneş sistemi modeli kurulur.' },
        { cause: 'Işığın doğrusal yayılması ve saydam olmayan gök cisimleri', process: 'Güneş ışığının önüne geçen gök cismi arkasında karanlık gölge konisi oluşturur.', effect: 'Gölge diğer gök cisminin üzerine düştüğünde tutulma olayı gözlenir.' }
      ],
      svg: SVG_ECLIPSES, svgCaption: 'Şekil 2: Güneş Tutulması ve Ay Tutulması hizalanma şeması',
      qa: [
        { q: 'Güneş tutulması hangi Ay evresinde ve ne zaman gerçekleşir?', a: 'Ay’ın Güneş ile Dünya arasına girdiği Yeni Ay evresinde, yalnızca gündüz olan dar bir bölgede gerçekleşir.' },
        { q: 'Meteor ile gök taşı (meteorit) arasındaki fark nedir?', a: 'Atmosfere girip sürtünmeyle ışık izi bırakan parça meteor, tamamen yanmayıp yeryüzüne düşen kalıntı gök taşıdır.' }
      ],
      quiz: [
        { q: 'Tutulma olaylarının gerçekleşmesinin temel nedeni ışığın hangi özelliğidir?', options: ['Kırılması', 'Doğrusal yayılması', 'Soğurulması', 'Renklere ayrılması'], answer: 1, explain: 'Işık doğrusal yayıldığı için saydam olmayan Dünya ve Ay arkasında gölge oluşur.' },
        { q: 'Güneş tutulması sırasında gök cisimlerinin sırası nasıldır?', options: ['Güneş – Dünya – Ay', 'Güneş – Ay – Dünya', 'Dünya – Güneş – Ay', 'Ay – Güneş – Dünya'], answer: 1, explain: 'Güneş tutulmasında Ay, Güneş ile Dünya’nın arasına girer.' },
        { q: 'Güneş sistemi modelinde en büyük gezegen olarak hangisi seçilmelidir?', options: ['Satürn', 'Dünya', 'Jüpiter', 'Neptün'], answer: 2, explain: 'Jüpiter Güneş Sistemi’nin en büyük gezegenidir.' }
      ]
    },
    {
      week: 3, term: 1, dateRange: '28 Eylül–2 Ekim', unitId: 'u1', unitName: '1. Ünite: Güneş Sistemi ve Tutulmalar',
      topic: 'Güneş ve Ay Tutulmaları', rich: true,
      outcomes: [
        { code: 'FB.6.1.3', text: 'Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme' },
        { code: 'FB.6.1.4', text: 'Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme' }
      ],
      summary: 'Güneş ve Ay tutulmalarını süre, izlenme alanı ve yörünge eğikliği açısından karşılaştırarak modelimizi güncelliyoruz.',
      causes: [
        { cause: 'Dünya’nın çapının Ay’dan çok daha büyük olması', process: 'Dünya’nın uzaya bıraktığı gölge konisi Ay’ınkinden çok daha geniştir.', effect: 'Ay tutulması Güneş tutulmasına göre daha uzun sürer ve gece olan tüm yerlerden izlenir.' },
        { cause: 'Ay’ın yörünge düzleminin Dünya’nınkine göre ~5° eğik olması', process: 'Çoğu Yeni Ay ve Dolunay’da gölgeler diğer cismin üstünden veya altından geçer.', effect: 'Her ay tutulma gerçekleşmez.' }
      ],
      svg: SVG_ECLIPSES, svgCaption: 'Şekil 3: Tutulmalarda gölge konisi genişliği ve evre ilişkisi',
      qa: [
        { q: 'Neden Güneş tutulmasına çıplak gözle bakılmamalıdır?', a: 'Zararlı morötesi (UV) ve kızılötesi ışınlar göz merceğinden geçerek retinaya zarar verebilir; özel tutulma gözlüğü kullanılmalıdır.' },
        { q: 'Ay tutulmasında Ay neden tamamen kararmak yerine kızıl-bakır görünür?', a: 'Dünya atmosferi mavi ışığı saçar, kırmızı ışığı kırarak Ay yüzeyine ulaştırır.' }
      ],
      quiz: [
        { q: 'Her ay Yeni Ay ve Dolunay olmasına rağmen neden her ay tutulma olmaz?', options: ['Ay’ın yörünge düzlemi ~5° eğik olduğu için', 'Güneş bazı aylarda ışık vermediği için', 'Dünya’nın dönüşü durduğu için', 'Ay çok hızlı döndüğü için'], answer: 0, explain: '5°’lik yörünge eğikliği nedeniyle Güneş, Dünya ve Ay her ay aynı doğrultuya gelmez.' },
        { q: 'Ay tutulması hangi evrede ve günün hangi vaktinde gözlenir?', options: ['Yeni Ay – Gündüz', 'Dolunay – Gece', 'İlk Dördün – Gündüz', 'Son Dördün – Gece'], answer: 1, explain: 'Ay tutulması Dünya’nın Güneş ile Ay arasına girdiği Dolunay evresinde gece gözlenir.' },
        { q: 'Güneş tutulması neden Dünya üzerinde çok dar bir şeritten izlenir?', options: ['Ay’ın gölgesi küçük olduğu için', 'Güneş söndüğü için', 'Dünya çok küçük olduğu için', 'Bulutlar engellediği için'], answer: 0, explain: 'Ay Dünya’dan küçük olduğundan Dünya yüzeyine düşen gölgesi dardır.' }
      ]
    },

    // ==================== 1. DÖNEM: 2. ÜNİTE (Hafta 4–7) ====================
    {
      week: 4, term: 1, dateRange: '5–9 Ekim', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Bileşke Kuvvet', rich: true,
      outcomes: [{ code: 'FB.6.2.1', text: 'Bir cisme etki eden aynı doğrultudaki kuvvetler arasındaki ilişkileri açıklayarak bileşke kuvveti yapılandırabilme' }],
      summary: 'Aynı doğrultuda etki eden aynı yönlü ve zıt yönlü kuvvetlerin tek bir net kuvvet (bileşke kuvvet, R) olarak nasıl hesaplandığını öğreniyoruz.',
      causes: [
        { cause: 'Cisme aynı doğrultuda ve aynı yönde kuvvetler uygulanması', process: 'Kuvvetler birbirini destekleyerek aynı yönde etki eder.', effect: 'Bileşke kuvvet toplanarak bulunur: R = F₁ + F₂.' },
        { cause: 'Cisme aynı doğrultuda ve zıt yönde kuvvetler uygulanması', process: 'Kuvvetler birbirinin etkisini azaltır.', effect: 'Bileşke kuvvet fark alınarak bulunur (R = |F₁ − F₂|) ve yönü büyük kuvvetin yönüdür.' }
      ],
      svg: SVG_FORCE, svgCaption: 'Şekil 4: Aynı yönlü ve zıt yönlü kuvvetlerde bileşke kuvvet (R)',
      qa: [
        { q: 'Dengeleyici kuvvet nasıl bulunur?', a: 'Bileşke kuvvetle aynı büyüklükte fakat tam zıt yönde uygulanan kuvvet bileşkeyi sıfırlar; buna dengeleyici kuvvet denir.' }
      ],
      quiz: [
        { q: 'Bir cisme doğu yönünde 14 N ve 9 N iki kuvvet etki ediyor. Bileşke kuvvet nedir?', options: ['5 N Batı', '5 N Doğu', '23 N Doğu', '23 N Batı'], answer: 2, explain: 'Aynı yönlü kuvvetler toplanır: 14 + 9 = 23 N Doğu.' },
        { q: 'Bir cisme kuzey yönünde 22 N, güney yönünde 10 N kuvvet etki ediyor. Dengeleyici kuvvet nedir?', options: ['12 N Güney', '12 N Kuzey', '32 N Güney', '10 N Kuzey'], answer: 0, explain: 'Bileşke 22 − 10 = 12 N Kuzey’dir. Dengeleyici kuvvet zıt yönde yani 12 N Güney olur.' },
        { q: 'Kuvvetin birimi nedir ve hangi araçla ölçülür?', options: ['Kilogram – Terazi', 'Newton – Dinamometre', 'Metre – Cetvel', 'Joule – Termometre'], answer: 1, explain: 'Kuvvet dinamometre ile ölçülür ve birimi Newton’dur (N).' }
      ]
    },
    {
      week: 5, term: 1, dateRange: '12–16 Ekim', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Bileşke Kuvvet (Dengelenmiş ve Dengelenmemiş Kuvvetler)', rich: true,
      outcomes: [{ code: 'FB.6.2.2', text: 'Dengelenmiş ve dengelenmemiş kuvvetlerin etkisi altındaki bir cismin hareketine yönelik deney yapabilme' }],
      summary: 'Bileşke kuvvetin sıfır (dengelenmiş) veya sıfırdan farklı (dengelenmemiş) olmasının cismin hareket durumunu nasıl belirlediğini inceliyoruz.',
      causes: [
        { cause: 'Bileşke kuvvetin sıfır olması (R = 0 N — Dengelenmiş Kuvvet)', process: 'Cisim üzerindeki itme ve çekme kuvvetleri birbirini tamamen dengeler.', effect: 'Cisim duruyorsa durur, hareketliyse sabit süratle aynı yönde gitmeye devam eder.' },
        { cause: 'Bileşke kuvvetin sıfırdan farklı olması (R ≠ 0 N — Dengelenmemiş Kuvvet)', process: 'Net kuvvet cismi bir tarafa doğru ivmelendirir.', effect: 'Cisim hızlanır, yavaşlar veya yön değiştirir.' }
      ],
      svg: SVG_FORCE, svgCaption: 'Şekil 5: Dengelenmiş (R = 0) ve dengelenmemiş (R ≠ 0) kuvvet etkisi',
      qa: [
        { q: 'Dengelenmiş kuvvetlerin etkisindeki bir cisim kesinlikle duruyor mudur?', a: 'Hayır! Sabit süratle düz bir yolda hareket eden bir tren de dengelenmiş kuvvetlerin (R = 0) etkisindedir.' }
      ],
      quiz: [
        { q: 'Aşağıdaki durumlardan hangisi dengelenmiş kuvvetlerin etkisindedir?', options: ['Daldan düşen elma', 'Frene basılıp yavaşlayan otobüs', 'Düz yolda sabit süratle giden tren', 'Fırlatılan top'], answer: 2, explain: 'Sabit süratle düz yolda giden cisimde net kuvvet R = 0 N’dur.' },
        { q: 'Durmakta olan bir sandığa batıdan 15 N, doğudan 15 N kuvvet uygulanırsa sandık ne yapar?', options: ['Doğu yönünde hızlanır', 'Batı yönünde hızlanır', 'Hareketsiz kalır', 'Sürekli döner'], answer: 2, explain: 'R = 15 − 15 = 0 N olduğundan duran cisim durmaya devam eder.' },
        { q: 'Hareket yönüyle aynı yönde net bir kuvvet etki eden cisim nasıl hareket eder?', options: ['Durur', 'Yavaşlar', 'Hızlanır', 'Sabit süratle gider'], answer: 2, explain: 'Hareketle aynı yöndeki net kuvvet cismi hızlandırır.' }
      ]
    },
    {
      week: 6, term: 1, dateRange: '19–23 Ekim', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Sabit Süratli ve Sabit Hızlı Hareket', rich: true,
      outcomes: [{ code: 'FB.6.2.3', text: 'Sürat ve hız kavramlarını karşılaştırabilme' }],
      summary: 'Alınan yol–zaman ilişkisi (sürat) ile yönlü yer değiştirme–zaman ilişkisi (hız) arasındaki farkları ve grafikleri kavrıyoruz.',
      causes: [
        { cause: 'Bir hareketlinin eşit zaman aralıklarında eşit yol alması', process: 'v = x / t oranı hareket boyunca değişmez.', effect: 'Cisim sabit süratli hareket yapar; Yol–Zaman grafiği eğik bir doğrudur.' },
        { cause: 'Hareketlinin yönünün de hesaba katılması', process: 'Sürate yön bilgisi eklenerek vektörel büyüklük tanımlanır.', effect: 'Hız kavramı elde edilir (ör. 20 m/s Doğu). Virajda sürat sabit kalsa bile yön değiştiği için hız değişir.' }
      ],
      svg: SVG_SPEED, svgCaption: 'Şekil 6: Sabit süratli harekette Yol–Zaman grafiği ve Sürat–Hız farkı',
      qa: [
        { q: 'Dairesel pistte sabit 10 m/s süratle koşan bir sporcunun hızı sabit midir?', a: 'Hayır. Pist dairesel olduğu için sporcunun hareket yönü sürekli değişir; yön değiştiği için hız da değişir.' }
      ],
      quiz: [
        { q: 'Sürat ve hız kavramları arasındaki temel fark nedir?', options: ['Sürat yönlüdür, hız yönsüzdür', 'Hız yönlüdür, sürat yalnızca büyüklüktür', 'Birimleri tamamen farklıdır', 'Hız sadece duran cisimlerde olur'], answer: 1, explain: 'Sürat yönsüz (skaler), hız ise yönlü (vektörel) bir büyüklüktür.' },
        { q: '180 metrelik düz yolu 12 saniyede sabit süratle koşan bir öğrencinin sürati kaç m/s’dir?', options: ['12 m/s', '15 m/s', '18 m/s', '20 m/s'], answer: 1, explain: 'Sürat = Yol / Zaman = 180 / 12 = 15 m/s.' },
        { q: 'Yol–Zaman grafiğinde çizgi zaman eksenine paralel (yatay) ise cisim ne yapıyordur?', options: ['Hızlanıyordur', 'Sabit süratle gidiyordur', 'Duruyordur', 'Geri dönüyordur'], answer: 2, explain: 'Zaman geçmesine rağmen alınan yol artmıyorsa cisim durmaktadır.' }
      ]
    },
    {
      week: 7, term: 1, dateRange: '26–30 Ekim', unitId: 'u2', unitName: '2. Ünite & 3. Ünite Geçişi',
      topic: 'Sabit Süratli ve Sabit Hızlı Hareket • Eşeyli ve Eşeysiz Üreme', rich: true,
      outcomes: [
        { code: 'FB.6.2.3', text: 'Sürat ve hız kavramlarını karşılaştırabilme' },
        { code: 'FB.6.3.1', text: 'Eşeyli ve eşeysiz üremeyi karşılaştırabilme' }
      ],
      summary: '2. üniteyi sürat–hız problemleriyle tamamlayıp 3. Ünite (Canlılarda Sistemler) kapsamında eşeyli ve eşeysiz üremenin temel farklarına geçiyoruz.',
      causes: [
        { cause: 'Eşeysiz üremede tek ata canlının bulunması', process: 'Üreme hücreleri birleşmeden ana canlının kopyası oluşur.', effect: 'Yavru bireyler ata canlıyla aynı kalıtsal yapıya sahip olur (kalıtsal çeşitlilik yoktur).' },
        { cause: 'Eşeyli üremede dişi ve erkek üreme hücrelerinin birleşmesi', process: 'Döllenme ile iki farklı bireyin kalıtsal özellikleri bir araya gelir.', effect: 'Tür içinde kalıtsal çeşitlilik (farklılık) oluşur.' }
      ],
      svg: SVG_REPRO, svgCaption: 'Şekil 7: Eşeysiz ve eşeyli üreme karşılaştırması ile çimlenme şartları',
      qa: [
        { q: '72 km/sa sürat kaç m/s eder?', a: '1 km = 1000 m, 1 saat = 3600 s olduğundan 72 ÷ 3,6 = 20 m/s olur.' },
        { q: 'Patatesin gözlerinden yeni bitki çıkması hangi üreme türüdür?', a: 'Tek ata bitkiden kalıtsal kopya oluştuğu için eşeysiz (vejetatif) üremedir.' }
      ],
      quiz: [
        { q: 'Aşağıdakilerden hangisi eşeyli üremenin belirgin bir sonucudur?', options: ['Tek ata canlı yeterlidir', 'Kalıtsal çeşitlilik oluşur', 'Yavrular atanın birebir kopyasıdır', 'Sadece bakterilerde görülür'], answer: 1, explain: 'Eşeyli üremede dişi ve erkek üreme hücreleri birleştiği için kalıtsal çeşitlilik ortaya çıkar.' },
        { q: 'Sabit 20 m/s süratle giden bir araç 1 dakikada kaç metre yol alır?', options: ['200 m', '600 m', '1200 m', '2000 m'], answer: 2, explain: '1 dakika = 60 s; Yol = 20 × 60 = 1200 m.' },
        { q: 'Deniz yıldızının kopan kolundan yeni bir deniz yıldızı oluşması hangi üreme çeşididir?', options: ['Eşeyli üreme', 'Eşeysiz üreme', 'Tozlaşma', 'Döllenme'], answer: 1, explain: 'Rejenerasyonla üreme tek ata canlıdan gerçekleşen bir eşeysiz üreme türüdür.' }
      ]
    },
    {
      week: 8, term: 1, dateRange: '2–6 Kasım', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Bitki ve Hayvanlarda Üreme, Büyüme ve Gelişme', rich: true,
      outcomes: [{ code: 'FB.6.3.2', text: 'Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme' }],
      summary: 'Çiçekli bitkilerde tozlaşma, döllenme, tohum ve meyve oluşumunu neden-sonuç zinciriyle inceliyoruz.',
      causes: [
        { cause: 'Polenlerin (çiçek tozu) erkek organdan dişi organın tepeciğine taşınması', process: 'Rüzgâr, böcek veya su yardımıyla tozlaşma gerçekleşir.', effect: 'Polen hücresi yumurtalığa ulaşarak döllenme sürecini başlatır.' },
        { cause: 'Döllenme sonucunda oluşan zigotun gelişmesi', process: 'Yumurtalık meyveye, döllenmiş tohum taslağı tohuma dönüşür.', effect: 'Bitkinin neslini devam ettirecek tohumlar meyve içinde korunur.' }
      ],
      svg: SVG_REPRO, svgCaption: 'Şekil 8: Bitkilerde üreme ve çimlenme için temel faktörler',
      qa: [
        { q: 'Tozlaşma gerçekleşmeden meyve ve tohum oluşabilir mi?', a: 'Çiçekli bitkilerde döllenme için önce tozlaşma gerekir; tozlaşma olmazsa döllenme ve tohum oluşumu gerçekleşmez.' }
      ],
      quiz: [
        { q: 'Çiçekli bir bitkide polenlerin dişi organın tepeciğine ulaşması olayına ne ad verilir?', options: ['Çimlenme', 'Tozlaşma', 'Boşaltım', 'Buharlaşma'], answer: 1, explain: 'Polenlerin dişi organ tepeciğine taşınmasına tozlaşma denir.' },
        { q: 'Döllenmeden sonra çiçeğin yumurtalık kısmı gelişerek hangi yapıya dönüşür?', options: ['Kök', 'Gövde', 'Meyve', 'Yaprak'], answer: 2, explain: 'Yumurtalık gelişerek tohumu koruyan meyveyi oluşturur.' },
        { q: 'Bitkilerde büyüme ve gelişme için aşağıdakilerden hangisi etkilidir?', options: ['Su, ışık ve mineral', 'Yalnızca karanlık', 'Sadece rüzgâr', 'Ses dalgaları'], answer: 0, explain: 'Büyüyen bitki fotosentez ve gelişim için su, ışık, uygun sıcaklık ve minerallere ihtiyaç duyar.' }
      ]
    },

    // ==================== 1. DÖNEM DEVAM (Hafta 9–18) ====================
    {
      week: 9, term: 1, dateRange: '9–13 Kasım', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Bitki ve Hayvanlarda Üreme, Büyüme ve Gelişme (Okul Temelli Planlama)', rich: false,
      outcomes: [{ code: 'FB.6.3.3', text: 'Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme' }],
      summary: 'Tohumun çimlenmesi için su (nem), uygun sıcaklık ve oksijen (hava) gerekir; ışık çimlenme aşamasında şart değildir.',
      quiz: [
        { q: 'Tohumun çimlenebilmesi için aşağıdakilerden hangisi ZORUNLU değildir?', options: ['Su (nem)', 'Oksijen', 'Uygun sıcaklık', 'Güneş ışığı'], answer: 3, explain: 'Tohum çimlenirken besinini içindeki çenekten karşılar; ışık ilk yapraklar çıkınca fotosentez için gerekir.' },
        { q: 'Çimlenme deneyinde yalnızca sıcaklığın etkisini test etmek isteyen öğrenci hangi değişkeni değiştirmelidir?', options: ['Su miktarını', 'Sıcaklığı', 'Tohum türünü', 'Oksijen miktarını'], answer: 1, explain: 'Bağımsız değişken test edilen faktördür (sıcaklık); diğer şartlar sabit tutulur.' }
      ]
    },
    {
      week: 10, term: 1, dateRange: '23–27 Kasım', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Bitki ve Hayvanlarda Üreme, Büyüme ve Gelişme', rich: false,
      outcomes: [
        { code: 'FB.6.3.4', text: 'Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme' },
        { code: 'FB.6.3.5', text: 'İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme' }
      ],
      summary: 'Hayvanlarda yumurtayla/doğurarak üreme, başkalaşım (metamorfoz) ve insanda üreme yapı–organlarının görevleri incelenir.',
      quiz: [
        { q: 'Aşağıdaki canlılardan hangisi başkalaşım (metamorfoz) geçirerek gelişir?', options: ['Serçe', 'Kurbağa', 'Balina', 'Kedi'], answer: 1, explain: 'Kurbağa ve kelebek gibi canlılar yumurtadan çıktıktan sonra başkalaşım geçirir.' },
        { q: 'İnsanda döllenme olayı hangi yapıda gerçekleşir?', options: ['Yumurta kanalı', 'Mide', 'Böbrek', 'Akciğer'], answer: 0, explain: 'Yumurta ve sperm hücresi dişi üreme sistemindeki yumurta kanalında birleşir.' }
      ]
    },
    {
      week: 11, term: 1, dateRange: '30 Kasım–4 Aralık', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Denetleyici ve Düzenleyici Sistemler', rich: false,
      outcomes: [{ code: 'FB.6.3.6', text: 'Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme' }],
      summary: 'Merkezi sinir sistemi (beyin, beyincik, omurilik soğanı, omurilik) ve çevresel sinir sisteminin vücudumuzu nasıl yönettiğini öğreniyoruz.',
      quiz: [
        { q: 'Vücudun denge ve hareket merkezini yöneten sinir sistemi organı hangisidir?', options: ['Omurilik soğanı', 'Beyincik', 'Omurilik', 'Hipofiz'], answer: 1, explain: 'Beyincik kas hareketlerinin uyumunu ve vücut dengesini sağlar.' },
        { q: 'İğne batan elin hızla geri çekilmesi gibi doğuştan gelen refleksleri hangi yapı yönetir?', options: ['Omurilik', 'Beyin', 'Beyincik', 'Tiroit'], answer: 0, explain: 'Refleks davranışlarının yönetim merkezi omuriliktir.' }
      ]
    },
    {
      week: 12, term: 1, dateRange: '7–11 Aralık', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Denetleyici ve Düzenleyici Sistemler', rich: false,
      outcomes: [
        { code: 'FB.6.3.7', text: 'İç salgı bezlerinin vücut için önemini yapılandırabilme' },
        { code: 'FB.6.3.8', text: 'Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme' }
      ],
      summary: 'Hipofiz, tiroit, böbrek üstü, pankreas ve eşeysel bezlerin hormonları ile ergenlik dönemindeki değişimler incelenir.',
      quiz: [
        { q: 'Korku ve heyecan anında adrenalin hormonu salgılayarak kalp atışını hızlandıran bez hangisidir?', options: ['Pankreas', 'Böbrek üstü bezleri', 'Tiroit bezi', 'Hipofiz'], answer: 1, explain: 'Böbrek üstü bezleri adrenalin salgılayarak vücudu acil durumlara hazırlar.' },
        { q: 'Kan şekerini düzenleyen insülin ve glukagon hormonlarını hangi iç salgı bezi üretir?', options: ['Pankreas', 'Tiroit', 'Hipofiz', 'Yumurtalık'], answer: 0, explain: 'Pankreas karma bir bez olarak kan şekerini dengeler.' }
      ]
    },
    {
      week: 13, term: 1, dateRange: '14–18 Aralık', unitId: 'u3', unitName: '3. Ünite & 4. Ünite Geçişi',
      topic: 'Denetleyici ve Düzenleyici Sistemlerin Sağlığı • Işığın Yansıması', rich: false,
      outcomes: [
        { code: 'FB.6.3.9', text: 'Denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplayabilme' },
        { code: 'FB.6.4.1', text: 'Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme' }
      ],
      summary: 'Sinir ve iç salgı sistemlerinin sağlığını koruma yolları ile 4. Ünite kapsamında düzgün ve dağınık yansıma olayları ele alınır.',
      quiz: [
        { q: 'Pürüzsüz ve parlak yüzeylerde paralel gelen ışık ışınlarının paralel yansımasına ne denir?', options: ['Dağınık yansıma', 'Düzgün yansıma', 'Soğurulma', 'Kırılma'], answer: 1, explain: 'Düz ayna ve durgun su gibi pürüzsüz yüzeylerde düzgün yansıma olur ve net görüntü oluşur.' },
        { q: 'Denetleyici ve düzenleyici sistem sağlığı için hangisi doğrudur?', options: ['Yeterli uyku ve dengeli beslenme', 'Aşırı stres', 'Hareketsiz yaşam', 'Bilinçsiz ilaç kullanımı'], answer: 0, explain: 'Düzenli uyku, spor ve dengeli beslenme sinir sistemi sağlığını korur.' }
      ]
    },
    {
      week: 14, term: 1, dateRange: '21–25 Aralık', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Işığın Yansıması', rich: false,
      outcomes: [{ code: 'FB.6.4.2', text: 'Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme' }],
      summary: 'Yansıma kanunları: Gelme açısı her zaman yansıma açısına eşittir; gelen ışın, normal ve yansıyan ışın aynı düzlemdedir.',
      quiz: [
        { q: 'Yüzeyin normali ile 35° açı yaparak gelen bir ışık ışınının yansıma açısı kaç derecedir?', options: ['35°', '55°', '70°', '90°'], answer: 0, explain: 'Yansıma kanununa göre gelme açısı yansıma açısına eşittir (35°).' },
        { q: 'Yüzeyin normali ile ayna yüzeyi arasındaki açı kaç derecedir?', options: ['45°', '60°', '90°', '180°'], answer: 2, explain: 'Normal, yüzeye dik (90°) olarak çizilen hayali doğrudur.' }
      ]
    },
    {
      week: 15, term: 1, dateRange: '28 Aralık–1 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Aynalar', rich: false,
      outcomes: [{ code: 'FB.6.4.3', text: 'Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme' }],
      summary: 'Düz ayna (simetrik/eşit boy), çukur ayna (büyütebilen/odaklayan) ve tümsek ayna (geniş görüş alanı/küçük görüntü) özellikleri incelenir.',
      quiz: [
        { q: 'Mağaza güvenlik aynaları ve araç yan aynalarında geniş görüş alanı sağlamak için hangi ayna kullanılır?', options: ['Düz ayna', 'Çukur ayna', 'Tümsek ayna', 'Cam prizma'], answer: 2, explain: 'Tümsek aynalar ışığı dağıtarak geniş bir alanı küçük ve düz gösterir.' },
        { q: 'Diş hekimlerinin dişleri büyük görmek için kullandığı ayna türü hangisidir?', options: ['Çukur ayna', 'Tümsek ayna', 'Düz ayna', 'Buzlu cam'], answer: 0, explain: 'Çukur ayna yakındaki cisimleri büyük gösterir.' }
      ]
    },
    {
      week: 16, term: 1, dateRange: '4–8 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Işığın Soğurulması', rich: false,
      outcomes: [{ code: 'FB.6.4.4', text: 'Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme' }],
      summary: 'Koyu renkli yüzeyler ışığı daha çok soğurup ısınırken açık renkli yüzeyler ışığın büyük kısmını yansıtır.',
      quiz: [
        { q: 'Yazın güneşli günlerde açık renkli kıyafetlerin tercih edilmesinin nedeni nedir?', options: ['Işığı daha çok soğurması', 'Işığı daha çok yansıtıp serin tutması', 'Daha ağır olması', 'Rüzgârı kesmesi'], answer: 1, explain: 'Açık renkler ışığı büyük oranda yansıttığı için daha az ısınır.' }
      ]
    },
    {
      week: 17, term: 1, dateRange: '11–15 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Işığın Soğurulması (Okul Temelli Planlama)', rich: false,
      outcomes: [{ code: 'FB.6.4.5', text: 'Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme' }],
      summary: 'Newton çarkı ve cam prizma deneyleriyle beyaz ışığın kırmızı, turuncu, sarı, yeşil, mavi ve mor renklerden oluştuğunu gözlemliyoruz.',
      quiz: [
        { q: 'Beyaz ışık cam prizmadan geçirildiğinde hangi renk tayfı elde edilir?', options: ['Yalnızca siyah ve beyaz', 'Kırmızı, turuncu, sarı, yeşil, mavi, mor', 'Sadece ana renkler', 'Renksiz ışın'], answer: 1, explain: 'Beyaz ışık tüm gökkuşağı renklerinin birleşimidir.' }
      ]
    },
    {
      week: 18, term: 1, dateRange: '18–22 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Işığın Soğurulması', rich: false,
      outcomes: [{ code: 'FB.6.4.6', text: 'Cisimlerin siyah, beyaz ve renkli görünmesini bilimsel olarak gözlemleyebilme' }],
      summary: 'Bir cisim üzerine düşen ışığın hangi rengini yansıtıyorsa o renkte görünür; tümünü soğuran siyah, tümünü yansıtan beyaz görünür.',
      quiz: [
        { q: 'Beyaz ışık altında kırmızı görünen bir kitap neden kırmızı görünür?', options: ['Tüm renkleri soğurduğu için', 'Yalnızca kırmızı ışığı yansıttığı için', 'Kendi ışığını ürettiği için', 'Mavi ışığı yansıttığı için'], answer: 1, explain: 'Cisimler yansıttıkları ışığın renginde algılanır.' }
      ]
    },

    // ==================== 2. DÖNEM (Hafta 19–36) ====================
    {
      week: 19, term: 2, dateRange: '8–12 Şubat', unitId: 'u4', unitName: '4. Ünite & 5. Ünite Geçişi',
      topic: 'Güneş Enerjisi • Genleşme ve Büzülme', rich: false,
      outcomes: [
        { code: 'FB.6.4.7', text: 'Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme' },
        { code: 'FB.6.5.1', text: 'Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme' }
      ],
      summary: 'Güneş enerjisi teknolojileri (güneş panelleri, ocakları) ve 5. Ünite başında ısıyla maddelerin hacim değişimi (genleşme–büzülme) ele alınır.',
      quiz: [
        { q: 'Elektrik tellerinin yaz aylarında sarkmasının temel sebebi nedir?', options: ['Büzülme', 'Isı alarak genleşme', 'Yoğunlaşma', 'Donma'], answer: 1, explain: 'Yazın ısınan metal teller genleşerek uzar ve sarkar.' }
      ]
    },
    {
      week: 20, term: 2, dateRange: '15–19 Şubat', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Genleşme ve Büzülme', rich: false,
      outcomes: [{ code: 'FB.6.5.1', text: 'Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme' }],
      summary: 'Katı, sıvı ve gazların ısı aldığında genleşip ısı verdiğinde büzülmesi günlük yaşam örnekleriyle (termometre, kavanoz kapağı, tren rayı) incelenir.',
      quiz: [
        { q: 'Sıkışmış metal kavanoz kapağını açmak için sıcak su altına tutmanın sebebi nedir?', options: ['Metal kapağın camdan daha fazla genleşmesi', 'Camın erimesi', 'Suyun donması', 'Kapağın büzülmesi'], answer: 0, explain: 'Metal kapak ısı alınca cam kavanozdan daha çok genleşir ve kolayca açılır.' }
      ]
    },
    {
      week: 21, term: 2, dateRange: '22–26 Şubat', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Maddenin Hâl Değişim Noktaları', rich: false,
      outcomes: [{ code: 'FB.6.5.2', text: 'Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme' }],
      summary: 'Saf maddelerin erime, donma ve kaynama noktalarının sabit ve ayırt edici özellikler olduğunu deneysel verilerle inceliyoruz.',
      quiz: [
        { q: 'Saf bir maddenin erime noktası ile donma noktası arasındaki ilişki nasıldır?', options: ['Erime noktası büyüktür', 'Birbirine eşittir', 'Donma noktası büyüktür', 'İlişkisi yoktur'], answer: 1, explain: 'Saf maddeler için erime noktası donma noktasına eşittir (ör. su için 0 °C).' }
      ]
    },
    {
      week: 22, term: 2, dateRange: '1–5 Mart', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Maddenin Hâl Değişim Noktaları', rich: false,
      outcomes: [{ code: 'FB.6.5.2', text: 'Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme' }],
      summary: 'Hâl değişimi sırasında saf maddelerin sıcaklığının sabit kalması ve kaynama–buharlaşma farkları pekiştirilir.',
      quiz: [
        { q: 'Deniz seviyesinde saf su kaynarken ısı verilmeye devam edilirse termometrede okunan değer ne olur?', options: ['Sürekli artar', '100 °C’ta sabit kalır', 'Sıfıra düşer', 'Azalır'], answer: 1, explain: 'Saf maddeler hâl değiştirirken (kaynarken) sıcaklıkları sabit kalır.' }
      ]
    },
    {
      week: 23, term: 2, dateRange: '15–19 Mart', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Yoğunluk', rich: false,
      outcomes: [{ code: 'FB.6.5.3', text: 'Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme' }],
      summary: 'Yoğunluk = Kütle / Hacim (d = m / V) formülü ile katı ve sıvıların yoğunluklarının hesaplanması işlenir.',
      quiz: [
        { q: 'Kütlesi 120 g, hacmi 40 cm³ olan bir taşın yoğunluğu kaç g/cm³’tür?', options: ['2 g/cm³', '3 g/cm³', '4 g/cm³', '80 g/cm³'], answer: 1, explain: 'd = m / V = 120 / 40 = 3 g/cm³.' }
      ]
    },
    {
      week: 24, term: 2, dateRange: '22–26 Mart', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Yoğunluk (Okul Temelli Planlama)', rich: false,
      outcomes: [{ code: 'FB.6.5.3', text: 'Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme' }],
      summary: 'Birbiri içinde çözünmeyen sıvıların yoğunluk farkına göre kaptaki sıralanışı ve cisimlerin yüzme–batma durumları tahmin edilir.',
      quiz: [
        { q: 'Yoğunluğu suyun yoğunluğundan (1 g/cm³) küçük olan tahta parçası suda ne yapar?', options: ['Dibe batar', 'Yüzer', 'Çözünür', 'Buharlaşır'], answer: 1, explain: 'Yoğunluğu sıvıdan küçük olan cisimler sıvı yüzeyinde yüzer.' }
      ]
    },
    {
      week: 25, term: 2, dateRange: '29 Mart–2 Nisan', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Yoğunluk', rich: false,
      outcomes: [{ code: 'FB.6.5.4', text: 'Deneyler sonucunda çeşitli maddelerin yoğunluklarına ilişkin tümdengelimsel akıl yürütebilme' }],
      summary: 'Yoğunluğun saf maddeler için ayırt edici bir özellik olduğu, kütle veya hacim artsa da aynı sıcaklıkta yoğunluğun değişmediği kavranır.',
      quiz: [
        { q: 'Bir bardak saf suyun yarısı dökülürse kalan suyun yoğunluğu nasıl değişir?', options: ['Yarıya düşer', 'İki katına çıkar', 'Değişmez', 'Sıfır olur'], answer: 2, explain: 'Yoğunluk madde miktarına bağlı değildir; sabit sıcaklıkta aynı kalır.' }
      ]
    },
    {
      week: 26, term: 2, dateRange: '5–9 Nisan', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Yoğunluk (Suyun Katı ve Sıvı Hâli)', rich: false,
      outcomes: [{ code: 'FB.6.5.5', text: 'Suyun katı ve sıvı hâllerine ait yoğunlukları karşılaştırarak bu durumun canlılar için önemi hakkında bilimsel çıkarımlar yapabilme' }],
      summary: 'Buzun yoğunluğu sıvı sudan küçük olduğu için su yüzeyinde yüzer; bu sayede kışın göl ve denizlerin dibindeki canlı yaşamı korunur.',
      quiz: [
        { q: 'Kışın göllerin üstten donup buzun su yüzeyinde kalmasının temel sebebi nedir?', options: ['Buzun yoğunluğunun sudan küçük olması', 'Buzun daha ağır olması', 'Suyun altında ısıtıcı olması', 'Rüzgârın buzu tutması'], answer: 0, explain: 'Su donarken hacmi artar, yoğunluğu azalır (0,9 g/cm³); bu yüzden buz su üstünde yüzer.' }
      ]
    },
    {
      week: 27, term: 2, dateRange: '12–16 Nisan', unitId: 'u5', unitName: '5. Ünite & 6. Ünite Geçişi',
      topic: 'Yoğunluk Modeli • Elektriğin İletimi', rich: false,
      outcomes: [
        { code: 'FB.6.5.6', text: 'Yoğunluk ile ilgili bilimsel model oluşturabilme' },
        { code: 'FB.6.6.1', text: 'Maddelerin elektriği iletme durumlarını gösteren deney yapabilme' }
      ],
      summary: 'Yoğunluk modeli tamamlanır ve 6. Ünite kapsamında elektrik devresinde iletken–yalıtkan maddelerin test edilmesine geçilir.',
      quiz: [
        { q: 'Aşağıdaki maddelerden hangisi elektrik devresinde ampulün yanmasını sağlar (iletkendir)?', options: ['Plastik cetvel', 'Bakır tel', 'Tahta kaşık', 'Cam çubuk'], answer: 1, explain: 'Bakır gibi metaller elektriği iyi ileten iletken maddelerdir.' }
      ]
    },
    {
      week: 28, term: 2, dateRange: '19–23 Nisan', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Elektriğin İletimi', rich: false,
      outcomes: [{ code: 'FB.6.6.1', text: 'Maddelerin elektriği iletme durumlarını gösteren deney yapabilme' }],
      summary: 'Katı ve sıvı maddelerin (tuzlu su, limonlu su, saf su, şekerli su) elektrik iletkenlikleri test edilir.',
      quiz: [
        { q: 'Aşağıdaki sıvılardan hangisi elektrik akımını iletir?', options: ['Saf su', 'Şekerli su', 'Tuzlu su', 'Zeytinyağı'], answer: 2, explain: 'Tuzlu su iyon içerdiği için elektriği ileten bir sıvıdır.' }
      ]
    },
    {
      week: 29, term: 2, dateRange: '26–30 Nisan', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Elektriksel Direnç ve Bağlı Olduğu Faktörler', rich: false,
      outcomes: [{ code: 'FB.6.6.2', text: 'Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme' }],
      summary: 'İletkenin uzunluğu arttıkça direnci artar (ampul parlaklığı azalır); kesit alanı (kalınlık) arttıkça direnci azalır.',
      quiz: [
        { q: 'Aynı cins ve kalınlıktaki iki bakır telden uzun olanı devreye bağlanırsa ampul parlaklığı nasıl değişir?', options: ['Artar', 'Azalır', 'Değişmez', 'Ampul patlar'], answer: 1, explain: 'Tel uzadıkça elektriksel direnç artar, akım zorlanır ve ampul parlaklığı azalır.' }
      ]
    },
    {
      week: 30, term: 2, dateRange: '3–7 Mayıs', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Elektriksel Direnç ve Bağlı Olduğu Faktörler', rich: false,
      outcomes: [{ code: 'FB.6.6.2', text: 'Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme' }],
      summary: 'İletkenin cinsinin (bakır, nikel-krom, demir) dirence ve ampul parlaklığına etkisi deneysel olarak analiz edilir.',
      quiz: [
        { q: 'Aynı uzunluk ve cinsteki kalın telin direnci ince tele göre nasıldır?', options: ['Daha küçüktür', 'Daha büyüktür', 'Eşittir', 'Sıfırdır'], answer: 0, explain: 'İletkenin kesit alanı (kalınlığı) arttıkça direnci azalır, ampul daha parlak yanar.' }
      ]
    },
    {
      week: 31, term: 2, dateRange: '10–14 Mayıs', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Elektriksel Direnç ve Bağlı Olduğu Faktörler (Reosta)', rich: false,
      outcomes: [{ code: 'FB.6.6.3', text: 'Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme' }],
      summary: 'Reosta (ayarlanabilir direnç) sürgüsü hareket ettirilerek devredeki tel uzunluğunun ve direncin nasıl değiştirildiği incelenir.',
      quiz: [
        { q: 'Reosta sürgüsü devredeki tel uzunluğunu artıracak yönde çekilirse ampul parlaklığı ne olur?', options: ['Artar', 'Azalır', 'Önce artar sonra durur', 'Değişmez'], answer: 1, explain: 'Devreye dahil olan tel uzunluğu artınca direnç artar ve ampul parlaklığı azalır.' }
      ]
    },
    {
      week: 32, term: 2, dateRange: '17–21 Mayıs', unitId: 'u6', unitName: '6. Ünite & 7. Ünite Geçişi',
      topic: 'Ayarlanabilir Direnç • Biyoçeşitlilik', rich: false,
      outcomes: [
        { code: 'FB.6.6.3', text: 'Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme' },
        { code: 'FB.6.7.1', text: 'Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme' }
      ],
      summary: '6. ünite reosta uygulamalarıyla tamamlanıp 7. Ünite kapsamında bir bölgedeki canlı türü zenginliği (biyoçeşitlilik) incelenir.',
      quiz: [
        { q: 'Bir ekosistemdeki bitki, hayvan, mantar ve mikroskobik canlı türlerinin çeşitliliğine ne ad verilir?', options: ['Biyoçeşitlilik', 'Yoğunluk', 'Sürat', 'Büzülme'], answer: 0, explain: 'Bir bölgedeki tüm canlı türlerinin çeşitliliği ve zenginliği biyoçeşitliliktir.' }
      ]
    },
    {
      week: 33, term: 2, dateRange: '24–28 Mayıs', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'Biyoçeşitlilik (Okul Temelli Planlama)', rich: false,
      outcomes: [
        { code: 'FB.6.7.1', text: 'Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme' },
        { code: 'FB.6.7.2', text: 'Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme' }
      ],
      summary: 'Biyoçeşitliliğin ekosistem dengesine katkıları ile orman yangınları, aşırı avlanma ve kirliliğin biyoçeşitliliğe etkileri ele alınır.',
      quiz: [
        { q: 'Aşağıdakilerden hangisi biyoçeşitliliği tehdit eden insan kaynaklı faktörlerden biridir?', options: ['Millî parklar oluşturmak', 'Aşırı avlanma ve habitat tahribatı', 'Ağaçlandırma yapmak', 'Nesli tükenen türleri korumak'], answer: 1, explain: 'Aşırı avlanma, çevre kirliliği ve yaşam alanlarının yok edilmesi biyoçeşitliliği azaltır.' }
      ]
    },
    {
      week: 34, term: 2, dateRange: '31 Mayıs–4 Haziran', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'Biyoçeşitlilik', rich: false,
      outcomes: [{ code: 'FB.6.7.2', text: 'Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme' }],
      summary: 'Türkiye’deki endemik türlerin ve nesli tehlike altındaki canlıların korunması için alınabilecek bilimsel önlemler değerlendirilir.',
      quiz: [
        { q: 'Yalnızca belirli bir bölgede doğal olarak yetişen/yaşayan canlı türlerine ne ad verilir?', options: ['Endemik tür', 'Fosil tür', 'İletken tür', 'Yapay tür'], answer: 0, explain: 'Sadece belirli bir coğrafyaya özgü türlere endemik tür denir (ör. Van kedisi, sığla ağacı).' }
      ]
    },
    {
      week: 35, term: 2, dateRange: '7–11 Haziran', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'İnsan ve Çevre Etkileşimi', rich: false,
      outcomes: [{ code: 'FB.6.7.3', text: 'Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme' }],
      summary: 'Fosil yakıtların (kömür, petrol) hava kirliliği ve sera etkisine yol açması ile yenilenebilir enerji kaynaklarının önemi tartışılır.',
      quiz: [
        { q: 'Isınma amaçlı fosil yakıtların aşırı kullanımı öncelikle hangi çevre sorununu artırır?', options: ['Hava kirliliği ve küresel ısınma', 'Ses hızının artması', 'Yer çekiminin azalması', 'Mıknatıslanma'], answer: 0, explain: 'Fosil yakıtların yanması zararlı gazlar ve sera gazı salımını artırır.' }
      ]
    },
    {
      week: 36, term: 2, dateRange: '14–18 Haziran', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'İnsan ve Çevre Etkileşimi (Yıl Sonu Değerlendirme)', rich: false,
      outcomes: [{ code: 'FB.6.7.4', text: 'Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme' }],
      summary: 'Geri dönüşüm, su ve enerji tasarrufu ile yerel çevre sorunlarına bilimsel ve sürdürülebilir çözüm önerileri geliştirerek yılı tamamlıyoruz.',
      quiz: [
        { q: 'Sürdürülebilir yaşam için atık pillerin ve plastiklerin doğaya atılmayıp ayrı toplanması hangi ilkeye örnektir?', options: ['Geri dönüşüm ve atık yönetimi', 'Aşırı tüketim', 'Erozyon', 'Buharlaşma'], answer: 0, explain: 'Atıkların ayrıştırılması ve geri dönüştürülmesi doğal kaynakları ve çevreyi korur.' }
      ]
    }
  ];

  global.FEN_UNITS = FEN_UNITS;
  global.FEN_HOLIDAYS = FEN_HOLIDAYS;
  global.FEN_WEEKS = FEN_WEEKS;
})(window);
