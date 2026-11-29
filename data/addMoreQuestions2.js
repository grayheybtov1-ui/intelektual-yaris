const fs = require('fs');
const path = require('path');
const QUESTIONS_FILE = path.join(__dirname, 'questions.json');
let existing = JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8'));
const existingSet = new Set(existing.map(q => q.question.substring(0, 60)));
let added = 0;

function pushQ(cat, q, a, acc, exp) {
  const key = q.substring(0, 60);
  if (!existingSet.has(key)) {
    existing.push({ id: `${cat}-p2-${added}`, category: cat, question: q, answer: a, acceptable_answers: acc || [a], explanation: exp || '' });
    existingSet.add(key);
    added++;
  }
}

// ===========================================================
// IDMAN - daha çox sual
// ===========================================================

// Voleybol, üzgüçülük, atletika, güləş
const extraSportsQs = [
  // Voleybol
  ["Voleybol oyununda topa üç toxunuşdan sonra onun keçirilmədikdə verilən cəza nə adlanır?", "Dördüncü toxunuş - xəta", ["Dörd toxunuş xətası", "Dördüncü toxunuş"], "Hər komanda topa eyni anda ən çox üç dəfə toxuna bilər."],
  ["1996 Atlantada keçirilən Olimpiya Oyunlarında Braziliya - Niderland qadın voleybol finalında Braziliya hansı hesabla qalib gəldi?", "3-2", ["3-2", "Braziliya qazandı"], "Braziliya o oyunlarda qızıl medal qazandı."],
  // Üzgüçülük
  ["Maykl Felpsə aid olan 100 metr kəpənək üsulu (butterfly) dünya rekordunu indiyə qədər kim qırmışdır?", "Caeleb Dressel", ["Caeleb Dressel", "Dressel"], "Caeleb Dressel 2021 Tokioda 49.45 saniyə ilə rekordu yenilədi."],
  ["Üzgüçülükdə 'medley' üsulu hansı dörd üslubun ardıcıl icrasından ibarətdir?", "Kəpənək, kürək, döş, azad", ["Kəpənək kürək döş azad", "Butterfly backstroke breaststroke freestyle"], "Fərdi medleydə məsafə bu dörd üslubda bölünür."],
  // Atletika
  ["Qadınlar arasında 100 metr qaçış dünya rekordu hansı atletə məxsusdur?", "Florenss Qriffit-Coyner (FloJo)", ["FloJo", "Florenss Qriffit-Coyner", "Florence Griffith-Joyner"], "FloJo 1988-ci ildə 10.49 saniyəlik rekord vurdu."],
  ["Maraton məsafəsi niyə məhz 42.195 km-dir?", "1908 London Olimpiadasında saray pəncərəsindən finişə olan məsafəyə görə", ["London 1908", "Saraydan finiş", "Tarixi qərar"], "1908-ci ildə kraliça ailənin pəncərəsindən başlanması üçün məsafə bu rəqəmə düşdü."],
  // Güləş / döyüş
  ["Əlibəy Əliyev hansı güləş növündə 2000-ci ildə Sydney Olimpiadasında gümüş medal qazandı?", "Yunangrekko güləşi", ["Yunangrekko", "Greco-Roman", "Yunan-Rum güləşi"], "Əlibəy Əliyev 2000 Sidney Olimpiadası Yunan-Rum güləşi gümüş medalistdir."],
  ["Tekvondoda rəqibə döyüş zamanı qaçmağa məcbur etmək üçün verilən ilk xəbərdarlıq nə adlanır?", "Qırmızı kart (Gam-Jeon)", ["Gam-Jeon", "Qırmızı kart", "Xəbərdarlıq"], "Gam-jeon - tekvondoda inzibati cəza, rəqibə xal əlavə edir."],
  // Su topu
  ["Su topunun bir yarı dövründə hər bir meydançada neçə oyunçu olur?", "7 (1 qapıçı + 6)", ["7", "Yeddi", "6+1"], "Hər komandadan 7 oyunçu: 1 qapıçı + 6 sahə oyunçusu."],
  // Nişangirlik
  ["2024 Paris Olimpiadasında 10m hava tüfəngi yarışında medal kürsüsünə çıxmış Türkiyəli idmançı kimdir?", "Şərif Şanlı (Shahrivan Hamidov deyil)", ["Şərif Şanlı", "Türkiyəli atıcı"], "Türkiyəli Şərif Şanlı 2024 Parisdə atıcılıq mükafatı qazandı."],
  // Futbol-məntiq
  ["Futbolda penalti zərbəsi qapı xəttindən neçə metr məsafədən vurulur?", "11 metr", ["11 metr", "11m", "On bir metr"], "FIFA qaydalarına görə penalti nöqtəsi qapı xəttindən 11 metr məsafədədir."],
  ["Futbolda 'ofsayd' qaydasının mahiyyəti nədir?", "Hücumçu ötürmə anında rəqib sahəsindəki son müdafiəçidən önündə olmamalıdır", ["Son müdafiəçidən önündə olmaq", "Ofsayd mövqeyi"], "Ofsayd - 1863-cü ildən futbolun ən çox mübahisəli qaydası."],
  ["Futbol tarixinin ən bahalı transferi sayılan Neymarın 2017-ci ildə 'PSJ'yə satış qiyməti nə qədər idi?", "222 milyon avro", ["222 milyon", "222 milyon avro", "222m euro"], "Barselona-dan PSG-yə 222 milyon avro - hələ də tarixin ən bahalı transferi."],
  ["Çempionlar Liqasında rəkabət 1992-ci ildən 'UEFA Champions League' adı altında başladı. Ondan əvvəl bu yarış nə adlanırdı?", "Avropa Çempionlar Kuboku", ["Avropa Çempionlar Kuboku", "European Cup", "Çempionlar Kuboku"], "1955-1992 arası yarış 'Avropa Çempionlar Kuboku' (European Champion Clubs' Cup) adlanırdı."],
  // Krikket - qlobal
  ["Krikketdə bir batsmanın tək 'innings'də 100 xal qazanmasına nə deyilir?", "Century (Yüzlük)", ["Century", "Yüzlük", "100 xal"], "Krikketdə 'century' - batsmanın bir oyunda 100 xal qazanması böyük uğurdur."],
  // Rugby
  ["Regbi-də tac-çıxış (try) qolundan sonra çevirilmə (conversion) vurulur. Try üçün neçə xal verilir?", "5 xal", ["5", "Beş xal", "5 xal"], "2003-cü ildən regbidə try = 5 xal, conversion = 2 xal əlavə edir."],
];

