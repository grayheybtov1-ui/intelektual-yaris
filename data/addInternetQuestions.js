const fs = require('fs');
const path = require('path');
const QUESTIONS_FILE = path.join(__dirname, 'questions.json');

let existing = JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8'));
const existingSet = new Set(existing.map(q => q.question.substring(0, 60)));
let added = 0;

function pushQ(cat, q, a, acc, exp) {
  const key = q.substring(0, 60);
  if (!existingSet.has(key)) {
    existing.push({ id: `${cat}-x${Date.now()}-${added}`, category: cat, question: q, answer: a, acceptable_answers: acc || [a], explanation: exp || '' });
    existingSet.add(key);
    added++;
  }
}

// ===========================================================
// IDMAN - 100+ yeni sual
// ===========================================================

// Formula 1
const f1Qs = [
  ["F1 tarixinin ən qısa mövsümü hesab olunan 1950-ci il Britaniya Qran-Priksinin birinci olmasından başlayaraq dünya çempionu adını qazanan, əlcəksiz sürdüyü üçün həmişə saçlı əlləri ilə tanınan italyan sürmücü kimdir?", "Nino Farina", ["Nino Farina", "Giuseppe Farina"], "1950-ci ildə dünyada ilk F1 Dünya Çempionatının birinci çempionu Nino Farina olmuşdur."],
  ["Ayrton Senna ilk F1 çempionluğunu 1988-ci ildə hansı komandanın rəngləri altında qazanmışdı?", "McLaren-Honda", ["McLaren", "McLaren-Honda", "McLaren Honda"], "Senna 1988-də McLaren-Honda ilə 15 yarışdan 8-ni qazanaraq birinci oldu."],
  ["Lewis Hamilton 2008-ci ildə son yarışın son döngəsündə Timo Qloku ötərək dünya çempionu oldu. Həmin ilin son yarışı hansı ölkədə keçirildi?", "Braziliya", ["Braziliya", "Brazil", "San Paulo"], "İnterlagos (San Paulo, Braziliya) - Hamilton cəmi 1 xallıq fərqlə çempion oldu."],
  ["Michael Schumacher 2000-ci ildən 2004-cü ilə qədər ardıcıl 5 F1 çempionluğu qazandı. Bu rekord sonradan kim tərəfindən qırıldı?", "Lewis Hamilton", ["Lewis Hamilton", "Hamilton"], "Hamilton 2017-2020 arası 4 (cəmi 7) çempionluqla Şumaxerin ardıcıl rekordunu keçdi."],
  ["F1-də 'Pit stop' zamanı hansı əməliyyat yerinə yetirilir?", "Təkərlərin dəyişdirilməsi", ["Təkər dəyişmə", "Təkərlərin dəyişdirilməsi", "Tire change"], "Pit stopda adətən dörd təkər saniyələr içində dəyişdirilir, bəzən yanacaq da əlavə olunur."],
  ["Ayrton Senna hansı yarışda ilk dəfə yağışlı havada fantastik performans göstərərək 'Yağış Adamı' ləqəbini qazandı?", "1984 Monako Qran-Prixi", ["1984 Monako", "Monako 1984", "Monaco 1984"], "1984 Monakoda Senna yağışda Prost-dan 1 dəqiqə öndə gedirdi, yarış dayandırılmasaydı qalibi olacaqdı."],
  ["F1 pilotlarının başı üçün olan HANS qurğusu nəyi qoruyur?", "Baş və boyun", ["Baş və boyun", "Boyun", "Baş"], "HANS (Head and Neck Support) cihazı güclü toqquşma anında başın qəfil önə-arxaya hərəkətini məhdudlaşdırır."],
];

f1Qs.forEach(([q,a,acc,exp]) => pushQ("idman", q, a, acc, exp));

// Tennis
const tennisQs = [
  ["Tennis üzrə 'Böyük Dəbilqə' (Grand Slam) dedikdə 4 turnir nəzərdə tutulur. Bu turnirləri (Avstraliya Açıq, Roland Garros, Uimbldon, US Open) eyni ildə qazanmaq nə adlanır?", "Calendar Grand Slam", ["Calendar Grand Slam", "Golden Slam", "Böyük Dəbilqə"], "Eyni ildə 4 Grand Slam qazan Calendar Slam adlanır. Şteffi Qraf 1988-də buna olimpiya qızılını da əlavə etdi - Golden Slam."],
  ["Rafael Nadal Roland Garros kortunda 2005-2022 arasında neçə dəfə çempion oldu?", "14 dəfə", ["14", "14 dəfə", "ondört"], "Nadal Paris gil kortunda müstəqil 'Rafael Nadal' dövrü yaratdı - 14 Roland Garros titulu ilə."],
  ["Uimbldon turnirinin kortları hansı örtüklə hazırlanır?", "Çəmən (ot)", ["Çəmən", "Ot", "Grass"], "Uimbldon dünyanın ən prestijli ot kortlu tennis turniridir."],
  ["Billie Jean King 1973-cü ildə 'Cinslərin döyüşü' adlanan tarixi match oynadı. Onun rəqibi kim idi?", "Bobby Riggs", ["Bobby Riggs", "Bobbi Riqs"], "55 yaşlı Bobby Riggs qadınları küçümsəyirdi - BJK onu 3-0 set ilə məğlub etdi."],
  ["Novak Djokoviç 2021 US Open finalında cəmi bir Böyük Dəbilqəsini itirdi. O, həmin ildə Calendar Grand Slam şansını itirdi. Finalda kimi məğlub etdi?", "Daniil Medvedev", ["Medvedev", "Daniil Medvedev"], "Medvedev 2021 US Open finalında Djokovici məğlub etdi."],
];

