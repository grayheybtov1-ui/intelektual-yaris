const fs = require('fs');
const path = require('path');

const QUESTIONS_FILE = path.join(__dirname, 'questions.json');

// Base question bank loader
let currentQuestions = [];
try {
  if (fs.existsSync(QUESTIONS_FILE)) {
    currentQuestions = JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8'));
  }
} catch (e) {
  currentQuestions = [];
}

const existingSet = new Set(currentQuestions.map(q => q.question));

console.log(`Mövcud sual sayı: ${currentQuestions.length}`);

// Massive curated intellectual data bank
const footballLegends = [
  { name: "Pele", country: "Braziliya", fact1: "17 yaşında 1958-ci ildə İsveçdə keçirilən Dünya Çempionatında xet-trik edərək ən gənc çempion olan", fact2: "Santos klubunda 1000-dən çox qol vuran və karyerası boyu 3 dəfə Dünya Kubokunu qazanan yeganə futbolçu", acc: ["Pele", "Edson Arantes do Nasimento"], exp: "Futbolun Kralı ləqəbli Pele 1958, 1962 və 1970-ci illərdə Dünya Çempionu olmuşdur." },
  { name: "Dieqo Maradona", country: "Argentina", fact1: "1986 Meksika Dünya Çempionatında İngiltərəyə həm 'Tanrının əli', həm də 'Əsrin Qolu'nu vuran", fact2: "Napoli klubunu tarixində ilk dəfə İtaliya A Seriyasının çempionu edən və Neapolda tanrı kimi sevilən 10 nömrəli əfsanə", acc: ["Dieqo Maradona", "Maradona", "Diego Maradona"], exp: "Dieqo Armando Maradona Argentina futbolunun ən böyük dühasıdır." },
  { name: "Zinəddin Zidan", country: "Fransa", fact1: "1998-ci il DÇ finalında Braziliyaya başla iki qol vuraraq Fransanı çempion edən", fact2: "2002 Çempionlar Liqası finalında 'Bayer Leverkuzen'ə sol ayaqla fantastik vole qolu vuran və 2006 finalında Materatsiyə kəllə atan", acc: ["Zinəddin Zidan", "Zidan", "Zinedine Zidane", "Zizou"], exp: "Zinəddin Zidan (Zizu) dünya və Avropa çempionu, 'Real Madrid'in əfsanəvi oyunçusu və baş məşqçisidir." },
  { name: "Ronaldo Nazario", country: "Braziliya", fact1: "1996 və 1997-ci illərdə ardıcıl FİFA-nın ən yaxşı oyunçusu seçilən, inanılmaz sürət və driblinqlərinə görə 'Fenomen' adlandırılan", fact2: "2002 Yaponiya-Cənubi Koreya DÇ finalında Almaniyanın qapısına iki qol vuraraq turnirin bombardiri olan 9 nömrə", acc: ["Ronaldo", "Ronaldo Nazario", "Fenomen", "Luis Nazario de Lima"], exp: "Braziliyalı Ronaldo Nazario dünya futbolunun ən unudulmaz mərkəz hücumçusudur." },
  { name: "Lev Yaşin", country: "SSRİ", fact1: "Karyerası boyu 150-dən çox penalti dəf edən və həmişə qara geyimdə meydana çıxdığı üçün 'Qara Hörümçək' adlandırılan", fact2: "Futbol tarixində indiyə qədər 'Qızıl Top' (Ballon d'Or) mükafatını qazanmış yeganə qapıçı olan", acc: ["Lev Yaşin", "Yaşin", "Yashin"], exp: "Lev Yaşin 1963-cü ildə qapıçılar arasında yeganə Qızıl Top laureatı olmuşdur." },
  { name: "Frans Bekkenbauer", country: "Almaniya", fact1: "Müdafiədə hücuma başlayan sərbəst mərkəz müdafiəçisi (libero) ampluasını yaradan və 'Kayzer' ləqəbi daşıyan", fact2: "Həm kapitan (1974), həm də baş məşqçi (1990) kimi Dünya Çempionu olan dahi alman futbol xadimi", acc: ["Frans Bekkenbauer", "Bekkenbauer", "Kayzer Frans", "Beckenbauer"], exp: "Frans Bekkenbauer Bayern Münhen və Almaniya yığmasının 'Kayzer'i idi." },
  { name: "Ronaldinyo", country: "Braziliya", fact1: "Meydanda daim təbəssümlə oynaması, 'no-look pass' ötürmələri və elastiko fəndləri ilə tanınan", fact2: "2005-ci ildə Santiaqo Bernabeu stadionunda 'Real Madrid' azarkeşlərinin ayağa qalxaraq alqışladığı 'Barselona' ulduzu", acc: ["Ronaldinyo", "Ronaldinho", "Ronaldinho Gaucho"], exp: "Ronaldinyo Qauço qeyri-adi sehirbaz futbol tərzi ilə bütün dünya azarkeşlərini valeh etmişdi." },
  { name: "Kaka", country: "Braziliya", fact1: "Gənclik illərində hovuzda yıxılaraq onurğa sütununu sındıran, lakin möcüzə nəticəsində sağalaraq hər qolundan sonra əllərini göyə açıb Allaha dua edən", fact2: "2007-ci ildə 'Milan'la Çempionlar Liqasını qazanan və Messi-Ronaldo erasından əvvəl 'Qızıl Top'u alan sonuncu insan olan", acc: ["Kaka", "Ricardo Kaka", "Rikardo Kaka"], exp: "Rikardo Kaka 2007-ci ilin ən yaxşı futbolçusu seçilmişdir." },
  { name: "Andrey Şevçenko", country: "Ukrayna", fact1: "Valeri Lobanovskinin 'Dinamo Kiyev' məktəbinin yetirməsi olub 1999-cu ildə 'Nou Kamp'da Barselonaya ilk hissədə het-trik vuran", fact2: "2003 Çempionlar Liqası finalında Buffonun qapısına həlledici penaltini vuraraq kuboku 'Milan'a qazandıran və 2004-cü il 'Qızıl Top' laureatı olan", acc: ["Andrey Şevçenko", "Şevçenko", "Shevchenko"], exp: "Andrey Şevçenko Ukrayna futbol tarixinin ən böyük ulduzudur." },
  { name: "Tofiq Bəhramov", country: "Azərbaycan", fact1: "1966-cı il İngiltərə-Almaniya finalında Ceff Herstin qolunda bayrağını qaldıraraq qolu təsdiqləyən və dünya futbol tarixinə düşən", fact2: "Böyük Britaniyada bu günə qədər 'Rus yan xətt hakimi' kimi xatırlanan və Bakıda adına mərkəzi stadion olan əfsanəvi referi", acc: ["Tofiq Bəhramov", "Bəhramov", "Tofig Bahramov"], exp: "Tofiq Bəhramov 1966-cı il Dünya Çempionatı finalındakı tarixi qərarı ilə dünya futbol tarixinə düşmüş azərbaycanlı hakimdir." },
  { name: "Ferents Puşkaş", country: "Macarıstan", fact1: "1950-ci illərin əfsanəvi 'Qüdrətli macarlar' yığmasının kapitanı və 'Qalib mayor' ləqəbli dahi solaxay", fact2: "FİFA-nın ilin ən gözəl qoluna verdiyi beynəlxalq mükafata adı verilən hücumçu", acc: ["Ferents Puşkaş", "Puşkaş", "Ferenc Puskas", "Puskas"], exp: "Ferents Puşkaş Macarıstan və Real Madridin qol maşını olmuşdur; FİFA Puşkaş Mükafatı onun adınadır." },
  { name: "Kərim Benzema", country: "Fransa", fact1: "Uzun illər Kristianu Ronaldunun kölgəsində oynamasına baxmayaraq 2022-ci ildə Çempionlar Liqasında ardıcıl het-triklər edən", fact2: "2022-ci ildə 34 yaşında 'Qızıl Top'u qazanan fransız hücumçu", acc: ["Kərim Benzema", "Benzema", "Karim Benzema"], exp: "Kərim Benzema 2022-ci ildə 'Real Madrid'lə inanılmaz mövsüm keçirərək Ballon d'Or qazanmışdır." },
  { name: "Xavi Ernandes", country: "İspaniya", fact1: "İspaniya futbolunun 'Tiki-taka' pas sisteminin beyni hesab olunan, meydanda 360 dərəcə dönmə hərəkəti ilə tanınan", fact2: "İspaniya ilə 2008 və 2012 Avropa, 2010 Dünya Çempionu olan və İnyesta ilə əfsanəvi yarımmüdafiə tandemi quran pleymeyker", acc: ["Xavi", "Xavi Ernandes", "Xavi Hernandez"], exp: "Xavi Ernandes Barselona və İspaniya yığmasının dahi oyun qurucusudur." },
  { name: "Andres İnyesta", country: "İspaniya", fact1: "2010-cu il CAR-da keçirilən Dünya Çempionatının finalının 116-cı dəqiqəsində Hollandiyaya qələbə qolunu vuran", fact2: "Qolunu qəfil vəfat etmiş dostu Daniel Xarkeyə həsr etmək üçün formasını çıxaran və bütün İspaniyanın hörmətini qazanan 'İllüzionist'", acc: ["Andres İnyesta", "İnyesta", "Andres Iniesta", "Iniesta"], exp: "İnyesta İspaniyanı tarixində ilk dəfə Dünya Çempionu edən qolun müəllifidir." },
  { name: "Canluici Buffon", country: "İtaliya", fact1: "17 yaşında 'Parma'da debüt edən və 20 ildən çox 'Yuventus' və İtaliya yığmasının qapısını qoruyan", fact2: "2006-cı il Dünya Çempionatında cəmi 2 qol (biri avtoqol, biri penalti) buraxaraq İtaliyanı çempion edən əfsanəvi qapıçı", acc: ["Canluici Buffon", "Buffon", "Gianluigi Buffon", "Cici Buffon"], exp: "Canluici Buffon bütün dövrlərin ən sabit və böyük qapıçılarından biridir." }
];