extraSportsQs.forEach(([q,a,acc,exp]) => pushQ("idman", q, a, acc, exp));

// ===========================================================
// FİLM - daha çox
// ===========================================================

const extraFilmQs = [
  ["Tarkovskinin 'Solaris' (1972) filmi hansı polşalı yazıçının romanından çəkilmişdir?", "Stanisław Lem", ["Stanislaw Lem", "Lеm", "Stanislas Lem"], "Lеm'in elmi-fantastik romanı dərin psixoloji şüur araşdırmasıdır."],
  ["Fransız yeni dalğası (Nouvelle Vague) hərəkatının 'Varlıq' fəlsəfəsini simvolizə edən 'Varlıq Oyunu' filmini çəkən kim?", "Jan-Lük Qodar", ["Qodar", "Jean-Luc Godard", "Godar"], "Godard 'Breathless' (À bout de souffle) ilə Yeni Dalğanın manifestini yaratdı."],
  ["'Vertigo' (1958) filminin rejissoru kimdir?", "Alfred Hitchcock", ["Hiçkok", "Alfred Hitchcock", "Hitchcock"], "Hiçkok 'Vertigo'da vizual yüksəklik fobiyasını psixoloji trillerlə birləşdirdi."],
  ["'Rashomon' filminin əsas fəlsəfi mesajı nədir?", "Həqiqətin nisbi olması", ["Həqiqətin subyektivliyi", "Hər kəsin fərqli həqiqəti var", "Nisbi həqiqət"], "Rashomon effekti - eyni hadisənin fərqli insanlar tərəfindən fərqli dərk edilməsidir."],
  ["İlk animasiya filmi hesab edilən 1937-ci ildə Disney-in çəkdiyi əsərin adı nədir?", "Ağ Qar (Snow White)", ["Snow White", "Ağ Qar", "Snow White and the Seven Dwarfs"], "1937-ci ildə 'Snow White and the Seven Dwarfs' ilk uzunmetrjlı animasiya filmi sayılır."],
  ["'Toy Story' (1995) filmi hansı texnologiya baxımından tarixidir?", "İlk tam kompüter animasiyalı bədii film", ["İlk CGI filmi", "İlk kompüter animasiya filmi", "Pixar"], "Pixar/Disney 'Toy Story' kino tarixinin ilk tam CGI bədii filmini yaratdı."],
  ["'Get Out' (2017) filminin rejissoru Jordan Peele bu filmi çəkməzdən əvvəl hansı sahədə məşhur idi?", "Komedi (Key & Peele)", ["Komedi", "Komediant", "Key and Peele"], "Jordan Peele 'Key & Peele' komedi şousunun ulduzundan dahi triller rejissoruna çevrildi."],
  ["'Pan's Labyrinth' (2006) filminin rejissoru kimdir?", "Qiyermo del Toro", ["del Toro", "Guillermo del Toro", "Guillermo Del Toro"], "Meksikalı del Toro bu filmde fantastika ilə Franko dövrü İspaniyasını birləşdirdi."],
  ["Birinci 'Star Wars' filminin çəkilişi zamanı Dars Veyderin səsini kim etmişdir?", "Ceyms Örl Cons", ["James Earl Jones", "Ceyms Örl Cons", "James Jones"], "Aktyor David Prowse kostyumda rol oynadı, James Earl Jones isə ses verdi."],
  ["'Interstellar' filmindəki 'Qarsantua' qara dəliyinin görsel effektini hazırlamaq üçün fiziklər nə etdi?", "Əsl qara dəlik simulyasiyası hesabladılar", ["Əsl simulyasiya", "Fiziki hesablama", "Elmi əsasla yaratdılar"], "Visual effects team Nobel laureate Kip Thorne ilə birlikdə real riyazi modulasiya etdi."],
  ["'Schindler's List'in baş rolunda Oskar Şindleri oynayan aktyor kimdir?", "Liam Nison", ["Liam Neeson", "Liam Nison", "Neeson"], "Liam Neeson bu filmdə ömrünün ən güclü rolunu oynadı."],
  ["'Psycho' (1960) filminin məşhur duş səhnəsi neçə gün çəkildi?", "7 gün", ["7", "Yeddi", "7 gün"], "Hiçkok bu qısa səhnəni 7 günə, 70 fərqli rakursda çəkdi."],
  ["'Inception' filmindəki 'Totem' əşyası nə işə yarıyır?", "Yuxuda olub olmadığını anlamaq üçün", ["Yuxu yoxlama", "Reallığı yoxlamaq", "Totem"], "Hər qəhrəmanın özünəməxsus bir totem əşyası var - reallığı süzmək üçün."],
  ["İlk 3D kinoteatra gedən Qərbin böyük auditoriyası hansı film idi?", "Avatar (2009)", ["Avatar", "2009 Avatar"], "James Cameron-ın 'Avatar' filmi 3D kinoateşini yenidən canlandırdı."],
  // Azərbaycan kinosu əlavə
  ["Azərbaycanda ilk səsli film nə vaxt istehsal olundu?", "1935-ci ildə", ["1935", "1935-ci il"], "1935-ci ildə Azərbaycanın ilk səsli filmi çəkildi."],
];