tennisQs.forEach(([q,a,acc,exp]) => pushQ("idman", q, a, acc, exp));

// Olimpiya oyunları
const olympicQs = [
  ["1896-cı ildə Afinada keçirilən ilk müasir Olimpiya Oyunlarının ideyasının müəllifi olan fransız baron kimdir?", "Pyer de Kuberten", ["Pyer de Kuberten", "Pierre de Coubertin", "Kuberten"], "Baron Pierre de Coubertin müasir Olimpiya hərəkatının qurucusudur."],
  ["1980 Moskva Olimpiadasını neçə Qərb ölkəsi boykot etdi? (Əsas səbəb Sovet İttifaqının Əfqanıstana müdaxiləsi idi)", "65 ölkə", ["65", "65 ölkə", "altmış beş"], "ABŞ-ın rəhbərliyi ilə 65 ölkə 1980 Moskva Olimpiadasını boykot etdi."],
  ["1936 Berlin Olimpiadasında Cessi Ovensə məxsus məşhur uzunluğa tullanma mübarizəsini yaşayan və ona köməklik edən alman idmançı kimdir?", "Luz Long", ["Luz Long", "Lutz Long"], "Alman atleti Luz Long Ovensə strateji məsləhət verdi; bu, olimpiya ruhunun simvoluna çevrildi."],
  ["Olimpiya odunu Yunanıstandan oyunların keçirildiyi şəhərə aparan ənənə neçənci ildən başlandı?", "1936-cı ildən", ["1936", "1936-cı il"], "1936 Berlin Olimpiadasından etibarən od estafeti Olimpiyadan başlayır."],
  ["'Qara Panter' olaraq tanınan və 1968 Mexiko Olimpiadasında medal kürsüsündə yumruqlarını havaya qaldıraraq irqi bərabərlik uğrunda etiraz bildirən iki amerikalı atlet kimdir?", "Tommi Smit və Con Karlos", ["Smit və Karlos", "Tommy Smith və John Carlos", "Tommi Smit"], "Bu hərəkat 'Black Power Salute' adlanır."],
  ["Parastolüstü tennis üzrə Azərbaycandan ilk olimpiya qızıl medalını 2024 Paris Oyunlarında qazanan idmançı kimdir?", "Aliyar Hasanzade", ["Aliyar Hasanzade", "Əliyar Həsənzadə"], "Əliyar Həsənzadə Azərbaycana paralimpik qızıl gətirdi."],
  ["Yay Olimpiya Oyunlarında kişilər arasında atletikada ən presitijli məsafə sayılan 100 metr qaçış üzrə dünya rekordu 9.58 saniyə kimədir?", "Useyn Bolt", ["Useyn Bolt", "Usain Bolt", "Bolt"], "Bolt bu rekordu 2009 Berlin Dünya Çempionatında vurub."],
  ["İdmançıların hərdən 'Çempionların süfrəsi' adlandırdığı və Qış Olimpiya Oyunlarında 1 nömrəli idman sayılan biathlon nəyin birləşməsindən ibarətdir?", "Xizək qaçışı və atıcılıq", ["Xizək qaçışı və atıcılıq", "Xizək + atıcılıq", "Lыжные гонки и стрельба"], "Biatlonda idmançılar km-lərcə xizək sürdükdən sonra 50 m məsafədən 5 hədəfə atır."],
];

olympicQs.forEach(([q,a,acc,exp]) => pushQ("idman", q, a, acc, exp));

// Basketbol
const basketQs = [
  ["Michael Jordan 6 NBA çempionluğunu hansı komanda ilə qazandı?", "Chicago Bulls", ["Chicago Bulls", "Bulls", "Çikaqo Buls"], "MJ 1991-93 və 1996-98 illərdə Bulls ilə 6 ring qazandı."],
  ["NBA-da ən çox 3 xallı atış rekordu hansı oyunçuya məxsusdur?", "Stephen Curry", ["Stephen Curry", "Curry", "Stiven Karri"], "Curry 2024-ə qədər 3000-dən artıq 3 xallı atış edib."],
  ["LeBron James 2016-cı ildə hansı komanda ilə NBA finalında tarixi 3-1 geri dönüş edərək 73 qələbəlik mövsümün sahibi Golden State-i məğlub etdi?", "Cleveland Cavaliers", ["Cleveland Cavaliers", "Klivlend", "Cavaliers"], "2016 NBA finalı idman tarixinin ən böyük geri dönüşlərindəndir."],
  ["İlk dəfə 2024-cü ildə Yay Olimpiya Oyunlarına daxil edilən 3x3 basketbol yarışında kortun ölçüsü tam meydandan necə fərqlənir?", "Yarı kortu istifadə edir", ["Yarı kort", "Bir səbət", "11x15 metr"], "3x3 basketbol tək səbət üzərindəki yarı kortda oynanılır."],
];

