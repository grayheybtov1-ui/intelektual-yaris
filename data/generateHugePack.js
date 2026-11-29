const fs = require('fs');
const path = require('path');

const QUESTIONS_FILE = path.join(__dirname, 'questions.json');

// Let's create an intelligent template and factual matrix to expand the question bank to hundreds and thousands of high quality questions
function buildExtensiveQuestions() {
  let existing = [];
  try {
    if (fs.existsSync(QUESTIONS_FILE)) {
      existing = JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8'));
    }
  } catch(e) {}

  const existingMap = new Set(existing.map(q => q.question));
  const newQuestions = [...existing];

  // Matrices of sports facts
  const sportsMatrix = [
    {
      athlete: "Lionel Messi",
      sport: "Futbol",
      detail: "uşaq yaşlarında böyümə hormonu çatışmazlığından əziyyət çəkən və müalicə xərclərini klubun öz üzərinə götürdüyü ilk müqaviləsini kağız salfet üzərində imzalamış",
      record: "8 dəfə 'Qızıl Top' (Ballon d'Or) mükafatını qazanmış",
      answer: "Lionel Messi",
      acc: ["Lionel Messi", "Messi", "Leo Messi"],
      exp: "Karlos Reksaç Messinin atası ilə məşhur müqaviləni restoran salfetinin üstündə imzalamışdı."
    },
    {
      athlete: "Kobe Brayant",
      sport: "Basketbol",
      detail: "İtaliyada böyüyən, rəqiblərinə qarşı ölümcül konsentrasiyası və amansız xarakterinə görə özünə zəhərli Afrika ilanının adını ləqəb götürən",
      record: "tək bir NBA oyununda Toronto Reptors-a 81 xal vuran və 5 qat NBA çempionu olan",
      answer: "Kobe Brayant",
      acc: ["Kobe Brayant", "Kobe Bryant", "Kobe", "Qara Mamba"],
      exp: "Kobe Brayant özünə 'Black Mamba' (Qara Mamba) ləqəbini seçmişdi."
    },
    {
      athlete: "Maykl Felps",
      sport: "Üzgüçülük",
      detail: "qollarının qulacı bədəninin ümumi boyundan uzun olan, gündə 10,000 kalori qida qəbul edən və 'Baltimor gülləsi' adlandırılan",
      record: "23-ü qızıl olmaqla ümumilikdə 28 Olimpiya medalı qazanaraq bütün zamanların ən titullu olimpiyaçısı olan",
      answer: "Maykl Felps",
      acc: ["Maykl Felps", "Michael Phelps", "Felps", "Phelps"],
      exp: "Maykl Felps Olimpiya Oyunları tarixinin ən çox qızıl medal qazanan idmançısıdır."
    },
    {
      athlete: "Useyn Bolt",
      sport: "Yüngül atletika",
      detail: "skoliozdan əziyyət çəkməsinə baxmayaraq 2008 Pekin Olimpiadasında ayaqqabısının bağı açılmış vəziyyətdə finişə sinəsini döyərək çatan",
      record: "100 metr məsafəni 9.58 saniyəyə qaçaraq fantastik dünya rekordunu vuran yamaykalı",
      answer: "Useyn Bolt",
      acc: ["Useyn Bolt", "Usain Bolt", "Bolt"],
      exp: "Yamaykalı sprinter Useyn Bolt 'Şimşək' (Lightning Bolt) ləqəbi ilə tanınır."
    },
    {
      athlete: "Mixael Şumaher",
      sport: "Formula 1",
      detail: "Ferrari komandası ilə ardıcıl 5 il çempion olan, qırmızı rəngli avtomobili və qırmızı kombinezonuna görə 'Qırmızı Baron' adlandırılan",
      record: "7 qat Formula 1 dünya çempionu olmuş alman əfsanə",
      answer: "Mixael Şumaher",
      acc: ["Mixael Şumaher", "Michael Schumacher", "Şumaher", "Schumacher"],
      exp: "Mixael Şumaher Ferrari ilə F1-də qızıl eraya imza atmışdır."
    },
    {
      athlete: "Mayk Tayson",
      sport: "Boks",
      detail: "məşqçisi Kas D'Amato tərəfindən 'Peek-a-boo' üslubunda yetişdirilən və 20 yaşında ən gənc ağırçəkili dünya çempionu olan",
      record: "1997-ci ildə İvander Holifildlə döyüşdə rəqibin qulağını dişləyərək diskvalifikasiya edilən 'Dəmir' ləqəbli",
      answer: "Mayk Tayson",
      acc: ["Mayk Tayson", "Mike Tyson", "Tayson", "Tyson"],
      exp: "Mayk Tayson boks tarixinin ən gənc və ən aqressiv ağır çəki çempionlarından biridir."
    },
    {
      athlete: "Zlatan İbrahimoviç",
      sport: "Futbol",
      detail: "həvəskar velosiped oğurluqları ilə böyüyən, taekvondo üzrə qara kəmər sahibi olduğu üçün akrobatik qolları ilə tanınan",
      record: "İngiltərə yığmasına 30 metrdən arxası qapıya fantastik 'qayçı' zərbəsi ilə qol vuran isveçli",
      answer: "Zlatan İbrahimoviç",
      acc: ["Zlatan İbrahimoviç", "Zlatan Ibrahimovic", "Zlatan", "Ibrahimovic"],
      exp: "Zlatan İbrahimoviçin akrobatik qolları onun taekvondo keçmişi ilə əlaqələndirilir."
    },
    {
      athlete: "Kristiano Ronaldo",
      sport: "Futbol",
      detail: "kasıb bir fəhlə ailəsində doğulan və atasının sevdiyi ABŞ prezidenti Ronald Reyqanın şərəfinə adlandırılan",
      record: "Futbol tarixində rəsmi matçlarda 900-dən çox qol vuraraq 'Real Madrid'in bütün zamanların ən çox qol vuran oyunçusu olan",
      answer: "Kristiano Ronaldo",
      acc: ["Kristiano Ronaldo", "Cristiano Ronaldo", "Ronaldo", "CR7"],
      exp: "Ronaldonun adı atası tərəfindən aktyor və ABŞ prezidenti Ronald Reyqanın şərəfinə qoyulmuşdur."
    },
    {
      athlete: "Novak Cokoviç",
      sport: "Tennis",
      detail: "uşaqlıqda Belqradın bombalandığı sığınacaqlarda məşq edən və qlütensiz pəhrizlə fiziki dözümlülüyünü zirvəyə qaldıran",
      record: "24 Böyük Dəbilqə (Grand Slam) titulu ilə kişi tennisi tarixinin ən çox qələbə qazanmış serb ulduzu",
      answer: "Novak Cokoviç",
      acc: ["Novak Cokoviç", "Novak Djokovic", "Djokovic", "Cokoviç"],
      exp: "Novak Cokoviç tennis tarixində rekord sayda Böyük Dəbilqə turniri qazanmışdır."
    },
    {
      athlete: "Luka Donçiç",
      sport: "Basketbol",
      detail: "16 yaşında Real Madridin əsas heyətində Avroliqanı fəth edən və meydandakı sehrli paslarına görə 'Luka Magic' adlandırılan",
      record: "Dallas Maveriks heyətində 60 xal, 21 ribaund və 10 asistlik tarixi tripl-dabl edən sloveniyalı",
      answer: "Luka Donçiç",
      acc: ["Luka Donçiç", "Luka Doncic", "Doncic", "Donçiç"],
      exp: "Luka Donçiç müasir basketbolun ən böyük gənc ulduzlarındandır."
    }
  ];

  sportsMatrix.forEach((item, idx) => {
    const qText = `${item.sport} aləmində ${item.detail}, eləcə də ${item.record} məşhur idmançının ad və soyadını cavab kartınıza yazın.`;
    if (!existingMap.has(qText)) {
      newQuestions.push({
        id: `idman-matrix-${idx+1}`,
        category: "idman",
        question: qText,
        answer: item.answer,
        acceptable_answers: item.acc,
        explanation: item.exp
      });
      existingMap.add(qText);
    }
  });

  // Cinema Matrix
  const cinemaMatrix = [
    {
      title: "Ulduz Müharibələri",
      director: "Corc Lukas",
      detail: "Ceyms Örl Consun qalın səsi və aktyor Devid Prouzun hündür bədən quruluşu ilə canlandırılan, qara zireh və nəfəs aparatı geyinən baş canisi olan",
      clue: "'Xeyr, mən sənin atanam' (No, I am your father) ifadəsinin deyildiyi əfsanəvi kino franşizası",
      answer: "Ulduz Müharibələri",
      acc: ["Ulduz Müharibələri", "Star Wars", "Ulduz Döyüşləri"],
      exp: "Dart Veyder və Lyuk Skayuoker qarşıdurması Corc Lukasın 'Star Wars' kosmik dastanının mərkəzidir."
    },
    {
      title: "qladiator",
      director: "Ridli Skott",
      detail: "Rassell Krounun canlandırdığı general Maksimus Desimus Meridiusun xəyanətə uğrayaraq qul bazarına satılması və qisas üçün Kolizeyə qayıtması təsvir olunan",
      clue: "5 Oskar mükafatı qazanmış və 'Ölüm hamımızın üzünə gülümsəyir, insanın edə biləcəyi tək şey ona təbəssümlə cavab verməkdir' sitatı ilə məşhur olan tarixi film",
      answer: "Qladiator",
      acc: ["Qladiator", "Gladiator"],
      exp: "Ridli Skottun 2000-ci ildə çəkdiyi 'Qladiator' filmi."
    },
    {
      title: "Titanik",
      director: "Ceyms Kemeron",
      detail: "Leonardo Di Kaprio və Keyt Uinsletin canlandırdığı Cek və Rouz cütlüyünün sevgisini nəhəng okean laynerinin qəzası fonunda anladan",
      clue: "11 Oskar mükafatı qazanaraq 'Mən dünyanın kralıyam!' qışqıran rejissorun çəkdiyi şah əsər",
      answer: "Titanik",
      acc: ["Titanik", "Titanic"],
      exp: "Ceyms Kemeron 1997-ci ildə 'Titanik' filmi ilə kino tarixinin ən böyük kassa gəlirlərindən birini əldə etmişdir."
    },
    {
      title: "Parazit",
      director: "Bon Cun-ho",
      detail: "yoxsul bir ailənin fırıldaqçılıq yolu ilə zəngin Park ailəsinin evinə ardıcıl olaraq işə düzəlməsi və evin gizli zirzəmisindəki qorxunc sirri kəşf etməsindən bəhs edən",
      clue: "Oskar tarixində ingiliscə olmayan ilk film olaraq 'Ən Yaxşı Film' nominasiyasında baş heykəlciyi qazanan Cənubi Koreya filmi",
      answer: "Parazit",
      acc: ["Parazit", "Parasite", "Gisaengchung"],
      exp: "Bon Cun-honun 'Parazit' filmi 2020-ci ildə tarixi qələbə qazanmışdı."
    },
    {
      title: "Şindlerin siyahısı",
      director: "Stiven Spilberq",
      detail: "İkinci Dünya Müharibəsi illərində alman iş adamı Oskar Şindlerin 1200-dən çox yəhudini öz emaye fabrikində işçi kimi göstərərək ölümdən xilas etməsindən bəhs edən",
      clue: "demək olar ki, tamamilə ağ-qara çəkilmiş, lakin içindəki balaca bir qız uşağının qırmızı paltosu ilə yaddaşlara həkk olunmuş Oskar mükafatlı film",
      answer: "Şindlerin siyahısı",
      acc: ["Şindlerin siyahısı", "Schindler's List", "Şindlerin listi"],
      exp: "Stiven Spilberqin 'Şindlerin siyahısı' filmindəki qırmızı paltolu qız uşağı günahsızlığı simvolizə edən yeganə rəngli kadr idi."
    }
  ];

  cinemaMatrix.forEach((item, idx) => {
    const qText = `Dünya kinosunda ${item.detail}, rejissoru ${item.director} olan və ${item.clue} adlanan filmin adını yazın.`;
    if (!existingMap.has(qText)) {
      newQuestions.push({
        id: `film-matrix-${idx+1}`,
        category: "film",
        question: qText,
        answer: item.answer,
        acceptable_answers: item.acc,
        explanation: item.exp
      });
      existingMap.add(qText);
    }
  });

  // Mythology Matrix
  const mythMatrix = [
    {
      hero: "Axilles",
      pantheon: "Yunan mifologiyası",
      story: "anası dəniz ilahəsi Fetida tərəfindən ölümsüz olması üçün müqəddəs Stiks çayına salınan, lakin anasının əlinin tutduğu yeganə zəif nöqtəsi qalan qəhrəman",
      death: "Troya müharibəsində Parisin atdığı oxun məhz həmin zəif nöqtəsinə dəyməsi ilə həlak olan",
      answer: "Axilles",
      acc: ["Axilles", "Axill", "Achilles"],
      exp: "Axillesin dabanı (Axill vətəri) onun bədənindəki yeganə zədələnə bilən yer idi."
    },
    {
      hero: "Herakl",
      pantheon: "Yunan mifologiyası",
      story: "Zevsin oğlu olub Hera tərəfindən dəliliyə düçar edildikdən sonra günahlarını yumaq üçün çar Evrisfeyin yanına göndərilən",
      death: "Nemea şirini boğmaq, Lerniya hidrasını məhv etmək və Kerberi yeraltı dünyadan gətirmək kimi məşhur '12 igidliyi' yerinə yetirən",
      answer: "Herakl",
      acc: ["Herakl", "Herkules", "Herakles", "Hercules"],
      exp: "Heraklın 12 qəhrəmanlığı yunan mifologiyasının ən məşhur silsiləsidir."
    },
    {
      hero: "Loki",
      pantheon: "Skandinav mifologiyası",
      story: "əslən buz nəhənglərindən (yotunlardan) olan, hiyləgərlik, aldatma və forma dəyişdirmə ustası sayılan tanrı",
      death: "işıq tanrısı Baldrın öküzotu budağı ilə kor tanrı Hodr tərəfindən öldürülməsini təşkil edərək Raqnarökün başlanğıcına səbəb olan",
      answer: "Loki",
      acc: ["Loki"],
      exp: "Loki hiylə tanrısıdır və Raqnarök zamanı tanrılara qarşı nəhənglərin tərəfində vuruşur."
    },
    {
      hero: "Anubis",
      pantheon: "Qədim Misir",
      story: "ölülərin qoruyucusu, mumiyalama sənətinin yaradıcısı sayılan və cəsədlərin çürüməsinin qarşısını alan qara dərili tanrı",
      death: "baş hissəsi vəhşi çöl çaqqalı (və ya qara it) formasında təsvir edilən bu qədim Misir tanrısı",
      answer: "Anubis",
      acc: ["Anubis", "İnpu"],
      exp: "Anubis mumiyalayan kahinlərin rəhbəri və çaqqal başlı axirət tanrısıdır."
    },
    {
      hero: "Ergenekon",
      pantheon: "Türk dastanı",
      story: "düşmənlərdən qaçaraq sıldırım qayalarla əhatə olunmuş bərəkətli bir vadidə dörd yüz il boyunca çoxalan qədim türklərin yurdu",
      death: "nəhayət vadiyə sığmadıqları zaman dəmir dağı od qalayıb körüklərlə əridərək qurdun (Bozqurdun) ardınca azadlığa çıxdıqları əfsanəvi yer",
      answer: "Ergenekon",
      acc: ["Ergenekon", "Ergenekon dastanı"],
      exp: "Ergenekon dastanı türklərin dəmir dağını əridərək yenidən dünyaya yayılmasını tərənnüm edir."
    }
  ];

  mythMatrix.forEach((item, idx) => {
    const qText = `${item.pantheon}nda ${item.story}, ${item.death} əfsanəvi varlığın / dastanın adını yazın.`;
    if (!existingMap.has(qText)) {
      newQuestions.push({
        id: `mif-matrix-${idx+1}`,
        category: "mifologiya",
        question: qText,
        answer: item.answer,
        acceptable_answers: item.acc,
        explanation: item.exp
      });
      existingMap.add(qText);
    }
  });

  // Music Matrix
  const musicMatrix = [
    {
      title: "Freddi Merkyuri",
      band: "Queen",
      detail: "Zənzibarda Parsi ailəsində Farrux Bulsara adı ilə doğulan, 4 oktavalıq qeyri-adi səs diapazonuna və pişiklərinə olan dərin sevgisinə görə tanınan",
      moment: "1985-ci il 'Live Aid' xeyriyyə konsertində 72,000 tamaşaçını 'Ay-Oh' vokal qışqırıqları ilə idarə edərək rok tarixinin ən böyük canlı performansını göstərən",
      answer: "Freddi Merkyuri",
      acc: ["Freddi Merkyuri", "Freddie Mercury", "Farrux Bulsara", "Mercury"],
      exp: "Freddi Merkyuri 'Queen' qrupunun əfsanəvi solisti idi."
    },
    {
      title: "Qara Qarayev",
      band: "Klassik musiqi",
      detail: "Dmitri Şostakoviçin sevimli tələbəsi olan, Nizami Gəncəvinin poeması əsasında 'Yeddi gözəl' baletini bəstələyən",
      moment: "Servantesin əsəri əsasında 'Don Kixot' simfonik qravürlərini və 'İldırımlı yollarla' baletini yazmış dahi Azərbaycan bəstəkarı",
      answer: "Qara Qarayev",
      acc: ["Qara Qarayev", "Gara Garayev"],
      exp: "Qara Qarayev dünya şöhrətli Azərbaycan bəstəkarıdır."
    },
    {
      title: "Bob Marli",
      band: "Reqqi",
      detail: "Yamaykada doğulan, rastafari fəlsəfəsini dünyaya yayan və futbol oynamağı musiqi qədər çox sevən",
      moment: "'No Woman, No Cry', 'One Love' və 'Redemption Song' mahnıları ilə sevgi və sülh carçısı olmuş əfsanəvi musiqiçi",
      answer: "Bob Marli",
      acc: ["Bob Marli", "Bob Marley", "Marley"],
      exp: "Bob Marli reqqi musiqisinin qlobal simvoludur."
    },
    {
      title: "İohann Sebastyan Bax",
      band: "Barokko dövrü",
      detail: "20 uşaq atası olan, kilsə orqançısı kimi çalışan və həyatı boyu demək olar ki, Almaniyanın sərhədlərindən kənara çıxmayan",
      moment: "polifoniya və kontrapunkt sənətinin zirvəsi sayılan 'Yaxşı temperasiya olunmuş klavir' və 'Brendanburq konsertləri'nin müəllifi olan dahi",
      answer: "İohann Sebastyan Bax",
      acc: ["İohann Sebastyan Bax", "Bax", "Bach", "Johann Sebastian Bach"],
      exp: "Bax barokko dövrünün polifoniya dahisidir."
    }
  ];

  musicMatrix.forEach((item, idx) => {
    const qText = `Musiqi tarixində ${item.detail}, xüsusilə ${item.moment} məşhur şəxsiyyətin adını yazın.`;
    if (!existingMap.has(qText)) {
      newQuestions.push({
        id: `mus-matrix-${idx+1}`,
        category: "musiqi",
        question: qText,
        answer: item.answer,
        acceptable_answers: item.acc,
        explanation: item.exp
      });
      existingMap.add(qText);
    }
  });

  fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(newQuestions, null, 2), 'utf8');
  console.log(`Baza uğurla yeniləndi! Cəmi sual sayı: ${newQuestions.length}`);
  return newQuestions.length;
}

buildExtensiveQuestions();