extraFilmQs.forEach(([q,a,acc,exp]) => pushQ("film", q, a, acc, exp));

// ===========================================================
// MUSİQİ - daha çox
// ===========================================================

const extraMusicQs = [
  ["David Bowie-nin ölümündən 2 gün əvvəl çıxardığı son albomu hansıdır?", "Blackstar", ["Blackstar", "★"], "Bowie 10 yanvar 2016-da dünyasını dəyişdi - 'Blackstar' son hədiyyəsi oldu."],
  ["'Hallelujah' mahnısını 1984-cü ildə kim bəstələdi?", "Leonard Cohen", ["Leonard Cohen", "Leonard Koen", "Koen"], "Cohenin 'Hallelujah'-sı 300-dən çox müxtəlif ifaçı tərəfindən oxunub."],
  ["Klassik musiqi tarixinin ən qısa simfoniyası hansıdır?", "Haydn-ın 45-ci 'Vida' Simfoniyası", ["Vida simfoniyası", "Farewell Symphony", "Haydn 45"], "1772-ci ildə Haydn işçilərin istirahət hüquqlarını tələb etmək üçün simfoniya yazdı."],
  ["Azərbaycan tar alətinin körpüsü ənənəvi olaraq nədən hazırlanırdı?", "Öküz ürəyi dərisindən", ["Öküz dərisi", "Öküz ürəyi", "Heyvan dərisi"], "Tarın üzü ənənəvi olaraq öküz ürəyi membranından hazırlanır."],
  ["'Nessun Dorma' ariyasını ifa etməklə məşhur olan italyan tenor kimdir?", "Lüçano Pavarotti", ["Pavarotti", "Luciano Pavarotti", "Pavaroti"], "Pavarottinin 1990 FIFA Dünya Kuboku üçün ifa etdiyi Nessun Dorma tarixi oldu."],
  ["Rəşid Behbudovun 'Sən gəlmədin' mahnısının sözlərinin müəllifi kimdir?", "Rəsul Rza", ["Rəsul Rza", "Resul Rza"], "Bu məşhur mahnının sözlərini görkəmli Azərbaycan şairi Rəsul Rza yazmışdır."],
  ["'We Will Rock You' (Queen) mahnısında musiqi yalnız ayaq döyüşü və əl çırpmasından ibarətdir - heç bir musiqi aləti yoxdur. Bu mahnı hansı il çıxdı?", "1977-ci ildə", ["1977", "1977-ci il"], "'News of the World' albomu, oktyabr 1977."],
  ["Azərbaycan xalq musiqisindən 'Segah' muğamı hansı əhval-ruhiyyəni əks etdirir?", "Kədər, hüzn, nostalgi", ["Kədər", "Hüzn", "Nostalgiya"], "Segah muğamı dərin lirizm, kədər və Vətən həsrəti ilə xarakterizə olunur."],
  ["'Happy Birthday to You' mahnısının müəllif hüquqları 2015-ci ildə məhkəmə qərarı ilə niyə etibarsız sayıldı?", "Nəşriyyatın müəllifliyi sübut edə bilməməsi", ["Müəlliflik sübut edilmədi", "Hüquq müddəti bitdi", "Public domain"], "Federal məhkəmə Warner/Chappell Music-in iddiasını rədd etdi."],
  ["'The Sound of Silence' (Simon & Garfunkel) nə vaxt çıxdı?", "1964-cü ildə", ["1964", "1964-cü il"], "İlk versiyas 1964, məşhur revizyon 1965-ci ildə çıxdı."],
  ["Hər yıl Vyana Filharmoniya orkestri Yeni il konsertini nə vaxt keçirir?", "Yanvarın 1-də", ["Yanvarın 1", "Yeni ildə", "Yanvar 1"], "Vyana Filharmonikasının Yeni il konserti 1939-cu ildən hər il 1 yanvarda keçirilir."],
  ["Beethoven bütün simfoniyalarının neçəsini kar olduğu dövrdə bəstələdi?", "Son 3-ünü (7, 8, 9)", ["3", "Üçünü", "7-9"], "Beethoven 1819-cu ilədək tamamilə kar oldu, 9-cu Simfoniyanı isə 1824-cü ildə tamamladı."],
];

