export interface EraPhase {
  id: string;
  index: string;
  years: string;
  title: string;
  subtitle: string;
  center: string;
  summary: string;
  culturalMarkers: string[];
  keyFigures: string;
  marginNote: {
    label: string;
    detail: string;
  };
}

export interface CorridorNode {
  id: string;
  name: string;
  region: string;
  coordinates: string;
  role: string;
  description: string;
}

export interface LifestyleAspect {
  domain: string;
  steppeOrdu: string;
  sogdianOasis: string;
}

export interface ArtifactItem {
  id: string;
  accessionNo: string;
  title: string;
  category: 'Metallsozlik' | 'Haykaltaroshlik va devoriy suratlar' | 'Toʻqimachilik va musiqa';
  date: string;
  origin: string;
  medium: string;
  dimensions: string;
  imageUrl: string;
  imageAlt: string;
  shortCaption: string;
  provenance: string;
  curatorialEssay: string;
}

export interface RunicLexeme {
  id: string;
  transliteration: string;
  ipa: string;
  meaning: string;
  category: string;
  unicodeSample: string;
  glyphIds: Array<'t1' | 'n2' | 'g2' | 'r2' | 'i' | 't2' | 'ue' | 'k2' | 'l2' | 'b2' | 'd2' | 'o' | 'q' | 'gh' | 'a'>;
  epigraphicNote: string;
  inscriptionContext: string;
}

export interface PrimaryWitness {
  id: string;
  author: string;
  work: string;
  date: string;
  tradition: 'Vizantiya' | 'Xitoy' | 'Epigrafika' | 'Soʻgʻd';
  location: string;
  excerpt: string;
  commentary: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_turan_steppe_horsemen_1796232727231.jpg',
  alt: 'VII asr Turon chavandozlari quyosh botish pallasida Oltoy togʻlari va Movarounnahr oraligʻidagi keng dashtdan oʻtmoqda, uzoqda oʻtovlar va togʻ tizmalari koʻrinadi',
  caption: '1-rasm — Oltoy tizmalari va Movarounnahr oraligʻidagi Gʻarbiy Turon dashtida harakatlanayotgan chavandozlar qoʻshini, VII asr rekonstruksiyasi.',
};