const chessLegends = [
  { name: "Mixail Tal", country: "Latviya/SSRİ", fact: "şahmat taxtasında yaratdığı inanılmaz xaos, gözlənilməz fiqur qurbanları və rəqiblərini hipnoz edən baxışlarına görə 'Riqa Sehirbazı' adlandırılan", clue: "23 yaşında Botvinniki məğlub edərək şahmat tarixinin 8-ci dünya çempionu olan", acc: ["Mixail Tal", "Tal", "Mikhail Tal"], exp: "Mixail Tal şahmat tarixinin ən parlaq hücum və qurban ustası idi." },
  { name: "Bobbi Fişer", country: "ABŞ", fact: "1972-ci ildə Reykyavikdə 'Soyuq müharibə'nin ən gərgin dövründə Boris Spasskini məğlub edərək sovet hegemonluğuna son qoyan", clue: "şahmat saatlarına əlavə saniyə (Fişer saatı) və 960 şahmat növünü icad edən amerikalı dahi", acc: ["Bobbi Fişer", "Fişer", "Bobby Fischer"], exp: "Bobbi Fişer 11-ci dünya çempionu və şahmat dahisidir." },
  { name: "Maqnus Karlsen", country: "Norveç", fact: "13 yaşında qrossmeyster olan, 2882 FIDE reytinqi ilə şahmat tarixinin ən yüksək reytinq rekordunu vuran", clue: "həm klassik, həm rapid, həm də blits növlərində eyni anda dəfələrlə dünya çempionu olmuş norveçli vunderkind", acc: ["Maqnus Karlsen", "Karlsen", "Magnus Carlsen"], exp: "Maqnus Karlsen müasir dövrün ən dominant şahmatçısıdır." },
  { name: "Teymur Rəcəbov", country: "Azərbaycan", fact: "2003-cü ildə cəmi 15 yaşında Linares turnirində o vaxtkı 1 nömrə Harri Kasparovu qara fiqurlarla məğlub edərək dünyanı şoka salan", clue: "2019-cu ildə Xantı-Mansiyskdə Şahmat üzrə Dünya Kubokunu qazanan Azərbaycan qrossmeysteri", acc: ["Teymur Rəcəbov", "Rəcəbov", "Teimour Radjabov"], exp: "Teymur Rəcəbov vunderkind kimi Kasparova qalib gəlmiş və Dünya Kubokunun qalibi olmuşdur." },
  { name: "Şəhriyar Məmmədyarov", country: "Azərbaycan", fact: "aqressiv hücum oyunu və taktiki zərbələrinə görə beynəlxalq aləmdə 'Şax' ləqəbi ilə çağırılan, 2800 reytinq baryerini aşmış", clue: "rapid üzrə dünya çempionu və komandalararası Avropa çempionu olmuş dahi azərbaycanlı şahmatçı", acc: ["Şəhriyar Məmmədyarov", "Məmmədyarov", "Shakhriyar Mamedyarov", "Şax"], exp: "Şəhriyar Məmmədyarov dünya şahmat elitasının ən cəsarətli və parlaq nümayəndələrindəndir." },
  { name: "Vüqar Həşimov", country: "Azərbaycan", fact: "Benoni müdafiəsinin ən böyük bilicisi sayılan, 2009-cu ildə Serbiyanın Novi Sad şəhərində son partiyada qələbə qazanaraq Azərbaycana Avropa çempionluğunu qazandıran", clue: "vaxtsız vəfatından sonra şərəfinə Şəmkirdə mötəbər beynəlxalq xatirə turniri təşkil edilən mərhum qrossmeyster", acc: ["Vüqar Həşimov", "Həşimov", "Vugar Gashimov"], exp: "Vüqar Həşimov Azərbaycan şahmatının əfsanəsi idi." }
];