extraMusicQs.forEach(([q,a,acc,exp]) => pushQ("musiqi", q, a, acc, exp));

// ===========================================================
// MİFOLOGİYA - daha çox
// ===========================================================

const extraMythQs = [
  ["Qədim Misirdə firavunlar öldükdən sonra onların ürəyi ilə tərəzinin digər gözündə nə qoyulurdu?", "Maatın lələyi", ["Maat lələyi", "Lələk", "Dəvəquşu lələyi"], "Maatın lələyi ədaləti simvolizə edirdi; ürək lələkdən ağır olarsa, Ammit onu yeyirdi."],
  ["Hindistan mifologiyasında üç böyük tanrı (Trimurti) kimlərdən ibarətdir?", "Brahma, Vişnu, Şiva", ["Brahma Vişnu Şiva", "Trimurti"], "Brahma (yaradan), Vişnu (qoruyan), Şiva (məhvedən) - Hindistanın üç böyük tanrısı."],
  ["Çin mifologiyasında Yüzbaşı Tanrı (Jade Emperor) göyün hansı qatında yaşayır?", "33-cü qatda", ["33", "Otuz üçüncü qat"], "Çin kosmologiyasında göy 33 qata bölünür, Jade Emperor ən yüksəkdə oturur."],
  ["Aztek mifologiyasında günəşi yaşatmaq üçün nə tələb olunurdu?", "İnsan qanı və qurban", ["İnsan qurbanı", "Qan", "Qurban"], "Aztekler günəşi hər gün insanlara çiçəyi ilə qidalandırmalı idilər."],
  ["Qədim Roma panteonunda Zevs-in muadili kimdir?", "Yupiter", ["Yupiter", "Jupiter"], "Yunan Zevsinə uyğun olaraq Roma panteonunda Yupiter göyün və şimşəyin tanrısıdır."],
  ["Yunan mifologiyasında musiqi tanrısı Apollonun aləti nədir?", "Lira (Kifara)", ["Lira", "Kifara", "Lyre"], "Apollon altun lirası ilə Olimpin ziyafətlərini bəzəyirdi."],
  ["Qədim Şumerin ən qədim bilinen qəhrəmanlıq dastanı hansıdır?", "Gilqameş dastanı", ["Gilqameş", "Gilgamesh"], "Gilqameş dastanı bəşəriyyətin ən qədim yazılı ədəbi əsəridir (e.ə. 2100)."],
  ["Hindistan epik şeirlərindən 'Mahabharata'-da iki tərəf arasında savaş məydanında daşı yerindən tərpətməyən qəhrəman kimdir?", "Arjuna", ["Arjuna", "Arcuna"], "Arjuna Pandava qardaşlarının ən qüdrətli savaşçısıdır, Bhaqavad Gita onun dilemmasını anlatır."],
  ["Slavyan mifologiyasında meşə büyüsü edən qoca cadugər hansı adla tanınır?", "Baba Yaqa", ["Baba Yaga", "Baba Yaqa"], "Baba Yaga - meşədəki uçan həvənginə minən, pişik cildli Slavyan mifologiyasının qotik cadugəri."],
  ["Orta Şərq əfsanəsindəki 'Əl-Qanun' alim İbn Sinanın elm dünyasına töhfəsi nədir?", "Tibb ensiklopediyası", ["Tibb kitabı", "Qanon fi-t-tib", "Tibb qanunu"], "İbn Sinanın 'Qanon fi-t-tib' (Tibb Qanunu) 600 il Avropada tibb dərsliyi kimi istifadə edildi."],
];

