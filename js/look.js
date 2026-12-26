/* The six unit drawings and the line icons. Colours for units are the --u1 to --u6 values in css/app.css. */
const ART = [
 "<svg viewBox=\"0 0 170 160\"><rect x=\"20\" y=\"16\" width=\"64\" height=\"128\" fill=\"rgba(255,255,255,.95)\"/><rect x=\"88\" y=\"16\" width=\"64\" height=\"62\" fill=\"rgba(255,255,255,.7)\"/><rect x=\"88\" y=\"82\" width=\"30\" height=\"62\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"122\" y=\"82\" width=\"30\" height=\"29\" fill=\"rgba(255,255,255,.35)\"/><rect x=\"122\" y=\"115\" width=\"30\" height=\"29\" fill=\"rgba(255,255,255,.2)\"/></svg>",
 "<svg viewBox=\"0 0 170 160\"><path d=\"M28 80 L88 40 M28 80 L88 120 M88 40 L148 20 M88 40 L148 60 M88 120 L148 100 M88 120 L148 140\" stroke=\"rgba(255,255,255,.6)\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"28\" cy=\"80\" r=\"13\" fill=\"#fff\"/><circle cx=\"88\" cy=\"40\" r=\"11\" fill=\"#fff\"/><circle cx=\"88\" cy=\"120\" r=\"11\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"148\" cy=\"20\" r=\"9\" fill=\"#fff\"/><circle cx=\"148\" cy=\"60\" r=\"9\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"148\" cy=\"100\" r=\"9\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"148\" cy=\"140\" r=\"9\" fill=\"rgba(255,255,255,.55)\"/></svg>",
 "<svg viewBox=\"0 0 170 160\"><rect x=\"20\" y=\"122\" width=\"16\" height=\"18\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"39\" y=\"96\" width=\"16\" height=\"44\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"58\" y=\"54\" width=\"16\" height=\"86\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"77\" y=\"28\" width=\"16\" height=\"112\" fill=\"rgba(255,255,255,.95)\"/><rect x=\"96\" y=\"50\" width=\"16\" height=\"90\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"115\" y=\"92\" width=\"16\" height=\"48\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"134\" y=\"120\" width=\"16\" height=\"20\" fill=\"rgba(255,255,255,.5)\"/><path d=\"M14 134 C50 126 60 22 85 22 C110 22 120 126 158 134\" stroke=\"#fff\" stroke-width=\"4\" fill=\"none\"/></svg>",
 "<svg viewBox=\"0 0 170 160\"><path d=\"M16 108 L156 108\" stroke=\"rgba(255,255,255,.45)\" stroke-width=\"3\"/><path d=\"M16 130 L84 130 L150 28\" stroke=\"#fff\" stroke-width=\"7\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M99 108 L150 108 L150 28 Z\" fill=\"rgba(255,255,255,.35)\"/></svg>",
 "<svg viewBox=\"0 0 170 160\"><rect x=\"90\" y=\"18\" width=\"24\" height=\"13\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"90\" y=\"36\" width=\"40\" height=\"13\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"90\" y=\"54\" width=\"62\" height=\"13\" fill=\"rgba(255,255,255,.5)\"/><rect x=\"20\" y=\"72\" width=\"66\" height=\"13\" fill=\"rgba(255,255,255,.95)\"/><rect x=\"38\" y=\"90\" width=\"48\" height=\"13\" fill=\"rgba(255,255,255,.95)\"/><rect x=\"30\" y=\"108\" width=\"56\" height=\"13\" fill=\"rgba(255,255,255,.95)\"/><rect x=\"60\" y=\"126\" width=\"26\" height=\"13\" fill=\"rgba(255,255,255,.95)\"/></svg>",
 "<svg viewBox=\"0 0 170 160\"><rect x=\"18\" y=\"112\" width=\"30\" height=\"28\" fill=\"rgba(255,255,255,.4)\"/><rect x=\"53\" y=\"84\" width=\"30\" height=\"56\" fill=\"rgba(255,255,255,.55)\"/><rect x=\"88\" y=\"54\" width=\"30\" height=\"86\" fill=\"rgba(255,255,255,.75)\"/><rect x=\"123\" y=\"22\" width=\"30\" height=\"118\" fill=\"rgba(255,255,255,1)\"/></svg>"
];
const ICON = {
 "play": "<path d=\"M7 5 L19 12 L7 19 Z\" fill=\"currentColor\" stroke=\"none\"/>",
 "code": "<path d=\"M9 7 L4 12 L9 17 M15 7 L20 12 L15 17\"/>",
 "q": "<path d=\"M5 5 H19 V16 H12 L8 20 V16 H5 Z\"/>",
 "check": "<path d=\"M5 12.5 L10 17.5 L19 7\"/>",
 "flag": "<path d=\"M6 21 V4 H18 L15 8.5 L18 13 H6\"/>",
 "search": "<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M15.5 15.5 L20 20\"/>",
 "down": "<path d=\"M6 9 L12 15 L18 9\"/>",
 "mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11 A7 7 0 0 0 19 11 M12 18 V21\"/>",
 "cards": "<rect x=\"4\" y=\"8\" width=\"13\" height=\"12\"/><path d=\"M8 8 V4 H20 V16 H17\"/>",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 7 V12 L15.5 14\"/>",
 "book": "<path d=\"M12 6 C9 4 6 4 4 5 V19 C6 18 9 18 12 20 C15 18 18 18 20 19 V5 C18 4 15 4 12 6 Z M12 6 V20\"/>",
 "left": "<path d=\"M15 6 L9 12 L15 18\"/>",
 "calc": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"/><path d=\"M8 7 H16 M8 12 H9 M12 12 H13 M16 12 H16.5 M8 16 H9 M12 16 H13 M16 16 H16.5\"/>",
 "people": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M3 20 C3 15 15 15 15 20 M15 5 A3.5 3.5 0 0 1 15 11 M17.5 14.5 C20 15 21 17 21 20\"/>",
 "trend": "<path d=\"M4 17 L10 11 L14 14 L20 6 M15 6 H20 V11\"/>",
 "bag": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"1\"/><path d=\"M9 8 V4 H15 V8 M3 13 H21\"/>",
 "map": "<path d=\"M9 4 L3 6 V20 L9 18 L15 20 L21 18 V4 L15 6 Z M9 4 V18 M15 6 V20\"/>",
 "right": "<path d=\"M9 6 L15 12 L9 18\"/>",
 "target": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/>",
 "list": "<path d=\"M9 6 H20 M9 12 H20 M9 18 H20 M4 6 H5 M4 12 H5 M4 18 H5\"/>",
 "loop": "<path d=\"M5 12 A7 7 0 0 1 17.5 7.5 M19 12 A7 7 0 0 1 6.5 16.5 M18 3.5 V8 H13.5 M6 20.5 V16 H10.5\"/>",
 "pen": "<path d=\"M4 20 L5 15.5 L16 4.5 L19.5 8 L8.5 19 Z\"/>",
 "coin": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M14.5 9 C13 7.5 10.5 8 10.5 10 V15.5 M9 12.5 H13 M9 16 H15\"/>",
 "home": "<path d=\"M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z\"/>"
};
const art = u => ART[u - 1].replace('<svg ', '<svg class="art" aria-hidden="true" ');
const icon = (n, s = 20) => `<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${ICON[n]}</svg>`;
