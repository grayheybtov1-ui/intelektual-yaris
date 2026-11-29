const fs = require('fs');
const path = require('path');
const QUESTIONS_FILE = path.join(__dirname, 'questions.json');

const rawData = JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8'));
const existingMap = new Set(rawData.map(q => q.question));

// Intellectual question templates generator for ChGK style questions
const mythologyTopics = [
  { name: "Zevs", pantheon: "Yunan", role: "Baş tanrı, göy gurultusu və şimşəklərin hökmdarı", clue: "Olimp dağının zirvəsindən dünyanı idarə edən və simvolu qartal olan", acc: ["Zevs", "Zeus"] },
  { name: "Poseydon", pantheon: "Yunan", role: "Dənizlər və zəlzələlər tanrısı", clue: "əllərində üçdişli yaba tutan və atların yaradıcısı hesab olunan", acc: ["Poseydon", "Poseidon"] },
  { name: "Aida", pantheon: "Yunan", role: "Yeraltı ölülər səltənətinin amansız hökmdarı", clue: "üçbaşlı nəhəng it Kerberin qapısında keşik çəkdiyi qaranlıqlar şahı", acc: ["Aida", "Hades", "Aid"] },
  { name: "Afina", pantheon: "Yunan", role: "Müdriklik, ədalətli müharibə və sənətkarlıq ilahəsi", clue: "Zevsin başından zirehli və nizəli doğulan, simvolu bayquş olan", acc: ["Afina", "Athena", "Afina Pallada"] },
  { name: "Apollon", pantheon: "Yunan", role: "İşıq, günəş, poeziya və musiqi tanrısı", clue: "Delfi məbədindəki kahinləri (pifiyaları) idarə edən və qızıl lirada çalan", acc: ["Apollon", "Apollo"] },
  { name: "Artemida", pantheon: "Yunan", role: "Ovçuluq, meşələr və ay ilahəsi", clue: "Apollonun əkiz bacısı olub gümüş yay və maralla təsvir edilən", acc: ["Artemida", "Artemis"] },
  { name: "Ares", pantheon: "Yunan", role: "Qəddar və qanlı müharibə tanrısı", clue: "Afroditanın sevgilisi olub qorxu tanrıları Fobos və Deymosun atası", acc: ["Ares"] },
  { name: "Afrodita", pantheon: "Yunan", role: "Sevgi, gözəllik və ehtiras ilahəsi", clue: "dəniz dalğalarının ağ köpüyündən doğulduğuna inanılan", acc: ["Afrodita", "Aphrodite"] },
  { name: "Hefest", pantheon: "Yunan", role: "Dəmirçilik, atəş və sənətlər tanrısı", clue: "Olimpdən atıldığı üçün axsaq qalan, lakin tanrılara ən möhtəşəm silahları düzəldən", acc: ["Hefest", "Hephaestus"] },
  { name: "Hermes", pantheon: "Yunan", role: "Tanrıların qasidi, tacirlərin və səyyahların hamisi", clue: "qanadlı sandalları və cadugər əsası (kadutsey) ilə tanınan", acc: ["Hermes"] },
  { name: "Dionis", pantheon: "Yunan", role: "Şərabçılıq, teatr, vəcd və bərəkət tanrısı", clue: "əsası üzüm tənəyi ilə bəzədilmiş, şənliklərin simvolu", acc: ["Dionis", "Baxus", "Dionysus"] },
  { name: "Odin", pantheon: "Skandinav", role: "Bütün tanrıların atası (Allfather)", clue: "Hugin və Munin adlı iki qarğası ilə dünyanı seyr edən, səkkizayaqlı atı Sleypnirə minən", acc: ["Odin", "Votan"] },
  { name: "Tor", pantheon: "Skandinav", role: "Şimşək və zəhmətkeş insanların qoruyucusu", clue: "iki keçi tərəfindən çəkilən arabada göylərdə gəzən qızıl saqqallı pəhləvan", acc: ["Tor", "Thor"] },
  { name: "Freya", pantheon: "Skandinav", role: "Sevgi, gözəllik və bərəkət ilahəsi", clue: "mavi gözlü iki pişik tərəfindən çəkilən arabası olan və Valkiriyaların rəhbəri", acc: ["Freya", "Freyja"] },
  { name: "Osiris", pantheon: "Misir", role: "Ölülər dünyasının hakimi və dirilmə rəmzi", clue: "qardaşı Set tərəfindən 14 parçaya bölünərək Nilə atılan, lakin həyat yoldaşı İsis tərəfindən bərpa edilən", acc: ["Osiris", "Oziris"] },
  { name: "İsis", pantheon: "Misir", role: "Analıq, sehr və sədaqət ilahəsi", clue: "şahin başlı Horusu dünyaya gətirən və sehirli qanadları ilə həyat verən", acc: ["İsis", "İsida", "Isis"] },
  { name: "Horus", pantheon: "Misir", role: "Səma tanrısı və fironların himayədarı", clue: "atası Osirisin qisasını almaq üçün Setlə döyüşən və simvolu Ucat (Hər şeyi görən göz) olan", acc: ["Horus", "Qor"] },
  { name: "Kayra Xan", pantheon: "Türk", role: "Ən ali göy tanrısı", clue: "Altay miflərində kainatın ağacını əkən və göyün 17-ci qatında oturan ulu varlıq", acc: ["Kayra Xan", "Kayra Han", "Qayra Xan"] },
  { name: "Ərlik Xan", pantheon: "Türk", role: "Yeraltı qaranlıq aləmin hökmdarı", clue: "pisliklərin, qara niyyətlərin simvolu olub qara öküzə minən türk mifologiyası personajı", acc: ["Ərlik Xan", "Erlik Xan", "Erlik"] },
  { name: "Qorqud Ata", pantheon: "Türk", role: "Oğuz elinin ağsaqqalı, gələcəkdən xəbər verən müdrik", clue: "qopuz çalan və ölümdən qaçaraq dünya boyu gəzən böyük ozan", acc: ["Dədə Qorqud", "Qorqud Ata", "Dede Korkut"] }
];

