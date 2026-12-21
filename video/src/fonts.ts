import { continueRender, delayRender, staticFile } from "remotion";

const FONTS = [
  ["Gabarito", "gabarito-latin", "U+0000-00FF"],
  ["Gabarito", "gabarito-latin-ext", "U+0100-02AF"],
  ["Inter", "inter-latin", "U+0000-22FF"],
];

if (typeof document !== "undefined") {
  const wait = delayRender("fonts");
  Promise.all(
    FONTS.map(([family, file, unicodeRange]) =>
      new FontFace(family, `url(${staticFile(`${file}-wght-normal.woff2`)})`, { weight: "400 900", unicodeRange })
        .load()
        .then((x) => document.fonts.add(x)),
    ),
  ).then(() => continueRender(wait));
}