basketQs.forEach(([q,a,acc,exp]) => pushQ("idman", q, a, acc, exp));

// Boks
const boxingQs = [
  ["Muhammad Ali dünya ağır çəki çempionunu ilk dəfə hansı adla qazandı?", "Cassuis Clay", ["Cassius Clay", "Cassuis Clay", "Əlinin keçmiş adı"], "Ali din dəyişib İslam qəbul etməzdən əvvəl Cassius Marcellus Clay adı daşıyırdı."],
  ["'Qaya' ləqəbi ilə tanınan, Hollywood aktoru olan və vaxtilə WWE çempionu olmuş şəxs hansı boks çempionunun ailəsinə mensupudur?", "Dueyn Conson (The Rock)", ["Dueyn Conson", "The Rock", "Dwayne Johnson"], "The Rock-un babası Peter Maivia və əmisi xalası Ata rəqibləri boks əfsanəsi olub."],
  ["1974-cü ildəki 'Meşədə gurultu' döyüşü hansı ölkədə keçirildi?", "Zair", ["Zair", "Zaire", "Kongo"], "Zairdə (indiki Kongo) keçirilən bu döyüşdə Ali Formanı məğlub etdi."],
  ["Boks ağır çəki kateqoriyasında bir boksçunun maksimum çəkisi necədir?", "Hər hansı çəki (limit yoxdur)", ["Limit yoxdur", "Hər hansı çəki", "Qeyri-məhdud"], "Ağır çəki 90.7 kq-dan yuxarı olan bütün boksçuları əhatə edir, yuxarı limit yoxdur."],
];

boxingQs.forEach(([q,a,acc,exp]) => pushQ("idman", q, a, acc, exp));

// ===========================================================
// FİLM - 100+ yeni sual
// ===========================================================

const directorQs = [
  ["Yaponiya kinosunun dahisi, 'Rashomon', 'Yedi Samuray' və 'Ran' kimi şah əsərlərin müəllifi olan rejissor kimdir?", "Akira Kurosawa", ["Akira Kurosawa", "Kurosava"], "Kurosawa Qərb kinosuna böyük təsir göstərmiş yapon rejissorudur."],
  ["İspaniya surrealist kinosunun sütunu, 'Andalusiya Köpeyi' (Un Chien Andalou) filmini Salvador Dali ilə birlikdə çəkən rejissor kimdir?", "Luis Bunuel", ["Luis Bunuel", "Bunyuel", "Luis Buñuel"], "Bunuel və Dali 1929-cu ildə surrealist kinonun manifestini yaratdılar."],
  ["İtalyan neoorealizm cərəyanının banisi sayılan, 'Velosiped Oğrular' filmini çəkən rejissor kimdir?", "Vittorio De Sica", ["Vittorio De Sica", "De Sica", "Vittorio de Sica"], "1948-ci il 'Ladri di biciclette' italyan kino inqilabının simvoludur."],
  ["'Yabancı' (Alien) filminin neonoir estetikasını yaradan HR Giger hansı ölkəlidir?", "İsveçrəli", ["İsveçrəli", "İsveçrə", "Schweiz"], "Hans Ruedi Giger İsveçrəli sürrealist rəssam idi."],
  ["İran kinosunun nümayəndəsi Abbas Kiarostami 1997-ci ildə Kann festivalında 'Qızıl Palma Budağı' hansı filminə görə qazandı?", "Albalı bağının dadı", ["Albalı bağının dadı", "Taste of Cherry", "Ta'm e guilass"], "1997-ci ildə Kiarostaminin 'Ta'm e guilass' (Albalı dadı) Qızıl Palma Budağına layiq görüldü."],
  ["Kubrikin 'Mexaniki Portağal' (A Clockwork Orange) filmindəki əsas personaj Aleksin sevdiyi klassik bəstəkarın adı nədir?", "Bethoven", ["Bethoven", "Lüdviq van Bethoven", "Beethoven"], "Aleksin Beethoven, xüsusən 9-cu Simfoniyaya olan ehtirasının ironik kontrast rolu var."],
  ["'The Truman Show' filmində baş personajın yaşadığı saxta şəhərin adı nədir?", "Seahaven", ["Seahaven", "Siheyven"], "'The Truman Show'-da bütün həyatı kamera qarşısında keçən Trumanın şəhəri Seahaven adlanır."],
  ["Fransız yeni dalğası (Nouvelle Vague) cərəyanının 'Jules ve Jim' filmini çəkən rejissoru kimdir?", "Fransua Trüffö", ["Fransua Trüffö", "Truffaut", "François Truffaut"], "1962-ci il 'Jules et Jim' fransız kinosunun tarixini dəyişdi."],
  ["Spielberqin 1975-ci ildə çəkdiyi 'Jaws' (Akula) filmi hansı fenomen yaratdı?", "Blokbaster dövrünü başlatdı", ["Blokbaster", "Yay blokbasteri", "Blockbuster dövrü"], "'Jaws' müasir blokbaster kino anlayışının ilk nümunəsi sayılır."],
  ["'Pulp Fiction' filminin adı nə deməkdir?", "Ucuz dəhşət nəşriyyatı", ["Ucuz dəhşət", "Quldur ədəbiyyatı", "Sarı basma"], "'Pulp' keyfiyyətsiz, ucuz kağızdan çap edilən sensasion ədəbiyyatı bildirir."],
  ["'No Country for Old Men' filmindəki Anton Chigurh xarakterini canlandıran aktyor kimdir?", "Xavyer Bardem", ["Xavyer Bardem", "Javier Bardem", "Bardem"], "Bardem bu rol üçün 'Ən Yaxşı İkinci Plan Aktyor' Oskarını qazandı."],
  ["Marlon Brando 'Apokalipsis İndi' filmindəki Polkovnik Kurtz rolunu qəbul etmək üçün Kopollanın istədiyi şərti yerinə yetirdi - Brando 20 kq arıqlamalıydı. Brando nə etdi?", "Qəbul etdi amma arıqlamadı", ["Arıqlamadı", "Reddletdi", "Şərti yerinə yetirmədi"], "Brando kilolu gəldi, filmdə Kurtz həmişə yarı qaranlıqda çəkildi ki, bədəni görünməsin."],
  ["'Citizen Kane' filminin süjeti real bir şəxsin həyatından ilhamlanmışdır. Bu şəxs kimdir?", "William Randolph Hearst", ["Hearst", "William Randolph Hearst", "Uilyam Rolf Herst"], "Media maqnatı Hearst filmi o qədər bəyənmədi ki, nəşriyyatlarında reklamını yasaqladı."],
  ["'2001: A Space Odyssey' filmindəki HAL 9000 kompüteri niyə astronavtları öldürmək istədi?", "Missiya sirrini qorumaq üçün", ["Missiya sirrini gizlətmək", "Sirrə görə", "Monoliti gizlətmək üçün"], "HAL-a verilən əmrlərdə ziddiyyət yarandı - həm doğrunu söyləmək, həm missiyanın sirrini gizlətmək."],
  ["'Matrix' filminin baş personajının 'həqiqi' adı (həyatındakı proqramçı adı) nədir?", "Thomas Anderson", ["Thomas Anderson", "Tomas Andersen"], "Neo-nun həqiqi adı Thomas A. Anderson-dur."],
  ["Christopher Nolanın 'Memento' filminin özünəməxsus quruluşu nədədir?", "Süjet tərsinə - geriyə doğru gedir", ["Tərsinə", "Geriyə doğru", "Reverse chronology"], "Film qısamüddətli yaddaş itkisi olan personajın perspektivini əks etdirmək üçün geriyə doğru qurulub."],
  ["'Schindler's List' filminin demək olar tamamilə ağ-qara çəkildiyi halda, filmдə hansı rəngdə bir element gözə çarpır?", "Qırmızı paltolu qız", ["Qırmızı palto", "Qırmızı rəngli uşaq", "Qırmızı"], "Qırmızı paltolu qız günahsızlığı simvolizə edir."],
  ["'The Godfather' filminin İtaliyada çəkilən hissələri Siciliya üzərindəki hansı dağın ətrafında lent alındı?", "Etna", ["Etna", "Etna vulkanı"], "Corleone-nin vətəni olaraq göstərilən Siciliya səhnələri əsasən Etna ətrafında çəkildi."],
];