const cinemaTopics = [
  { film: "Kvadrat", director: "Ruben Östlund", fact: "müasir incəsənət muzeyinin kuratorunun mobil telefonunu oğurlatması və muzeydəki meymun insan performansının nəzarətdən çıxması", award: "Kann Film Festivalının 'Qızıl Palma Budağı' laureatı", answer: "Kvadrat", acc: ["Kvadrat", "The Square"] },
  { film: "12 Qəzəbli Adam", director: "Sidni Lümet", fact: "demək olar ki, bütün filmin cəmi bir otaqda keçdiyi, atasını öldürməkdə ittiham olunan gənc haqqında andlılar heyətinin mübahisəsindən bəhs edən", award: "kino tarixinin ən parlaq məhkəmə dramı", answer: "12 Qəzəbli Adam", acc: ["12 Qəzəbli Adam", "12 Angry Men", "12 qezebli adam"] },
  { film: "Yeddinci Möhür", director: "İnqmar Berqman", fact: "Səlib yürüşündən qayıdan cəngavər Antonius Blokun taun epidemiyası dövründə qarşılaşdığı Qara Paltarlı Əzrayılla sahildə şahmat oynaması", award: "fəlsəfi kino klassikası", answer: "Yeddinci Möhür", acc: ["Yeddinci Möhür", "The Seventh Seal", "Yeddinci mohur"] },
  { film: "Apokalipsis İndi", director: "Frensis Ford Koppola", fact: "Vyetnam meşələrində dəli olmuş polkovnik Kurtzun arxasınca göndərilən kapitan Uillardın səyahəti və vertolyot hücumunda Rixard Vaqnerin 'Valkiriyaların uçuşu' musiqisinin çalınması", award: "Kann Festivalının baş mükafatçısı", answer: "Apokalipsis İndi", acc: ["Apokalipsis İndi", "Apocalypse Now"] },
  { film: "Leon", director: "Lük Besson", fact: "Nyu-Yorkda yaşayan və yalnız süd içən, güldandakı aqlaonema dibçəyini özünə yeganə dost sayan peşəkar killerlə qonşu qız Matildanın dostluğu", award: "Jan Reno və Natali Portmanın baş rollarda oynadığı kult film", answer: "Leon", acc: ["Leon", "Léon", "Leon: Peşəkar"] },
  { film: "Fight Club", director: "Devid Finçer", fact: "yuxusuzluqdan əziyyət çəkən adsız hekayəçinin sabun satan xarizmatik Tayler Dördnlə tanış olması və istehlak cəmiyyətinə qarşı qiyam qaldırması", award: "'Birinci qayda: heç vaxt bu barədə danışmamaqdır' şüarı ilə məşhur", answer: "Döyüş Klubu", acc: ["Döyüş Klubu", "Fight Club", "Boytsovskiy klub"] },
  { film: "İnterstellar", director: "Kristofer Nolan", fact: "quraqlıqdan məhv olan bəşəriyyəti xilas etmək üçün Saturna yaxın soxulcan dəliyindən keçən və Qarqantua qara dəliyinə daxil olan pilot Kuperin hekayəsi", award: "fizik Kip Tornun elmi məsləhətçi olduğu möhtəşəm fantastik dram", answer: "İnterstellar", acc: ["İnterstellar", "Interstellar", "Ulduzlararası"] }
];

