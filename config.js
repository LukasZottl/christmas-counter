/* ================= SHARED CONFIG =================
   Used by counter.html (Steuerung + Anzeige) AND overlay.html (Stream-Overlay).
   One place to update for next year/other games — see README "Konfiguration". */

const SUPABASE_URL = "https://mtbjwhbobxvgwgdzswrf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_efdrOJxoEck30HMtvdvseQ_IRfgWiIs";
const TABLE = "christmas_counter_state";
const ROW_ID = 1;

const DONATION_PER_FT = 25;
const EVENT_LABEL = "ACSL Christmas Gameday · 12.12.2026 · Wiener Stadthalle B";

const TEAMS = {
  WU:      { name:"WU",       color:"#3e00ff" },
  MEDUNI:  { name:"MedUni",   color:"#04a550" },
  UNIWIEN: { name:"Uni Wien", color:"#4CB9FC" },
  TU:      { name:"TU",       color:"#722899" }
};

const GAMES = [
  { id:1, label:"Damenmatchup",  home:"WU",      away:"MEDUNI", bg:"assets/game1_bg.jpg" },
  { id:2, label:"Herrenmatchup", home:"WU",      away:"MEDUNI", bg:"assets/game2_bg.jpg" },
  { id:3, label:"Herrenmatchup", home:"UNIWIEN", away:"TU",     bg:"assets/game3_bg.jpg" }
];
const GAME_COUNT = GAMES.length;

/* Pixel positions measured on the 1920x1080 background templates
   (game1_bg/game2_bg/game3_bg — jar + white info-boxes are baked into the
   background art itself now, identical position across all 3 images). */
const REF_W = 1920, REF_H = 1080;
const LAYOUT = {
  totalBox:  { cx:960,  cy:237.5, w:576 },
  leftBox:   { cx:594,  cy:954,   w:300 },
  rightBox:  { cx:1375, cy:954,   w:300 },
  leftJar:   { cx:503,  cy:608, rx:300, ry:170 },
  rightJar:  { cx:1417, cy:608, rx:300, ry:170 }
};
const BALL_ASPECT = 145/116; // Kugel.png height/width