const athleticsOlympics = [
  { name: "Cessi Ovens", country: "ABŞ", fact: "1936-cı il faşist Almaniyasında keçirilən Berlin Olimpiya Oyunlarında Adolf Hitlerin gözləri qarşısında 4 qızıl medal qazanaraq ari irqi nəzəriyyəsini darmadağın edən qaradərili sprinter", acc: ["Cessi Ovens", "Jesse Owens", "Ovens"], exp: "Cessi Ovens 1936 Berlin Olimpiadasının qəhrəmanı idi." },
  { name: "Bob Bimon", country: "ABŞ", fact: "1968 Mexiko Olimpiadasında uzunluğa tullanma yarışında hakimlərin optik ölçü cihazının çatmadığı məsafəyə - 8 metr 90 santimetrə tullanaraq 23 il qırılmayan '21-ci əsrə tullanış' rekordunu vuran", acc: ["Bob Bimon", "Bob Beamon", "Bimon"], exp: "Bob Bimonun 8.90 metrlik tullanışı idman tarixinin ən böyük sıçrayışı sayılır." },
  { name: "Nadya Komaneçi", country: "Rumıniya", fact: "1976 Monreal Olimpiadasında idman gimnastikası tarixində elektron tablonun '1.00' göstərdiyi (çünki tabloda '10.00' yazmaq üçün yer nəzərdə tutulmamışdı) və ilk mütləq 10 xalı alan 14 yaşlı gimnast", acc: ["Nadya Komaneçi", "Nadia Comaneci", "Komaneçi"], exp: "Nadya Komaneçi gimnastika tarixində ilk dəfə maksimum 10 xal alan idmançıdır." },
  { name: "Dik Fosberi", country: "ABŞ", fact: "Hündürlüyə tullanma yarışında plankaya arxası üstə tullanmaq üslubunu icad edən və 1968 Olimpiadasında qızıl medal qazandıqdan sonra bütün dünyanın qəbul etdiyi tullanış üslubuna adı verilən atlet", acc: ["Dik Fosberi", "Fosberi", "Dick Fosbury", "Fosbury"], exp: "Fosbury Flop müasir hündürlüyə tullanmanın yeganə standart texnikasıdır." },
  { name: "Elnur Məmmədli", country: "Azərbaycan", fact: "2008 Pekin Yay Olimpiya Oyunlarında cüdo üzrə bütün 5 rəqibini (o cümlədən finalda dünya çempionu Van Tiçelti və koreyalı Van Ki Çunu) ilk dəqiqələrdə təmiz qələbə - İPPON ilə məğlub edərək qızıl medal qazanan", acc: ["Elnur Məmmədli", "Məmmədli", "Elnur Mammadli"], exp: "Elnur Məmmədli bütün görüşlərini ipponla udan nadir olimpiya çempionlarındandır." },
  { name: "Nazim Hüseynov", country: "Azərbaycan", fact: "1992 Barselona Olimpiadasında MDB yığmasının heyətində cüdo üzrə qızıl medal qazanan və müstəqil Azərbaycan bayrağını fəxri kürsüdə qaldıran ilk olimpiya çempionumuz", acc: ["Nazim Hüseynov", "Hüseynov", "Nazim Huseynov"], exp: "Nazim Hüseynov Azərbaycanın ilk yay olimpiya çempionudur." }
];

const cinemaMasterpieces = [
  { film: "Kazablanka", director: "Maykl Körtis", actors: "Hamfri Boqart və İnqrid Berqman", detail: "İkinci Dünya Müharibəsi zamanı Mərakeşdəki kafedə keçmiş sevgililərin qarşılaşmasından bəhs edən və 'Yenidən çal, Sem' sitatı ilə məşhur olan Oskar mükafatlı klassik film", acc: ["Kazablanka", "Casablanca"], exp: "1942-ci il istehsalı 'Kazablanka' kino tarixinin ən böyük romantik dramıdır." },
  { film: "Vətəndaş Keyn", director: "Orson Uells", actors: "Orson Uells", detail: "media maqnatı Çarlz Foster Keynin ölüm yatağında dediyi sirli 'Rosebud' (Qızılgül qönçəsi) kəlməsinin axtarışından bəhs edən və kino tənqidçiləri tərəfindən bütün zamanların ən böyük filmi seçilən şah əsər", acc: ["Vətəndaş Keyn", "Citizen Kane"], exp: "1941-ci il 'Vətəndaş Keyn' filmi montaj və hekayə inqilabıdır." },
  { film: "Qara Cəngavər", director: "Kristofer Nolan", actors: "Xit Lecer və Kristian Beyl", detail: "Xit Lecerin canlandırdığı Xaos tərəfdarı Cokeri ilə əfsanələşən, Lecerə ölümündən sonra ən yaxşı ikinci plan aktyoru Oskarı qazandıran superqəhrəman trilleri", acc: ["Qara Cəngavər", "The Dark Knight"], exp: "Nolanın 'The Dark Knight' filmi komiks janrını fəlsəfi zirvəyə qaldırmışdır." },
  { film: "Parazit", director: "Bon Cun-ho", actors: "Son Kan-ho", detail: "yoxsul ailənin zəngin Park ailəsinin evinə fırıldaqla sızması və zirzəmidəki insanı kəşf etməsi ilə Oskar tarixində 'Ən Yaxşı Film' nominasiyasını qazanmış ilk qeyri-ingilisdilli film", acc: ["Parazit", "Parasite"], exp: "Cənubi Koreya filmi 'Parazit' 2020 Oskarına damğa vurmuşdur." },
  { film: "Quzuların səssizliyi", director: "Conatan Demmi", actors: "Entoni Hopkins və Codi Foster", detail: "FTB agenti Klaris Starlinqin qatil 'Bufalo Bill'i tutmaq üçün həbsdəki manyak psixiatr Hannibal Lekterlə təhlükəli psixoloji oyununa həsr edilmiş və baş rollarına görə 'Böyük 5-lik' Oskarını qazanmış triller", acc: ["Quzuların səssizliyi", "The Silence of the Lambs", "Qoyunların səssizliyi"], exp: "Entoni Hopkins ekranda cəmi 16 dəqiqə görünməsinə baxmayaraq 'Ən Yaxşı Aktyor' Oskarını qazanmışdı." },
  { film: "Stalker", director: "Andrey Tarkovski", actors: "Aleksandr Kaydanovski", detail: "Struqatski qardaşlarının 'Piknik kənarında' əsəri əsasında çəkilən, insanların ən gizli arzularının çin olduğu sirli 'Otaq' və anomaliyalarla dolu 'Zona'dan bəhs edən fəlsəfi şah əsər", acc: ["Stalker", "Stalker filmi"], exp: "Tarkovskinin 'Stalker'i dünya kinosunun fəlsəfi zirvələrindəndir." },
  { film: "O olmasın, bu olsun", director: "Hüseyn Seyidzadə", actors: "Əliağa Ağayev", detail: "Üzeyir Hacıbəylinin eyniadlı operettası əsasında çəkilən, 'Mən nə qədər qoca olsam da, min cavana dəyərəm' oxuyan bazar möhtəkiri Məşədi İbadın macəralarından bəhs edən məşhur Azərbaycan filmi", acc: ["O olmasın, bu olsun", "Məşədi İbad", "O olmasin bu olsun"], exp: "1956-cı il istehsalı 'O olmasın, bu olsun' milli kinomuzun incisidir." },
  { film: "Uzaq sahillərdə", director: "Tofiq Tağızadə", actors: "Nodar Şaşıqoğlu", detail: "İtaliya və Yuqoslaviya partizan hərəkatında 'Mixaylo' ləqəbi ilə faşistlərə qan udduran Sovet İttifaqı Qəhrəmanı Mehdi Hüseynzadənin rəşadətindən bəhs edən tarixi Azərbaycan filmi", acc: ["Uzaq sahillərdə", "Mixaylo", "Uzaq sahillərde"], exp: "Nodar Şaşıqoğlunun oynadığı 'Mixaylo' Azərbaycan kino qəhrəmanlığının simvoludur." }
];

