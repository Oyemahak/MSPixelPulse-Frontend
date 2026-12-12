// Small helpers for the lesson video: reading caption and chapter files (WebVTT) and showing times.

export function clock(seconds) {
  const whole = Math.max(0, Math.floor(Number(seconds) || 0));
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}

function stamp(text) {
  const parts = text.trim().split(/\s+/)[0].replace(",", ".").split(":").map(Number);
  return parts.some(Number.isNaN) ? NaN : parts.reduce((total, part) => total * 60 + part, 0);
}

// Reads a WebVTT file into [{ start, end, lines }], in time order. Notes, styles and cue settings are ignored,
// and markup inside a cue is removed so only its words remain.
export function parseVtt(text) {
  const cues = [];
  for (const block of String(text || "").replace(/\r\n?/g, "\n").split(/\n{2,}/)) {
    const lines = block.split("\n");
    const at = lines.findIndex((line) => line.includes("-->"));
    if (at < 0) continue;
    const [from, to] = lines[at].split("-->");
    const start = stamp(from), end = stamp(to);
    const words = lines.slice(at + 1).map((line) => line.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").trim()).filter(Boolean);
    if (Number.isFinite(start) && Number.isFinite(end) && end > start && words.length) cues.push({ start, end, lines: words });
  }
  return cues.sort((first, second) => first.start - second.start);
}

// The cue (or chapter) that covers this moment, or null between cues.
export function activeAt(cues, time) {
  let low = 0, high = cues.length - 1;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (time < cues[middle].start) high = middle - 1;
    else if (time >= cues[middle].end) low = middle + 1;
    else return cues[middle];
  }
  return null;
}

// Which video file to play: the upright one only on an upright, narrow screen; the wide one everywhere else.
export function lessonVideoFile(files, uprightScreen) {
  return (uprightScreen && files.tall) || files.video || files.tall || null;
}
