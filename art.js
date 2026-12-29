// Approved strawberry picnic illustration & floating stickers for Dâu Tây's 1st birthday.
// Palette: Strawberry Pink #F6B5C2, Berry Red #E95D70, Vanilla Cream #FFF3E5,
// Sage Green #D9E6C4, Blush Pink #F5DCE0, Vintage Red #C94D55.
// Deterministic seeded PRNG (Mulberry32) so positions never jitter on reload.
(function () {
  "use strict";

  function mulberry32(seed) {
    let state = seed >>> 0;
    return function () {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const rand = mulberry32(4);

  function randRange(min, max) {
    return Math.floor(rand() * (max - min)) + min;
  }

  function randInt(min, max) {
    return Math.floor(rand() * (max - min + 1)) + min;
  }

  function randUniform(min, max) {
    return min + rand() * (max - min);
  }

  function fmt(n) {
    return Number(n.toFixed(2));
  }

  function repeat(n, fn) {
    let out = "";
    for (let i = 0; i < n; i++) out += fn(i);
    return out;
  }

  function group(x, y, r, s, art) {
    return `<g transform="translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(r)}) scale(${fmt(s)})">${art}</g>`;
  }

  function flower(x, y, s) {
    return group(
      x,
      y,
      10,
      s,
      repeat(
        6,
        (i) => `<ellipse transform="rotate(${60 * i})" cy="-10" rx="6" ry="9" fill="#FFF3E5"/>`
      ) + '<circle r="6" fill="#F4C553"/>'
    );
  }

  const spark =
    '<path d="M0 -15Q2 -2 12 0Q2 2 0 15Q-2 2 -12 0Q-2 -2 0 -15" fill="#F4C553"/>';

  const picnic =
    '<g stroke="#4A2E2B" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">' +
    '<ellipse cx="157" cy="310" rx="106" ry="9" stroke="none" fill="#E5A2B1"/>' +
    '<path d="M139 232Q143 270 98 287M173 234Q176 280 218 282M92 164Q57 168 45 210M225 168Q261 174 272 138" stroke-width="10" fill="none"/>' +
    '<path fill="#7B9E65" d="M109 277Q92 245 78 262Q53 296 77 305Q91 312 117 288ZM204 275Q233 236 249 260Q264 281 217 301Z"/>' +
    '<path fill="#FFF3E5" d="M68 283Q68 323 117 283L122 292Q74 335 66 292ZM212 294Q257 278 244 254Q273 273 217 303Z"/>' +
    '<path fill="#FFF3E5" d="M34 203Q35 194 57 203L54 212Q68 222 58 230L52 224Q51 246 42 234Q32 242 31 231Q16 231 34 211Z"/>' +
    '<path d="M276 145C240 110 296 102 273 71" fill="none" stroke-width="2"/>' +
    '<path fill="#F6B5C2" d="M275 83C195 30 255 1 271 36C303 -9 339 53 275 83L281 90L267 90Z"/>' +
    '<path stroke="#FFF3E5" stroke-width="5" d="M244 43q0 -7 7 -8"/>' +
    '<path fill="#FFF3E5" d="M259 141L258 132Q239 108 255 111L261 116Q252 96 264 101Q272 90 278 106Q295 105 281 131L280 144Z"/>' +
    '<g class="bob">' +
    '<path fill="#E95D70" d="M77 180C49 102 132 91 158 114C211 86 257 131 221 196C169 290 118 272 77 180Z"/>' +
    '<path fill="#F5DCE0" d="M108 110L132 23L179 106Z"/>' +
    '<path stroke="#C94D55" stroke-width="10" d="M126 53l17 1M119 78l37 2"/>' +
    '<circle cx="132" cy="24" r="12" fill="#F6B5C2"/>' +
    '<path fill="#7B9E65" d="M154 118Q115 140 97 119L126 106Q101 101 90 85Q120 78 142 95L142 76L156 77L155 95Q183 71 206 85L182 104L210 112Q196 133 161 119Q160 138 146 142Z"/>' +
    '<g fill="#4A2E2B" stroke="none"><ellipse cx="123" cy="167" rx="6" ry="12"/><ellipse cx="174" cy="164" rx="6" ry="12"/></g>' +
    '<path d="M131 183Q154 192 170 180Q151 221 131 183Z" fill="#6B2B2C"/>' +
    '<path d="M142 194q9 -6 17 -1" stroke="#F6B5C2" stroke-width="5"/>' +
    '<path d="M102 183l11 -1M185 179l11 -1" stroke="#F6B5C2" stroke-width="10"/>' +
    '<path stroke="#FFF3E5" stroke-width="5" d="M88 151l2 5M108 136l1 4M205 144l-1 5M112 205l3 4M188 202l-2 5M148 235v4M132 218l2 4M169 218l-2 4M218 163l-1 4"/>' +
    "</g>" +
    flower(51, 95, 0.83) +
    flower(271, 238, 0.88) +
    group(64, 51, 10, 0.8, spark) +
    group(231, 218, 5, 0.75, spark) +
    group(42, 163, 9, 0.6, spark) +
    "</g>";

  const fruit =
    '<path fill="#E95D70" d="M-17 0Q-24 -23 0 -17Q23 -23 17 1Q0 38 -17 0"/>' +
    '<path fill="#7B9E65" d="M0 -15Q-19 -9 -21 -21L-7 -20L-11 -31L1 -22L12 -32L8 -21L21 -22Q16 -12 4 -15L1 -8Z"/>' +
    '<path stroke="#FFF3E5" stroke-width="2.6" d="M-9 -8v3M1 -5v3M10 -8v3M-5 2v3M5 2v3M0 10v2"/>';

  const cream =
    '<path fill="#FFF3E5" stroke="#D9B6A3" stroke-width="1.2" d="M-18 0Q-17 -11 -6 -14Q4 -17 2 -26Q22 -14 18 0Q14 12 0 8Q-18 11 -18 0"/>' +
    '<path fill="#F5DCE0" d="M-9 4Q-13 -5 -2 -11L6 -19Q7 -10 -1 -7ZM7 5L13 -9Q17 0 7 5"/>';

  const cake =
    '<ellipse cx="160" cy="309" rx="110" ry="9" fill="#E5A2B1"/>' +
    '<path fill="#C94D55" d="M133 249H187Q177 298 222 299V309H98V299Q144 298 133 249"/>' +
    '<ellipse cx="160" cy="248" rx="140" ry="23" fill="#E95D70"/>' +
    '<ellipse cx="160" cy="242" rx="140" ry="21" fill="#FFF3E5" stroke="#C94D55" stroke-width="3"/>' +
    '<path fill="#F5DCE0" d="M51 142H269V235Q160 266 51 235Z"/>' +
    '<path fill="#F6B5C2" d="M51 191Q160 219 269 191V209Q160 236 51 209Z"/>' +
    '<ellipse cx="160" cy="141" rx="109" ry="25" fill="#FFF3E5"/>' +
    repeat(4, (i) =>
      group(
        51 + i * 54.5,
        142 + (i === 1 || i === 2 ? 9 : 0),
        0,
        1,
        '<path fill="#FFF3E5" d="M0 -6H55V14Q28 77 0 14Z"/><path stroke="#E95D70" stroke-width="3" fill="none" d="M0 15Q28 65 55 15"/>'
      )
    ) +
    repeat(13, (i) =>
      group(57 + 17 * i, 233 + 13 * (1 - ((i - 6) / 6) ** 2), 0, 0.63, cream)
    ) +
    repeat(7, (i) =>
      group(62 + 32 * i, 143 + 15 * (1 - ((i - 3) / 3) ** 2), 0, 1, cream)
    ) +
    repeat(5, (i) =>
      group(
        72 + 44 * i,
        120 + 10 * (1 - ((i - 2) / 2) ** 2),
        i * 10 - 20,
        1.17,
        fruit
      )
    ) +
    '<rect x="151" y="51" width="18" height="59" fill="#E95D70"/>' +
    '<path stroke="#FFF3E5" stroke-width="7" d="M151 72l18 -14M151 92l18 -14"/>' +
    '<path class="bob" fill="#FFAF3F" d="M160 45Q141 41 160 10Q179 41 160 45"/>' +
    '<path fill="#FFEC8A" d="M160 45Q151 41 160 26Q170 41 160 45"/>' +
    group(69, 53, -12, 1, spark) +
    group(226, 69, 9, 0.8, spark) +
    group(284, 109, 8, 0.6, spark) +
    group(28, 175, 4, 0.7, spark);

  const bee =
    '<g stroke="#4A2E2B" stroke-width="3">' +
    '<path fill="#FFF3E5" d="M49 48C5 32 35 2 50 41C67 -2 88 34 49 48Z"/>' +
    '<ellipse cx="51" cy="61" rx="34" ry="22" fill="#F4C553"/>' +
    '<path stroke-width="10" d="M41 41Q27 62 42 81M57 40Q44 61 56 82" fill="none"/>' +
    '<path d="M17 59l-9 3 9 3M69 57v4" stroke-linecap="round"/>' +
    '<path d="M67 68q6 6 11 -1" fill="none"/>' +
    "</g>";

  const bow =
    '<g stroke="#C94D55" stroke-linejoin="round" stroke-width="2.5" fill="#F6B5C2">' +
    '<path d="M48 45Q39 67 7 75L24 81L25 95Q46 85 51 55Q56 85 84 95L80 79L95 70Q65 65 55 40"/>' +
    '<path d="M46 39Q9 -11 6 31T46 51M54 38Q92 -11 94 32T54 51"/>' +
    '<path d="M24 34L49 45L74 33" fill="none"/>' +
    '<rect x="40" y="31" width="20" height="24" rx="7"/>' +
    "</g>";

  const daisy =
    '<g stroke="#6A5045" stroke-width="1.35">' +
    group(50, 50, 0, 2.35, flower(0, 0, 1)) +
    "</g>";

  const straw = group(50, 60, 0, 1.7, fruit);

  let landSvg =
    '<defs><pattern id="cloth" width="44" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">' +
    '<rect width="44" height="34" fill="#FFF3E5"/>' +
    '<path fill="#E95D70" opacity=".38" d="M0 0H22V34H0Z"/>' +
    '<path fill="#E95D70" opacity=".38" d="M0 0H44V17H0Z"/>' +
    "</pattern></defs>" +
    '<path fill="#D9E6C4" d="M0 130Q210 30 440 157Q750 12 1000 116V400H0Z"/>' +
    '<path fill="#F6B5C2" d="M0 127Q200 100 465 200Q820 85 1000 164V400H0Z"/>';

  for (let n = 0; n < 95; n++) {
    const x = randRange(0, 1000);
    const y = randRange(170, 318);
    const r = randRange(-25, 25);
    const s = randUniform(0.22, 0.67);
    landSvg += group(
      x,
      y,
      r,
      s,
      n % 3 === 0
        ? flower(0, 0, 1)
        : '<path d="M0 0L-7 -12L0 -7L8 -16L6 0" fill="#A8C28B"/>'
    );
  }

  landSvg +=
    '<path fill="url(#cloth)" d="M-40 328Q430 221 1040 275V420H-40Z"/>' +
    '<path d="M-40 338Q430 231 1040 285" stroke="#FFF3E5" stroke-width="4" stroke-dasharray="11 6" fill="none"/>';

  let basket =
    '<path d="M-85 10Q-86 -187 0 -187T85 10" stroke="#985E45" stroke-width="19" fill="none"/>' +
    '<path d="M-85 10Q-86 -187 0 -187T85 10" stroke="#F0C892" stroke-width="11" fill="none"/>';

  for (let n = 0; n < 12; n++) {
    basket += group(
      -80 + (n % 5) * 41,
      -18 - 27 * Math.floor(n / 5),
      randInt(-40, 40),
      1.37,
      fruit
    );
  }

  basket +=
    '<path fill="#D89A5B" stroke="#985E45" stroke-width="5" d="M-112 -8L-88 73Q0 90 88 73L112 -8Z"/>' +
    repeat(
      9,
      (i) =>
        `<path d="M${-88 + i * 22} 0l${(4 - i) * 3} 74" stroke="#F0C892" stroke-width="12"/>`
    ) +
    '<path stroke="#A86B46" stroke-width="6" d="M-102 23H102M-96 50H96"/>' +
    '<rect x="-117" y="-16" width="234" height="22" rx="9" fill="#F0C892" stroke="#985E45" stroke-width="5"/>' +
    group(42, -23, 12, 0.8, bow);

  landSvg +=
    group(176, 279, -5, 0.76, basket) +
    group(693, 73, 0, 0.83, cake) +
    group(345, 20, 0, 1.05, picnic) +
    group(315, 342, -35, 1.2, fruit) +
    group(675, 354, 23, 1.1, fruit) +
    flower(237, 367, 1.15) +
    flower(721, 363, 0.89);

  for (const x of [5, 997]) {
    for (let j = 0; j < 9; j++) {
      const leafFill = j % 2 === 0 ? "#88A872" : "#D9E6C4";
      landSvg += group(
        x,
        375,
        randRange(-53, 54),
        randUniform(0.46, 1.15),
        `<path fill="${leafFill}" d="M0 0Q-103 -88 0 -186Q84 -101 0 0"/><path stroke="#6A8B56" stroke-width="4" d="M0 0V-150"/>`
      );
    }
    landSvg +=
      flower(x, 287, 2.1) + flower(x + (x < 10 ? 57 : -57), 349, 1.4);
  }

  const stickers = [
    {
      id: "strawberry",
      nameEn: "strawberry",
      nameVi: "quả dâu",
      x: 12,
      y: 18,
      size: 11,
      angle: -23,
      delay: "0s",
      svg: `<svg viewBox="0 0 100 100">${straw}</svg>`
    },
    {
      id: "bow",
      nameEn: "bow",
      nameVi: "chiếc nơ",
      x: 90,
      y: 17,
      size: 11,
      angle: 18,
      delay: "-0.77s",
      svg: `<svg viewBox="0 0 100 100">${bow}</svg>`
    },
    {
      id: "daisy",
      nameEn: "daisy",
      nameVi: "hoa cúc",
      x: 8,
      y: 43,
      size: 8,
      angle: 18,
      delay: "-1.54s",
      svg: `<svg viewBox="0 0 100 100">${daisy}</svg>`
    },
    {
      id: "bee",
      nameEn: "bee",
      nameVi: "chú ong",
      x: 90,
      y: 42,
      size: 10,
      angle: 13,
      delay: "-2.31s",
      svg: `<svg viewBox="0 0 100 100">${bee}</svg>`
    },
    {
      id: "little-flower",
      nameEn: "little flower",
      nameVi: "bông hoa nhỏ",
      x: 22,
      y: 9,
      size: 5,
      angle: 16,
      delay: "-3.08s",
      svg: `<svg viewBox="0 0 100 100">${daisy}</svg>`
    },
    {
      id: "tiny-berry",
      nameEn: "tiny berry",
      nameVi: "quả dâu nhỏ",
      x: 77,
      y: 9,
      size: 5,
      angle: 33,
      delay: "-3.85s",
      svg: `<svg viewBox="0 0 100 100">${straw}</svg>`
    }
  ];

  window.PARTY_ART = {
    landSvg,
    stickers
  };
})();