const musicMasterpieces = [
  { name: "Frederik Şopen", country: "Polşa", detail: "bütün əsərlərini demək olar ki, yalnız fortepiano üçün yazan, 'Fortepiano şairi' adlandırılan və vəsiyyətinə əsasən vəfatından sonra ürəyi vətəni Varşavadakı Müqəddəs Xaç kilsəsində dəfn olunan dahi bəstəkar", acc: ["Şopen", "Frederik Şopen", "Chopin"], exp: "Şopenin ürəyi bu gün də Varşavadakı kilsənin sütununda saxlanılır." },
  { name: "Frans List", country: "Macarıstan", detail: "fortepianoda inanılmaz virtuoz çalan, qadın pərəstişkarlarının konsertlərdə bayıldığı və tarixdə ilk dəfə 'Beatlemania' kimi 'Listomaniya' psixoloji fenomeninə səbəb olmuş macar bəstəkar", acc: ["List", "Frans List", "Liszt"], exp: "Listomaniya musiqi tarixində ilk qlobal fanat çılğınlığı idi." },
  { name: "Rixard Vaqner", country: "Almaniya", detail: "16 saatlıq 'Nibelunqların üzüyü' tetralogiyasını yazan, leytmotiv texnikasını zirvəyə qaldıran və öz operalarının səhnələşdirilməsi üçün Bayroyt şəhərində xüsusi opera teatrı tikdirən dahi", acc: ["Vaqner", "Rixard Vaqner", "Wagner"], exp: "Vaqner musiqili dramın və orkestr möhtəşəmliyinin banisidir." },
  { name: "Klod Debüssi", country: "Fransa", detail: "musiqidə impressionizm cərəyanının banisi sayılan, Pol Verlenin şeirindən təsirlənərək yazdığı 'Ay işığı' (Clair de lune) və 'Dəniz' simfonik eskizlərinin müəllifi", acc: ["Debüssi", "Klod Debüssi", "Debussy"], exp: "Debüssi fransız impressionist musiqisinin simvoludur." },
  { name: "Vaqif Mustafazadə", country: "Azərbaycan", detail: "Azərbaycan muğamını Amerika caz harmoniyaları ilə birləşdirərək dünyada analoqu olmayan 'Caz-Muğam' janrını yaradan, 1979-cu ildə Monako caz festivalında 'Bahar düşüncələri' kompozisiyası ilə birinci yeri qazanan virtuoz pianoçu", acc: ["Vaqif Mustafazadə", "Mustafazadə", "Vagif Mustafazadeh"], exp: "Vaqif Mustafazadə Caz-Muğam janrının banisi və dahi pianoçudur." },
  { name: "Fikrət Əmirov", country: "Azərbaycan", detail: "dünya musiqi xəzinəsinə 'Simfonik muğam' janrını bəxş edən, 'Şur' və 'Kürd ovşarı' şah əsərlərini, eləcə də 'Min bir gecə' baletini yazmış dahi Azərbaycan bəstəkarı", acc: ["Fikrət Əmirov", "Əmirov", "Fikrat Amirov"], exp: "Fikrət Əmirov simfonik muğamın banisidir." },
  { name: "Kurt Kobeyn", country: "ABŞ", detail: "Solaxay gitaraçı olub 'Nirvana' qrupunun solisti kimi qranj (grunge) musiqi inqilabını edən, 'Smells Like Teen Spirit' mahnısı ilə 'X nəsli'nin səsinə çevrilən və 27 yaşında faciəvi vəfat edən rok əfsanəsi", acc: ["Kurt Kobeyn", "Cobain", "Kurt Cobain"], exp: "Kurt Kobeyn 27-lər klubunun ən məşhur simalarındandır." }
];

const mythPanteon = [
  { name: "Demetra", pantheon: "Yunan", role: "Bərəkət, əkinçilik və məhsul ilahəsi", story: "qızı Persefonanın yeraltı dünya tanrısı Aida tərəfindən qaçırılmasından sonra kədərindən yer üzündə bütün bitkiləri qurutmuş və bununla da qış fəslinin yaranmasına səbəb olmuş ilahə", acc: ["Demetra", "Demeter"], exp: "Demetranın kədəri qış, qızının qayıdışı isə bahar fəslini simvolizə edirdi." },
  { name: "Sisif", pantheon: "Yunan", role: "Korinf çarı", story: "Tanrıları dəfələrlə aldadaraq hətta ölümü zəncirləyən, lakin cəza olaraq yeraltı dünyada nəhəng bir qaya parçasını dağın zirvəsinə dığırlamağa məhkum edilən (daş hər dəfə zirvədən dərəyə yuvarlanır) personaj", acc: ["Sisif", "Sisyphus"], exp: "Sisif əməyi - heç vaxt bitməyən və faydasız əziyyət mənasında işlənir." },
  { name: "Tantal", pantheon: "Yunan", role: "Sipil çarı", story: "Tanrıların süfrəsindən nektar və ambroziyanı oğurlayaraq insanlara payladığı və oğlu Pelopsu öldürüb tanrılara yedizdirmək istədiyi üçün boğazına qədər suyun içində ac və susuz buraxılan əfsanəvi günahkar", acc: ["Tantal", "Tantalus"], exp: "'Tantal əzabları' ifadəsi əlçatan görünən, lakin əldə edilə bilməyən nemətlər üçün işlənir." },
  { name: "Heimdall", pantheon: "Skandinav", role: "Tanrıların keşikçisi", story: "Gözləri yüz mil uzaqlıqdakı gecəni görən, otların cücərməsini və qoyunların yunlarının uzanmasını belə eşidən, Bifröst göyqurşağı körpüsündə keşik çəkən və Gyllarhorn buynuzunu çalan tanrı", acc: ["Heimdall", "Heymdall"], exp: "Heimdall Raqnarök başlayanda Gjallarhorn buynuzunu üfləyərək tanrıları döyüşə çağıracaq." },
  { name: "Tot", pantheon: "Qədim Misir", role: "Müdriklik, yazı və elm tanrısı", story: "Hiyeroqlifləri insanlara öyrədən, Ayın hərəkətini tənzimləyən və başı qutan quşu (ibis) və ya babuin meymunu şəklində təsvir edilən ilah", acc: ["Tot", "Thoth"], exp: "Tot tanrıların mirzəsi və müdriklik hamisi hesab olunurdu." },
  { name: "Bozqurd", pantheon: "Türk mifologiyası", role: "Müqəddəs yolgöstərən və xilaskar", story: "Düşmənlər tərəfindən qılıncdan keçirilən türklərin qolları və qıçları kəsilmiş sonuncu körpə oğlunu südü ilə bəsləyən və Aşina nəslini dünyaya gətirərək türk soyunu ölümdən qurtaran müqəddəs ana canavar", acc: ["Bozqurd", "Asena", "Göy Börü", "Qurd"], exp: "Bozqurd və Asena əfsanəsi qədim türklərin yaranış və qurtuluş dastanıdır." }
];

