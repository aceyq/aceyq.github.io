/* Pixel art. Each picture is rows of letters; each letter is a color. */
(() => {
const C = { k:"#5e3a55", p:"#ffaac6", s:"#e04c72", y:"#fbd983", w:"#fffaf2", l:"#d6c7f5", b:"#aed8f8", g:"#a3d3a6", n:"#9a5b3c", t:"#eeb066", d:"#d18c45", r:"#f4688c", h:"#4b2c36", o:"#ffab52", c:"#fff0c4", e:"#d6405e", a:"#d0703f" };
const P = {
home:["     kk     ","    kssk    ","   kssssk   ","  kssssssk  "," kssssssssk ","kkkwwwwwwkkk","  kwwwwwwk  ","  kwbbwnnk  ","  kwbbwnnk  ","  kwwwwnyk  ","  kkkkkkkk  "],
about:["   kkkkkk   ","  khhhhhhk  "," khhhhhhhhk "," khhttthhhk "," khtktkthhk "," khtttttthk "," khptstphhk "," khhtttthhk ","  kkpppkk   "," kppwppwppk "," kppppppppk "," kkkkkkkkkk "],
quest:["  kkkkkkkk  "," kwwwwwwwwk "," kwkkkwwwwk "," kwwwwwwswk "," kwkkkkwsswk"," kwwwwwssswk"," kwkkkwwswk "," kwwwwwwwwk "," kwkkkkkwwk "," kwwwwwwwwk ","  kkkkkkkk  "],
cards:["    kkkkkkk ","  kkklllllk "," kpppkklllk "," kpppppklllk"," kpywyppklk "," kpwywppkllk"," kpywyppklk "," kpppppppkk "," kwwwwwppk  "," kpppppppk  ","  kkkkkkk   "],
heart:["            "," kkk   kkk  ","krrrk krrrk ","krwrrkrrrrrk","krwrrrrrrrrk","krrrrrrrrrrk"," krrrrrrrrk ","  krrrrrrk  ","   krrrrk   ","    krrk    ","     kk     "],
paper:["  kkkkkkk   ","  kwwwwwkk  ","  kwwwwwkpk ","  kwsswwkkkk","  kwsswwwwwk","  kwwwwwwwwk","  kwkkkkkkwk","  kwwwwwwwwk","  kwkkkkkwwk","  kwwwwwwwwk","  kkkkkkkkkk"],
mail:["            ","kkkkkkkkkkkk","kwwwwwwwwwwk","kkwwwwwwwwkk","kwkwwwwwwkwk","kwwkwsswkwwk","kwwwkssk wwk","kwwwwkkwwwwk","kwwwwwwwwwwk","kwwwwwwwwwwk","kkkkkkkkkkkk"],
dance:["    kk      ","   knnk  kk ","   kttk ktk "," kk kk ktk  "," ktkppkpk   ","  ktpppk    ","   kpppk    ","  kssssskk  "," kssssssssk ","  kktkkkttkk","   ktk  kktk","   ksk   ksk","   kk     k "],
cookie:["   kkkkkk   ","  kttttttk  "," kttnttttttk","kttttttntttk","ktnttttttttk","kttttntttntk","ktttttttttdk","ktntttnttddk"," kttttttddk ","  kddddddk  ","   kkkkkk   "],
cupcake:["     ss     ","    kkkk    ","   kppppk   ","  kpwppppk  "," kppppyppppk"," kpyppppppk ","kppppppwpppk","kkkkkkkkkkkk"," klwlwlwlwk "," klwlwlwlwk ","  klwlwlwk  ","  kkkkkkkk  "],
dog:["  kk    kk  "," kddkkkkddk ","kddttttttddk","kddttttttddk","kdktkttktkdk"," kkttttttkk ","  kttkkttk  ","  kwwkkwwk  ","  kwwsswwk  ","   kksskk   ","     kk     "],
cat:["  k      k  "," klk    klk "," kplkkkklpk "," kllllllllk ","kllklllkllk ","kllklllkllk ","klpllkllplk "," klllwlllk  ","  kkkkkkk   "],
puzzle:["    kkk     ","   kbbbk    "," kkkbbbkkk  "," kbbbbbbbkk "," kbbbbbbbbbk"," kbbbbbbbbbk"," kbbbbbbbkk "," kbbkkkbbk  "," kbbk kbbk  "," kbbkkkbbk  "," kkkkkkkkk  "],
music:["     kkkkkkk","     ksssssk","     kkkkksk","     ksssssk","     kkkkksk","     ksk ksk","     ksk ksk"," kkkksk kkksk","kssssk ksssk","kswssk kswsk","kssssk ksssk"," kkkk   kkk "],
pan:["            ","  kkkkkk    "," kbbbbbbk   ","kbwwwwbbbk  ","kwwwwwwbbkkk","kwwyywwwbknn","kwwyywwwbkkk","kbwwwwwbbk  "," kbbwwbbk   ","  kkkkkk    "],
robot:["     yy     ","     kk     ","  kkkkkkkk  "," kbbbbbbbbk ","kkbwkbbwkbkk","kkbkkbbkkbkk"," kbbbbbbbbk "," kpbkkkkbpk ","  kkkkkkkk  ","  kllsslllk ","  klllllllk ","  kkkkkkkkk "],
wave:["            ","  kk        "," kssk    kk ","kskkskk kbbk","ksk kssskbkb","kk  kkkkbk b","   ksk kbkk ","   kskkbk   ","    kkbbk   ","     kkk    "],
paw:["    kk kk   ","   kppkppk  "," kkkppkppkkk","kppkkkkkkppk","kppkppppkppk"," kkppppppkk ","  kppppppk  ","  kppppppk  ","   kkppkk   ","     kk     "],
star:["     kk     ","     kk     ","    kyyk    ","    kyyk    ","kkkkywyykkkk"," kyywyyyyyk ","  kyyyyyyk  ","   kyyyyk   ","  kyyyyyyk  ","  kyykkyyk  "," kykk  kkyk "," kk      kk "],
bike:["            ","   kk    kkk","    k   k   ","    kssssk  ","    skk sk  ","  kkskkkskkk"," k ks  kks  k","k  ksssk k  k","k  k  k  k  k"," kkk    kkk "],
search:["   kkkk     ","  kbbbbk    "," kbwwbbbk   "," kbwbbbbk   "," kbbbbbbk   "," kbbbbbbk   ","  kbbbbk    ","   kkkkkk   ","      ksskk ","       kssk ","        kkk "],
drop:["     k      ","    kbk     ","    kbk     ","   kbbbk    ","   kbbbk    ","  kbbbbbk   "," kbwbbbbbk  "," kbwbbbbbk  "," kbbwbbbbk  ","  kbbbbbk   ","   kkkkk    "],
laptop:["            "," kkkkkkkkkk "," klllllllk k"," klwllsslk  "," kllwlsslk  "," klwlllllk  "," klllllllk  "," kkkkkkkkk  ","kwwwwwwwwwk ","kkkkkkkkkkk "],
cap:["     kk     ","   kkllkk   "," kkllllllkk ","kllllllllllk"," kkllllllkky","   kkllkk  y","  kskkkksk y","  kssssssk y","  kssssssk s","   kkkkkk  s"],
bone:["            ","            "," kk      kk ","kwwk    kwwk","kwwwkkkkwwwk"," kwwwwwwwwk ","kwwwkkkkwwwk","kwwk    kwwk"," kk      kk "],
boba:["      kk    ","     kpk    ","     kpk    "," kkkkkpkkkk ","kwwwwwwwwwwk"," kkkkkkkkkk "," kttttttttk ","  ktttttttk ","  ktttttttk ","  kktktkttk ","  ktkkkttkk ","   kkkkkkk  "],
coffee:["     kk     ","    kbk     "," kkkkkkkkkk "," kwwwwwwwwk ","  kkkkkkkk  ","  knnwnnnk  ","  knwwnnnk  ","  knnnnwwk  ","  knnnnwnk  ","  knnnnnnk  ","   kkkkkk   "],
mango:["       kk   ","      ksk   "," kkkkkkkkkk "," kwwwwwwwwk ","  kkkkkkkk  ","  kwywwywk  ","  kyyyyyyk  ","  kyooyyok  ","  kyyyooyk  ","  kwyywyyk  ","   kkkkkk   "],
cheesecake:["            ","     kk     ","   kksskk   ","  kwsssswkk ","kkwwwwwwwwyk","kyyyyyyyyyyk","kcccccccccck","kcccccccccck","kcccccccccck","ktttttttttdk","kkkkkkkkkkkk"],
smore:["            ","  kkkkkkkk  "," kttnttnttk ","kttwwtttnttk","ktwwwwttttnk","ktnwwtnnnttk","kttttnnnnttk","ktntttnnwwtk","kttttttwwwwk"," kttnttttwk ","  kkkkkkkk  "],
redvelvet:["            ","  kkkkkkkk  "," keeeweeeek ","keeeeeeewwek","kewweeeeweek","keeweeeeeeek","keeeeewweeek","keeweeewweek","kewweeeeeeek"," keeeeweeek ","  kkkkkkkk  "],
cake:["     kk     ","    kssk    ","     kk     ","  kkkkkkkk  ","  kwpwpwpk  "," kpppppppk  "," kwwwwwwwwk ","kkpwpwpwpwkk","kppppppppppk","kwwwwwwwwwwk","kwwwwwwwwwwk","kkkkkkkkkkkk"],
bowl:["   w   w    ","    w   w   ","   w   w    ","kkkkkkkkkkkk","keyyweyywyek","kkkkkkkkkkkk"," kwwwwwwwwk "," kswswswswk ","  kwwwwwwk  ","   kkkkkk   "],
egg:["    w  w    ","   w  w     ","            "," kkkkkkkkkk ","kyyyyyyyyyyk","kyygyyyygyyk","kkkkkkkkkkkk"," kbwbwbwbwk "," kwwwwwwwwk ","  kkkkkkkk  "],
dumpling:["            ","            ","    kkkk    ","  kkwkwkkk  "," kwkwkwkwwk ","kwwwwwwwwwwk","kwwwwwwwwwwk","kwkwwwwwwkwk","kcccccccccck"," kkkkkkkkkk "],
wonton:["            "," kk      kk ","kcck    kcck","kccckkkkccck"," kcckcckcck ","  kcccccck  "," kcckcckcck ","kcccccccccck","kccwccccwcck"," kcccccccck ","  kkkkkkkk  "],
gamepad:["            ","            "," kkkkkkkkkk ","kpppppppppsk","kpkpppppspsk","kkkkppppppsk","kpkppppsppsk","kppppppppppk","kpppkkkkpppk"," kkkk  kkkk "],
sprout:["            "," kkk   kkk  ","kgggk kgggk ","kggggkggggk "," kgggkgggk  ","  kkkkkkk   ","    kgk     ","    kgk     "," kkkkkkkkk  "," knnnnnnnk  ","  kkkkkkk   "],
isle:["     kkk    ","    kpppk   ","   kpppppk  ","    kknkk   "," kkkkknkkkkk","kggggggggggk"," kkgggggggk ","   knnnnk   ","  w knnk w  "," www kk www "],
ghost:["   kkkkkk   ","  kwwwwwwk  "," kwwwwwwwwk "," kwkkwwkkwk "," kwkkwwkkwk "," kwwwwwwwwk "," kpwwkkwwpk "," kwwwkkwwwk "," kwwwwwwwwk "," kwkwwkwwkk "," kk kk kk k "],
siren:["  y      y  ","   y kk y   ","    kssk    ","   kswssk   ","   kswssk   "," y kssssk y ","   kssssk   ","  kkkkkkkk  ","  kllllllk  "," kkkkkkkkkk "],
hat:["   kkkkkk   ","  kwwwwwwk  "," kwwwwwwwwk ","kwwwkwwkwwwk","kwwwkwwkwwwk"," kwwwwwwwwk ","  kwwwwwwk  ","  kwlwlwlk  ","  kkkkkkkk  ","  kwwwwwwk  ","  kkkkkkkk  "],
flame:["     k      ","    kek     ","    keek    ","  k keeek   "," kekkeeeek  "," keekeyyeek "," keeeyyyyek "," keeyyywyek ","  keyywyyk  ","   kkkkkk   "],
ball:["   kkkkkk   ","  kgggggwk  "," kgggggwggk ","kgggggwggggk","kggggwgggggk","kwwwwggggggk","kggggggggwwk","kgggggggwggk","kggggggwgggk"," kggggwgggk ","  kgggwggk  ","   kkkkkk   "],
flower:["   kkkkk    ","  kpppppk   "," kkppsppkk  ","kppsyyyspppk","kpppyyyppppk"," kkpppppkk  ","  kppkppk   ","   kkgkk    ","    kgkgk   ","    kggk    ","    kgk     ","     k      "],
water:["            ","            ","   b    b   ","    b  b    ","  kkkkkkkk  "," kbbbwbbbbk "," kbwbbbbbbk ","kpppppppppk ","kppswwsppppk","kpppppppppk "," kkkkkkkkk  "],
brush:["            "," kkkkkkkk   ","kttttttttk  ","kttttttttkkk","kttttttttnnk"," kkkkkkkkkk ","  w w w w   ","  w w w w   ","  w w w w   "],
butterfly:["            "," kkk k k kk ","kbbbk k kbbk","kbwbbkkbbwbk","kbbbbkkbbbbk"," kbbbkkbbbk ","  kllkkllk  "," klwlkklwlk "," klllk klllk","  kkk   kkk "],
bush:["     kk     ","   kkggkk   ","  kggggpgkk ","  kgwgggggk "," kggggggggkk","kggpggggwggk","kgggggggggggk"," kggwggpgggk","kggggggggggk","kgpgggggwggk","kkggggggggkk"," kkkkkkkkkk "],
envelope:["            ","kkkkkkkkkkkk","kyyyyyyyyyyk","kkyyyyyyyykk","kykyyyyyykyk","kyykysspkyyk","kyyyksskyyyk","kyyyykkyyyyk","kyyyyyyyyyyk","kyyyyyyyyyyk","kkkkkkkkkkkk"],
badge:["   kkkkkk   ","  kyyyyyyk  "," kyywwwwyyk ","kyywsswsswyk","kyywssssswyk","kyywwssswyyk"," kyywwswyyk ","  kyyyyyyk  ","   kkkkkk   ","   ksskssk  ","   ksk ksk  "],
bow:["            ","            ","kkk      kkk","kbbkk  kkbbk","kbbbbkkbbbbk","kbbbbbbbbbbk","kbbbbkkbbbbk","kbbkk  kkbbk","kkk      kkk"],
panda:["  kk      kk  "," kwwk    kwwk "," kwaakkkkaawk "," kaaaaaaaaaak ","kaawwaaaawwaak","kaawkaaaakwaak","kawwaakkaawwak","kwwaawkkwaawwk"," kwwawwwwawwk ","  kkwwpswwkk  ","    kkkkkk    "],
};
const D = { o:"#6b3d2e", g:"#f3b562", l:"#ffe3ae", d:"#d58f42", k:"#33202a", p:"#ff7fa5", r:"#ff6f9f", w:"#fffaf2" };
const head = ["................ooooo.....","...............ogggggo....","..............oddggkggoo..",".oo...........odddggggllko","oglo..........odddggglllo.","ogllo.........oddogglloo..",".ogllo.......ogoorrrro....",".ogglooooooooogggrrwo.....","..oggggggggggggggglllo....","..ogggggggggggggglllllo...","..ogggggggggggggggllllo...","..odggggdddddggggglllo....","..odgggollllloggggglo....."];
const wag = head.slice(); wag[1]="oo.............ogggggo...."; wag[2]="ogo...........oddggkggoo.."; wag[3]="oglo..........odddggggllko"; wag[4]=".oglo.........odddggglllo."; wag[5]=".ogllo........oddogglloo..";
const F = {
  stand: [...head, "..odggo.ooooo.odggoo......","..odgo........odggo.......","..oggo........oggo........","..ollo........ollo........","...oo..........oo........."],
  walk1: [...wag, "..odggoo.ooo..odgggo......",".odgoodgo....odgoodgo.....",".oggo.oggo...oggo.oggo....",".ollo.ollo...ollo.ollo....","..oo...oo.....oo...oo....."],
  walk2: [...head, "...oddgo.ooo..oddgo.......","...odggo......odggo.......","....oggo.......oggo.......","....ollo.......ollo.......",".....oo.........oo........"],
  sit: ["..........................","..........ooooo...........",".........ogggggo..........","........oddggkggoo........","........odddggggllko......","........odddggglllo.......","........oddogglloo........",".........ogrrrro..........","........oggggrlwo.........",".......ogggggglllo........","......oggggggglllo........",".....oggggggggllo.........","....odggggggoggo..........","oo..odgggggooggo..........","ogoodggggggooggo..........","ogggodgggggooggo..........",".ogloolllllooollo.........","..oooooooooooooo.........."],
  sleep: [...Array(9).fill("."), "......ooooooooo...........","....ooggggggggooooo.......","...ogggggggggggogggoo.....","..oggggggggggggoddgggoo...","..oggggggggggggodddkkgllko","..odggggggggggoodddggglllo","..odddgggggggogoodogglloo.","...olllllddddggloooooo....","....oooooooooooooo........"],
};
F.roll = F.stand.slice().reverse(); F.roll2 = F.walk1.slice().reverse();   // legs in the air
F.tilt = F.sit.map((r, i) => i >= 1 && i <= 4 ? "." + r.slice(0, -1) : i === 5 ? r : r);
F.sniff = F.stand.map((r, i, all) => { const cut = 13, up = all[i - 3] || ""; return (i < 13 ? (r + ".".repeat(27)).slice(0, cut) + (i >= 3 ? (up + ".".repeat(27)).slice(cut, 27) : ".".repeat(14)) : r); });
F.stretch = ["..........................",".oo.......................","ogo.......................","ogo..oooooo...............",".ogoogggggggoo............","..oggggggggggggoo.........","..ogggggggggggggoo........","..odggggggggggggggo.ooooo.","..odgggggggggggggooggggggo","..odggoodgggggggoddggkggoo","..odgo...odgggggodddggglllko","..odgo.....odgggodddggglllo","..oggo.......oddgoddogglloo","..oggo........ooggoggggoo.","..ollo.......oggggggggo...","...oo........olllllllo....",".............ooooooooo...."];
F.wag = [...wag, ...F.stand.slice(13)]; F.happy = F.sit.slice(); F.happy[5]="........oddgggpllo........"; F.happy[6]=".........oggoppoo........."; F.happy[7]=".........ogrrrro.........."; F.happy[11]=".oo..oggggggggllo........."; F.happy[12]="ogo.odgggggggoggo........."; F.happy[13]="ogloodgggggooggo.........."; F.happy[14]=".ogoodgggggooggo.........."; F.happy[15]="..oodggggggooggo.........."; 
const draw = (rows, pal, px = 1) => {
  const w = Math.max(...rows.map(r => r.length)), c = document.createElement("canvas");
  c.width = w * px; c.height = rows.length * px; const x = c.getContext("2d");
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i * px, j * px, px, px); } }));
  return c;
};
const svg = name => {
  const rows = P[name] || P.heart, w = Math.max(...rows.map(r => r.length)), h = rows.length, s = Math.max(w, h);
  let o = "";
  rows.forEach((r, j) => { for (let i = 0; i < r.length;) { const ch = r[i]; let n = 1; while (r[i + n] === ch) n++; if (C[ch]) o += `<path fill="${C[ch]}" d="M${i} ${j}h${n}v1h-${n}z"/>`; i += n; } });
  return `<svg class="px" viewBox="${(w - s) / 2} ${(h - s) / 2} ${s} ${s}" shape-rendering="crispEdges" aria-hidden="true">${o}</svg>`;
};
window.ART = { rows: F, paint: draw, icon: svg, dog: Object.fromEntries(Object.entries(F).map(([k, v]) => [k, draw(v, D)])), icons: Object.keys(P) };
})();
