/* Date, time and match-status helpers. All schedule times are US Eastern (ET). */
(function (global) {
  "use strict";
  var DAY = 24 * 60 * 60 * 1000;
  var TZ = "America/New_York";

  function etParts(ts) {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(ts));
    var out = {};
    parts.forEach(function (p) { if (p.type !== "literal") out[p.type] = p.value; });
    return out;
  }

  function dayKey(ts) { var p = etParts(ts); return p.year + "-" + p.month + "-" + p.day; }

  function time(ts) { return new Date(ts).toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }); }

  function timeWithZone(ts) { return time(ts) + " ET"; }

  function dayShort(ts) { return new Date(ts).toLocaleDateString("en-US", { timeZone: TZ, weekday: "short", month: "short", day: "numeric" }); }

  function dayLong(ts) { return new Date(ts).toLocaleDateString("en-US", { timeZone: TZ, weekday: "long", month: "long", day: "numeric", year: "numeric" }); }

  function dayLabel(ts) {
    var target = dayKey(ts);
    if (target === dayKey(Date.now())) return "Today";
    if (target === dayKey(Date.now() + DAY)) return "Tomorrow";
    if (target === dayKey(Date.now() - DAY)) return "Yesterday";
    return dayShort(ts);
  }

  function status(match, now) {
    now = now || Date.now();
    if (now >= match.endTime) return "finished";
    if (now >= match.startTime) return "live";
    return "upcoming";
  }

  function hasScore(match) {
    return !!(match.score && match.score.home !== "" && match.score.away !== "" && match.score.home != null && match.score.away != null);
  }

  function scoreLine(match) { return hasScore(match) ? match.score.home + " - " + match.score.away : ""; }

  function updatedLabel(savedAt) { return savedAt ? "Updated " + time(savedAt) + " ET" : ""; }

  global.MSFormat = {
    DAY: DAY, TZ: TZ, dayKey: dayKey, time: time, timeWithZone: timeWithZone,
    dayShort: dayShort, dayLong: dayLong, dayLabel: dayLabel, status: status,
    hasScore: hasScore, scoreLine: scoreLine, updatedLabel: updatedLabel
  };
})(window);