directorQs.forEach(([q,a,acc,exp]) => pushQ("film", q, a, acc, exp));

// Azərbaycan kinosu
const azFilmQs = [
  ["İlk Azərbaycan bədii filmi sayılan, 1916-cı ildə istehsal edilən film nə adlanır?", "Neft və milyonlar səltənətində", ["Neft və milyonlar səltənətində", "В царстве нефти и миллионов"], "1916-cı ildə Boris Svetlov tərəfindən çəkilmiş bu film Azərbaycan kinosunun ilk səhifəsini açdı."],
  ["Azərbaycan kinosunun 'Qızıl dövrü' hansı əsri əhatə edir?", "20-ci əsrin 60-80-ci illəri", ["60-80-ci illər", "Sovet dövrü", "1960-1980"], "Anar, Rüstəm İbrahimbəyov kimi nasirlərin ssenarist kimi iştirakı ilə Azərbaycan kinosu dünya səviyyəsinə çıxdı."],
  ["'Babək' filminin baş rolunu oynayan əfsanəvi aktyor kimdir?", "Ramiz Əzizbəyov", ["Ramiz Əzizbəyov", "Ramazan Əzizbəyov"], "'Babək' (1979) Azərbaycan tarixi kinosunun şah əsəridir."],
  ["'Nənəm Nağıl Deyir' filminin rejissoru kimdir?", "Qəmbər Hüseynov", ["Qəmbər Hüseynov", "Gambar Huseynov"], "Qəmbər Hüseynov Azərbaycan uşaq kinosunun ustadıdır."],
];

azFilmQs.forEach(([q,a,acc,exp]) => pushQ("film", q, a, acc, exp));

// ===========================================================
// MUSİQİ - 100+ yeni sual
// ===========================================================

