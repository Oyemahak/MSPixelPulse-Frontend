import test from "node:test";
import assert from "node:assert/strict";
import { activeAt, clock, lessonVideoFile, parseVtt } from "./lessonVideoText.js";

const captions = `WEBVTT

NOTE made by the lesson video builder

1
00:00:01.000 --> 00:00:03.500 line:85% align:center
Welcome back.
It is lovely to see you again.

00:00:03.500 --> 00:00:06.250
<v Tutor>Press <b>Command</b> &amp; Space.</v>

00:01:10,000 --> 00:01:12,000
Comma times are read too.

STYLE
::cue { color: white }

00:00:09.000 --> 00:00:08.000
A cue that ends before it starts is ignored.
`;

test("reads caption cues with their lines, without markup or cue settings", () => {
  const cues = parseVtt(captions);
  assert.equal(cues.length, 3);
  assert.deepEqual(cues[0], { start: 1, end: 3.5, lines: ["Welcome back.", "It is lovely to see you again."] });
  assert.deepEqual(cues[1].lines, ["Press Command & Space."]);
  assert.deepEqual([cues[2].start, cues[2].end], [70, 72]);
  assert.deepEqual(parseVtt(""), []);
  assert.deepEqual(parseVtt(undefined), []);
});

test("reads a chapters file with hours and Windows line endings", () => {
  const chapters = parseVtt("WEBVTT\r\n\r\n00:00:00.000 --> 00:00:15.930\r\nWelcome back\r\n\r\n01:00:15.930 --> 01:00:57.860\r\nYour MacBook desktop\r\n");
  assert.deepEqual(chapters.map((item) => [item.start, item.lines.join(" ")]), [[0, "Welcome back"], [3615.93, "Your MacBook desktop"]]);
});

test("finds the cue for a moment and nothing between cues", () => {
  const cues = parseVtt(captions);
  assert.equal(activeAt(cues, 0.5), null);
  assert.equal(activeAt(cues, 1), cues[0]);
  assert.equal(activeAt(cues, 3.49), cues[0]);
  assert.equal(activeAt(cues, 3.5), cues[1]);
  assert.equal(activeAt(cues, 6.25), null);
  assert.equal(activeAt(cues, 71), cues[2]);
  assert.equal(activeAt([], 3), null);
});

test("shows times as minutes and seconds", () => {
  assert.equal(clock(0), "0:00");
  assert.equal(clock(59.9), "0:59");
  assert.equal(clock(404.23), "6:44");
  assert.equal(clock(NaN), "0:00");
});

test("a wide screen always gets the wide video", () => {
  const video = { id: "wide" }, tall = { id: "tall" };
  assert.equal(lessonVideoFile({ video, tall }, false), video);
  assert.equal(lessonVideoFile({ video, tall }, true), tall);
  assert.equal(lessonVideoFile({ video }, true), video);
  assert.equal(lessonVideoFile({ tall }, false), tall);
  assert.equal(lessonVideoFile({}, false), null);
});
