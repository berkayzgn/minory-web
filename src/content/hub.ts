import type { QA } from "../components/Faq";
import type { Locale } from "../data/chords/catalog";

export const HUB: Record<Locale, { h1: string; lead: string; popular: string; read: string; readLead: string; legend: [string, string][]; order: string; orderLead: string; steps: [string, string, string[]][]; faq: QA[]; faqTitle: string; ctaT: string; ctaP: string }> = {
  en: {
    h1: "Find any chord. Hear it.",
    lead: "Guitar, ukulele and piano chords with clear diagrams, every position and a play button.",
    popular: "The chords everyone looks up",
    read: "How to read a chord diagram",
    readLead: "Picture the guitar standing upright in front of you, strings facing you. The thick low E is on the left and the top edge is the nut.",
    legend: [["Numbered dot", "Press here. 1 is your index finger, 2 middle, 3 ring, 4 little."], ["Circle above a string", "Play that string open, with nothing pressed."], ["Cross above a string", "Leave that string out of the strum."], ["Long bar", "One finger flat across several strings: a barre."], ["Number at the side", "The shape starts at that fret instead of at the nut."]],
    order: "Which chords to learn, in order",
    orderLead: "Each step adds only a couple of new shapes and already gives you songs to play.",
    steps: [["1", "Two easy shapes. Aim for a clean change on every fourth beat.", ["e-minor", "a-minor"]], ["2", "Now you can play four-chord songs in G.", ["g-major", "c-major", "d-major"]], ["3", "Bright open chords, plus the one minor shape everybody needs.", ["e-major", "a-major", "d-minor"]], ["4", "Your first barre chords. Expect a couple of weeks before they ring.", ["f-major", "b-minor"]]],
    faqTitle: "Chord questions",
    faq: [
      { q: "What are the easiest guitar chords for a beginner?", a: "E minor and A minor. Both use two or three fingers close to the nut and most strings ring open. Add G, C and D and you can already play a very large number of songs." },
      { q: "Why does my chord buzz?", a: "Usually the fingertip sits too far from the fret. Move it right up behind the fret wire, press with the tip and check that no finger is leaning on the next string. Play the strings one at a time to find the one that buzzes." },
      { q: "What is the difference between major and minor?", a: "One note. The third of a minor chord is a semitone lower than in the major chord, which makes it sound darker. Compare A and Am in the finder above." },
      { q: "Why are there several positions for one chord?", a: "The same notes appear in many places on the neck. A different position can sound fuller or brighter, or can sit closer to the next chord in your song." },
      { q: "Can I use the diagrams left-handed?", a: "Yes. Tick Left-handed under any large guitar or ukulele diagram and it is mirrored." },
    ],
    ctaT: "Take the chord book with you",
    ctaP: "The Minory app opens the whole library offline and keeps a tuner, metronome and song book next to it.",
  },
  tr: {
    h1: "Akoru bul, sesini duy.",
    lead: "Gitar, ukulele ve piyano akorları: net şemalar, tüm pozisyonlar ve dinleme düğmesi.",
    popular: "Herkesin baktığı akorlar",
    read: "Akor şeması nasıl okunur?",
    readLead: "Gitarı, telleri sana bakacak şekilde karşına dik koyduğunu düşün. Soldaki kalın Mi teli, en üstteki kalın çizgi üst eşiktir.",
    legend: [["Numaralı nokta", "Buraya bas. 1 işaret, 2 orta, 3 yüzük, 4 serçe parmak."], ["Telin üstünde daire", "Teli basmadan, boş çal."], ["Telin üstünde çarpı", "Bu tele vurma."], ["Uzun çubuk", "Tek parmak birden çok tele yatar: bare."], ["Yandaki sayı", "Şekil üst eşikten değil, o perdeden başlar."]],
    order: "Hangi akoru ne zaman öğrenmeli?",
    orderLead: "Her adım yalnızca birkaç yeni şekil ekler ve hemen şarkı çalmaya yeter.",
    steps: [["1", "İki kolay şekil. Her dört vuruşta bir temiz geçiş hedefle.", ["e-minor", "a-minor"]], ["2", "Artık Sol tonunda dört akorluk şarkılar çalabilirsin.", ["g-major", "c-major", "d-major"]], ["3", "Parlak açık akorlar ve herkese lazım olan Re minör.", ["e-major", "a-major", "d-minor"]], ["4", "İlk bareler. Temiz çıkması birkaç hafta sürer, normal.", ["f-major", "b-minor"]]],
    faqTitle: "Akorlar hakkında sorular",
    faq: [
      { q: "Yeni başlayanlar için en kolay gitar akorları hangileri?", a: "Mi minör (Em) ve La minör (Am). İkisi de üst eşiğe yakın iki üç parmakla basılır, tellerin çoğu boş tınlar. Yanına Sol (G), Do (C) ve Re (D) eklediğinde çok sayıda şarkıyı çalabilirsin." },
      { q: "Akor basınca neden cızırtı çıkıyor?", a: "Çoğunlukla parmak perde teline uzak kaldığı için. Parmağını perde telinin hemen arkasına getir, ucuyla bas ve komşu tele değmediğinden emin ol. Hangi telin cızırdadığını bulmak için telleri tek tek çal." },
      { q: "Majör ile minör arasındaki fark ne?", a: "Tek bir nota. Minör akorun üçlüsü majöre göre yarım ses pestir, bu yüzden daha koyu tınlar. Yukarıdaki bulucuda A ile Am'yi arka arkaya dinle." },
      { q: "Bir akorun neden birden çok pozisyonu var?", a: "Aynı notalar sapın farklı yerlerinde tekrar eder. Başka bir pozisyon daha dolgun ya da parlak tınlayabilir veya şarkıdaki sonraki akora daha yakın olabilir." },
      { q: "Solaklar için şema var mı?", a: "Var. Büyük gitar ve ukulele şemalarının altındaki Solak kutusunu işaretle, şema aynalanır." },
    ],
    ctaT: "Akor kitabını yanında taşı",
    ctaP: "Minory uygulaması tüm kütüphaneyi çevrimdışı açar. Akort aleti, metronom ve şarkı defteri de yanında.",
  },
};
