const fs = require('fs');
const path = require('path');

const QUESTIONS_FILE = path.join(__dirname, 'questions.json');

// Initial seed questions
let questions = [];

function loadQuestions() {
  try {
    if (fs.existsSync(QUESTIONS_FILE)) {
      const data = fs.readFileSync(QUESTIONS_FILE, 'utf8');
      questions = JSON.parse(data);
    } else {
      questions = [];
    }
  } catch (err) {
    console.error('Error loading questions:', err);
    questions = [];
  }
}

function saveQuestions() {
  try {
    fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(questions, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving questions:', err);
  }
}

// Additional high-yield tournament questions generator
function generateThemedPacks() {
  const sports = [
    {
      q: "1954-cü ildə İngiltərədə tibb tələbəsi olan Rocer Bannister insan fiziologiyasının həddi sayılan bir rekorda imza atdı. O dövrün həkimləri insanın 1 mili 4 dəqiqədən tez qaçmasının ürəyin partlamasına səbəb olacağını iddia edirdilər. Bannister bu məsafəni 3 dəqiqə 59.4 saniyəyə qaçaraq psixoloji maneəni qırdı. Onun qaçdığı bu məsafə neçə metrə bərabərdir?",
      a: "1609 metr",
      acc: ["1609", "1609 metr", "1609 m", "Təxminən 1600 metr", "1600"],
      exp: "1 İngilis mili dəqiq olaraq 1609.34 metrdir. Bannister 4 dəqiqə baryerini aşan ilk insan oldu."
    },
    {
      q: "Futbol üzrə 1992-ci il Avropa Çempionatında Yuqoslaviya yığması vətəndaş müharibəsi səbəbindən yarışdan kənarlaşdırıldı. Onların əvəzinə çimərlikdən və tətil yerlərindən tələsik yığılan, turnirə heç bir xüsusi hazırlıq görməyən bir komanda dəvət edildi. Bu komanda inanılmaz bir möcüzə yaradaraq finalda Almaniyaya 2-0 qalib gəlib Avropa çempionu oldu. Bu komandanın hansı ölkə olduğunu yazın.",
      a: "Danimarka",
      acc: ["Danimarka", "Denmark"],
      exp: "1992-ci il Danimarka nağılı futbol tarixinin ən böyük sensasiyalarından biridir."
    },
    {
      q: "Formula 1 əfsanəsi Ayrton Senna yarışlar zamanı yağış yağanda hamıdan qat-qat sürətli və qüsursuz sürürdü, buna görə ona 'Yağış adam' ləqəbi verilmişdi. 1994-cü il mayın 1-də İtaliyadakı İmola trasında baş verən faciəvi qəzada həlak olduqdan sonra onun bolidinin qalıqları arasından bir ölkənin bayrağı tapıldı. Senna finişdə bu bayrağı qaldıraraq bir gün əvvəl məşqdə həlak olmuş avstriyalı həmkarı Roland Ratsenbergerin xatirəsini yad etmək istəyirdi. Boliddən çıxan həmin bayraq hansı ölkəyə məxsus idi?",
      a: "Avstriya",
      acc: ["Avstriya", "Austria"],
      exp: "Senna bir gün əvvəl həlak olmuş Roland Ratsenbergerin şərəfinə Avstriya bayrağını qaldırmağı planlaşdırırdı."
    },
    {
      q: "Şahmatda 'Ölməz partiya' (Immortal Game) 1851-ci ildə Adolf Anderssen ilə Lionel Kizeritski arasında Londonda oynanılmışdır. Bu oyunda Anderssen ardıcıl olaraq hər iki qalasını, filini və ən sonda ən güclü fiqurunu qurban verərək rəqibini üç yüngül fiqurla mat edir. Ağların qurban verdiyi həmin ən güclü fiquru yazın.",
      a: "Vəzir",
      acc: ["Vəzir", "Fərzin", "Queen"],
      exp: "Anderssen vəzirini qurban verərək şahmat tarixinin ən gözəl kombinasiyalarından birini yaratmışdır."
    },
    {
      q: "1998-ci il Futbol üzrə Dünya Çempionatının finalında Fransa Braziliyanı 3-0 hesabı ilə darmadağın etdi. Fransanın ulduzu Zinəddin Zidan ilk hissədə künc zərbələrindən iki qol vurdu. Qəribədir ki, karyerası boyunca ayaqla möhtəşəm driblinqlər edən Zidan bu iki qolun hər ikisini bədəninin hansı hissəsi ilə vurmuşdu?",
      a: "Başı ilə",
      acc: ["Baş", "Başı ilə", "Kəllə ilə", "Başıyla"],
      exp: "Zidan 1998 finalında hər iki qolu künc zərbəsindən baş zərbəsi ilə vurmuşdu."
    }
  ];

  const cinema = [
    {
      q: "Kventin Tarantinonun 'Pulp Fiction' (Quldur ədəbiyyatı) filmində Vinsent Veqa və Culs Vinnfild Marsellus Uollesə məxsus sirli qara çamadanı axtarırlar. Çamadan açıldıqda içindən sirli bir qızılı işıq saçır və qəhrəmanlar valeh olurlar, lakin tamaşaçıya çamadanda nə olduğu heç vaxt göstərilmir. Fanatlar arasında ən populyar nəzəriyyəyə görə çamadanda Marsellus Uollesin hansı mənəvi varlığı saxlanılırdı?",
      a: "Ruhu",
      acc: ["Ruhu", "Ruh", "Canı", "Soul"],
      exp: "Məşhur nəzəriyyəyə görə Marsellus Uolles şeytana satdığı ruhunu həmin çamadanda geri almışdı (boynundakı yara bandı da buna işarə edilir)."
    },
    {
      q: "1999-cu ildə ekranlara çıxan 'Matrisa' (The Matrix) filmində Morfeus Neoya həqiqəti öyrənmək üçün seçim təklif edir. Bir rəngli həb illüziyalar dünyasında şirin yuxuya davam etməyə, digər rəngli həb isə sərt və amansız reallığa oyanmağa imkan verir. Reallığa oyanış və dovşan yuvasının nə qədər dərin olduğunu anlamaq üçün Neo hansı rəngdəki həbi udur?",
      a: "Qırmızı",
      acc: ["Qırmızı", "Qırmızı həb", "Red pill"],
      exp: "Qırmızı həb reallığın həqiqətini, mavi həb isə yalançı xoşbəxtliyi simvolizə edir."
    },
    {
      q: "Piter Ceksonun 'Üzüklərin Hökmdarı' film trilogiyasında Qollum obrazını canlandıran aktyor Endi Serkis bədəninə xüsusi sensorlar yapışdıraraq hərəkətləri kompüterə köçürən texnologiyanın pioneri oldu. Bütün hərəkətlərin və mimikaların rəqəmsal modelləşdirilməsi üçün istifadə edilən bu texnologiyanın ingiliscə abreviaturu (və ya adı) necə adlanır?",
      a: "Motion Capture",
      acc: ["Motion Capture", "Mo-cap", "Mocap", "Motion-capture"],
      exp: "Motion capture (MoCap) aktyorun real hərəkətlərini 3D CGI qəhrəmanına çevirən kino inqilabıdır."
    },
    {
      q: "Alfreed Hiçkokun 1960-cı ildə çəkdiyi məşhur 'Psixo' (Psycho) qorxu filmində Marion Kreynin duş qəbul edərkən bıçaqlanması səhnəsi kino tarixinin ən qorxunc epizodlarındandır. Film ağ-qara çəkildiyi üçün Hiçkok qan təsviri yaratmaq və onun borudan axışının təbii görünməsi üçün xüsusi bir ərzaq siropundan istifadə etmişdi. Bu hansı sirop idi?",
      a: "Şokolad siropu",
      acc: ["Şokolad siropu", "Şokolad", "Bosco şokolad siropu", "Şokolad sousu"],
      exp: "Ağ-qara lentdə qırmızı rəng yaxşı düşmürdü, qatı şokolad siropu isə qanın sıxlığını və rəng tonunu mükəmməl əks etdirirdi."
    }
  ];

  const mythology = [
    {
      q: "Yunan mifologiyasında axirət dünyasının çayı olan Stiks insanları yaşayanlar aləmindən ölülər dünyasına ayırırdı. Ölülərin ruhlarını bu çaydan qarşı sahilə keçirən qoca qayıqçı Xaron xidməti müqabilində bir qəpik (obol) tələb edirdi. Buna görə də qədim yunanlar dəfn zamanı mərhumun hansı orqanının içinə və ya altına qəpik qoyardılar?",
      a: "Dilinin altına",
      acc: ["Dilinin altına", "Dilin altına", "Ağzına", "Dili altına", "Ağız"],
      exp: "Yunan ənənəsində mərhumun ağzına və ya dilinin altına Xaronun haqqı olan mis obol qoyulurdu."
    },
    {
      q: "Qədim Mesopotamiya və Şumer eposunda Uruk şəhərinin hökmdarı olan qəhrəman yarı tanrı, yarı insan idi. Dostu Enkidunun ölümündən sonra o, ölümsüzlüyün sirrini axtarmaq üçün uzun və təhlükəli səyahətə çıxır və dünya ədəbiyyatının ilk böyük dastanının baş qəhrəmanı olur. Bu dastan və qəhrəmanın adını yazın.",
      a: "Gilqameş",
      acc: ["Gilqameş", "Bilqamıs", "Gilgamesh", "Bilqamıs dastanı"],
      exp: "Şumerlərin 'Gilqameş dastanı' bəşəriyyətin yazılı ən qədim eposudur."
    },
    {
      q: "Skandinav mifologiyasında Asqard tanrılarının başçısı Odin müdriklik və bilik əldə etmək üçün nəhəng fədakarlıqlar etmişdir. O, dünyanın yaddaşını və gələcəyini qoruyan Mimiyer bulağından bir qurtum su içmək və bütün gizli sirləri öyrənmək müqabilində öz bədən üzvlərindən birini fəda edərək bulağa atmışdı. Odinin fəda etdiyi bu orqanı yazın.",
      a: "Gözü",
      acc: ["Göz", "Gözünü", "Bir gözünü", "Sağ gözünü"],
      exp: "Odin ali müdriklik üçün bir gözündən imtina etmiş və tək gözlü müdrik tanrıya çevrilmişdir."
    },
    {
      q: "Misir mifologiyasında günəş tanrısı Ra hər gecə yeraltı dünyada qaranlığın və xaosun simvolu olan nəhəng bir varlıqla döyüşür və hər səhər qalib gələrək səmaya yenidən şəfəq saçırdı. Qaranlıq və zülmətin simvolu olan bu nəhəng ilan-əjdahanın adını yazın.",
      a: "Apop",
      acc: ["Apop", "Apep", "Apophis", "Apofis"],
      exp: "Apop (və ya Apofis) hər gecə Ranın günəş qayığını udmağa çalışan əzəli xaos ilanıdır."
    }
  ];

  const music = [
    {
      q: "1969-cu ildə 'The Beatles' qrupunun buraxdığı məşhur 'Abbey Road' albomunun üz qabığında dörd musiqiçi Londonun Ebi-Roud küçəsindəki piyada keçidindən keçərkən təsvir olunub. Bu foto yüzlərlə sui-qəsd nəzəriyyəsinə səbəb oldu: musiqiçilərdən birinin addımı digərlərindən fərqlənir, əlində siqaret var idi və o, yalınayaq idi. Bu səbəbdən fanatlar həmin musiqiçinin əslində öldüyünü iddia edirdilər. Söhbət hansı 'Beatles' üzvündən gedir?",
      a: "Pol Makkartni",
      acc: ["Pol Makkartni", "Paul McCartney", "Makkartni", "Paul"],
      exp: "'Paul is dead' mifinin əsas sübutu kimi onun zolaqda ayaqqabısız gəzməsi göstərilirdi."
    },
    {
      q: "Məşhur bəstəkar Volfqanq Amadey Motsart ömrünün son günlərində qara paltarlı sirli bir qasidin sifariş verdiyi matəm duasını - 'Rekviyem'i yazırdı. Bəstəkar xəstə yatağında olarkən bu əsəri əslində öz ölümü üçün bəstələdiyinə inanırdı və əsəri tamamlaya bilmədən 35 yaşında vəfat etdi. Bu şah əsərin ən kədərli və ən məşhur 7-ci hissəsi latınca 'göz yaşları içində' mənasını verir. Həmin hissənin adını yazın.",
      a: "Lacrimosa",
      acc: ["Lacrimosa", "Lakrimoza", "Lakrimosa"],
      exp: "Motsartın 'Lacrimosa' hissəsinin yalnız ilk 8 taktını yaza bilmiş, ardını tələbəsi Züsmayr tamamlamışdır."
    },
    {
      q: "1982-ci ildə buraxılan Maykl Ceksonun 'Thriller' albomu bu günə qədər bütün zamanların ən çox satılan albomu olaraq qalır. Albomdakı 'Billie Jean' mahnısının ilk canlı ifasında Maykl Cekson Motown studiyasının 25 illik yubileyində səhnəyə çıxaraq ilk dəfə bəşəriyyətə özünün vizit kartına çevriləcək rəqs hərəkətini nümayiş etdirdi. Bu əfsanəvi rəqs hərəkəti necə adlanır?",
      a: "Ay yerişi",
      acc: ["Ay yerişi", "Moonwalk", "Moon walk", "Ay addımı"],
      exp: "Maykl Cekson geriyə doğru sanki cazibə qüvvəsi yoxmuş kimi sürüşdüyü 'Moonwalk' rəqsi ilə dünyanı şoka salmışdı."
    }
  ];

  // Merge sports, cinema, mythology, music
  let counter = 100;
  sports.forEach(s => {
    counter++;
    questions.push({
      id: `idman-${counter}`,
      category: 'idman',
      question: s.q,
      answer: s.a,
      acceptable_answers: s.acc,
      explanation: s.exp
    });
  });

  cinema.forEach(c => {
    counter++;
    questions.push({
      id: `film-${counter}`,
      category: 'film',
      question: c.q,
      answer: c.a,
      acceptable_answers: c.acc,
      explanation: c.exp
    });
  });

  mythology.forEach(m => {
    counter++;
    questions.push({
      id: `mifologiya-${counter}`,
      category: 'mifologiya',
      question: m.q,
      answer: m.a,
      acceptable_answers: m.acc,
      explanation: m.exp
    });
  });

  music.forEach(mu => {
    counter++;
    questions.push({
      id: `musiqi-${counter}`,
      category: 'musiqi',
      question: mu.q,
      answer: mu.a,
      acceptable_answers: mu.acc,
      explanation: mu.exp
    });
  });

  saveQuestions();
}

loadQuestions();
if (questions.length < 35) {
  generateThemedPacks();
}

module.exports = {
  getAllQuestions: () => questions,
  getQuestionsByCategory: (cat) => {
    if (!cat || cat === 'all' || cat === 'qarisiq') return questions;
    return questions.filter(q => q.category === cat);
  },
  getRandomQuestion: (cat, usedIds = []) => {
    let pool = cat && cat !== 'all' ? questions.filter(q => q.category === cat) : questions;
    let unused = pool.filter(q => !usedIds.includes(q.id));
    if (unused.length === 0) {
      unused = pool; // loop back if all exhausted
    }
    if (unused.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * unused.length);
    return unused[randomIndex];
  },
  addQuestion: (q) => {
    const id = q.id || `custom-${Date.now()}-${Math.floor(Math.random()*1000)}`;
    const newQ = {
      id,
      category: q.category || 'qarisiq',
      question: q.question,
      answer: q.answer,
      acceptable_answers: q.acceptable_answers || [q.answer],
      explanation: q.explanation || ''
    };
    questions.push(newQ);
    saveQuestions();
    return newQ;
  },
  addBulkQuestions: (list) => {
    let added = 0;
    list.forEach(q => {
      if (q.question && q.answer) {
        const id = q.id || `bulk-${Date.now()}-${Math.floor(Math.random()*10000)}`;
        questions.push({
          id,
          category: q.category || 'qarisiq',
          question: q.question,
          answer: q.answer,
          acceptable_answers: q.acceptable_answers || [q.answer],
          explanation: q.explanation || ''
        });
        added++;
      }
    });
    saveQuestions();
    return added;
  }
};