export const ERAS: EraPhase[] = [
  {
    id: 'hephthalite-dawn',
    index: '01',
    years: '500 — 552 yillar',
    title: 'Oltoy temirchiligi va Eftaliylar davri',
    subtitle: 'Temirchi urugʻlar va ilk oʻrta asr dasht ittifoqlari',
    center: 'Oltoy togʻlari · Tohariston',
    summary:
      'VI asrning birinchi yarmida Turon — Amudaryodan janubdagi Eftaliylar sulolasi, voha bekliklari hamda Oltoy vodiylarida joylashgan temirchi Ashina urugʻlarining murakkab madaniy makoni edi. Uzangi yasash va murakkab kamonchilik texnologiyasidagi mahorat otliq jangchilarning tezkor harakatlanishiga zamin yaratdi, soʻgʻd savdogar jamoalari esa Sosoniy Eron va Shimoliy Xitoy oʻrtasida kumush, ipak hamda diniy qoʻlyozmalar almashinuvini yoʻlga qoʻydi.',
    culturalMarkers: [
      'Ot ustida ogʻir nayza va kamon otishni yengillashtirgan qoʻsh temir uzangilarning keng tarqalishi',
      'Voha bekliklarida soʻgʻd va baqtriy tillarida ikki tilli maʼmuriy yozishmalar anʼanasi',
      'Ot anjomlari va bronza kamar qoplamalari bilan birga dafn etilgan ilk tosh qoʻrgʻonlar',
    ],
    keyFigures: 'Bumin (Tumen) Ashina · Balx va Buxoro Eftaliy hukmdorlari',
    marginNote: {
      label: 'Arxiv qaydnomasi · Metallsozlik',
      detail:
        'Suy va Chjou xitoy solnomalarida ilk turklar Oltoyning mohir «temirchilari» sifatida tilga olinib, ularning bahorgi muqaddas togʻ marosimlarida ramziy temir eritish udumi oʻtkazilgani yoziladi.',
    },
  },
  {
    id: 'first-khaganate',
    index: '02',
    years: '552 — 581 yillar',
    title: 'Birinchi Xoqonlik va Buyuk Ipak yoʻli diplomatiyasi',
    subtitle: 'Dashtdan Vizantiyaga elchiliklar va soʻgʻd saroy madaniyati',
    center: 'Oʻrxun vodiysi · Ektagʻ (Oltin togʻ)',
    summary:
      '552-yilda Bumin xoqon Jujanlar ustidan gʻalaba qozongach, Turon Manchjuriyadan Qora dengiz dashtlarigacha choʻzilgan yirik saltanatga birlashdi. Gʻarbda Istami Yabgʻu soʻgʻd savdogari Maniax bilan ittifoq tuzib, Kavkaz osha Konstantinopolga — imperator Yustin II huzuriga ipak karvonlari va elchilar yubordi. Shu orqali Vizantiya mualliflari Turon oʻtov saroylari, qimiz bazmlari va olov bilan poklash marosimlari bilan ilk bor bevosita tanishdilar.',
    culturalMarkers: [
      '568-yilda Vizantiya elchisi Zemarxning Ektagʻdagi Istami xoqon oltin chodiriga tashrifi',
      'Soʻgʻd va brahmi yozuvlarida bitilgan Bugut bitiktoshining oʻrnatilishi (taxm. 581-yil)',
      'Sadoqat va ittifoq ramzi sifatida kumush idishlar hamda zarboft ipak toʻnlar inʼom etish udumi',
    ],
    keyFigures: 'Bumin xoqon · Istami Yabgʻu · Soʻgʻdlik Maniax · Kilikiyalik Zemarx',
    marginNote: {
      label: 'Epigrafik tayanch · 581-yil',
      detail:
        'Markaziy Moʻgʻulistondagi Bugut bitiktoshi Birinchi Turk xoqonligining saqlanib qolgan eng qadimgi yodgorligi boʻlib, u hali runik emas, balki soʻgʻd yozuvida bitilgan — bu soʻgʻd kotiblarining davlatdagi muhim oʻrnidan dalolat beradi.',
    },
  },
  {
    id: 'western-khaganate',
    index: '03',
    years: '581 — 657 yillar',
    title: 'Dasht oʻrdusi va voha shaharlari sintezi',
    subtitle: 'Suyob, Panjikent va Turon saroy sanʼatining gullab-yashnashi',
    center: 'Suyob (Chuy vodiysi) · Samarqand · Panjikent',
    summary:
      'Xoqonlik Sharqiy va Gʻarbiy qismlarga boʻlingach, Gʻarbiy Turk xoqonligi («Oʻn Oʻq» elati) oʻz qishlov va yozlov qarorgohlarini Yettisuvdagi Suyob va Mingbuloq atrofida barpo etdi. Bu yerda koʻchmanchi zodagonlar va soʻgʻd ixshidlari oʻziga xos qoʻshma madaniyat yaratdilar: turk chavandozlari marvarid hoshiyali zandaniychi shoyilar kiyib, Panjikentning devoriy suratlar bilan bezatilgan mehmonxonalarida bazmlar qurishdi; buddizm ibodatxonalari, otashparastlik olovxonalari va Tangri marosimlari yonma-yon yashadi.',
    culturalMarkers: [
      'Afrosiyob va Panjikent devoriy suratlarida turk-soʻgʻd bazmlari va tantanali yurishlarning aks etishi',
      '629-yilda Syuan-szanning yashil shoyi chodirdagi Toʻn Yabgʻu xoqon qabulida boʻlishi',
      'Ijtimoiy mavqe va urugʻ mansubligini bildiruvchi koʻp qoplamali kamar (kemer) anʼanasining qaror topishi',
    ],
    keyFigures: 'Toʻn Yabgʻu xoqon · Samarqand hukmdori Varxuman · Sayyoh rohib Syuan-szan',
    marginNote: {
      label: 'Guvoh xotirasi · 629-yil',
      detail:
        'Xitoylik buddaviy rohib Syuan-szan Toʻn Yabgʻu xoqonning yashil atlas libosi, oʻralmagan uzun soch oʻrimlari va zarboft chopon kiygan ikki yuzga yaqin mulozimlaridan hayratda qolganini yozib qoldirgan.',
    },
  },
  {
    id: 'runic-renaissance',
    index: '04',
    years: '657 — 700 yillar',
    title: 'Oʻrxun bitiklari va VII asr oxiri uygʻonishi',
    subtitle: 'Ona tilidagi savodxonlik, tosh balballar va qahramonlik xotirasi',
    center: 'Oʻtukan oʻrmoni · Yuqori Enasoy · Fargʻona',
    summary:
      'VII asrning soʻnggi oʻn yilliklarida Tan sulolasi bilan kurashlar hamda Amudaryo boʻylariga yetib kelgan arab yurishlari sharoitida Turon xalqlari qadimgi turkiy tilning singarmonizm qonuniga mukammal moslashtirilgan milliy yozuv — Oʻrxun-Enasoy runik alifbosini shakllantirdilar. Eltarish xoqon va donishmand Toʻnyuquq davrida (682-yildan boshlab) urugʻ shajaralari, davlat falsafasi va mard beklarga bagʻishlangan marsiyalar baland granit bitiktoshlarga oʻyib yozildi.',
    culturalMarkers: [
      'Tosh va yogʻochga oʻyish uchun moslashgan 38 belgili qadimgi turkiy runik alifboning mukammallashuvi',
      'Yettisuv va Oltoy boʻylab inson qiyofasidagi tosh balbal haykallarining keng tarqalishi',
      'Qoʻbiz sadosi, sadoqatli tulpor va muqaddas Oʻtukan makonini ulugʻlovchi qahramonlik dostonlarining shakllanishi',
    ],
    keyFigures: 'Eltarish xoqon · Toʻnyuquq · Panjikent hukmdorlari (Devashtich zamonasi)',
    marginNote: {
      label: 'Tilshunoslik yutugʻi',
      detail:
        'Oʻzlashtirilgan yozuvlardan farqli oʻlaroq, qadimgi turkiy runik yozuvda qattiq va yumshoq undosh juftliklari alohida harflar bilan berilgan, bu esa oʻquvchiga unli tovushlarni hamon qiynalmay tiklash imkonini bergan.',
    },
  },
];