const musicTopics = [
  { name: "Piotr Çaykovski", work: "Qu gölü və Fındıqqıran", detail: "rus klassik baletinin zirvəsi sayılan, 1812-ci il uvertürasında həqiqi top atəşlərindən istifadə edən dahi", acc: ["Çaykovski", "Piotr Çaykovski", "Tchaikovsky"] },
  { name: "Cüzeppe Verdi", work: "Aida və Riqoletto", detail: "Süveyş kanalının açılışı üçün Qahirə operasında nümayiş olunan əsərin və İtaliya azadlıq hərəkatının 'VIVA VERDI' şüarının ilhamçısı", acc: ["Verdi", "Cüzeppe Verdi", "Giuseppe Verdi"] },
  { name: "Nikolo Paqanini", work: "24 Kapris", detail: "skripkada o qədər sürətli və qeyri-adi çalırdı ki, camaat onun ruhunu şeytana satdığını düşünürdü və hətta qırılan simlərlə tək sim üzərində ifa edirdi", acc: ["Paqanini", "Nikolo Paqanini", "Paganini"] },
  { name: "Frans Şubert", work: "Bitməmiş Simfoniya", detail: "klassik 4 hissəli simfoniya ənənəsindən fərqli olaraq cəmi 2 hissəsini tamamlamış və 31 yaşında gənc vəfat etmiş Avstriya romantiki", acc: ["Şubert", "Frans Şubert", "Schubert"] },
  { name: "Pink Floyd", work: "The Dark Side of the Moon", detail: "üz qabığında ağ işığın prizmadan keçərək göyqurşağı rənglərinə ayrılması təsvir edilən və 900 həftədən çox Billboard çartlarında qalan əfsanəvi proqressiv rok qrupu", acc: ["Pink Floyd", "Pink floyd"] },
  { name: "Led Zeppelin", work: "Stairway to Heaven", detail: "Robert Plant və Cimmi Peycin yaratdığı, akustik gitaradan başlayıb elektrik solosuna qədər yüksələn və bütün dövrlərin ən böyük rok balladası sayılan əsərin ifaçıları", acc: ["Led Zeppelin", "Led zeppelin"] },
  { name: "Müslüm Maqomayev", work: "Mavi Əbədiyyət (Sinyaya Veçnost)", detail: "gözəl bariton səsi ilə bütün Sovet məkanını fəth edən, İtaliyanın La Skala teatrında təcrübə keçmiş və Xəzər dənizinə həsr olunmuş mahnıların müəllifi olan dahi azərbaycanlı müğənni", acc: ["Müslüm Maqomayev", "Muslim Magomayev", "Maqomayev"] }
];

