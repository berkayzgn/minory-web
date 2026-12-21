import type { QA } from "../components/Faq";
import type { NavKey } from "../constants/routes";
import type { Locale } from "../data/chords/catalog";

interface HomeCopy {
  seo: { title: string; description: string };
  h1: string; lead: string;
  finderT: string; finderP: string;
  stringsT: string; stringsP: string;
  panels: { key: Exclude<NavKey, "chords">; title: string; text: string; facts: string[]; cta: string }[];
  reelT: string; reelAlt: string;
  dayT: string; dayP: string; day: [string, string, string, NavKey][];
  faqT: string; faq: QA[]; ctaT: string; ctaP: string;
}
export const HOME: Record<Locale, HomeCopy> = {
  en: {
    seo: { title: "Minory: Guitar Tuner, Metronome and Chords App", description: "Tuner, metronome, chord library, song book and recorder in one free app. Try the chord finder, tuner and metronome right in your browser." },
    h1: "Everything your practice needs.", lead: "Tuner, metronome, chords, songs and recorder in one app. Pick up your instrument and start.",
    finderT: "Which chord are you looking for?", finderP: "Pick it, see where your fingers go and hear how it should sound.",
    stringsT: "Go on, strum.", stringsP: "Six strings in standard tuning. Tap any of them to hear it.",
    panels: [
      { key: "tuner", title: "In tune within seconds", text: "Play a string and the bars show which way to turn. When it goes green, move on to the next.", facts: ["Guitar, bass, ukulele and strings", "Exact pitch in hertz and cents", "Try it in the browser, no download"], cta: "Open the tuner" },
      { key: "metronome", title: "A click you can feel", text: "Turn the dial or tap the tempo of any song. The screen pulses with the beat when the room gets loud.", facts: ["Time signatures from 1/4 to 7/4", "Keeps playing in the background", "Lock screen controls"], cta: "Open the metronome" },
      { key: "repertoire", title: "Every song on one page", text: "Your lyrics and chords scroll at your tempo. If the key is too high, move the whole song down in one tap.", facts: ["Transpose instantly", "Auto-scroll that follows your BPM", "Export to PDF for the band"], cta: "Transpose a song" },
      { key: "recorder", title: "Catch the good take", text: "Record while you practise and listen back a minute later. You will hear things you never notice while playing.", facts: ["One-tap recording", "All your takes in a list", "Share with a teacher or bandmates"], cta: "Open the recorder" },
    ],
    reelT: "Twenty seconds with Minory", reelAlt: "Film showing the Minory tuner, metronome, chord library, song sheet and recorder",
    dayT: "Thirty minutes, well spent", dayP: "A practice session that uses every tool once. Do it three times a week.",
    day: [["2 min", "Tune", "Go round the strings twice.", "tuner"], ["8 min", "Warm up", "Scales at 70 BPM, then 80.", "metronome"], ["8 min", "One new chord", "Learn it, then switch to one you know.", "chords"], ["10 min", "Play a song", "Slowly, start to finish.", "repertoire"], ["2 min", "Record and listen", "Pick one thing for next time.", "recorder"]],
    faqT: "Good to know", faq: [
      { q: "Is Minory free?", a: "Yes, the app is free to download on iPhone and Android and is supported by ads. The tools on this website are free too." },
      { q: "Which instruments does it work with?", a: "The chord library covers guitar, ukulele and piano. The tuner has a chromatic mode, so it works with any instrument that holds a steady note. The metronome and recorder work with everything." },
      { q: "Do I need an internet connection?", a: "The chord library and your saved songs open offline in the app." },
      { q: "Do I have to create an account?", a: "No. Your songs and settings are stored on your phone." },
      { q: "Is it suitable for beginners?", a: "Yes. Start with the tuner, then learn E minor and A minor in the chord library. The chord page suggests an order to follow." }],
    ctaT: "Your next practice starts here", ctaP: "Download Minory and have all five tools ready the next time you pick up your instrument.",
  },
  tr: {
    seo: { title: "Minory: Gitar Akort Aleti, Metronom ve Akor Uygulaması", description: "Akort aleti, metronom, akor kütüphanesi, şarkı defteri ve kaydedici tek ücretsiz uygulamada. Akor bulucu, akort ve metronomu tarayıcında dene." },
    h1: "Pratiğin için ne lazımsa.", lead: "Akort aleti, metronom, akorlar, şarkılar ve kaydedici tek uygulamada. Çalgını al ve başla.",
    finderT: "Hangi akoru arıyorsun?", finderP: "Seç, parmakların nereye gideceğini gör, nasıl tınlaması gerektiğini duy.",
    stringsT: "Hadi, tıngırdat.", stringsP: "Standart akortta altı tel. Birine dokun, sesini duy.",
    panels: [
      { key: "tuner", title: "Saniyeler içinde akort", text: "Teli çal, çubuklar burguyu ne yana çevireceğini göstersin. Yeşil olunca sıradakine geç.", facts: ["Gitar, bas, ukulele ve yaylılar", "Hertz ve sent cinsinden tam perde", "İndirmeden tarayıcıda dene"], cta: "Akort aletini aç" },
      { key: "metronome", title: "Hissettiğin vuruş", text: "Kadranı çevir ya da şarkının temposuna dokun. Ortam gürültülüyse ekran vuruşla birlikte yanıp söner.", facts: ["1/4'ten 7/4'e ölçüler", "Arka planda çalmaya devam eder", "Kilit ekranından kontrol"], cta: "Metronomu aç" },
      { key: "repertoire", title: "Her şarkı tek sayfada", text: "Sözler ve akorlar senin temponda akar. Ton tiz geldiyse şarkının tamamını tek dokunuşla indir.", facts: ["Anında transpoze", "BPM'ini izleyen otomatik kaydırma", "Grup için PDF çıktısı"], cta: "Şarkı transpoze et" },
      { key: "recorder", title: "İyi kaydı yakala", text: "Çalışırken kaydet, bir dakika sonra dinle. Çalarken fark etmediğin şeyleri duyacaksın.", facts: ["Tek dokunuşla kayıt", "Bütün kayıtların listede", "Öğretmeninle ya da grupla paylaş"], cta: "Kaydediciyi aç" },
    ],
    reelT: "Yirmi saniyede Minory", reelAlt: "Minory akort aleti, metronom, akor kütüphanesi, şarkı sayfası ve kaydediciyi gösteren film",
    dayT: "Dolu dolu otuz dakika", dayP: "Her aracı bir kez kullandığın bir çalışma planı. Haftada üç gün yap.",
    day: [["2 dk", "Akort et", "Tellerin üzerinden iki tur geç.", "tuner"], ["8 dk", "Isın", "Gamlar önce 70, sonra 80 BPM.", "metronome"], ["8 dk", "Yeni bir akor", "Öğren, sonra bildiğin bir akora geç.", "chords"], ["10 dk", "Şarkı çal", "Yavaşça, baştan sona.", "repertoire"], ["2 dk", "Kaydet ve dinle", "Bir sonraki sefere tek bir hedef seç.", "recorder"]],
    faqT: "Aklında kalmasın", faq: [
      { q: "Minory ücretsiz mi?", a: "Evet. iPhone ve Android'de ücretsiz indirilir, reklamla desteklenir. Bu sitedeki araçlar da ücretsizdir." },
      { q: "Hangi enstrümanlarla çalışır?", a: "Akor kütüphanesi gitar, ukulele ve piyanoyu kapsar. Akort aletinin kromatik modu sabit ses veren her enstrümanda çalışır. Metronom ve kaydedici hepsine uyar." },
      { q: "İnternet gerekiyor mu?", a: "Uygulamada akor kütüphanesi ve kayıtlı şarkıların çevrimdışı açılır." },
      { q: "Hesap açmam gerekiyor mu?", a: "Hayır. Şarkıların ve ayarların telefonunda saklanır." },
      { q: "Yeni başlayanlara uygun mu?", a: "Evet. Akort aletiyle başla, sonra akor kütüphanesinden Mi minör ile La minörü öğren. Akorlar sayfası izleyebileceğin bir sıra öneriyor." }],
    ctaT: "Sıradaki çalışman burada başlıyor", ctaP: "Minory'yi indir, çalgını bir daha eline aldığında beş araç da hazır olsun.",
  },
};