export const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: 'otuken',
    name: 'Oʻtukan va Oʻrxun',
    region: 'Sharqiy dasht oʻchogʻi',
    coordinates: '47°33′ sh. k. · 102°50′ shq. u.',
    role: 'Muqaddas saltanat maskani',
    description:
      'Turk davlatchiligining maʼnaviy markazi sifatida eʼzozlangan togʻ-oʻrmon makoni, shoh qoʻrgʻonlari va runik bitiktoshlar vodiysi.',
  },
  {
    id: 'altai',
    name: 'Ektagʻ (Oltoy)',
    region: 'Oltin togʻ',
    coordinates: '49°10′ sh. k. · 87°50′ shq. u.',
    role: 'Metallsozlik beshigi',
    description:
      'Ajdodlar temir konlari va baland yozgi yaylovlar; 568-yilda Istami xoqon aynan shu hududda Vizantiya elchilarini qabul qilgan.',
  },
  {
    id: 'suyab',
    name: 'Suyob va Mingbuloq',
    region: 'Yettisuv',
    coordinates: '42°48′ sh. k. · 75°12′ shq. u.',
    role: 'Gʻarbiy xoqonlik poytaxti',
    description:
      'Issiqkoʻl yaqinidagi koʻp millatli Buyuk Ipak yoʻli markazi boʻlib, turk qishlovlari, soʻgʻd savdogar mahallalari hamda buddaviy va nasturiy ibodatxonalarini birlashtirgan.',
  },
  {
    id: 'panjikent',
    name: 'Samarqand va Panjikent',
    region: 'Soʻgʻdiyona (Zarafshon vodiysi)',
    coordinates: '39°30′ sh. k. · 67°37′ shq. u.',
    role: 'Voha sanʼati va hunarmandchilik shahri',
    description:
      'Tabiiy maʼdan boʻyoqlarida ishlangan devoriy suratlari, kumush koʻzalari va zandaniychi ipak toʻquvchilik ustaxonalari bilan mashhur mudofaa devorli shaharlar.',
  },
];