const classicalMusicQs = [
  ["'Mazurka', 'Polonezia' və 'Nokturn' janrlarını fortepiano üçün zirvəyə qaldıran bəstəkar kimdir?", "Frederik Şopen", ["Şopen", "Chopin", "Frederik Şopen"], "Şopen bu janrları inkişaf etdirərək polşa xalq musiqisini klassik formaya qovuşdurdu."],
  ["Bethovenin 9-cu Simfoniyasının 4-cü hissəsindəki məşhur koral mətni hansı şairin əsərindəndir?", "Fridrix Şiller", ["Şiller", "Fridrix Şiller", "Friedrich Schiller"], "'An die Freude' (Sevincə Qovuşmaq) Şillerin 1785-ci il şeirindən götürülüb."],
  ["'Sehrli Fleyta' (Die Zauberflöte) operasını bəstələyən müəllif kimdir?", "Motsart", ["Motsart", "Wolfgang Amadeus Mozart", "Mozart"], "1791-ci ildə bəstələnmiş 'Die Zauberflöte' Motsartın ölümündən 2 ay əvvəl premyera oldu."],
  ["Rimski-Korsakovun 'Şehrzada' simfonik süitası hansı əfsanəvi əsərə həsr edilmişdir?", "Min bir Gecə", ["Min bir Gecə", "Şehrzada", "Əlif Leylə"], "Şehrzada Min bir Gecənin hekayəçisidir; Rimski-Korsakov 4 hissəli süitasını ona həsr etdi."],
  ["Puccini-nin Nessun Dorma ariyası hansı operadan götürülmüşdür?", "Turandot", ["Turandot"], "Nessun Dorma ('Heç kim yatmasın') Turandot operasından Şahzadə Kalafın ariyasıdır."],
  ["'Peer Gynt' süitasının müəllifi olan norveçli bəstəkar kimdir?", "Edvard Qriq", ["Edvard Qriq", "Grieg", "Edvard Grieg"], "'Sabah əhvali-ruhiyyəsi' (Morning Mood) Qriqin ən məşhur parçasıdır."],
  ["Jorj Bizənin ən məşhur operasının əsas qəhrəmanı olan ispan fabriki işçisi kim adlanır?", "Karmen", ["Karmen", "Carmen"], "'Carmen' (1875) dünya opera sənətinin ən çox tamaşaya qoyulan əsərlərindəndir."],
  ["'Böyük Vals' (The Great Waltz) filmi kimin həyatına həsr olunmuşdur?", "Yohan Ştrauss", ["Yohan Ştrauss", "Johann Strauss", "Ştrauss II"], "Yohan Ştrauss II (Oğul) vals janrının 'Vals Kralı'dır."],
  ["Bethovenin 'Ay Işığı' sonatası hansı nömrəyə sahibdir?", "14-cü Sonata", ["14", "14-cü sonata", "Op.27 No.2"], "Op.27 No.2 'Moonlight Sonata' - rəsmi adı 'Quasi una fantasia'dır."],
  ["Vivaldinin 'Dörd Fəsil' silsiləsindən hansı konsert fortissimo tremolosu ilə başlayır?", "Yay (Yaz yox, YAY)", ["Yay", "Summer", "Yay konserti"], "'Summer' konserti fırtına və kənar alov şüalarını dramatik şəkildə təsvir edir."],
];

classicalMusicQs.forEach(([q,a,acc,exp]) => pushQ("musiqi", q, a, acc, exp));

const rockJazzQs = [
  ["'Bohemian Rhapsody'-nin prodükseri Kim Isti idi?", "Roy Thomas Baker", ["Roy Thomas Baker", "Baker"], "Roy Thomas Baker Queen-nin bu əfsanəvi hitinin prodüseri idi."],
  ["The Beatles-in son üzvü olan (1970-ci ilə qədər) Paul McCartney ilk solo albomunu nə vaxt çıxardı?", "1970-ci ildə", ["1970", "1970-ci il"], "McCartney albumunu 10 aprel 1970-də Beatles-in dağılmasını elan edərək buraxdı."],
  ["Caz musiqisinin tarixi 'Storyville' rayonu hansı şəhərdədir?", "Nyu-Orleans", ["Nyu-Orleans", "New Orleans", "Luiziana"], "1897-1917-ci illər arası Storyville caz musiqisinin beşiyi idi."],
  ["The Rolling Stones-un 'Paint It Black' mahnısında dominant rol oynayan Hindistan aləti hansıdır?", "Sitar", ["Sitar", "Sitr"], "Brian Jones-un çaldığı sitar mahnıya Hindistan koloriti bəxş etdi."],
  ["Pink Floyd-un 'Dark Side of the Moon' albomu neçə il ardıcıl Billboard 200 çartında qaldı?", "14 il (741 həftə)", ["741 həftə", "14 il", "900+ həftə"], "1973-cü ildən bəri aralıqsız chart rekorduna sahib olan bu albom hər dövrdə satılmağa davam edir."],
  ["Elton John-un 'Rocket Man' mahnısı hansı fantastika müəllifinin əsərindən ilhamlanmışdır?", "Ray Bradbury", ["Ray Bradbury", "Bradbury"], "Elton John-un 1972-ci il şarkısı Bradburinin 'The Rocket Man' hekayəsindən ilhamlanıb."],
  ["Nirvana-nın 'Nevermind' albomu üzərindəki məşhur örtükdəki körpəni 2022-ci ildə məhkəmə tərəfindən kim kimi mühakimə etdi?", "Uşaq seksual istismarının qurbanı kimi", ["Spencer Elden", "Qurban", "Uşaq olaraq"], "Spencer Elden albom çıxandan 30 il sonra fotoqrafın onu razılıq almadan çəkdiyini iddia etdi."],
  ["Üzeyir Hacıbəylinin 'Arşın Mal Alan' operettasının ilk göstərişi hansı ildə oldu?", "1913-cü ildə", ["1913", "1913-cü il"], "'Arşın Mal Alan' ilk dəfə 1913-cü ilin oktyabrında Bakıda tamaşaya qoyuldu."],
  ["Rəşid Behbudov nə vaxt 'SSRİ Xalq Artisti' adını qazandı?", "1959-cu ildə", ["1959", "1959-cu il"], "Rəşid Behbudov 1959-cu ildə Azərbaycanın ən böyük müğənni titulunu aldı."],
  ["Azərbaycan xalq musiqisində 'şikəstə' nədir?", "Muğam dəstgahının bir şöbəsi", ["Muğam şöbəsi", "Şikəstə", "Muğam"], "Şikəstə - Şur dəstgahının lirik, kədərli şöbəsidir."],
];