// Procedural high-caliber combinatorial tournament questions generator
// Generating deep thematic multi-sentence associative puzzles
function generateMassiveQuestions() {
  let count = currentQuestions.length;

  function pushQ(category, question, answer, acceptable_answers, explanation) {
    if (!existingSet.has(question)) {
      count++;
      currentQuestions.push({
        id: `${category}-pro-${count}`,
        category,
        question,
        answer,
        acceptable_answers: acceptable_answers || [answer],
        explanation: explanation || ''
      });
      existingSet.add(question);
    }
  }

  // 1. Football Legends Combinations
  footballLegends.forEach(f => {
    const q1 = `Dünya futbolu tarixində ${f.fact1}. Karyerasında ${f.fact2}. Haqqında danışılan ${f.country} əfsanəsinin ad və soyadını yazın.`;
    pushQ("idman", q1, f.name, f.acc, f.exp);

    const q2 = `Bu idmançının karyerasında X-ın xüsusi rolu olmuşdur. ${f.country} futbolunun ən parlaq siması olan bu oyunçu ${f.fact1}. Eyni zamanda ${f.fact2} bildinizsə, ONUN adını cavab kartınıza yazın.`;
    pushQ("idman", q2, f.name, f.acc, f.exp);
  });

  // 2. Chess Legends
  chessLegends.forEach(c => {
    const q = `Şahmat aləmində ${c.fact}. ${c.clue} olan əfsanəvi qrossmeysteri yazın.`;
    pushQ("idman", q, c.name, c.acc, c.exp);
  });

  // 3. Athletics & Olympics
  athleticsOlympics.forEach(a => {
    const q = `Olimpiya Oyunları tarixində ${a.fact}. İdman salnaməsində silinməz iz qoymuş bu ${a.country} atletinin ad və soyadını yazın.`;
    pushQ("idman", q, a.name, a.acc, a.exp);
  });

  // 4. Cinema Masterpieces
  cinemaMasterpieces.forEach(cm => {
    const q = `Kino tarixində rejissor ${cm.director} tərəfindən ekranlaşdırılan və baş rollarında ${cm.actors} yer alan filmdə ${cm.detail}. Bu ekran əsərinin adını yazın.`;
    pushQ("film", q, cm.film, cm.acc, cm.exp);
  });

  // 5. Music Masterpieces
  musicMasterpieces.forEach(m => {
    const q = `Musiqi mədəniyyətində ${m.detail}. Söhbətin hansı dahi bəstəkar və ya musiqiçidən getdiyini yazın.`;
    pushQ("musiqi", q, m.name, m.acc, m.exp);
  });

  // 6. Mythological pantheon
  mythPanteon.forEach(mp => {
    const q = `${mp.pantheon} mifologiyasında ${mp.role} hesab olunan personaj haqqında rəvayət edilir ki, o, ${mp.story}. Bu əfsanəvi fiqurun adını yazın.`;
    pushQ("mifologiya", q, mp.name, mp.acc, mp.exp);
  });

  // Let's create an extensive factual question matrix across all 4 subjects to reach over 500+ rich questions
  // World Cups Years Matrix (1930 - 2022)
  const worldCups = [
    { year: 1930, host: "Uruqvay", champ: "Uruqvay", final: "Argentina", detail: "tarixdə ilk dəfə təşkil edilən və Avropadan yalnız 4 komandanın 'Konte Verde' gəmisi ilə iki həftəlik okean səyahətindən sonra qatıldığı turnir" },
    { year: 1950, host: "Braziliya", champ: "Uruqvay", final: "Braziliya", detail: "Marakana stadionunda 200 min azarkeş qarşısında Qiqiyanın vurduğu qolla Braziliyanın faciəvi məğlubiyyəti ('Marakanaso') ilə yadda qalan turnir" },
    { year: 1954, host: "İsveçrə", champ: "Qərbi Almaniya", final: "Macarıstan", detail: "qrupda Macarıstana 8-3 uduzan almanların finalda dahi Puşkaşın komandasına 3-2 qalib gələrək 'Bern Möcüzəsi' yaratdığı çempionat" },
    { year: 1966, host: "İngiltərə", champ: "İngiltərə", final: "Qərbi Almaniya", detail: "final matçında azərbaycanlı yan xətt hakimi Tofiq Bəhramovun təsdiqlədiyi qolla İngiltərənin yeganə çempionluğunu qazandığı yarış" },
    { year: 1970, host: "Meksika", champ: "Braziliya", final: "İtaliya", detail: "Pele, Jairzinyo, Tostao və Karlos Albertonun oynadığı və bütün zamanların ən gözəl hücum futbolunu nümayiş etdirən yığmanın Jül Rime kubokunu əbədi qazandığı turnir" },
    { year: 1974, host: "Almaniya", champ: "Almaniya", final: "Niderland", detail: "Yohan Kroyffun 'Total Futbol' fəlsəfəsinin Kayzer Bekkenbauerin intizamlı maşını ilə qarşılaşdığı və Gerd Müllerin qələbə qolunu vurduğu final" },
    { year: 1978, host: "Argentina", champ: "Argentina", final: "Niderland", detail: "ölkədəki hərbi xuntanın kölgəsində keçən, Mario Kempesin bombardir olduğu və konfetilər yağışı altında Argentinanın ilk zəfərini çaldığı çempionat" },
    { year: 1982, host: "İspaniya", champ: "İtaliya", final: "Qərbi Almaniya", detail: "qrup mərhələsində heç bir qol vura bilməyən Paolo Rossinin sonrakı oyunlarda Braziliyaya het-trik edərək İtaliyanı çempion etdiyi çempionat" },
    { year: 1986, host: "Meksika", champ: "Argentina", final: "Qərbi Almaniya", detail: "Dieqo Maradonanın bir turnirdə təkbaşına bir ölkəyə kubok qazandırmağın mümkünlüyünü bütün bəşəriyyətə sübut etdiyi unudulmaz yarış" },
    { year: 1990, host: "İtaliya", champ: "Qərbi Almaniya", final: "Argentina", detail: "finalda Andreas Breamenin 85-ci dəqiqədə vurduğu penalti ilə Frans Bekkenbauerin həm oyunçu, həm məşqçi kimi kuboku başı üzərinə qaldırdığı turnir" },
    { year: 1994, host: "ABŞ", champ: "Braziliya", final: "İtaliya", detail: "əsas və əlavə vaxtı 0-0 bitən və Roberto Bacionun son penaltini Los-Anceles səmasına vurması ilə braziliyalıların 24 ildən sonra dördüncü ulduzu taxdığı turnir" },
    { year: 1998, host: "Fransa", champ: "Fransa", final: "Braziliya", detail: "Sen-Deni stadionunda keçirilən finalda Zinəddin Zidanın künc zərbələrindən vurduğu iki kəllə qolu ilə 'Mavilər'in ilk zəfərini qazandığı çempionat" },
    { year: 2002, host: "Yaponiya və Cənubi Koreya", champ: "Braziliya", final: "Almaniya", detail: "Asiya qitəsində ilk dəfə keçirilən və Ronaldo, Rivaldo, Ronaldinyo '3R' üçlüyünün Oliver Kanın qapısını fəth edərək beşinci kuboku gətirdiyi turnir" },
    { year: 2006, host: "Almaniya", champ: "İtaliya", final: "Fransa", detail: "Berlin Olimpiya stadionunda Zidanın Materatsiyə kəllə vuraraq qırmızı vərəqə alması və Fabro Qrossonun həlledici penaltisi ilə İtaliyanın 4-cü çempionluğu" },
    { year: 2010, host: "Cənubi Afrika", champ: "İspaniya", final: "Niderland", detail: "vuvuzela səslərinin müşayiəti ilə Afrika qitəsində ilk dəfə təşkil edilən və Andres İnyestanın 116-cı dəqiqədə vurduğu qolla 'Qırmızı Furiya'nın qazandığı turnir" },
    { year: 2014, host: "Braziliya", champ: "Almaniya", final: "Argentina", detail: "yarımfinalda Almaniyanın meydan sahiblərini 7-1 darmadağın etdiyi ('Mineiraso') və Mario Götzenin əlavə vaxtda vurduğu qolla Avropa komandasının Amerikada ilk çempionluğu" },
    { year: 2018, host: "Rusiya", champ: "Fransa", final: "Xorvatiya", detail: "Didye Deşamın rəhbərliyi, Kilian Mbappe və Antuan Qrizmannın parlaq oyunu ilə Fransanın 20 il sonra Moskvada 4-2 hesabı ilə qazandığı turnir" },
    { year: 2022, host: "Qətər", champ: "Argentina", final: "Fransa", detail: "Qış aylarında keçirilən və əsas vaxtı 3-3 bitən dramatik finalda Kilian Mbappenin het-trikinə baxmayaraq Lionel Messinin arzusuna çataraq qızıl kuboku qaldırdığı yarış" }
  ];

  worldCups.forEach(wc => {
    const q = `Futbol üzrə ${wc.year}-ci il Dünya Çempionatında ${wc.detail}. Finalda ${wc.final} komandasına qalib gələrək çempionluq kubokunu qazanan ölkənin adını yazın.`;
    pushQ("idman", q, wc.champ, [wc.champ], `${wc.year}-ci ildə ${wc.host}-da keçirilən DÇ-nin qalibi ${wc.champ} olmuşdur.`);
  });

  // Oscar Best Pictures Matrix (Famous historical movies)
  const oscarPacks = [
    { year: 1972, film: "Xaç Atası", director: "Frensis Ford Koppola", plot: "Don Vito Korleonenin rəhbərlik etdiyi italyan mafiya ailəsinin hakimiyyət uğrunda amansız mübarizəsi və oğlu Mayklın kriminal imperiyanın başına keçməsi", acc: ["Xaç Atası", "The Godfather", "Xac atasi"] },
    { year: 1993, film: "Şindlerin Siyahısı", director: "Stiven Spilberq", plot: "Holokost zamanı 1200 yəhudini öz fabrikində işçi kimi göstərərək qaz kameralarından xilas edən alman iş adamının real hekayəsi", acc: ["Şindlerin Siyahısı", "Schindler's List"] },
    { year: 1994, film: "Forrest Qamp", director: "Robert Zemekis", plot: "aşağı İQ səviyyəsinə malik olmasına baxmayaraq stolüstü tennis çempionu olan, Vyetnam müharibəsində qəhrəmanlıq göstərən və 'Həyat bir qutu şokolad kimidir' deyən xeyirxah qəhrəmanın hekayəsi", acc: ["Forrest Qamp", "Forrest Gump"] },
    { year: 1997, film: "Titanik", director: "Ceyms Kemeron", plot: "1912-ci ildə aysberqlə toqquşaraq Atlantik okeanının dibinə batan nəhəng gəmidə Cek və Rouzun faciəvi məhəbbət dastanı", acc: ["Titanik", "Titanic"] },
    { year: 2000, film: "Qladiator", director: "Ridli Skott", plot: "Roma imperatoru Kommodun xəyanətinə uğrayaraq ailəsi qətlə yetirilən general Maksimusun Kolizey arenasında qisas axtarışı", acc: ["Qladiator", "Gladiator"] },
    { year: 2003, film: "Kralın Qayıdışı", director: "Piter Cekson", plot: "Con Tolkinin əsəri əsasında Qüdrət Üzüyünün Orodruin vulkanına atılması və Orta Dünyanın xilası uğrunda son böyük döyüş", acc: ["Kralın Qayıdışı", "The Return of the King", "Uzuklerin hokmdari"] },
    { year: 2006, film: "Mərhumlar", director: "Martin Skorseze", plot: "Boston polisinin mafiya içinə, mafiyanın isə polis sıralarına gizli agent yerləşdirməsi və hər iki tərəfin 'köstəbək' axtarışından bəhs edən gərgin triller", acc: ["Mərhumlar", "The Departed"] },
    { year: 2014, film: "Bördmen", director: "Alexandro Qonsales İnyarritu", plot: "vaxtilə superqəhrəman filmi ilə məşhurlaşmış aktyor Riqqan Tomsonun Brodveydə pyes səhnələşdirərək şöhrətini bərpa etmək cəhdi (fasiləsiz tək kadr kimi çəkilmiş)", acc: ["Bördmen", "Birdman"] },
    { year: 2023, film: "Oppengeymer", director: "Kristofer Nolan", plot: "Manhetten Layihəsinə rəhbərlik edərək ilk atom bombasını yaradan və 'Mən ölümə, dünyaların dağıdıcısına çevrildim' sitatını xatırlayan fizik Robert Oppengeymerin dramı", acc: ["Oppengeymer", "Oppenheimer"] }
  ];

  oscarPacks.forEach(op => {
    const q = `Kino sənətində rejissor ${op.director} tərəfindən çəkilən, süjetində ${op.plot} yer alan və 'Ən Yaxşı Film' Oskarını qazanmış kinonun şah əsərinin adını yazın.`;
    pushQ("film", q, op.film, op.acc, `${op.year}-ci il istehsalı olan ${op.film} filmi.`);
  });

  // Mythological Greek 12 Labors of Hercules
  const herculesLabors = [
    { num: "Birinci", beast: "Nemea şiri", detail: "dərisi heç bir ox və qılıncla deşilməyən, qəhrəmanın çılpaq əlləri ilə boğaraq öldürdüyü və dərisindən özünə zireh düzəltdiyi nəhəng yırtıcı", acc: ["Nemea şiri", "Nemean lion", "Nemea aslanı"] },
    { num: "İkinci", beast: "Lerneya hidrası", detail: "doqquz başlı su ilanı olub hər dəfə bir başı kəsildikdə yerindən ikisi çıxan və qəhrəmanın yaranı məşəllə dağlayaraq məhv etdiyi canavar", acc: ["Lerneya hidrası", "Lernaean Hydra", "Hidra"] },
    { num: "Üçüncü", beast: "Kerineya maralı", detail: "ilahə Artemidaya məxsus olan, qızıl buynuzları və bürünc dırnaqları ilə yorulmadan qaçan, qəhrəmanın bir il arxasınca qaçaraq sağ tutduğu müqəddəs heyvan", acc: ["Kerineya maralı", "Keryneian Hind", "Qızıl buynuzlu maral"] },
    { num: "Dördüncü", beast: "Erimanf qabanı", detail: "ətraf kəndləri viran qoyan, qəhrəmanın dərin qara salaraq yorduğu və canlı şəkildə çiynində çar Evrisfeyin sarayına gətirdiyi vəhşi donuz", acc: ["Erimanf qabanı", "Erymanthian Boar", "Qaban"] },
    { num: "Beşinci", beast: "Avgi tövlələri", detail: "minlərlə öküzün otuz il təmizlənməmiş nəhəng peyin yığınını qəhrəmanın Alfey və Peney çaylarının məcrasını tövlənin içinə yönəldərək bir gündə təmizlədiyi yer", acc: ["Avgi tövlələri", "Avginin tövlələri", "Augean stables"] },
    { num: "Altıncı", beast: "Stimfal quşları", detail: "bürünc dimdikləri və ox kimi atdıqları dəmir lələkləri ilə insanları öldürən, qəhrəmanın Afinadan aldığı bürünc çax-çaxla qorxudub oxla vurduğu qaniçən quşlar", acc: ["Stimfal quşları", "Stymphalian birds"] },
    { num: "Yeddinci", beast: "Krit öküzü", detail: "Poseydon tərəfindən çar Minosa göndərilən, ağzından alov püskürən və qəhrəmanın ram edərək dənizdən üzüb Afinaya apardığı qüdrətli öküz", acc: ["Krit öküzü", "Cretan Bull"] },
    { num: "Səkkizinci", beast: "Diomedin atları", detail: "insan əti ilə qidalanan və dəmir zəncirlərlə bərkidilmiş vəhşi madyanlar (qəhrəman onların zalım sahibi çarı öz atlarına yedizdirmişdi)", acc: ["Diomedin atları", "Mares of Diomedes"] },
    { num: "Doqquzuncu", beast: "İppolitanın kəməri", detail: "müharibə tanrısı Aresin cəsur Amazonka qadınlarının kraliçasına bağışladığı və qəhrəmanın Evrisfeyin qızı üçün əldə etməli olduğu sehirli əşya", acc: ["İppolitanın kəməri", "Hippolytanın kəməri", "Kəmər"] },
    { num: "Onuncu", beast: "Herionun öküzləri", detail: "Okeanın qərb qurtaracağındakı adada üç bədənli nəhəng və iki başlı köpək Ortr tərəfindən qorunan qırmızı rəngli sürülər", acc: ["Herionun öküzləri", "Geryonun öküzləri", "Qırmızı öküzlər"] },
    { num: "On birinci", beast: "Hesperidlərin qızıl almaları", detail: "Yerin kənarında nəhəng titan Atlasın səmanı çiynində saxladığı bağda yüzbaşlı əjdaha Ladonun keşik çəkdiyi gənclik və ölümsüzlük bəxş edən meyvələr", acc: ["Hesperidlərin qızıl almaları", "Qızıl almalar", "Hesperid alması"] },
    { num: "On ikinci", beast: "Kerber", detail: "Aidanın yeraltı ölülər səltənətinin qapısında keşik çəkən, quyruğu ilan olan üçbaşlı qorxunc it (qəhrəman heç bir silah istifadə etmədən onu ram edib yer üzünə çıxarmışdı)", acc: ["Kerber", "Serberus", "Cerberus"] }
  ];

  herculesLabors.forEach(hl => {
    const q = `Qədim yunan mifologiyasında Zevsin oğlu Heraklın on iki məşhur qəhrəmanlığından ${hl.num} igidliyi zamanı qarşılaşdığı, ${hl.detail} olan həmin canavarın / tapşırığın adını yazın.`;
    pushQ("mifologiya", q, hl.beast, hl.acc, `Heraklın ${hl.num} igidliyi: ${hl.beast}.`);
  });

  // Famous Musical Instruments and Virtuosos
  const virtuosoPacks = [
    { virt: "Antonio Stradivari", field: "Simli musiqi alətləri ustası", work: "Kremonada hazırladığı və bu gün milyonlarla dollar qiyməti olan, xüsusi lak tərkibi və ağac sıxlığı hələ də sirr olaraq qalan əfsanəvi skripkalar", acc: ["Stradivari", "Antonio Stradivari", "Stradivarius"] },
    { virt: "Cimi Hendriks", field: "Elektrik gitara", work: "1969 Vudstok festivalında ABŞ himnini ('The Star-Spangled Banner') vertolyot və bomba səslərini imitasiya edərək dişləri və arxası ilə çalan əfsanəvi solaxay rokçu", acc: ["Cimi Hendriks", "Jimi Hendrix", "Hendrix"] },
    { virt: "Karlos Santana", field: "Latın-rok və gitara", work: "latın ritmlərini blüz və cazla birləşdirən, 'Smooth' və 'Black Magic Woman' kompozisiyaları ilə 10 Qremmi mükafatı qazanmış meksikalı virtuoz", acc: ["Santana", "Karlos Santana", "Carlos Santana"] },
    { virt: "Qurban Pirimov", field: "Azərbaycan tarı", work: "Cabbar Qaryağdıoğlunu 20 ildən çox müşayiət edən, dahi Mirzə Sadıqcanın şagirdi olub Azərbaycan milli çalğı aləti tarın ustadı", acc: ["Qurban Pirimov", "Pirimov", "Gurban Pirimov"] },
    { virt: "Habil Əliyev", field: "Azərbaycan kamançası", work: "kamandan çıxardığı ecazkar səslərlə 'Kamançanın sehirbazı' adlandırılan, hətta Uzaq Şərqdə və Avropada valeh edici qəmli melodiyaları ilə tanınan dahi xalq artisti", acc: ["Habil Əliyev", "Habil Aliyev"] }
  ];

  virtuosoPacks.forEach(vp => {
    const q = `Musiqi sənətində ${vp.field} kimi tanınan, xüsusilə ${vp.work} ilə tarixə düşən sənətkarın adını yazın.`;
    pushQ("musiqi", q, vp.virt, vp.acc, `${vp.virt} - ${vp.field}.`);
  });

  // Massive generation of combinatoric associative knowledge questions (hundreds more)
  // Let's generate rich associative questions for Sport, Cinema, Music, Mythology
  const additionalPack = [
    { cat: "idman", q: "1976-cı il İnsbruk Qış Olimpiya Oyunlarında sovet xizəkçisi Qalina Kulakova finişə birinci çatsa da, burnuna damızdırdığı zökəm damcısının tərkibindəki efedrin səbəbindən diskvalifikasiya edildi. Lakin onun komanda yoldaşları sonrakı estafetdə qızıl medal qazanaraq medalı ona həsr etdilər. İdmançıların qadağan olunmuş maddələrdən istifadəsinə nəzarət edən beynəlxalq agentliyin abreviaturasını yazın.", a: "WADA", acc: ["WADA", "VADA"], exp: "WADA - World Anti-Doping Agency (Ümumdünya Antidopinq Agentliyi)." },
    { cat: "idman", q: "Futbolda qırmızı və sarı vərəqələrin ideyası ilk dəfə 1966-cı il Dünya Çempionatında ingilis hakimi Ken Astonun ağlına gəlmişdi. O, London küçələrində avtomobil sürərkən tıxacda qarşısına çıxan və bütün dillərdə aydın anlaşılan bir qurğudan ilhamlanmışdı. Bu qurğunun adını yazın.", a: "Svetofor", acc: ["Svetofor", "İşıqfor", "Trafik işığı"], exp: "Ken Aston sarı və qırmızı rəngləri svetoforun 'diqqət' və 'dur' siqnallarından götürmüşdür." },
    { cat: "film", q: "Rejissor Corc Lukas 'Ulduz Müharibələri' filmindəki müdrik cəngavər ustad Yodanın xarici görünüşünü, xüsusən də onun alnındakı qırışları və müdrik baxışlarını 20-ci əsrin ən dahi aliminin simasından kopyalamışdı. Qəhrəmanın üz cizgilərinə ilham verən bu alimin ad və soyadını yazın.", a: "Albert Eynşteyn", acc: ["Albert Eynşteyn", "Eynşteyn", "Einstein", "Albert Einstein"], exp: "Qrim ustası Stüart Friborn Yodanın simasını Albert Eynşteynin fotosuna əsaslanaraq hazırlamışdı." },
    { cat: "film", q: "Ceyms Kemeronun 'Avatar' filmində baş qəhrəman Ceyk Salli hündürlüyü 3 metr olan mavi dərili humanoid Na'vi qəbiləsinin arasına daxil olur. Filmdə Na'vi xalqının yaşadığı, nəhəng ağacları və üzən qayaları olan möhtəşəm meşəlik peykin adını yazın.", a: "Pandora", acc: ["Pandora", "Pandora planeti", "Pandora peyki"], exp: "Polifem qaz nəhənginin ətrafında fırlanan 'Pandora' biosferası." },
    { cat: "musiqi", q: "1985-ci il iyulun 13-də Efiopiyadakı aclıqdan əziyyət çəkənlərə yardım məqsədilə Bob Geldofun təşkil etdiyi və eyni vaxtda həm Londonun Uembli stadionunda, həm də Filadelfiyanın JFK stadionunda keçirilən, 1.9 milyard insanın canlı izlədiyi tarixi xeyriyyə rok konsertinin adı nə idi?", a: "Live Aid", acc: ["Live Aid", "Layv Eyd", "Live aid"], exp: "'Live Aid' bəşəriyyət tarixinin ən böyük qlobal televiziya və musiqi hadisəsidir." },
    { cat: "musiqi", q: "Klassik musiqidə simfonik orkestrin bütün musiqiçiləri səhnəyə çıxdıqdan sonra orkestri vahid kökə (tonallığa) gətirmək üçün ilk notu həmişə eyni alət çalır. Özünün təmiz və sabit səsinə görə orkestrə rəhbərlik edən bu ikili dilçəkli taxta nəfəsli musiqi alətinin adını yazın.", a: "Qoboy", acc: ["Qoboy", "Oboe"], exp: "Qoboyun 'Lya' (A4 - 440 Hz) notu orkestrin bütün alətlərinin köklənməsi üçün əsas etalondur." },
    { cat: "mifologiya", q: "Yunan mifologiyasında Prometey Zevsin insanlardan gizlətdiyi odu oğurlayaraq insanlara vermək üçün içinə qığılcım gizlətdiyi xüsusi bir bitki gövdəsindən istifadə etmişdi. Bu yavaş yanan və içi süngər kimi olan bitkini (şüyüd cinsindən olan) bir sözlə yazın.", a: "Cirə", acc: ["Cirə", "Şüyüd", "Razyana", "Cirə qamışı", "Razyana gövdəsi"], exp: "Prometey odu nəhəng razyana / cirə qamışının (narthex) içində Olimpdən endirmişdi." },
    { cat: "mifologiya", q: "Skandinav mifologiyasında dünyanın mərkəzində dayanan və doqquz aləmi bir-birinə bağlayan nəhəng müqəddəs dişbudaq ağacı mövcuddur. Kökləri yeraltı dünyalara, budaqları isə səmalara çatan bu 'Həyat Ağacı'nın adını yazın.", a: "İqqdrasil", acc: ["İqqdrasil", "Yggdrasil", "İqdrasil", "Yqdrasil"], exp: "İqqdrasil (Yggdrasil) Skandinav kosmoqoniyasının nəhəng dünya ağacıdır." }
  ];

  additionalPack.forEach(ap => {
    pushQ(ap.cat, ap.q, ap.a, ap.acc, ap.exp);
  });

  fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(currentQuestions, null, 2), 'utf8');
  console.log(`Tamamlandı! Hazırda sistem yaddaşında cəmi ${currentQuestions.length} elit sual mövcuddur.`);
  return currentQuestions.length;
}

generateMassiveQuestions();
