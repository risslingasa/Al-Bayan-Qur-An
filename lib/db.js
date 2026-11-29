import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const QURAN_JSON_PATH = path.join(DATA_DIR, "quran.json");

let quranCache = null;
let dbInstance = null;

/**
 * Strip Arabic diacritics (tashkeel) and normalize alef/taa marbuta
 * so plain Arabic queries match vocalized Uthmani text.
 */
export function stripArabicDiacritics(text = "") {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

const MUZAMMIL_ARCHIVE = "https://archive.org/download/MurottalMuzammilHasballah/";
const MUZAMMIL_SURAHS = {
  1: "001 Muzammil Hasballah - Al-Fatihah.mp3",
  8: "008 Muzammil Hasballah - Al-Anfal.mp3",
  18: "018 Muzammil Hasballah - Al-Kahfi.mp3",
  25: "025 Muzammil Hasballah - Al-Furqan.mp3",
  36: "036 Muzammil Hasballah - Yasin.mp3",
  55: "055 Muzammil Hasballah - Ar-Rahman.mp3",
  67: "067 Muzammil Hasballah - Al-Mulk.mp3",
  75: "075 Muzammil Hasballah - Al-Qiyamah.mp3",
  78: "078 Muzammil Hasballah - An-Naba'.mp3",
  79: "079 Muzammil Hasballah - An-Nazi'at.mp3",
  80: "080 Muzammil Hasballah - 'Abasa.mp3",
  81: "081 Muzammil Hasballah - At-Takwir.mp3",
  82: "082 Muzammil Hasballah - Al-Infitar.mp3",
  83: "083 Muzammil Hasballah - Al-Muthaffifin.mp3",
  84: "084 Muzammil Hasballah - Al-Insyiqaq.mp3",
  85: "085 Muzammil Hasballah - Al-Buruj.mp3",
  86: "086 Muzammil Hasballah - Ath-Thariq.mp3",
  87: "087 Muzammil Hasballah - Al-A'la.mp3",
  88: "088 Muzammil Hasballah - Al-Ghasiyah.mp3",
  89: "089 Muzammil Hasballah - Al-Fajr.mp3",
  90: "090 Muzammil Hasballah - Al-Balad.mp3",
  91: "091 Muzammil Hasballah - Asy-Syams.mp3",
  93: "093 Muzammil Hasballah - Ad-Dhuha.mp3",
  94: "094 Muzammil Hasballah - Al-Insyirah.mp3",
  95: "095 Muzammil Hasballah - At-Tin.mp3",
  96: "096 Muzammil Hasballah - Al-Alaq.mp3",
  97: "097 Muzammil Hasballah - Al-Qadr.mp3",
  99: "099 Muzammil Hasballah - Al-Zalzalah.mp3",
  100: "100 Muzammil Hasballah - Al-'Adiyat.mp3",
  101: "101 Muzammil Hasballah - Al-Qariah.mp3",
  102: "102 Muzammil Hasballah - At-Takasur.mp3",
  103: "103 Muzammil Hasballah - Al-'Ashr.mp3",
  104: "104 Muzammil Hasballah - Al-Humazah.mp3",
  105: "105 Muzammil Hasballah - Al-Fil.mp3",
  106: "106 Muzammil Hasballah - Quraisy.mp3",
  107: "107 Muzammil Hasballah - Al-Ma'un.mp3",
  108: "108 Muzammil Hasballah - Al-Kautsar.mp3",
  109: "109 Muzammil Hasballah - Al-Kafirun.mp3",
  110: "110 Muzammil Hasballah - An-Nasr.mp3",
  111: "111 Muzammil Hasballah - Al-Lahab.mp3",
  112: "112 Muzammil Hasballah - Al-Ikhlas.mp3",
  113: "113 Muzammil Hasballah - Al-Falaq.mp3",
  114: "114 Muzammil Hasballah - An-Nas.mp3",
};

const SALIM_ARCHIVE = "https://archive.org/download/alquran-merdu-salim-bahanan/";
const SALIM_SURAHS = {
  2: "SURAT AL BAQARAH.mp3",
  18: "SURAT AL KAHFI TERBARU.mp3",
  19: "SURAT MARYAM.mp3",
  36: "SURAT YASIN.mp3",
  50: "SURAT QAF.mp3",
  56: "SURAT AL WAQIAH.mp3",
  59: "SURAT AL HASYR.mp3",
  61: "SURAT AS SAFF.mp3",
  62: "SURAT Al JUMUAH.mp3",
  63: "SURAT AL MUNAFIQUN.mp3",
  67: "SURAT AL MULK.mp3",
  68: "SURAT AL QALAM.mp3",
  69: "SURAT AL HAQQAH.mp3",
  70: "SURAT AL MAARIJ.mp3",
  71: "SURAT NUH.mp3",
  72: "SURAT AL JIN.mp3",
  73: "SURAT AL MUZAMMIL.mp3",
  74: "SURAT AL MUDDATSTSIR.mp3",
  75: "SURAT AL QIYAMAH.mp3",
  76: "SURAT AL INSAN.mp3",
  77: "SURAT AL MURSALAT.mp3",
};

export const CUSTOM_RECITER_IDS = new Set([
  "salim-bahanan",
  "muzammil-hasballah",
  "hamid-malikzay",
]);

export function buildAudioUrl(surahNumber, ayahNumber, reciter = "Alafasy_128kbps") {
  const s = String(surahNumber).padStart(3, "0");
  if (reciter === "muzammil-hasballah" && MUZAMMIL_SURAHS[surahNumber]) {
    return `${MUZAMMIL_ARCHIVE}${encodeURIComponent(MUZAMMIL_SURAHS[surahNumber])}`;
  }
  if (reciter === "salim-bahanan" && SALIM_SURAHS[surahNumber]) {
    return `${SALIM_ARCHIVE}${encodeURIComponent(SALIM_SURAHS[surahNumber])}`;
  }
  if (CUSTOM_RECITER_IDS.has(reciter)) {
    return `/audio/${reciter}/${s}.mp3`;
  }
  const a = String(ayahNumber).padStart(3, "0");
  return `https://everyayah.com/data/${reciter}/${s}${a}.mp3`;
}

export const RECITERS = [
  { id: "Alafasy_128kbps", name: "Mishary Rashid Alafasy" },
  { id: "Abdurrahmaan_As-Sudais_192kbps", name: "Abdurrahman As-Sudais" },
  { id: "Ghamadi_40kbps", name: "Saad Al-Ghamdi" },
  { id: "MaherAlMuaiqly128kbps", name: "Maher Al-Muaiqly" },
  { id: "Yasser_Ad-Dussary_128kbps", name: "Yasser Al-Dosari" },
  { id: "Nasser_Alqatami_128kbps", name: "Nasser Al-Qatami" },
  { id: "Muhammad_Jibreel_128kbps", name: "Muhammad Jibreel" },
  { id: "Hani_Rifai_192kbps", name: "Hani Ar-Rifai" },
  { id: "Ali_Jaber_64kbps", name: "Ali Jaber" },
  { id: "Salaah_AbdulRahman_Bukhatir_128kbps", name: "Salah Bukhatir" },
  { id: "Husary_128kbps", name: "Mahmoud Khalil Al-Husary" },
  { id: "Minshawy_Murattal_128kbps", name: "Mohamed Siddiq Al-Minshawi" },
  { id: "Abdul_Basit_Murattal_192kbps", name: "Abdul Basit (Murattal)" },
  { id: "salim-bahanan", name: "Salim Bahanan (21 Surahs)", custom: true },
  { id: "muzammil-hasballah", name: "Muzammil Hasballah (43 Surahs)", custom: true },
  { id: "hamid-malikzay", name: "Hamid Malikzay (Custom MP3)", custom: true },
];

/**
 * Load immutable Qur'an data (114 Surahs, 6,236 Ayahs) from data/quran.json
 * and cache indexed maps in memory. Works on Vercel's read-only filesystem.
 */
export function getQuranData() {
  if (quranCache) return quranCache;

  const raw = fs.readFileSync(QURAN_JSON_PATH, "utf-8");
  const { surahs, ayahs } = JSON.parse(raw);

  const surahMap = new Map();
  for (const s of surahs) {
    surahMap.set(s.number, s);
  }

  const ayahsBySurah = new Map();
  const ayahMap = new Map();
  for (const a of ayahs) {
    if (!ayahsBySurah.has(a.surah_number)) {
      ayahsBySurah.set(a.surah_number, []);
    }
    ayahsBySurah.get(a.surah_number).push(a);
    ayahMap.set(`${a.surah_number}:${a.ayah_number}`, a);
  }

  quranCache = { surahs, ayahs, surahMap, ayahsBySurah, ayahMap };
  return quranCache;
}

/**
 * Open writable SQLite DB for study state (bookmarks, notes, progress, hifz).
 * Uses /tmp/study.db on Vercel (where /var/task is read-only) and data/study.db locally.
 */
export function getDb() {
  if (dbInstance) return dbInstance;

  const useTmp = Boolean(process.env.VERCEL);
  const dbPath = useTmp
    ? path.join("/tmp", "study.db")
    : path.join(DATA_DIR, "study.db");

  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      surah_number INTEGER NOT NULL,
      ayah_number INTEGER NOT NULL,
      collection TEXT NOT NULL DEFAULT 'Favorites',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(surah_number, ayah_number)
    );

    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      surah_number INTEGER NOT NULL,
      ayah_number INTEGER NOT NULL,
      content TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(surah_number, ayah_number)
    );

    CREATE TABLE IF NOT EXISTS reading_progress (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      surah_number INTEGER NOT NULL,
      ayah_number INTEGER NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS hifz_goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      surah_number INTEGER UNIQUE NOT NULL,
      status TEXT NOT NULL DEFAULT 'in_progress',
      confidence INTEGER NOT NULL DEFAULT 1,
      last_reviewed_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    INSERT OR IGNORE INTO reading_progress (id, surah_number, ayah_number)
    VALUES (1, 1, 1);
  `);

  dbInstance = db;
  return db;
}
