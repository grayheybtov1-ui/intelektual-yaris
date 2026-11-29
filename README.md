# 🏆 ZƏKA ARENASI - İntellektual Hazırlıq və Yarış Platforması

Qardaşınız və komandası üçün xüsusi olaraq hazırlanmış **Nə? Harada? Nə zaman? (ÇGK)** formatında real-vaxt səsli və yazılı intellektual hazırlıq saytı.

---

## 🎨 Əsas Xüsusiyyətlər

1. **Qırmızı və Sarı Rəng Çaları:**
   - Möhtəşəm turnir ab-havası, vizual qızılı və al-qırmızı kontrast, qaranlıq zəmin və yüksək oxunaqlıq.
2. **Fərqli IP-lərdən Qoşulma (Multiplayer):**
   - Bir nəfər (Kapitan) daxil olub **Otaq Açır** (Məs: `ZKA-4819`).
   - Digər komanda üzvləri bu kod vasitəsilə dərhal otağa daxil ola bilirlər.
   - Vatsap üçün 1 kliklə kopyalama linki.
3. **Real-vaxt Səsli Əlaqə (Voice Chat - WebRTC):**
   - Hər bir iştirakçı mikrofonunu tək düymə ilə aça/bağlaya (Mute/Unmute) bilir.
   - Kim danışırsa onun avatarının ətrafında canlı yaşıl dalğa effekti yanır.
4. **Canlı Yazılı Çat:**
   - Komanda üzvləri həm səsli, həm də çat vasitəsilə mətnlə fikirlərini bölüşə bilirlər.
5. **Düşündürücü ÇGK Sualları (Variantsız):**
   - Variantlar yoxdur! Cavablar dəqiq əl ilə yazılmalıdır.
   - Qeyri-dəqiq orfoqrafiya və sinonimlər üçün intellektual yoxlama alqoritmi mövcuddur.
6. **Mərhələli Sinxron Taymer:**
   - **30 saniyə:** Sualı oxumaq və dərk etmək üçün xüsusi vaxt (Qonq səsi ilə).
   - **1, 2, 3, 4 və ya 5 dəqiqə:** Otağı açarkən kapitan tərəfindən seçilən müzakirə və cavablandırma vaxtı.
   - Son 10 saniyə xəbərdarlıq siqnalı və cavabın açılması zamanı qələbə musiqisi.
7. **Kateqoriyalar:**
   - ⚽ **İdman** (Əfsanəvi oyunçular, Olimpiadalar, taktiki sirlər, rekordlar)
   - 🎬 **Film** (Dünya kinosu, rejissorlar, Oskar, gizli simvollar)
   - 🎵 **Musiqi** (Klassik bəstəkarlar, rok, opera, əfsanəvi konsertlər)
   - ⚡ **Mifologiya** (Yunan, Skandinav, Misir, Türk mifləri və dastanları)
   - 🧠 **Qarışıq / Məntiq** (ÇGK şedevrləri, X/İKS əvəzləmələri, dərin assosiasiyalar)
8. **Sual Bankı və Redaktor:**
   - Sayt daxilində "Sual Bankı" bölməsindən istənilən vaxt yeni suallar əlavə etmək mümkündür.

---

## 🚀 Saytı Necə İşə Salmaq Olar?

### 1. Saytı Kompüterdə Başlatmaq
Qovluqda olan `start.bat` faylına iki dəfə klikləyin və ya terminalda yazın:
```bash
npm start
```
Server işə düşəcək: `http://localhost:3000`

### 2. Komanda Yoldaşlarının Fərqli Yerlərdən / IP-lərdən Qoşulması
Komandanın fərqli evlərdən və internet şəbəkələrindən qoşulması üçün 2 çox asan yol var:

#### A variantı: Pulsuz və ani internet linki yaratmaq (Tövsiyə olunur)
Server işləyərkən yeni bir terminal pəncərəsində bu əmri yazın:
```bash
npx localtunnel --port 3000
```
və ya
```bash
ngrok http 3000
```
Sizə verilən internet linkini (məsələn: `https://intellect-arena.loca.lt`) Vatsap vasitəsilə komanda yoldaşlarınıza göndərin. Heç nə quraşdırmadan birbaşa telefon və ya kompüterlərindən daxil olacaqlar!

#### B variantı: Eyni Wi-Fi / Şəbəkədə olanlar üçün
Kompüterinizin lokal IP ünvanı ilə (məsələn: `http://192.168.1.5:3000`) istənilən telefon və ya planşetdən birbaşa daxil ola bilərsiniz.

---

## 📝 Fayl Strukturu
- `server.js` - Express + Socket.io backend və WebRTC siqnalizasiyası
- `public/index.html` - Qırmızı-sarı mövzulu əsas səhifə
- `public/style.css` - Müasir dizayn və animasiyalar
- `public/app.js` - Real-vaxt oyun məntiqi və WebRTC səs mühərriki
- `public/audio.js` - Web Audio API qonq və taymer səsləri
- `data/questions.json` - İntellektual suallar bazası
- `data/questionBank.js` - Sual seçimi və idarəetmə modulu