extraMythQs.forEach(([q,a,acc,exp]) => pushQ("mifologiya", q, a, acc, exp));

// ===========================================================
// QARIŞİQ - NHN üslubunda X-li suallar
// ===========================================================

const xStyleQs = [
  ["Diqqət, sualda əvəzetmə var. X - bütün canlı orqanizmlərin genetik məlumatını şifrələyən molekuldur. Hüceyrə bölünərkən X özünü kopyalayır. Fransiscis Krik və Ceyms Vatson 1953-cü ildə X-in spiral quruluşunu kəşf etdilər. X-i dördlüklü latın hərfləri ilə yazın.", "DNT", ["DNT", "DNA", "Dezoksiribonuklein turşusu"], "DNA - Deoxyribonucleic acid (Dezoksiribonuklein turşusu)."],
  ["Diqqət, sualda əvəzetmə var. BBC-nin çəkdiyi sənədli filmdə ikinci dünya müharibəsini 20-ci əsrin İKSİ adlandırırdılar. İKS elə bir hadisədir ki, orada ayrılan tərəf yenidən başqa ittifaqa qoşulmaq imkansızlığı barəsindəki qanunu pozub çıxdı. İKS-i bir söz ilə yazın.", "Breksit", ["Breksit", "Brexit"], "Brexit (British Exit) - Britaniyanın AB-dən çıxması, necə ki 8-ci Henri Avropanın katolik birliyindən çıxmışdı."],
  ["Diqqət, sualda əvəzetmə var. Alman filosofu Nitsşe 'Tanrı öldü' deyəndə İKS-i nəzərdə tuturdu. İKS Qərb mədəniyyətinin əsasını formalaşdıran, ancaq Nitsşenin fikrincə artıq insanı irəlilətməyən X. İKS-i yazın.", "Xristian etikası / dini", ["Xristian etikası", "Dini dəyərlər", "Xristianlıq"], "Nietzsche'nin 'Tanrı öldü' ifadəsi avropa hümanizminin bazasını şübhə altına alırdı."],
  ["Diqqət, sualda əvəzetmə var. Hər dəfə Leonardo Di Kaprio Oscar mükafatına namizəd olduğunda internet memləri bol-bol istehsal olunurdu. 2016-cı ildə nəhayət ilk Oskarını qazandı. Həmin filmdəki ayıdan qaçış səhnəsi milyonlarla baxışa uğradı. Bəs Di Kaprionun Oskar aldığı o filmdəki ayı əslən nə idi? İKS-i yazın.", "Kompüter animasiyası", ["CGI", "Kompüter animasiyası", "Animasiya ayı"], "'The Revenant'-dakı ayı səhnəsi CGI ilə hazırlanmışdı."],
  ["Bu məşhur şəxs öz icadını 'Böyük Britaniyaya böyük xidməti'nin işarəsi kimi Kraliçaya bəxşiş verdi, lakin Kraliça onu patent kimi qeydiyyata almadı. Nəticədə o bu icaddan heç bir ödəniş almadı. İcad bu gün hər evdə var. Şəxs 2004-cü ildə dünyasını dəyişdi. İKS-i (həmin ixtiraqı) bir söz ilə yazın.", "World Wide Web (internet)", ["İnternet", "WWW", "Web", "World Wide Web"], "Tim Berners-Lee 1989-da WWW-ni yaratdı, onu patent almadı, dünyanı dəyişdi."],
  ["Diqqət, sualda əvəzetmə var. Fransız inqilabında Mariya Antoanet edam edilməzdən əvvəl cellat Şarlo Sansonun ayağına inadən basıb üzr istədi. İKS onun ən son dedikləridir. İKS-i tam cümlə ilə yazın.", "Bağışlayın, bu qəsdən deyildi", ["Bağışlayın", "Üzr istəyirəm, qəsdən deyildi", "Pardon, Monsieur"], "Mariya Antoanet 'Pardon, monsieur, je ne l'ai pas fait exprès' demişdi."],
  ["Diqqət, sualda əvəzetmə var. Nyu-Yorkun 'Azadlıq Heykəli' əslən Fransadan hədiyyə idi. Heykəlin altındakı lövhədə Emma Lazarusun şeirinə aid misra var: 'Yorğun kütlənizi, kasıblarınızı, İKS-inizi mənə verin.' İKS-i bir ifadə ilə yazın.", "Azadlıq arzulayanlar", ["Azadlığa can atanlar", "Azad nəfəs almaq istəyənlər", "Huddled masses yearning to breathe free"], "Emma Lazarus-un 'The New Colossus' şeirinin məşhur sətirləri."],
  ["Diqqət, sualda əvəzetmə var. 1969-cu ildə Neystarın əl çantasında kosmos geyimi olmadığından Aya çıxan astronavt Neil Armstrong ilk addımını atanda İKS-in olmaması şansı 50-50 idi. İKS - Armstronqun dediyi məşhur sözlərdən birinin həqiqi məzmunu ilə bağlıdır. 'Bu kiçik bir addım İKS üçün, bəşəriyyət üçün nəhəng sıçrayışdır.' İKS-i yazın.", "Bir insan üçün", ["Bir insan üçün", "For a man", "İnsan üçün"], "Armstrong 'one small step for [a] man' dedi, amma radio-da 'a' eşidilmədi."],
];

xStyleQs.forEach(([q,a,acc,exp]) => pushQ("qarisiq", q, a, acc, exp));

fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(existing, null, 2), 'utf8');
console.log(`Yeni əlavə: ${added} sual`);
console.log(`Bazadakı ümumi sual sayı: ${existing.length}`);