export const LIFESTYLE_ASPECTS: LifestyleAspect[] = [
  {
    domain: 'Meʼmorchilik va turar joy',
    steppeOrdu:
      'Qil arqonlar bilan tortilgan, yogʻoch panjara (kerege) va egma tunduk tutun tuynugiga ega kigiz oʻtovlar (öy). Xoqon oʻrdulari oʻnlab qadam kenglikda boʻlib, yashil ipak va zarboft pardalar bilan bezatilgan.',
    sogdianOasis:
      'Koʻp qavatli mustahkam paxsa va xom gʻishtli qoʻrgʻonlar hamda savdogar saroylari. Markaziy mehmonxonalar (ayvonlar) toʻrt ustunli yogʻoch shift va devor boʻylab uzluksiz syujetli tasvirlar bilan bezatilgan.',
  },
  {
    domain: 'Libos va bezak',
    steppeOrdu:
      'Chap tomonga oʻraladigan jun va shoyi choponlar, ustidan qayroqtosh, chaqmoqtosh xaltasi va zarhallangan bronza toʻqalar osilgan kamar taqilgan. Erkaklar uzun oʻrilgan soch qoʻygan; beklar boʻri boshli tugʻlar koʻtargan.',
    sogdianOasis:
      'Marvarid hoshiyali (zandaniychi) naqshli shoyi toʻnlar, baland namat yoki zarboft qalpoqlar, marvaridli yoqalar hamda karvon safarlari va ovchilikka qulay yumshoq charm etiklar.',
  },
  {
    domain: 'Taomlar va mehmondoʻstlik',
    steppeOrdu:
      'Qoʻy va ot goʻshti, quritilgan qurt, yovvoyi piyoz hamda charm meshdan kumush yoki shox qadahlarga quyiladigan achitilgan biya suti — qimiz; u ont ichish va bazmlarning asosiy ramzi boʻlgan.',
    sogdianOasis:
      'Tandirda yopilgan nonlar, qovun, oʻrik, anor, ziravorli qoʻy goʻshti taomlari va musiqa joʻrligidagi ziyofatlarda zarhallangan kumush koʻzalardan tortiladigan Zarafshon sharoblari.',
  },
  {
    domain: 'Eʼtiqod va dafn marosimlari',
    steppeOrdu:
      'Koʻk Tangriga, ona va goʻdaklar homiysi Umayga hamda muqaddas togʻ-suv ruhlari (Yer-Suv)ga sigʻinish. Elchilarni olovdan oʻtkazib poklash; zodagon qoʻrgʻonlari yonida ot qurbonligi va tosh balballar oʻrnatish.',
    sogdianOasis:
      'Soʻgʻd zardushtiyligi (uy olov mehroblari va sopol ostodonlarda suyak saqlash), shahar viharasidagi mahayana buddizmi hamda moniylik yozuv maktablarining yonma-yon yashashi.',
  },
  {
    domain: 'Musiqa va ogʻzaki ijod',
    steppeOrdu:
      'Baxshilar tomonidan ot qili tortilgan qoʻbiz joʻrligida kuylangan qahramonlik madhiyalari va yugʻ marsiyalari; qishki yigʻinlarda doira va nay sadolari.',
    sogdianOasis:
      'Burchakli chang arfalari, noksimon barbat udlar, childirmalar hamda Panjikent devoriy suratlarida aks etgan va Xitoyning Chanan saroyigacha mashhur boʻlgan soʻgʻdcha shiddatli raqslar.',
  },
];