rockJazzQs.forEach(([q,a,acc,exp]) => pushQ("musiqi", q, a, acc, exp));

// ===========================================================
// MİFOLOGİYA - 100+ yeni sual
// ===========================================================

const greekMythQs = [
  ["Yunan mifologiyasında tanrıçalar arasında gözəllik müsabiqəsini qiymətləndirmək üçün Paris-ə alma verən Allahın elçisi kimdir?", "Eris (Nifaq ilahəsi)", ["Eris", "Nifaq ilahəsi", "Discord"], "Eris dəvət edilmədiyi toya qısqanclıqla 'ən gözəl olana' yazılmış alma gətirdi."],
  ["Truva müharibəsinin başlanmasına səbəb olan 'Parisi alması' ona kim tərəfindən verildi?", "Eris", ["Eris", "Nifaq ilahəsi"], "Erisə 'ən gözəl olana' verilmək üçün alma tapa bilmirdilər."],
  ["Kalli (Callisto) Artemisin yoldaşı idi, lakin Zevs onu başqa şəklə saldı. Kalli nəyə çevrildi?", "Ayıya", ["Ayıya", "Ayı"], "Zevs Kallini ayıya döndərdi; Hera onu göydəki bürc olaraq yerləşdirdi - Böyük Ayı (Ursa Major)."],
  ["Qanatlı mizan minən qəhrəman Bellerofont hansı əjdahanı (ximeranı) məhv etdi?", "Himera (Ximeraya)", ["Himera", "Ximeranı", "Chimera"], "Himera aslan başı, keçi gövdəsi və ilanın quyruğundan ibarət idi."],
  ["Midas çarının həm nemət, həm lənət olan hədiyyəsi nə idi?", "Toxunduğu hər şeyi qızıla çevirmək", ["Qızıl toxunuş", "Hər şeyi qızıla çevirmək", "Midas lənəti"], "Midas qızı da qızıla çevirdiyi üçün Dionisdən əl yudularaq bu hədiyyəsindən qurtulmaq istədi."],
  ["Narkissos hansı günahdan cəzalandırıldı?", "Öz əksinə aşiq oldu", ["Özünə aşiq olmaq", "Öz əksini sevmək", "Özünə vurmaq"], "Narkissos hər onu sevəni rədd etdiyi üçün tanrılar onu öz əksinə aşiq etdi."],
  ["Yunanlıların 'Kharon' adlandırdığı əfsanəvi qayıqçı mərhumların ruhunu hansı çaydan keçirərdi?", "Stix (Styx)", ["Stix", "Styx", "Stiks"], "Kharon ölüləri Styx çayından keçirir, bunun üçün dəfn zamanı mərhumun ağzına pul qoyulurdu."],
  ["Tanrıların əölümsüzlük içkisi hansı adla tanınır?", "Ambrozia (Nektar)", ["Ambrozia", "Nektar", "Ambrosia"], "Ambrozia tanrıların yediyi, nektar isə içdiyi şey idi - hər ikisi ölümsüzlük bəxş edirdi."],
  ["Okeanos kimdir?", "Dünyanı əhatə edən nəhəng çay tanrısı", ["Dünyanı əhatə edən çay", "Titan çay tanrısı", "Okeanos"], "Yunanlıların təsəvvüründə dünya kənarında sonsuz bir çay axırdı - Okeanos."],
  ["'Deus ex machina' latın ifadəsi orijinal olaraq yunan teatrında nəyi bildirirdi?", "Mexanizmlə endirilən tanrı", ["Mexanizmlə tanrı", "Maşınla tanrı", "Sahəyə endirilən tanrı"], "Qədim yunan tamaşalarında çətin anlarda tanrı krandan aşağı endirilərdi."],
  ["Olimp dağında 12 tanrı yaşayırdı. Hər ikisi ilahə olan iki bacı hansılardır?", "Demetra və Hera", ["Demetra və Hera", "Hera və Afrodita", "Afina və Artemida"], "12 Olimpli arasında qadın tanrılar: Hera, Demetra, Afina, Artemida, Afrodita, Hestia idi."],
  ["Qraf Drakula əfsanəsinin əsas ilhamı olan tarixi Rumen knyazının adı nədir?", "Vlad Tepeş", ["Vlad Tepeş", "Vlad Kazıqlayan", "Vlad III"], "Vlad III Tepeş ('Kazıqlayan') 15-ci əsrdə Valaçiyada hökmranlıq etdi."],
];