const sportTopics = [
  { athlete: "Pele", country: "Braziliya", fact: "17 yaşında 1958-ci ildə ilk Dünya Kubokunu qazanan və futbol tarixində ÜÇ DƏFƏ Dünya Çempionu olmuş yeganə oyunçu", acc: ["Pele", "Edson Arantes do Nasimento"] },
  { athlete: "Lev Yaşin", country: "SSRİ", fact: "qapıçılıq tarixində yeganə 'Qızıl Top' sahibi olan, həmişə qara forma geyindiyi üçün 'Qara hörümçək' və ya 'Qara pantera' adlandırılan əfsanə", acc: ["Lev Yaşin", "Yaşin", "Yashin"] },
  { athlete: "Mixael Laudrup", country: "Danimarka", fact: "həm Barselona, həm də Real Madrid heyətində ardıcıl illərdə 5-0 hesablı El Klasiko qələbələrinə imza atmış dahi oyun qurucusu", acc: ["Mixael Laudrup", "Laudrup", "Michael Laudrup"] },
  { athlete: "Ronaldo Nazario", country: "Braziliya", fact: "1998 və 2002 DÇ finallarında oynayan, ağır diz zədələrindən sonra qayıdıb 2002-ci ildə 'Fenomen' ləqəbi ilə çempion olan", acc: ["Ronaldo", "Ronaldo Nazario", "Fenomen", "Luis Nazario de Lima"] },
  { athlete: "Serena Uilyams", country: "ABŞ", fact: "bacısı Venera ilə birlikdə qadın tennisində atletizm inqilabı edən və təkbaşına 23 Böyük Dəbilqə qazanan əfsanə", acc: ["Serena Uilyams", "Serena Williams", "Serena"] },
  { athlete: "Şövkət Məmmədova", country: "Azərbaycan", fact: "Azərbaycanın ilk peşəkar qadın opera müğənnisi olaraq milli musiqi mədəniyyətinin banilərindən sayılan", acc: ["Şövkət Məmmədova", "Sovket Memmedova"] },
  { athlete: "Namiq Abdullayev", country: "Azərbaycan", fact: "2000 Sidney Yay Olimpiya Oyunlarında sərbəst güləş üzrə Azərbaycan müstəqillik tarixinə ilk olimpiya qızıl medalını gətirən pəhləvan", acc: ["Namiq Abdullayev", "Namig Abdullayev"] },
  { athlete: "Zabit Səmədov", country: "Azərbaycan", fact: "kikboksinq üzrə K-1 döyüşlərində Badr Hari kimi nəhənglərə nokautla qalib gələn və 'Mauqli' ləqəbi daşıyan döyüşçü", acc: ["Zabit Səmədov", "Zabit Samedov"] }
];

let counter = 200;

mythologyTopics.forEach(m => {
  counter++;
  const qText = `${m.pantheon} mifologiyasında ${m.role} kimi tanınan, ${m.clue} olan əfsanəvi personajın adını bir və ya iki sözlə yazın.`;
  if (!existingMap.has(qText)) {
    rawData.push({
      id: `mif-gen-${counter}`,
      category: "mifologiya",
      question: qText,
      answer: m.name,
      acceptable_answers: m.acc,
      explanation: `${m.name} - ${m.pantheon} panteonunda ${m.role}.`
    });
    existingMap.add(qText);
  }
});

cinemaTopics.forEach(c => {
  counter++;
  const qText = `Kino sənətində ${c.director} tərəfindən ekranlaşdırılan, süjetində ${c.fact} yer alan və ${c.award} kimi dəyərləndirilən filmin adını yazın.`;
  if (!existingMap.has(qText)) {
    rawData.push({
      id: `film-gen-${counter}`,
      category: "film",
      question: qText,
      answer: c.answer,
      acceptable_answers: c.acc,
      explanation: `${c.director}-ın şah əsəri: ${c.answer}.`
    });
    existingMap.add(qText);
  }
});

musicTopics.forEach(mu => {
  counter++;
  const qText = `Musiqi aləmində məşhur '${mu.work}' kimi əsərlərlə tanınan, ${mu.detail} olan bəstəkar və ya kollektivin adını yazın.`;
  if (!existingMap.has(qText)) {
    rawData.push({
      id: `mus-gen-${counter}`,
      category: "musiqi",
      question: qText,
      answer: mu.name,
      acceptable_answers: mu.acc,
      explanation: `${mu.name} - ${mu.work}.`
    });
    existingMap.add(qText);
  }
});

sportTopics.forEach(sp => {
  counter++;
  const qText = `İdman tarixində ${sp.fact} kimi misilsiz uğurlara imza atmış əfsanəvi idmançının ad və soyadını yazın.`;
  if (!existingMap.has(qText)) {
    rawData.push({
      id: `idman-gen-${counter}`,
      category: "idman",
      question: qText,
      answer: sp.athlete,
      acceptable_answers: sp.acc,
      explanation: `${sp.athlete} (${sp.country}) - ${sp.fact}.`
    });
    existingMap.add(qText);
  }
});

fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(rawData, null, 2), 'utf8');
console.log(`Baza uğurla genişləndirildi! Hazırda bazada cəmi ${rawData.length} ədəd elit intellektual sual var.`);