export const ARTIFACTS: ArtifactItem[] = [
  {
    id: 'balbal-stele',
    accessionNo: 'INV. TR-0642.01',
    title: 'Odam qiyofasidagi granit balbal',
    category: 'Haykaltaroshlik va devoriy suratlar',
    date: 'VII asr',
    origin: 'Yettisuv (Chuy vodiysi), Gʻarbiy Turk xoqonligi',
    medium: 'Yirik donali dasht granitidan yoʻnilgan haykal',
    dimensions: '142 × 44 × 29 sm',
    imageUrl: '/src/assets/images/artifact_stone_balbal_1796232728401.jpg',
    imageAlt: 'Qoʻlida marosim qadahi va belida qilich tutgan VII asr turkiy granit balbal haykali',
    shortCaption: 'Koʻksida ont qadahi va belida qilich tutgan jangchi xotira haykali.',
    provenance: 'Chuy vodiysi tosh maydonidan (Toʻqmoq hududi) aniqlangan; qiyosiy tadqiqot toʻplami.',
    curatorialEssay:
      'Chiqayotgan sharqiy quyoshga qaratib dafn majmualari (bark) yoniga oʻrnatilgan tosh balballar taniqli turk jangchilari va ajdodlar xotirasini abadiylashtirgan. Haykal oʻng qoʻlida koʻksiga bosilgan kichik qadahni, chap qoʻlida esa bezakli kamarga osilgan qilich dastasini tutib turibdi — bu dasht axloqining ikki tayanchi boʻlgan mehmondoʻstlik va harbiy shaylik timsolidir.',
  },
  {
    id: 'panjikent-mural',
    accessionNo: 'INV. TR-0680.04',
    title: 'Zodagonlar bazmi devoriy surati parchasi',
    category: 'Haykaltaroshlik va devoriy suratlar',
    date: 'VII asr oʻrtalari',
    origin: 'Panjikent (Zarafshon vodiysi, Soʻgʻdiyona)',
    medium: 'Loy suvoq ustiga mineral boʻyoqlar (lojuvard, oxra, kinovar) bilan ishlangan surat',
    dimensions: '118 × 154 sm (qayta tiklangan panno)',
    imageUrl: '/src/assets/images/artifact_sogdian_mural_1796232728980.jpg',
    imageAlt: 'VII asr Panjikent devoriy suratida naqshli shoyi chopon kiygan markaziy osiyolik zodagonlar bazmi tasviri',
    shortCaption: 'Turon-soʻgʻd bazm odobini aks ettiruvchi lojuvard zaminli mehmonxona surati.',
    provenance: 'Qadimgi Panjikentning XXI sektor turar-joy ayvonidan topilgan.',
    curatorialEssay:
      'Panjikent va Afrosiyob devoriy rasmlari VII asr Turon aslzodalarining kundalik va tantanali hayoti haqida eng boy tasviriy manbadir. Gilamlar ustida chordana qurib oʻtirgan, doirasimon naqshli shoyi chopon kiygan zodagonlar uzun boʻgʻizli jomlarni koʻtarib turishibdi. Uzun oʻrilgan sochlar va tikilgan yoqa shakllari turk dasht beklari hamda soʻgʻd shahar aslzodalarining madaniy yaqinlashuvidan darak beradi.',
  },
  {
    id: 'winged-camel-ewer',
    accessionNo: 'INV. TR-0595.09',
    title: 'Qanotli tuya tasvirli zarhallangan kumush koʻza',
    category: 'Metallsozlik',
    date: 'VI asr oxiri — VII asr boshi',
    origin: 'Movarounnahr / Soʻgʻd-Turk ustaxonasi',
    medium: 'Zarhallangan va qoraytirilgan (niello) bolgʻalangan kumush',
    dimensions: '38,5 × 17,2 sm · 1 410 g',
    imageUrl: '/src/assets/images/artifact_gilt_ewer_1796232729932.jpg',
    imageAlt: 'Qanotli tuya va marvarid hoshiya boʻrtma naqshli VI–VII asr Turon-Soʻgʻd kumush-zarhallangan koʻzasi',
    shortCaption: 'Sosoniy shaklini Baqtriya karvon ramzi bilan uygʻunlashtirgan kumush idish.',
    provenance: 'Kama-Ural kumush savdo xazinasi; dastlab Zarafshon vohasi zargarlik ustaxonasida yasalgan.',
    curatorialEssay:
      'Kumush idishlar VI–VII asr Turonida ham marosim anjomi, ham shimoliy moʻyna va ipak yoʻllari boʻylab koʻchma boylik vazifasini bajargan. Koʻzaning qorin qismidagi marvaridli halqa ichida qadam tashlayotgan qanotli ikki oʻrkachli tuya — podshohona baxt (farr/khvarenah) va uzoq karvon yoʻllaridagi omonlik timsoli tasvirlangan.',
  },
  {
    id: 'zandaniji-silk',
    accessionNo: 'INV. TR-0650.12',
    title: 'Marvarid halqali Zandaniychi shoyi parchasi',
    category: 'Toʻqimachilik va musiqa',
    date: 'VII asr',
    origin: 'Buxoro yaqinidagi Zandana qishlogʻi, Movarounnahr',
    medium: 'Koʻp rangli qoʻshaloq oʻrimli ipak mato (samit)',
    dimensions: '46 × 68 sm',
    imageUrl: '/src/assets/images/artifact_silk_caftan_1796232729488.jpg',
    imageAlt: 'Marvarid halqalar ichida bugʻular va simurgʻ tasviri toʻqilgan VII asr Zandaniychi shoyi chopon parchasi',
    shortCaption: 'Buxorodan xoqon oʻtovlari va Yevropa xazinalarigacha eksport qilingan shoyi.',
    provenance: 'Qiyosiy toʻqimachilik arxivi; ilk oʻrta asr soʻgʻd zandaniychi dastgohlari asosida tiklangan.',
    curatorialEssay:
      'Buxoro yaqinidagi Zandana qishlogʻi nomi bilan atalgan zandaniychi shoyisi Oʻrxun xoqoni chodirlaridan tortib Tan sulolasi poytaxti Chanan va Gʻarbiy Yevropa xazinalarigacha yuksak qadrlangan. Roʻyan ildizi, nil boʻyogʻi va sariq oʻt bilan boʻyalgan marvarid halqalar ichidagi juft bugʻular va qanotli simurgʻ qushi chavandoz choponini koʻchma hokimiyat ramziga aylantirgan.',
  },
  {
    id: 'kopuz-horsebow',
    accessionNo: 'INV. TR-0670.18',
    title: 'Yongʻoq yogʻochidan qoʻbiz va suyak qoplamali kamon',
    category: 'Toʻqimachilik va musiqa',
    date: 'VII asr',
    origin: 'Oltoy — Tuva dasht mintaqasi',
    medium: 'Oʻyilgan yongʻoq yogʻochi, pay tor, bugʻu shoxi qoplamalari va bronza suvliq',
    dimensions: 'Qoʻbiz: 74 sm uzunlik · Kamon: 128 sm quloch',
    imageUrl: '/src/assets/images/artifact_kopuz_lute_1796232731202.jpg',
    imageAlt: 'Issiq ohaktosh stol ustida suyak qoplamali ot kamoni va bronza suvliq yonida qoʻyilgan VII asr turkiy yongʻoq qoʻbizi',
    shortCaption: 'Dasht baxshisi va otliq merganning ajralmas juft timsollari.',
    provenance: 'Oltoyning baland togʻli muzlik qoʻrgʻonlari topilmalari asosida qayta tiklangan.',
    curatorialEssay:
      'Turon ogʻzaki madaniyatida yogʻoch qoʻbiz va shox-payli murakkab kamon koʻchmanchi alp (qahramon)ning ajralmas yoʻldoshlari edi. Qayrilma kamonning suyak qoplamali quloqlari egar ustidan kuchli oʻq uzish imkonini bersa, qoʻbizning oʻyilgan yongʻoq kosasi qishki gulxanlar atrofida ajdodlar shajarasi va yugʻ marsiyalarini kuylashga xizmat qilgan.',
  },
];