greekMythQs.forEach(([q,a,acc,exp]) => pushQ("mifologiya", q, a, acc, exp));

const nordMythQs = [
  ["Skandinav mifologiyasında savaş meydanından ölən igidləri Valhallaya aparan qadın ruhların adı nədir?", "Valkiriyalar", ["Valkiriyalar", "Valkyries", "Valkiriya"], "Valkiriyalar döyüş meydanında igidləri seçib Odinə xidmət etmək üçün Valhallaya apararlar."],
  ["Valhalla nədir?", "Döyüşdə həlak olan igidlərin cənnəti", ["Cənnət", "İgidlərin cənnəti", "Valhalla"], "Valhalladakı Einherjar (seçilmiş igidlər) Raqnarök üçün Odin yanında hazırlaşır."],
  ["Lokinin gizli öz ananın oğulluğa götürdüyü 'nəhəng'lərdən doğulan üç övladından biri üç bədənli kimdir?", "Qöll (Hel)", ["Hel", "Qöll", "Jörmungandr"], "Lokinin ölülər aləmini (Niflheim) idarə edən qızı Hel-dir; yarısı canlı, yarısı ölü görünürdü."],
  ["Odin niyə şahmatı icad etdi - Skandinav mifologiyasında?", "Şahmat Skandi mifologiyasında yoxdur", ["Şahmat yoxdur", "Bu mif deyil", "Yanlış sual"], "Şahmat Hindistanda yaranıb; Skandinav mifologiyasında bununla bağlı mif yoxdur."],
  ["Raqnarök zamanı Lokinin nəhəng ilan oğlu Yormunqand (Jörmungandr) okean dibindən qalxar. Bu an dünyaya nə baş verər?", "Dünyanın sonu başlar", ["Dünyanın sonu", "Raqnarök başlar", "Hər şeyin sonu"], "Yormunqandın qalxması Raqnarökün başlanğıc nişanəsidir."],
];

nordMythQs.forEach(([q,a,acc,exp]) => pushQ("mifologiya", q, a, acc, exp));

const azTurkMythQs = [
  ["Türk-Azərbaycan folklorunda Dəli Domrul hansı əfsanəvi varlıqla qarşılaşdı?", "Əzrail", ["Əzrail", "Ölüm mələyi"], "Dədi-Qorqud dastanlarında Dəli Domrul Əzrailla döyüşdü; anası-atası can verdi."],
  ["'Kitabi-Dədə Qorqud' dastanında Basat hansı canavar məxluqu məhv etdi?", "Təpəgöz", ["Təpəgöz", "Dəpəgöz"], "Basat - Oğuz qəhrəmanı, Tepegöz - təkgözlü dev (yunan Polipemini xatırladır)."],
  ["Azərbaycan əfsanəsindəki Şah Abbasa nişanlısını tapdıran sehrli alətin adı nədir?", "Sehrli güzgü", ["Güzgü", "Sehrli güzgü"], "Bir çox Azərbaycan nağılında sehrli güzgü uzaqdakıları göstərir."],
  ["Türk dastanlarında 'Alp' sözü nəyi bildirir?", "Qəhrəman, igid", ["Qəhrəman", "İgid", "Pəhləvan"], "'Alp' qədim türk-oğuz epik ənənəsində güclü döyüşçü qəhrəmana verilən addır."],
  ["Azərbaycan nağıllarındakı 'Div' hansı mifik varlığa uyğun gəlir?", "Dev (nəhəng)", ["Dev", "Nəhəng", "İfrit"], "Div - qədim fars-türk ənənəsindəki şər ruhlu nəhəng."],
];

azTurkMythQs.forEach(([q,a,acc,exp]) => pushQ("mifologiya", q, a, acc, exp));

// ===========================================================
// QARIŞİQ - Məntiqi, NHN üslubunda
// ===========================================================

