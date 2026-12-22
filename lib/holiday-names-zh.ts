// Localize a closure/holiday name for display on the 繁中 course pages. The
// closures table stores English names (and office-typed custom ones like
// "Chinese New Year Course Break"), so we map the well-known Hong Kong holidays
// and translate the common "… Course Break" suffix by keyword. Anything we don't
// recognise falls back to the original name — never blank.
const KEYWORDS: [RegExp, string][] = [
  [/lunar new year|chinese new year/i, "農曆新年"],
  [/new year'?s? day|new year/i, "元旦"],
  [/good friday/i, "耶穌受難節"],
  [/easter/i, "復活節"],
  [/ching ming|qingming|tomb[- ]?sweeping/i, "清明節"],
  [/labou?r day/i, "勞動節"],
  [/buddha/i, "佛誕"],
  [/dragon boat|tuen ng/i, "端午節"],
  [/hksar|establishment day|special administrative region/i, "香港特別行政區成立紀念日"],
  [/mid[- ]?autumn/i, "中秋節"],
  [/national day/i, "國慶日"],
  [/chung yeung|double ninth/i, "重陽節"],
  [/christmas/i, "聖誕節"],
  [/boxing day/i, "節禮日"],
];

export function localizeHolidayName(name: string, locale: string): string {
  if (locale !== "zh" || !name) return name;
  let zh: string | null = null;
  for (const [re, label] of KEYWORDS) {
    if (re.test(name)) { zh = label; break; }
  }
  if (!zh) return name; // unknown custom name — keep as entered
  // Preserve a parenthetical like "(2nd day)" and the "Course Break" suffix.
  const ordinal = name.match(/\((\d+)(?:st|nd|rd|th)?\s*day\)/i);
  if (ordinal) zh += `（第${ordinal[1]}天）`;
  if (/course break/i.test(name)) zh += "課程假期";
  else if (/holiday/i.test(name)) zh += "假期";
  return zh;
}