export const RUNIC_LEXEMES: RunicLexeme[] = [
  {
    id: 'tengri',
    transliteration: 't²ŋr²i (Tangri)',
    ipa: '/teŋri/',
    meaning: 'Mangu Osmon · Koʻk · Ilohiy Qut',
    category: 'Kosmologiya',
    unicodeSample: '𐱅𐰭𐰼𐰃',
    glyphIds: ['i', 'r2', 'n2', 't2'],
    epigraphicNote:
      'Oʻngdan chapga oʻqiladi: t² (yumshoq /t/) + ŋ (/ng/) + r² (/r/) + i (/i/). Boshlangʻich t² va r² belgilari yumshoq qatorga mansub boʻlgani sababli oʻquvchi yozilmagan /e/ unlisini oʻz-oʻzidan tiklaydi.',
    inscriptionContext:
      'Bitiktoshlarning tantanali muqaddimasida uchraydi: «Uze koʻk tangri, asra yagʻiz yer qilinduqda…» («Yuqorida koʻk osmon, pastda qoʻngʻir yer yaratilganda…»).',
  },
  {
    id: 'turk',
    transliteration: 't²ür²k² (Turk)',
    ipa: '/tyrk/',
    meaning: 'Kuchli · Qudratli · Turk ittifoqi',
    category: 'Etnonim',
    unicodeSample: '𐱅𐰇𐰼𐰰',
    glyphIds: ['k2', 'r2', 'ue', 't2'],
    epigraphicNote:
      'Oʻngdan chapga oʻqiladi: t² + ü + r² + k². Harflarning qirrali geometrik shakli granit toshga tez oʻyib yozish va yogʻoch choʻplarga chizish uchun maxsus moslashtirilgan.',
    inscriptionContext:
      'VII–VIII asr Oʻrxun va Enasoy yodgorliklarida Ashina boshchiligidagi xoqonlik ittifoqi va uning elatini anglatish uchun qoʻllangan.',
  },
  {
    id: 'bodun',
    transliteration: 'b¹od¹un (Budun)',
    ipa: '/bodun/',
    meaning: 'Xalq · El-ulus · Birlashgan jamoa',
    category: 'Jamiyat',
    unicodeSample: '𐰉𐰆𐰑𐰣',
    glyphIds: ['n2', 'o', 'd2', 'b2'],
    epigraphicNote:
      'Oʻngdan chapga oʻqiladi: qattiq b¹ + o/u + d¹ + n. Bu soʻz bitta urugʻni (oq) emas, balki umumiy odat huquqi (törü) ostida birlashgan koʻp qabilali siyosiy xalqni bildiradi.',
    inscriptionContext:
      'Bitiktosh matnlari xoqon hokimiyatining qonuniyligini budunni asrash bilan bogʻlaydi: «Yalangʻoch xalqni kiydirdim, kambagʻal xalqni boy qildim».',
  },
  {
    id: 'bilge',
    transliteration: 'b²il²g²e (Bilga)',
    ipa: '/bilge/',
    meaning: 'Dono · Maslahatli · Oqil hukmdor',
    category: 'Davlatchilik',
    unicodeSample: '𐰋𐰃𐰠𐰏𐰀',
    glyphIds: ['a', 'g2', 'l2', 'i', 'b2'],
    epigraphicNote:
      'Oʻngdan chapga oʻqiladi: b² + i + l² + g² + a/e. «Bil-» («bilmoq») oʻzagidan yasalgan boʻlib, harbiy jasorat (alp) bilan davlat donishmandligini (bilga) uygʻunlashtiradi.',
    inscriptionContext:
      'Toʻnyuquq kabi davlat arboblari hamda dasht udumlarini Ipak yoʻli diplomatiyasi bilan uygʻunlashtirgan hukmdorlarga berilgan faxriy unvon.',
  },
];