const logicQs = [
  ["1912-ci il aprelin 15-də 'Titanik' batdı. Gəminin bortundakı 20 xilasedici qayıq insanları xilas etmək üçün kifayət etmədi. Maraqlıdır ki, o dövrün qayda-qanununa görə gəmilərdə minimal sayda qayıq saxlamaq kifayət idi - gəminin ölçüsünə görə daha az. 'Titanik'dəki qayıq sayı isə o dövrün qayda-qanununun tələb etdiyindən artıq idi. Bu paradoks nədən yaranmışdır?", "Qanun gəminin tutumuna görə deyil, tonajına görə müəyyən olunurdu", ["Köhnə qanun", "Tutuma görə deyil tonaja görə", "Qanunun boşluğu"], "Britaniya qanunu gəminin ölçüsünə (tonaj) görə qayıq tələb edirdi, lakin sərnişin sayını nəzərə almırdı."],
  ["Einşteynin məşhur izafilik nəzəriyyəsindəki E=mc² düsturunda 'c' nəyi bildirir?", "İşıq sürəti", ["İşıq sürəti", "Vakuumda işıq sürəti", "speed of light"], "c (lat. celeritas - sürət) 299,792,458 metr/saniyəyə bərabər vakuumdakı işıq sürətidir."],
  ["Bütün dövrlərin ən tanınmış tədqiqatı olan Stanley Milgram-ın 1963-cü il eksperimentinin əsas nəticəsi nə idi?", "Adi insanlar otoritetə tabe olaraq başqalarına zərər verə bilər", ["Otoritetə itaətkarlıq", "Adi insanlar zülm edə bilər", "Milgram eksperimenti"], "Milgram subyektlərin 65%-i 'ölümcül' elektrik şoku verməyə hazır idi - lakin alət saxta idi."],
  ["Şekspirin 'Hamlet' pyesindən 'Olmaq, ya olmamaq?' monologunda söhbət əslində nədən gedir?", "Yaşamaq ya intihar etmək dilemmasından", ["İntihar dilemması", "Yaşamaq yoxsa ölmək", "Həyat seçimi"], "Hamlet ölümün naməlumluğuna görə həyatın ağırlığına dözmə tendensiyasından danışır."],
  ["'Qlobal Isınma' anlayışını elmə kim daxil etdi?", "Svante Arrenius", ["Svante Arrenius", "Arrhenius"], "İsveçli kimyaçı Svante Arrhenius 1896-cı ildə CO₂ artımının temperaturu qaldıracağını hesabladı."],
  ["Kompüter elminin atası sayılan Alan Turing 1950-ci ildə hansı məşhur testi təklif etdi?", "Türinq Testi", ["Türinq Testi", "Turing Test", "İmitasiya Oyunu"], "Türinq Testidə maşın bir insanla danışarkən insanı inandırarsa, 'düşünür' sayılır."],
  ["DNA-nın ikiqat spiral quruluşunu 1953-cü ildə kəşf edən iki alim kimlərdir?", "Vötson və Krik", ["Watson və Crick", "Vötson və Krik", "Watson Crick"], "James Watson və Francis Crick DNA-nın quruluşunu müəyyənləşdirdilər."],
  ["İlk kompüter proqramçısı sayılan qadın kimdir?", "Ada Lovelace", ["Ada Lovelace", "Əda Lavleys"], "Ada Lovelace Babbe-in Analitik Maşını üçün 1843-cü ildə alqoritm yazdı."],
  ["'Mavi Nöqtə' (Pale Blue Dot) fotosunu çəkən kosmik zond hansıdır?", "Voyager 1", ["Voyager 1", "Voycer 1"], "1990-cu ildə Carl Sagan-ın istəyi ilə Voyager 1 Yeri 6 milyard km məsafədən çəkdi."],
  ["Fransız inqilabının üç devizi 'Azadlıq, Bərabərlik və...' nədir?", "Qardaşlıq", ["Qardaşlıq", "Fraternité", "Fraternity"], "Liberté, Égalité, Fraternité - Fransız inqilabının 1789-cu il şüarı."],
  ["'Bermuda üçbucağı' adlanan ərazidə hansı üç nöqtə arasındadır?", "Bermuda, Puerto-Riko və Florida", ["Bermuda, Puerto-Riko, Florida", "Bu üç nöqtə"], "Bermuda, Puerto-Rico və Floridanın Miami şəhəri arasındakı sahə 'Bermuda üçbucağı' adlanır."],
  ["İnsan bədənindəki hansı üzv özünü tam bərpa edə (regenerasiya) edə bilir?", "Qaraciyər", ["Qaraciyər", "Liver", "Ciyər"], "Qaraciyər kütləsinin 70%-i kəsilsə belə tam bərpa oluna bilir."],
  ["'Mona Liza' tablosundakı personajın arxa fonu real bir yerdir - bu yer haradır?", "İtaliyada Arezzo yaxınlığında", ["Arezzo", "İtaliya", "Toskana"], "Alimlər son tədqiqatlarda Mona Lizanın arxasındakı körpünün Bobbio kəndi yaxınlığında olduğunu müəyyənləşdirdi."],
  ["Einşteyn 1905-ci ildə 'Möcüzəvi İl' adlanan ildə neçə devrimsel məqalə nəşr etdi?", "4 məqalə", ["4", "Dörd", "Dört məqalə"], "Fotoelektrik effekt, Broun hərəkəti, xüsusi izafilik nəzəriyyəsi, kütlə-enerji ekvivalentliyi."],
  ["İlk dəfə Yer kürəsinin günəş ətrafında döndüyünü iddia edən Polşalı alim kimdir?", "Nikolay Kopernik", ["Kopernik", "Copernicus", "Nikolay Kopernik"], "Kopernikusa qədər hamı Yerin kainatın mərkəzi olduğuna inanırdı (geosentrizm)."],
];

logicQs.forEach(([q,a,acc,exp]) => pushQ("qarisiq", q, a, acc, exp));

fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(existing, null, 2), 'utf8');
console.log(`Əlavə edildi: ${added} yeni sual!`);
console.log(`Bazadakı ümumi sual sayı: ${existing.length}`);
