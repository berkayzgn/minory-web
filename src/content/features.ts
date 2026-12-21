import type { QA } from "../components/Faq";
import type { Locale } from "../data/chords/catalog";

export type FeatureKey = "tuner" | "metronome" | "repertoire" | "recorder";
export interface FeatureCopy {
  seo: { title: string; description: string };
  h1: string; lead: string; try: string;
  toolTitle: string; toolLead: string;
  appTitle: string; points: [string, string][];
  howTitle: string; steps: [string, string][];
  tableTitle: string; tableLead: string; head: string[]; rows: string[][];
  faqTitle: string; faq: QA[];
  ctaTitle: string; ctaText: string; alt: string;
}

export const FEATURES: Record<FeatureKey, Record<Locale, FeatureCopy>> = {
  tuner: {
    en: {
      seo: { title: "Online Guitar Tuner: Free, With Your Microphone | Minory", description: "Tune your guitar, bass, ukulele or violin in the browser. Play a string and see at once if it is low, high or in tune. Free, no sign-up." },
      h1: "Tune up before the first note.", lead: "Play a string and see straight away whether it is low, high or right on. Works here in your browser, and in the app when you are away from your desk.", try: "Tune now",
      toolTitle: "Online tuner", toolLead: "Choose your instrument, allow the microphone and play one string at a time. Green means stop turning.",
      appTitle: "What the app adds", points: [["Chromatic mode", "Shows whatever note you play, so it works for any instrument and any tuning."], ["Frequency and cents", "See the exact hertz and how far you are from the target."], ["Dark theme", "A dim screen for the stage and for late practice."], ["Next to your metronome", "Tune, then swipe straight into practice without changing apps."]],
      howTitle: "Tune a guitar in four steps", steps: [["Find a quiet spot", "Hold the phone or laptop within an arm's length of the sound hole. Fans and TVs confuse the microphone."], ["Start with the thick E", "Pluck once near the middle of the string and let it ring."], ["Come up to the note", "If you overshoot, loosen below the note and tighten back up. The string holds its pitch better."], ["Go round twice", "Tightening one string loosens the others slightly. A second pass fixes it."]],
      tableTitle: "Guitar tunings and their notes", tableLead: "From the thickest string to the thinnest.", head: ["Tuning", "Notes", "Good for"],
      rows: [["Standard", "E A D G B E", "Almost everything"], ["Drop D", "D A D G B E", "Heavy riffs, one-finger power chords"], ["Half step down", "Eb Ab Db Gb Bb Eb", "Easier bends, lower vocals"], ["DADGAD", "D A D G A D", "Folk and fingerstyle"], ["Open G", "D G D G B D", "Slide and blues"], ["Open D", "D A D F# A D", "Slide, ringing open strings"]],
      faqTitle: "Tuning questions", faq: [
        { q: "Is the online tuner accurate?", a: "It measures the pitch many times a second and shows the difference in cents, hundredths of a semitone. The needle turns green within 5 cents, which is close enough that most people cannot hear a difference. A quiet room gives the steadiest reading." },
        { q: "Why does the tuner jump between notes?", a: "Usually another string is ringing or the room is noisy. Mute the other strings with your hand, pluck a little softer and move closer to the microphone." },
        { q: "How often should I tune my guitar?", a: "Every time you pick it up. Temperature, humidity and playing all move the strings, and new strings drift for a few days." },
        { q: "Can I tune an electric guitar without an amp?", a: "Yes. Hold the microphone close to the strings. In a quiet room the unplugged sound is enough." },
        { q: "Is my sound sent anywhere?", a: "No. The web tuner analyses the sound on your own device and does not record or upload it." }],
      ctaTitle: "Keep a tuner in your pocket", ctaText: "Tuner, metronome, chords and your song book in one free app for iPhone and Android.", alt: "Minory tuner screen bringing each guitar string into tune",
    },
    tr: {
      seo: { title: "Online Gitar Akort Aleti: Mikrofonla Ücretsiz Akort | Minory", description: "Gitar, bas, ukulele ve kemanı tarayıcıda akort et. Teli çal, pes mi tiz mi anında gör. Ücretsiz, üyelik yok." },
      h1: "İlk notadan önce akort.", lead: "Teli çal; pes mi, tiz mi, yerinde mi hemen gör. Burada tarayıcında, masadan uzaktayken uygulamada.", try: "Hemen akort et",
      toolTitle: "Online akort aleti", toolLead: "Enstrümanını seç, mikrofona izin ver ve telleri tek tek çal. Yeşili görünce burguyu bırak.",
      appTitle: "Uygulamada fazlası var", points: [["Kromatik mod", "Çaldığın notayı gösterir; her enstrümanda, her akort düzeninde çalışır."], ["Frekans ve sent", "Sesin tam hertz değerini ve hedefe uzaklığını görürsün."], ["Koyu tema", "Sahnede ve gece çalışırken göz almayan ekran."], ["Metronomun yanında", "Akort bitince uygulama değiştirmeden çalışmaya geç."]],
      howTitle: "Dört adımda gitar akordu", steps: [["Sessiz bir yer bul", "Telefonu ya da bilgisayarı gitarın ses deliğine bir kol mesafesinde tut. Vantilatör ve televizyon mikrofonu şaşırtır."], ["Kalın Mi'den başla", "Telin ortasına yakın bir yerden bir kez çal ve tınlamasını bekle."], ["Notaya aşağıdan gel", "Tizi kaçırırsan önce gevşet, sonra gererek notaya çık. Tel akordu daha iyi tutar."], ["İkinci turu at", "Bir teli germek diğerlerini biraz gevşetir. İkinci tur bunu düzeltir."]],
      tableTitle: "Gitar akort düzenleri", tableLead: "En kalın telden en inceye doğru.", head: ["Düzen", "Notalar", "Nerede işe yarar"],
      rows: [["Standart", "E A D G B E (Mi La Re Sol Si Mi)", "Neredeyse her şey"], ["Drop D", "D A D G B E", "Sert riffler, tek parmakla power akor"], ["Yarım ses aşağı", "Eb Ab Db Gb Bb Eb", "Rahat bend, daha pes vokal"], ["DADGAD", "D A D G A D", "Folk ve parmak tekniği"], ["Açık Sol", "D G D G B D", "Slide ve blues"], ["Açık Re", "D A D F# A D", "Slide, tınlayan boş teller"]],
      faqTitle: "Akort hakkında sorular", faq: [
        { q: "Online akort aleti ne kadar hassas?", a: "Perdeyi saniyede birçok kez ölçer ve farkı sent olarak gösterir; bir sent, yarım sesin yüzde biridir. Gösterge 5 sentin içinde yeşile döner, çoğu insan bu farkı duymaz. En kararlı ölçüm sessiz odada olur." },
        { q: "Gösterge neden notalar arasında zıplıyor?", a: "Genelde başka bir tel de tınlıyordur ya da ortam gürültülüdür. Diğer telleri elinle sustur, biraz daha yumuşak çal ve mikrofona yaklaş." },
        { q: "Gitarı ne sıklıkla akort etmeliyim?", a: "Eline her aldığında. Sıcaklık, nem ve çalmanın kendisi telleri oynatır; yeni teller ilk birkaç gün daha çok kayar." },
        { q: "Elektro gitarı amfisiz akort edebilir miyim?", a: "Evet. Mikrofonu tellere yaklaştır. Sessiz bir odada fişe takılı olmayan gitarın sesi yeter." },
        { q: "Sesim bir yere gönderiliyor mu?", a: "Hayır. Web akort aleti sesi kendi cihazında analiz eder, kaydetmez ve yüklemez." }],
      ctaTitle: "Akort aleti cebinde dursun", ctaText: "Akort aleti, metronom, akorlar ve şarkı defterin tek ücretsiz uygulamada. iPhone ve Android'de.", alt: "Gitar tellerini tek tek akort eden Minory akort ekranı",
    },
  },
  metronome: {
    en: {
      seo: { title: "Online Metronome: Free BPM Click With Tap Tempo | Minory", description: "Free online metronome from 30 to 240 BPM. Set the time signature, tap the tempo and start. Includes a tempo chart and practice plan." },
      h1: "Slow it down. Then own it.", lead: "A steady click you can see, hear and tap. Set the tempo here and start, or keep it running in the app while you play.", try: "Start the click",
      toolTitle: "Online metronome", toolLead: "Drag to set the tempo or tap the dial in time with a song. The first beat of each bar is accented.",
      appTitle: "What the app adds", points: [["Glow mode", "The screen pulses on the beat, so you stay in time when the room is loud."], ["Plays in the background", "Open your chords or lyrics and the click keeps going."], ["Lock screen controls", "Start and stop without unlocking your phone."], ["Haptic tempo dial", "Feel each step as you dial in the tempo."]],
      howTitle: "A ten-minute speed routine", steps: [["Find your clean tempo", "Play the passage at the fastest speed where you make no mistakes. Write the number down."], ["Drop 20 BPM", "Play it five times in a row without a slip. It should feel almost too easy."], ["Climb by 4", "Raise the tempo by 4 BPM after every two clean passes. If you stumble, go back 8."], ["End slow", "Finish with two relaxed passes at the starting tempo. That is the version your hands remember."]],
      tableTitle: "Tempo markings in BPM", tableLead: "Ranges vary a little between sources. These are the usual ones.", head: ["Marking", "BPM", "Feels like"],
      rows: [["Largo", "40–60", "Very slow and broad"], ["Adagio", "60–76", "Slow, a resting heartbeat"], ["Andante", "76–108", "Walking pace"], ["Moderato", "108–120", "Moderate, most pop ballads and mid-tempo songs"], ["Allegro", "120–156", "Fast and bright, dance music"], ["Vivace", "156–176", "Lively"], ["Presto", "176–200", "Very fast"]],
      faqTitle: "Metronome questions", faq: [
        { q: "What does BPM mean?", a: "Beats per minute. At 60 BPM there is one beat every second, at 120 there are two." },
        { q: "What tempo should I practise at?", a: "The fastest one where you can play the passage without mistakes, then a little slower. Accuracy at a slow tempo turns into speed later. Repeating mistakes quickly only teaches the mistakes." },
        { q: "How do I find the BPM of a song?", a: "Play the song and tap the dial on every beat. After four or five taps the number settles close to the song's tempo." },
        { q: "Why do I drift away from the click?", a: "Most people rush the easy parts and drag on chord changes. Tap your foot, count out loud and listen for the click to disappear behind your note. That means you are exactly on it." },
        { q: "Does the online metronome keep time in a background tab?", a: "Browsers slow down hidden tabs, so keep this one visible. The app keeps playing in the background and on the lock screen." }],
      ctaTitle: "A click that goes where you go", ctaText: "The Minory metronome plays in the background, on the lock screen and next to your chords.", alt: "Minory metronome screen running at 120 BPM",
    },
    tr: {
      seo: { title: "Online Metronom: Ücretsiz, Dokunarak Tempo Bulma | Minory", description: "30–240 BPM ücretsiz online metronom. Ölçüyü seç, şarkının temposuna dokun, başlat. Tempo tablosu ve çalışma planıyla." },
      h1: "Önce yavaşlat. Sonra uçur.", lead: "Gördüğün, duyduğun ve dokunabildiğin sabit bir vuruş. Tempoyu burada kur, başlat; çalarken uygulamada arka planda devam etsin.", try: "Vuruşu başlat",
      toolTitle: "Online metronom", toolLead: "Tempoyu kaydırarak ayarla ya da şarkıyla birlikte kadrana dokun. Her ölçünün ilk vuruşu vurguludur.",
      appTitle: "Uygulamada fazlası var", points: [["Glow modu", "Ekran vuruşla birlikte yanıp söner, gürültüde bile ritmi kaçırmazsın."], ["Arka planda çalar", "Akorlarını ya da sözleri aç, vuruş sürer."], ["Kilit ekranından kontrol", "Telefonu açmadan başlat ve durdur."], ["Titreşimli kadran", "Tempoyu çevirirken her adımı parmağında hisset."]],
      howTitle: "On dakikalık hız çalışması", steps: [["Temiz tempoyu bul", "Pasajı hatasız çalabildiğin en hızlı tempoda çal ve sayıyı not et."], ["20 BPM düş", "Arka arkaya beş kez hatasız çal. Fazla kolay gelmesi normal."], ["Dörder dörder çık", "Her iki temiz tekrardan sonra 4 BPM artır. Takılırsan 8 geri in."], ["Yavaş bitir", "İlk tempoda iki rahat tekrarla kapat. Ellerin en son bunu hatırlar."]],
      tableTitle: "Tempo terimleri ve BPM karşılıkları", tableLead: "Aralıklar kaynağa göre biraz değişir. Yaygın kabul edilenler bunlar.", head: ["Terim", "BPM", "Nasıl hissettirir"],
      rows: [["Largo", "40–60", "Çok yavaş ve geniş"], ["Adagio", "60–76", "Yavaş, dinlenirken kalp atışı"], ["Andante", "76–108", "Yürüyüş temposu"], ["Moderato", "108–120", "Orta, çoğu pop şarkısı"], ["Allegro", "120–156", "Hızlı ve parlak, dans müziği"], ["Vivace", "156–176", "Canlı"], ["Presto", "176–200", "Çok hızlı"]],
      faqTitle: "Metronom hakkında sorular", faq: [
        { q: "BPM ne demek?", a: "Dakikadaki vuruş sayısı. 60 BPM'de saniyede bir, 120 BPM'de saniyede iki vuruş olur." },
        { q: "Hangi tempoda çalışmalıyım?", a: "Pasajı hatasız çalabildiğin en hızlı temponun biraz altında. Yavaşken kazandığın temizlik sonra hıza dönüşür. Hızlı hızlı hata tekrarlamak yalnızca hatayı öğretir." },
        { q: "Bir şarkının BPM'ini nasıl bulurum?", a: "Şarkıyı aç ve her vuruşta kadrana dokun. Dört beş dokunuştan sonra sayı şarkının temposuna oturur." },
        { q: "Neden metronomdan kayıyorum?", a: "Çoğu kişi kolay yerde koşar, akor geçişinde geç kalır. Ayağınla vur, sesli say ve vuruşun kendi sesinin arkasında kaybolmasını bekle. Kayboluyorsa tam üstündesin." },
        { q: "Online metronom arka plandaki sekmede çalışır mı?", a: "Tarayıcılar gizli sekmeleri yavaşlatır, bu yüzden sekmeyi açık tut. Uygulama arka planda ve kilit ekranında çalmayı sürdürür." }],
      ctaTitle: "Vuruş seninle gelsin", ctaText: "Minory metronomu arka planda, kilit ekranında ve akorlarının yanında çalar.", alt: "120 BPM'de çalışan Minory metronom ekranı",
    },
  },
  repertoire: {
    en: {
      seo: { title: "Chord Transposer and Song Book for Musicians | Minory", description: "Paste a song and transpose its chords to any key, free. Then keep your lyrics, chords and set lists together in the Minory app." },
      h1: "Your songs, in your key.", lead: "Lyrics and chords on one clean page that scrolls while you play. Too high to sing? Move the whole song in one tap.", try: "Transpose a song",
      toolTitle: "Chord transposer", toolLead: "Paste a song with chords above the lyrics, or in [brackets]. The words stay put and only the chords move.",
      appTitle: "What the app adds", points: [["Auto-scroll", "The page moves with your BPM, so both hands stay on the instrument."], ["Instant transpose", "Change key in the middle of rehearsal and carry on."], ["PDF export", "Print a clean sheet or send it to the band."], ["Import and export", "Move whole song collections between devices."], ["Works offline", "Your songs are stored on your phone, no signal needed."]],
      howTitle: "Build a set you can trust", steps: [["Write the chords above the words", "Put each chord over the syllable where it changes. It saves you counting on stage."], ["Sing it before you fix the key", "Try the highest line of the chorus first. If it strains, go down two semitones."], ["Set the scroll speed", "Play the song once with auto-scroll and adjust until the line you are playing stays mid-screen."], ["Order by key and energy", "Group songs that share a tuning or capo position so you stop less between them."]],
      tableTitle: "Capo and key chart", tableLead: "Play the easy shape in the left column. With the capo on, you hear the key on the right.", head: ["Shape", "Capo 1", "Capo 2", "Capo 3", "Capo 4", "Capo 5"],
      rows: [["C", "C#", "D", "D#", "E", "F"], ["G", "G#", "A", "A#", "B", "C"], ["D", "D#", "E", "F", "F#", "G"], ["A", "A#", "B", "C", "C#", "D"], ["E", "F", "F#", "G", "G#", "A"], ["Am", "A#m", "Bm", "Cm", "C#m", "Dm"], ["Em", "Fm", "F#m", "Gm", "G#m", "Am"]],
      faqTitle: "Transposing questions", faq: [
        { q: "What does transposing a song mean?", a: "Moving every chord up or down by the same distance. The song keeps its character but sits higher or lower, which helps when it does not fit your voice." },
        { q: "How many semitones should I move?", a: "Start with two. If the highest note still strains, go one or two more. Moving three to five semitones is common when switching between a male and a female voice." },
        { q: "Is it easier to use a capo?", a: "On guitar, often yes. A capo raises the key while your hands keep the open shapes you already know. It cannot lower the key, so for that you transpose." },
        { q: "Can I share my song sheets?", a: "Yes. The app exports to PDF, so anyone can open or print the sheet." },
        { q: "Do I need an account?", a: "No. Your songs are stored on your device." }],
      ctaTitle: "Leave the paper folder at home", ctaText: "Keep every song, key and set list in one place, ready offline.", alt: "Minory song sheet scrolling lyrics and transposing chords",
    },
    tr: {
      seo: { title: "Akor Transpoze Aracı ve Şarkı Defteri | Minory", description: "Şarkıyı yapıştır, akorlarını istediğin tona ücretsiz transpoze et. Sözlerini, akorlarını ve set listelerini Minory'de topla." },
      h1: "Şarkıların, senin tonunda.", lead: "Sözler ve akorlar, sen çalarken akan tek bir temiz sayfada. Söylemesi mi tiz geldi? Şarkının tamamını tek dokunuşla indir.", try: "Şarkı transpoze et",
      toolTitle: "Akor transpoze aracı", toolLead: "Akorları sözlerin üstünde ya da [köşeli parantezde] yazılmış bir şarkı yapıştır. Sözler yerinde kalır, yalnızca akorlar değişir.",
      appTitle: "Uygulamada fazlası var", points: [["Otomatik kaydırma", "Sayfa BPM'ine göre akar, iki elin de enstrümanda kalır."], ["Anında transpoze", "Provanın ortasında tonu değiştir, devam et."], ["PDF'e aktarma", "Temiz bir çıktı al ya da gruba gönder."], ["İçe ve dışa aktarma", "Şarkı koleksiyonunu cihazlar arasında taşı."], ["Çevrimdışı çalışır", "Şarkıların telefonunda durur, internet gerekmez."]],
      howTitle: "Güvenebileceğin bir set hazırla", steps: [["Akoru sözün üstüne yaz", "Her akoru değiştiği hecenin üzerine koy. Sahnede saymaktan kurtarır."], ["Tonu söyleyerek seç", "Önce nakaratın en tiz yerini dene. Zorluyorsa iki yarım ses in."], ["Kaydırma hızını ayarla", "Şarkıyı bir kez otomatik kaydırmayla çal, çaldığın satır ekranın ortasında kalana kadar düzelt."], ["Ton ve enerjiye göre sırala", "Aynı akortta ya da kapoda olan şarkıları yan yana koy, arada daha az duraksa."]],
      tableTitle: "Kapo ve ton tablosu", tableLead: "Soldaki kolay şekli bas. Kapo takılıyken sağdaki tonu duyarsın.", head: ["Şekil", "Kapo 1", "Kapo 2", "Kapo 3", "Kapo 4", "Kapo 5"],
      rows: [["C", "C#", "D", "D#", "E", "F"], ["G", "G#", "A", "A#", "B", "C"], ["D", "D#", "E", "F", "F#", "G"], ["A", "A#", "B", "C", "C#", "D"], ["E", "F", "F#", "G", "G#", "A"], ["Am", "A#m", "Bm", "Cm", "C#m", "Dm"], ["Em", "Fm", "F#m", "Gm", "G#m", "Am"]],
      faqTitle: "Transpoze hakkında sorular", faq: [
        { q: "Transpoze etmek ne demek?", a: "Şarkının bütün akorlarını aynı miktarda yukarı ya da aşağı taşımak. Şarkının karakteri aynı kalır, yalnızca daha tiz ya da pes olur. Sesine uymayan şarkılarda işe yarar." },
        { q: "Kaç yarım ses taşımalıyım?", a: "İkiyle başla. En tiz nota hâlâ zorluyorsa bir iki daha in. Kadın ve erkek ses arasında geçerken üç ile beş yarım ses arası yaygındır." },
        { q: "Kapo kullanmak daha mı kolay?", a: "Gitarda çoğu zaman evet. Kapo tonu yükseltir, ellerin bildiği açık şekillerde kalır. Tonu düşüremez; bunun için transpoze gerekir." },
        { q: "Şarkı sayfalarımı paylaşabilir miyim?", a: "Evet. Uygulama PDF'e aktarır, herkes açabilir ya da yazdırabilir." },
        { q: "Hesap açmam gerekiyor mu?", a: "Hayır. Şarkıların kendi cihazında saklanır." }],
      ctaTitle: "Kâğıt klasörü evde bırak", ctaText: "Bütün şarkıların, tonların ve set listelerin tek yerde, çevrimdışı hazır.", alt: "Sözleri kaydıran ve akorları transpoze eden Minory şarkı sayfası",
    },
  },
  recorder: {
    en: {
      seo: { title: "Online Voice and Music Recorder for Practice | Minory", description: "Record your practice in the browser, listen back and download the take. Free, and the audio stays on your device." },
      h1: "Hear what you really played.", lead: "Record a take, listen back, fix one thing, record again. It is the fastest teacher you can have for free.", try: "Record a take",
      toolTitle: "Online recorder", toolLead: "Press record, play for thirty seconds and listen back. Download the takes you like.",
      appTitle: "What the app adds", points: [["Always at hand", "Catch the riff before you forget it, right where you practise."], ["A list of your takes", "Go back to last week and hear how far you have come."], ["Easy sharing", "Send a take to your teacher or the band from the same screen."]],
      howTitle: "Listen like a teacher", steps: [["Record one short phrase", "Eight bars is plenty. Long takes hide the details."], ["Wait a minute", "Drink some water. You hear more when you stop defending what you just played."], ["Listen for one thing", "First pass timing, second pass tone, third pass dynamics. Never all three together."], ["Record it again", "Change only that one thing and compare the two takes."]],
      tableTitle: "What to listen for", tableLead: "Common problems you notice on a recording and what usually fixes them.", head: ["You hear", "Likely cause", "Try this"],
      rows: [["Rushed bars", "Tension in easy sections", "Metronome at 20 BPM slower"], ["Gaps between chords", "Fingers lift too early", "Practise only the change, two chords at a time"], ["Buzzing notes", "Finger far from the fret", "Move right up behind the fret wire"], ["Everything equally loud", "Same strumming force throughout", "Play the verse at half volume"], ["Boomy or muddy sound", "Phone too close to the sound hole", "Point it at the 12th fret from 30–50 cm"]],
      faqTitle: "Recording questions", faq: [
        { q: "Where are my web recordings stored?", a: "Only in the open tab. Nothing is uploaded. Download the takes you want before you close the page." },
        { q: "How do I get a better sound with a phone?", a: "Put it on a soft surface, 30 to 50 cm away, pointing at the 12th fret of an acoustic guitar. Rooms with curtains and carpets sound better than bare ones." },
        { q: "Why do I sound worse on the recording?", a: "While playing you are busy, and your ear fills the gaps. A recording shows the timing and tone as others hear it. That is exactly why it helps." },
        { q: "How often should I record myself?", a: "Once at the end of each session is enough. After a month you will have a clear picture of your progress." }],
      ctaTitle: "Do not lose the good take", ctaText: "Record, listen and share in the same app you practise with.", alt: "Minory recorder capturing a guitar take",
    },
    tr: {
      seo: { title: "Online Ses Kaydedici: Çalışmanı Kaydet ve Dinle | Minory", description: "Enstrüman çalışmanı tarayıcıda kaydet, dinle ve indir. Ücretsiz; ses cihazından çıkmaz." },
      h1: "Gerçekte ne çaldığını duy.", lead: "Kaydet, dinle, tek bir şeyi düzelt, yeniden kaydet. Bedavaya bulabileceğin en hızlı öğretmen bu.", try: "Kayıt al",
      toolTitle: "Online ses kaydedici", toolLead: "Kaydet'e bas, otuz saniye çal ve dinle. Beğendiğin kayıtları indir.",
      appTitle: "Uygulamada fazlası var", points: [["Hep elinin altında", "Aklına gelen rifi unutmadan, çalıştığın yerde yakala."], ["Kayıtların listede", "Geçen haftaya dön, ne kadar ilerlediğini duy."], ["Kolay paylaşım", "Kaydı aynı ekrandan öğretmenine ya da gruba gönder."]],
      howTitle: "Öğretmen gibi dinle", steps: [["Kısa bir cümle kaydet", "Sekiz ölçü yeter. Uzun kayıt ayrıntıyı saklar."], ["Bir dakika bekle", "Su iç. Az önce çaldığını savunmayı bırakınca daha çok şey duyarsın."], ["Tek bir şeye odaklan", "İlk dinleyişte zamanlama, ikincide ton, üçüncüde dinamik. Hepsine birden bakma."], ["Yeniden kaydet", "Yalnızca o tek şeyi değiştir ve iki kaydı karşılaştır."]],
      tableTitle: "Neye kulak vermeli?", tableLead: "Kayıtta sık fark edilen sorunlar ve genelde işe yarayan çözümler.", head: ["Duyduğun", "Olası neden", "Bunu dene"],
      rows: [["Koşan ölçüler", "Kolay yerlerde gerginlik", "Metronomu 20 BPM düşür"], ["Akorlar arasında boşluk", "Parmaklar erken kalkıyor", "Yalnızca geçişi, ikişer akorla çalış"], ["Cızırdayan notalar", "Parmak perdeye uzak", "Perde telinin hemen arkasına yaklaş"], ["Her şey aynı şiddette", "Hep aynı güçle vurmak", "Kıtayı yarı sesle çal"], ["Boğuk, uğultulu ses", "Telefon ses deliğine çok yakın", "30–50 cm'den 12. perdeye doğrult"]],
      faqTitle: "Kayıt hakkında sorular", faq: [
        { q: "Web'de aldığım kayıtlar nerede duruyor?", a: "Yalnızca açık olan sekmede. Hiçbir şey yüklenmez. Sayfayı kapatmadan önce istediklerini indir." },
        { q: "Telefonla daha iyi ses nasıl alırım?", a: "Telefonu yumuşak bir zemine koy, akustik gitarın 12. perdesine 30–50 cm'den doğrult. Perdeli ve halılı odalar boş odalardan iyi tınlar." },
        { q: "Kayıtta neden daha kötü duyuluyorum?", a: "Çalarken meşgulsün ve kulağın boşlukları tamamlar. Kayıt, zamanlamayı ve tonu başkalarının duyduğu gibi gösterir. Zaten bu yüzden işe yarar." },
        { q: "Kendimi ne sıklıkla kaydetmeliyim?", a: "Her çalışmanın sonunda bir kez yeter. Bir ay sonra gelişimini açıkça duyarsın." }],
      ctaTitle: "İyi kaydı kaçırma", ctaText: "Çalıştığın uygulamada kaydet, dinle ve paylaş.", alt: "Gitar kaydı alan Minory kaydedici ekranı",
    },
  },
};