export const PRIMARY_WITNESSES: PrimaryWitness[] = [
  {
    id: 'menander',
    author: 'Menandr Protektor',
    work: 'Tarix (10.3-parcha — Zemarx elchiligi)',
    date: 'taxm. 568-yil',
    tradition: 'Vizantiya',
    location: 'Ektagʻ (Oltoy / Tyan-Shan etaklari)',
    excerpt:
      '«Zemarx ichkariga kirganda, Dizabul (Istami)ni ikki gʻildirakli oltin taxtda oʻtirgan holda koʻrdi — zarurat tugʻilganda uni bitta ot ham tortib keta olar edi. Chodir devorlariga beqiyos mahorat bilan toʻqilgan rang-barang shoyilar osilgan, hukmdor oldida esa oltin koʻzalar, jomlar va xushboʻy achitilgan ichimlik toʻla bochkalar turar edi.»',
    commentary:
      'Zemarxning 568-yildagi elchiligi Turon saroy hashamati, koʻchma taxt sanʼati va olov bilan poklash marosimlari haqidagi eng ilk batafsil Yevropa guvohligidir.',
  },
  {
    id: 'xuanzang',
    author: 'Syuan-szan va Xueyli',
    work: 'Buyuk Tan sulolasining Gʻarbiy oʻlkalar haqidagi yozuvlari',
    date: '629-yil',
    tradition: 'Xitoy',
    location: 'Suyob va Mingbuloq (Chuy vodiysi)',
    excerpt:
      '«Xoqon yashil atlas chopon kiygan edi; oʻralmagan uzun sochlari orqaga tashlangan, peshonasi esa uchlari osilib turadigan oq shoyi bogʻich bilan bogʻlangan edi. Zarboft yopinchiqli ikki yuzdan ortiq mulozim unga hamrohlik qilar, ulkan chodiri esa oltin gullar bilan koʻzni qamashtirardi. Garchi u kigiz oʻtovda yashasa-da, haybati ulugʻvor edi.»',
    commentary:
      'Issiqkoʻlning gʻarbida kuzatilgan ushbu manzara koʻchmanchi kigiz meʼmorchiligi bilan Xitoy va Soʻgʻd shoyi bezaklarining uzviy uygʻunligini koʻrsatadi.',
  },
  {
    id: 'sogdian-mug',
    author: 'Mugʻ togʻi devonxonasi',
    work: 'Nikoh shartnomasi (Nov. 3–4-hujjat)',
    date: 'VII asr oxiri — VIII asr boshi',
    tradition: 'Soʻgʻd',
    location: 'Yuqori Zarafshon vodiysi (Panjikent yaqini)',
    excerpt:
      '«Vaxushak oʻgʻli Uttegin oʻz ixtiyori bilan Dugdgʻonchani xotinlikka oladi; agar u xotinining roziligisiz boshqa ayolga uylansa, oʻttiz kumush dirham jarima toʻlaydi va uning sepiga daxl qilmay ozod etadi.»',
    commentary:
      'Soʻgʻd yozuvida charm va qogʻozga bitilgan, turkiy ismli shaxs (Uttegin) qatnashgan ushbu huquqiy hujjat voha ayollarining mulkiy va oilaviy huquqlari jiddiy himoyalanganini isbotlaydi.',
  },
  {
    id: 'bugut-stele',
    author: 'Taspar xoqon devonxonasi',
    work: 'Bugut bitiktoshi (Soʻgʻdcha matn)',
    date: 'taxm. 581-yil',
    tradition: 'Epigrafika',
    location: 'Arxangay (Markaziy dasht)',
    excerpt:
      '«Buyuk Ashina xoqonining farmoni bilan Sangha (jamoa) barqaror boʻlsin va adolat toʻrt tarafni qoʻriqlasin. Davlat bunyod boʻlganidan buyon ajdodlarimiz soʻgʻd oqsoqollari bilan hamjihatlikda qonunni tutib keldilar.»',
    commentary:
      'Toshbaqa tagkursi ustiga oʻrnatilgan va tepasida goʻdakni emizayotgan ona boʻri tasvirlangan Bugut bitiktoshi Birinchi Xoqonlikning koʻp tilli boshqaruvidan guvohlik beradi.',
  },
];
