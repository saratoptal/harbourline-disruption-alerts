// Clickable prototype: Home card + disruption screen (docs/decision.md).
// All places, lines and times are invented.
"use strict";

/* ---------- Icons (24px Material icons, inline so there are no network requests) ---------- */
const ICONS = {
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  warning: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
  check: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  cancel: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z",
  help: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z",
  info: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  plan: "M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a.996.996 0 000 1.41l9 9c.39.39 1.02.39 1.41 0l9-9a.996.996 0 000-1.41zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z",
  tickets: "M22 10V6c0-1.1-.9-2-2-2H4c-1.1 0-1.99.9-1.99 2v4c1.1 0 1.99.9 1.99 2s-.89 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-2-1.46c-1.19.69-2 1.99-2 3.46s.81 2.77 2 3.46V18H4v-2.54c1.19-.69 2-1.99 2-3.46 0-1.48-.8-2.77-1.99-3.46L4 6h16v2.54z",
  account: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
  train: "M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm2 0V6h5v4h-5zm3.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
  bus: "M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z",
  access: "M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z",
  search: "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  swap: "M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z",
  mail: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
  chat: "M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
  photo: "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",
  camera: "M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z",
  cloud: "M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z",
  note: "M3 18h12v-2H3v2zM3 6v2h18V6H3zm0 7h18v-2H3v2z",
  clock: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
  phone: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  signal: "M3 15h3v6H3zM8 11h3v10H8zM13 7h3v14h-3zM18 3h3v18h-3z",
  wifi: "M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z",
  battery: "M2 7h17v10H2zM20 10h2v4h-2z",
  flashlight: "M6 2h12v5l-2 3v12H8V10L6 7V2zm6 8.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z",
  trips: "M19 15.18V7c0-2.21-1.79-4-4-4s-4 1.79-4 4v10c0 1.1-.9 2-2 2s-2-.9-2-2V8.82C8.16 8.4 9 7.3 9 6c0-1.66-1.34-3-3-3S3 4.34 3 6c0 1.3.84 2.4 2 2.82V17c0 2.21 1.79 4 4 4s4-1.79 4-4V7c0-1.1.9-2 2-2s2 .9 2 2v8.18c-1.16.41-2 1.51-2 2.82 0 1.66 1.34 3 3 3s3-1.34 3-3c0-1.3-.84-2.4-2-2.82z",
  close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  expand: "M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z",
  chevron: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICONS[name]}"/></svg>`;

/* ---------- Invented data ---------- */
const DELAY = { min: 12 }; // placeholder for the "original delayed but running" case (assumption)
const ALERT = {
  issuer: "Harbourline",
  issued: "07:24", // published_at (assumption A1)
  reason: "Signal failure near Station C",
  get impact() { return state.origStatus === "delayed" ? `Your ${ORIGINAL.dep} ${ORIGINAL.line} departure is delayed by about ${DELAY.min} minutes.` : `Your ${ORIGINAL.dep} ${ORIGINAL.line} departure is cancelled.`; },
  estEnd: "09:00",
  get endedAt() { return state.early ? "07:33" : "08:52"; },
};
// Placeholder trips (placeholder, not from the research, only to fill the list). None runs on the disrupted line.
const OTHER_TRIPS = [
  { from: "Station A", to: "Station D", line: "Line 3", dep: "07:55", arr: "08:25" },
  { from: "Station E", to: "Station F", line: "Line 4", dep: "12:10", arr: "12:48" },
  { from: "Station B", to: "Station A", line: "Line 3", dep: "17:35", arr: "18:05" },
  { from: "Station G", to: "Station H", line: "Line 5", dep: "Sat 09:20", arr: "Sat 09:58" },
];
const ORIGINAL = { from: "Station A", to: "Station B", line: "Line 1", dep: "07:40", arr: "08:10" };
/* Times: every "+X min" is measured against the original trip's current expected arrival (scheduled + delay).
   If the original is cancelled there is no expected arrival, so the timetable arrival is the reference (assumption). */
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmtMin = (n) => String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
DELAY.dep = fmtMin(toMin(ORIGINAL.dep) + DELAY.min);
DELAY.arr = fmtMin(toMin(ORIGINAL.arr) + DELAY.min);
const isDelayed = () => state.origStatus === "delayed" && state.phase !== "ended";
const expectedArr = () => (isDelayed() ? DELAY.arr : ORIGINAL.arr);
const diffOf = (a) => { const n = toMin(a.arr) - toMin(expectedArr()); return n > 0 ? "+" + n + " min" : n < 0 ? "\u2212" + -n + " min" : "same arrival"; };
const origEarlier = (a) => isDelayed() && toMin(a.arr) > toMin(DELAY.arr);
const earlierText = () => "Your original trip now arrives earlier (" + DELAY.arr + ")";
const earlierNote = (a) => (origEarlier(a) ? `<span class="earlier md-typescale-label-large">${icon("info")}<span>${earlierText()}</span></span>` : "");
const ACCESS = {
  step: { icon: "access", text: "Step-free" },
  low: { icon: "access", text: "Low-floor bus" },
  unconfirmed: { icon: "info", text: "Step-free access not confirmed" }, // assumption A2
};
const TICKET = {
  valid: { cls: "status--valid", icon: "check", text: "Ticket valid", detail: "Your ticket is valid on this trip. Confirmed by the ticketing system." },
  invalid: { cls: "status--invalid", icon: "cancel", text: "Ticket not valid", detail: "The ticketing system says your ticket is not valid on this trip. Check Tickets before you travel." },
  unknown: { cls: "status--unknown", icon: "help", text: "Ticket validity unknown", detail: "We can't confirm your ticket is valid on this trip. The ticketing system hasn't answered yet." },
};
const KIND_ORDER = ["Later departure", "Other line", "Bus replacement"];
const ALTS = [
  { id: 0, kind: "Later departure", mode: "train", line: "Line 1", dep: "08:10", arr: "08:40", ticket: "valid", access: "step",
    legs: [{ t: "08:10", text: "Station A, Line 1", sub: "Same line as your trip. 30 min", access: "step" }, { t: "08:40", text: "Arrive Station B" }] },
  { id: 1, kind: "Other line", mode: "train", line: "Line 2", dep: "07:52", arr: "08:31", ticket: "invalid", access: "unconfirmed",
    legs: [{ t: "07:52", text: "Station A, Line 2", sub: "To Station D. 20 min", access: "step" }, { t: "08:16", text: "Station D, Line 4", sub: "Change, 4 min. To Station B. 15 min", access: "unconfirmed" }, { t: "08:31", text: "Arrive Station B" }] },
  { id: 2, kind: "Bus replacement", mode: "bus", line: "Bus 7", dep: "07:48", arr: "08:44", ticket: "unknown", access: "low",
    legs: [{ t: "07:48", text: "Station A, replacement Bus 7", sub: "Runs instead of Line 1. 56 min", access: "low" }, { t: "08:44", text: "Arrive Station B" }] },
];

ALTS.sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
ALTS.forEach((a, i) => { if (a.id !== i) throw new Error("ALT ids must follow the display order"); });

/* ---------- State ---------- */
const PRESETS = {
  normal: { phase: "clear", onAlt: null },
  affected: { phase: "affected", onAlt: null },
  noalt: { phase: "noalt", onAlt: null },
  switched: { phase: "affected", onAlt: 0 },
  ended: { phase: "ended", onAlt: null },
  restoredEarly: { phase: "ended", onAlt: 1, early: true }, // restored before either trip departs
  restored: { phase: "ended", onAlt: 1 }, // restored after both have departed
};
const state = {
  phase: "affected", // clear | affected | noalt | ended
  onAlt: null, // id of the alternative the rider is on, or null for the original trip
  notif: "push", // push | inapp | off
  marketing: true, // separate switch from disruption alerts
  tab: "home",
  stack: [], // bottom sheet views over the current tab: "disruption", then "detail"
  origStatus: "cancelled", // status of the original trip: "cancelled" | "delayed" (control strip)
  permDenied: false, // simulated: phone-level notification permission denied (control strip)
  confirm: null, // id of the alternative waiting for the ticket-warning dialog
  log: [], // what the rider did in this scenario, for the Updates list: { t, text }
  early: false, // restored before departure (clock 07:35) instead of 08:55
  endedSeen: false, // the ended / restored state has been on screen: clears the badge
  dismissed: false, // rider dismissed the "Disruption ended" card
  ownWay: false, // rider chose "Stop suggestions for this trip": original trip kept, no more alternative alerts
  sheetFull: false, // true when opened from the push notification
  factsOpen: true, // disruption details disclosure
  detailId: null,
  os: "app", // app | lock: the simulated lock screen around the app
  pushShown: false, // the notification appears 3 s after the lock screen opens
  snack: null,
};
const $ = (sel, root = document) => root.querySelector(sel);
const phone = $("#phone");
let snackTimer;
let focusTarget = null;

const presetName = () =>
  Object.keys(PRESETS).find((k) => PRESETS[k].phase === state.phase && PRESETS[k].onAlt === state.onAlt && !!PRESETS[k].early === state.early) || null;
const screenName = () => (state.stack.length ? state.stack[state.stack.length - 1] : state.tab);
const disruptionActive = () => state.phase !== "clear";
const started = (t) => toMin(clock()) >= toMin(t);
// Only when the original can actually be taken, and neither it nor the current trip has started.
const canSwitchBack = () => (state.phase === "ended" || state.origStatus === "delayed")
  && !started(isDelayed() ? DELAY.dep : ORIGINAL.dep)
  && (state.onAlt === null || !started(ALTS[state.onAlt].dep));
const ticketWarn = (a) => {
  const where = a.mode === "bus" ? "this bus" : a.line;
  return a.ticket === "invalid" ? `<p class="notice notice--invalid">${icon("cancel")}<span>Your ticket isn't valid on ${where}.</span></p>`
    : a.ticket === "unknown" ? `<p class="notice">${icon("help")}<span>We can't confirm your ticket is valid on ${where}.</span></p>` : "";
};
const restoredCopy = (a) => canSwitchBack()
  ? `${ORIGINAL.line} is running again. You can still take your ${ORIGINAL.dep}, or keep your trip on ${a.line} at ${a.dep}.`
  : `${ORIGINAL.line} is running again.`;
const restoredActions = (a) => `<button class="btn btn--tonal btn--block" data-action="switch-back">${icon("swap")}Switch back</button>${ticketWarn(a)}<button class="btn btn--text btn--block" data-action="keep">Keep current trip</button>`;
const origLine = () => state.origStatus === "delayed"
  ? `Original trip: ${ORIGINAL.dep} ${ORIGINAL.line}, delayed about ${DELAY.min} min (now ${DELAY.dep} → ${DELAY.arr}).`
  : `Original trip: ${ORIGINAL.dep} ${ORIGINAL.line}, cancelled. We'll tell you if it runs again.`;
const endedCopy = () => `Your ${ORIGINAL.dep} was ${state.origStatus === "delayed" ? "delayed" : "cancelled"}. ${ORIGINAL.line} has been running normally since ${ALERT.endedAt}.`;
const switchedLine = (a) => `You switched to the ${a.dep} on ${a.line}`;
const record = (text) => state.log.push({ t: clock(), text });
const unrecord = (test) => { const i = state.log.map((u) => test(u.text)).lastIndexOf(true); if (i >= 0) state.log.splice(i, 1); }; // snackbar Undo reverses the tap, so the line goes too
const updates = () => [{ t: ALERT.issued, text: `Disruption issued by ${ALERT.issuer}` }, ...state.log,
  ...(state.phase === "ended" ? [{ t: ALERT.endedAt, text: `${ORIGINAL.line} running again` }] : [])]
  .map((u, i) => ({ ...u, i })).sort((a, b) => b.t.localeCompare(a.t) || b.i - a.i); // newest first
const updatesSection = () => `<section class="updates" aria-labelledby="updates-title"><h3 id="updates-title" class="md-typescale-title-small muted section-title">Updates</h3>
  <ul class="list">${updates().map((u) => `<li class="list__item"><time class="list__lead md-typescale-label-large" datetime="${u.t}">${u.t}</time><span class="md-typescale-body-large">${u.text}</span></li>`).join("")}</ul></section>`;
const quiet = () => state.ownWay && state.phase !== "ended"; // own way: no more alternative alerts, "service running again" still comes
const showBadge = () => disruptionActive() && state.notif !== "off" && !quiet() && !(state.phase === "ended" && state.endedSeen);

/* ---------- Pieces ---------- */
const tag = (cls, ic, text) => `<span class="status ${cls}">${icon(ic)}<span>${text}</span></span>`; // non-interactive status label, not a chip
const ticketTag = (k) => tag(TICKET[k].cls, TICKET[k].icon, TICKET[k].text);
const accessTag = (k) => tag("status--plain", ACCESS[k].icon, ACCESS[k].text);
const appbar = (title, back) =>
  `<header class="appbar">${back ? `<button class="icon-btn" data-action="back" aria-label="Back">${icon("back")}</button>` : ""}<h1 tabindex="-1" data-focus>${title}</h1></header>`;
const alertFacts = (ended) => `
  <dl class="facts md-typescale-body-medium">
    <dt>Issued</dt><dd>${ALERT.issued} by ${ALERT.issuer}</dd>
    <dt>Reason</dt><dd>${ALERT.reason}</dd>
    ${ended ? "" : `<dt>Impact</dt><dd>${ALERT.impact}</dd>`}
    <dt>${ended ? "Ended" : "Estimated end"}</dt><dd>${ended ? ALERT.endedAt : `${ALERT.estEnd} (estimate)`}</dd>
  </dl>`;

function tripLine(t) {
  return `<span class="times md-typescale-title-medium">${t.dep} → ${t.arr}</span>`;
}

/* ---------- Home ---------- */
const statusRow = (ic, label) => `<div class="card__status"><span class="card__state md-typescale-label-large">${icon(ic)}<span>${label}</span></span></div>`;
function otherTripCard(t) {
  return `<section class="card card--outlined" aria-label="Saved trip">${statusRow("train", "On time")}
    <h3 class="md-typescale-title-medium">${t.from} → ${t.to}</h3><p class="trip-times md-typescale-body-large">${t.dep} → ${t.arr} on ${t.line}</p></section>`;
}
function homeTripCard() {
  const alt = state.onAlt !== null ? ALTS[state.onAlt] : null;
  const title = `<h3 class="md-typescale-title-medium">${ORIGINAL.from} → ${ORIGINAL.to}</h3>`;
  if (state.phase === "clear") {
    return `<section class="card card--outlined" aria-label="Saved trip">${statusRow("train", "On time")}${title}
      <p class="trip-times md-typescale-body-large">${alt ? `Now ${alt.dep} → ${alt.arr} on ${alt.line} (switched trip)` : `${ORIGINAL.dep} → ${ORIGINAL.arr} on ${ORIGINAL.line}`}</p></section>`;
  }
  const head = (ic, state) => `<div class="card__status"><span class="card__state md-typescale-label-large">${icon(ic)}<span>${state}</span></span>
    </div>`;
  const switchBackBtn = `<button class="btn btn--onfill btn--block" data-action="switch-back">${icon("swap")}Switch back to original trip</button>`;
  const cta = (label) => `<button class="btn btn--filled btn--block" data-action="open-disruption">${label}</button>`;
  if (state.phase === "ended") {
    if (alt) {
      return `<section class="card card--ok" aria-label="Saved trip, original service restored">
        ${head("check", "Service restored")}
        ${title}
        <p>${restoredCopy(alt)}</p>
        ${canSwitchBack() ? restoredActions(alt) : `<button class="btn btn--text btn--block" data-action="open-disruption">See details</button>`}</section>`;
    }
    if (state.dismissed) return "";
    return `<section class="card card--ok" aria-label="Saved trip, disruption ended">
      ${head("check", "Disruption ended")}
      ${title}
      <p>${endedCopy()}</p>
      <button class="btn btn--tonal btn--block" data-action="open-disruption">See details</button>
      <button class="btn btn--text btn--block" data-action="dismiss">Dismiss</button></section>`;
  }
  const switched = alt !== null;
  const noalt = state.phase === "noalt";
  if (switched) {
    return `<section class="card card--switched" aria-label="Saved trip, switched">
      <div class="card__status">${tag("status--switched", "swap", "Switched")}</div>
      ${title}
      <p class="md-typescale-body-large">${alt.dep} → ${alt.arr} on ${alt.line}<span class="diff md-typescale-body-medium"> ${diffOf(alt)}</span></p>
      <p class="muted">${origLine()}</p>
      ${canSwitchBack() ? earlierNote(alt) : ""}
      ${cta("View your trip")}${canSwitchBack() ? switchBackBtn : ""}</section>`;
  }
  const own = state.ownWay;
  return `<section class="card card--alert" aria-label="Saved trip, disrupted${own ? ", suggestions off" : ""}">
    <div class="card__status"><span class="card__state md-typescale-label-large">${icon("warning")}<span>Disrupted</span></span>${own ? `<span class="card__own md-typescale-label-medium">· Suggestions off</span>` : ""}</div>
    ${title}
    ${noalt && !own ? `<p class="md-typescale-label-large">No alternative yet</p>` : ""}
    <p>${own ? "Your original trip is kept. " : ""}${ALERT.impact} ${ALERT.reason}. Estimated end ${ALERT.estEnd}.</p>
    ${cta(noalt || own ? "View disruption" : "View alternatives")}</section>`;
}

function homeScreen() {
  return `<div class="screen"><div class="screen__body screen__body--home">
    <div class="greeting"><h1 class="md-typescale-headline-small" tabindex="-1" data-focus>Good morning</h1>
    <p class="md-typescale-body-large">Here are your planned trips</p></div>
    ${homeTripCard()}
    ${OTHER_TRIPS.map(otherTripCard).join("")}
  </div></div>`;
}

/* ---------- Disruption screen ---------- */
function altCard(a, current) {
  return `<button class="card card--outlined" data-action="open-alt" data-id="${a.id}">
    <span class="row row--between"><span class="row md-typescale-title-medium">${icon(a.mode === "bus" ? "bus" : "train")}<span>${a.kind}</span></span>${icon("chevron")}</span>
    <span class="times md-typescale-title-medium">${a.dep} → ${a.arr}<span class="diff md-typescale-body-medium">${diffOf(a)} vs your trip</span></span>
    <span class="muted">${a.line}</span>
    <span class="labels">${ticketTag(a.ticket)}${accessTag(a.access)}</span>
    ${earlierNote(a)}</button>`;
}

/* ---------- Disruption: modal bottom sheet (M3 modal bottom sheet) ---------- */
function disruptionBody() {
  const ended = state.phase === "ended";
  const noalt = state.phase === "noalt";
  const alt = state.onAlt !== null ? ALTS[state.onAlt] : null;

  // 1. Trip details, plain text, no card
  const note = alt
    ? (ended ? restoredCopy(alt) : `${origLine()}${canSwitchBack() ? " You can switch back." : ""}`)
    : (ended ? `${ORIGINAL.line} has been running normally since ${ALERT.endedAt}.` : state.origStatus === "delayed" ? `Your trip is delayed by about ${DELAY.min} minutes.` : "Your trip is cancelled.");
  const own = state.ownWay && !alt && !ended;
  const noteText = own ? "Suggestions off for this trip. Your original trip is kept." : note;
  const trip = `<div class="trip-plain">
    <h2 id="sheet-title" class="md-typescale-headline-small" tabindex="-1" data-focus>${ORIGINAL.from} → ${ORIGINAL.to}</h2>
    ${alt ? `<div class="now"><h3 class="md-typescale-title-medium">Your trip now</h3><span class="status status--switched">${icon("swap")}<span>Switched</span></span></div>` : ""}
    ${ended && !alt ? `<p class="md-typescale-title-medium">${ORIGINAL.dep} ${state.origStatus === "delayed" ? "delayed" : "cancelled"}</p>` : `<p class="md-typescale-title-medium">${alt ? `${alt.dep} → ${alt.arr} on ${alt.line}` : `${ORIGINAL.dep} → ${ORIGINAL.arr} on ${ORIGINAL.line}`}${alt ? `<span class="diff md-typescale-body-medium"> ${diffOf(alt)} vs original</span>` : ""}</p>`}
    ${alt ? `<p class="row">${icon(alt.mode === "bus" ? "bus" : "train")}<span class="md-typescale-label-large">${alt.kind}</span></p><span class="labels">${ticketTag(alt.ticket)}${accessTag(alt.access)}</span>` : ""}
    <p class="muted">${noteText}</p>
    ${own ? `<button class="btn btn--text" data-action="undo-own-way">Show suggestions again</button>` : ""}</div>`;

  // 2. Disruption details, collapsible
  const [cls, ic, label] = ended ? ["card--ok", "check", alt ? "Service restored" : "Disruption ended"] : ["card--alert", "warning", "Disrupted"];
  const open = state.factsOpen;
  const facts = `<section class="card ${cls}" aria-label="Disruption details">
    <button class="facts__toggle" data-action="toggle-facts" aria-expanded="${open}" aria-controls="facts-body">
      <span class="card__state md-typescale-label-large">${icon(ic)}<span>${label}</span></span>
      <span class="facts__summary md-typescale-body-small">${ended ? `Ended ${ALERT.endedAt}` : `Est. end ${ALERT.estEnd}`}</span>
      <span class="facts__chevron ${open ? "is-open" : ""}" aria-hidden="true">${icon("expand")}</span><span class="sr-only">${open ? "Collapse" : "Expand"} disruption details</span></button>
    <div id="facts-body" ${open ? "" : "hidden"}>${alertFacts(ended)}</div></section>`;

  // 3. Alternatives
  let alts = "";
  if (!ended) {
    const list = ALTS.filter((a) => a.id !== state.onAlt);
    if (noalt) {
      alts = `<h3 class="md-typescale-title-small muted section-title">Alternatives</h3>
        <section class="card card--outlined" aria-label="No alternative yet"><div class="card__head md-typescale-title-medium">${icon("info")}<span>No alternative yet</span></div>
          <p>We're still looking for another way to your destination. We'll let you know when we find one. Last checked 07:31.</p>
          <button class="btn btn--text" data-action="recheck">Check again</button></section>`;
    } else {
      alts = `<h3 class="md-typescale-title-small muted section-title">${alt ? "Other options" : "Alternatives"}</h3>
        <ul class="stack">${list.map((a) => `<li>${altCard(a)}</li>`).join("")}</ul>`;
    }
    alts += `<button class="btn ${noalt ? "btn--filled" : "btn--outlined"} btn--block" data-action="search-plan">${icon("search")}Plan my own route</button>`;
    if (!alt && !state.ownWay) alts += `<button class="btn btn--text btn--block" data-action="own-way">Stop suggestions for this trip</button>`;
  }
  const bar = alt && canSwitchBack()
    ? `<div class="actionbar" role="region" aria-label="Switch back">${ended ? restoredActions(alt) : `${earlierNote(alt)}<button class="btn btn--tonal btn--block" data-action="switch-back">${icon("swap")}Switch back to original trip</button>`}</div>`
    : "";
  return { head: "", body: trip + facts + alts + updatesSection(), bar };
}

function detailBody() {
  const a = ALTS[state.detailId];
  const t = TICKET[a.ticket];
  const legs = a.legs.map((l) => `<li class="leg"><span class="leg__time md-typescale-title-small">${l.t}</span>
    <span class="stack"><span class="md-typescale-title-small">${l.text}</span>${l.sub ? `<span class="muted">${l.sub}</span>` : ""}${l.access ? accessTag(l.access) : ""}</span></li>`).join("");
  const warn = ticketWarn(a);
  const unknownHelp = a.ticket !== "valid" ? `<button class="btn btn--text" data-action="open-tickets">Open Tickets</button>` : "";
  const head = `<div class="sheet__title-row"><button class="icon-btn" data-action="back" aria-label="Back to disruption">${icon("back")}</button>
    <h2 id="sheet-title" class="md-typescale-title-large" tabindex="-1" data-focus>${a.kind}: ${a.line}</h2>
    <button class="icon-btn sheet__close" data-action="close-sheet" aria-label="Close disruption details">${icon("close")}</button></div>`;
  const body = `<section class="card card--outlined" aria-label="Times"><span class="times md-typescale-headline-small">${a.dep} → ${a.arr}</span>
      <p><span class="diff">${diffOf(a)}</span> compared with your original trip's ${isDelayed() ? `expected arrival (${DELAY.arr}, delayed from ${ORIGINAL.arr})` : `timetable arrival (${ORIGINAL.arr})`}.</p>
      ${origEarlier(a) ? `<p class="md-typescale-label-large row">${icon("info")}<span>${earlierText()}</span></p>` : ""}
      <p class="muted md-typescale-body-small">Times are estimates from the journey planner.</p></section>
    <div class="sections">
      <section class="sec" aria-labelledby="sec-ticket"><h3 id="sec-ticket" class="md-typescale-title-small muted">Your ticket</h3>
        <div>${ticketTag(a.ticket)}</div>${a.ticket === "valid" ? `<p>${t.detail}</p>` : ""}${unknownHelp}</section>
      <section class="sec" aria-labelledby="sec-journey"><h3 id="sec-journey" class="md-typescale-title-small muted">Journey</h3>
        <ol class="legs" aria-label="Journey legs">${legs}</ol></section>
      ${a.legs.filter((l) => l.access).length > 1 ? `<section class="sec" aria-labelledby="sec-access"><h3 id="sec-access" class="md-typescale-title-small muted">Access</h3>
        <div>${accessTag(a.access)}</div>${a.access === "unconfirmed" ? "<p>The journey planner has not confirmed step-free access for every leg.</p>" : ""}</section>` : ""}
      <section class="sec"><p class="muted md-typescale-body-small">Your original trip is kept.</p></section>
    </div>`;
  const bar = `<div class="actionbar" role="region" aria-label="Switch trip">${warn}<button class="btn btn--filled btn--block" data-action="switch" data-id="${a.id}">Switch to this trip</button></div>`;
  return { head, body, bar };
}

function sheet() {
  const detail = state.stack[state.stack.length - 1] === "detail";
  const v = detail ? detailBody() : disruptionBody();
  return `<div class="scrim" data-action="close-sheet"></div>
  <section class="sheet ${state.sheetFull ? "sheet--full" : ""}" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
    <div class="sheet__bar ${detail ? "sheet__bar--handle" : ""}">${detail ? "" : `<button class="icon-btn sheet__back" data-action="back" aria-label="Back to Home">${icon("back")}</button>`}<span class="sheet__handle" aria-hidden="true"></span>${detail ? "" : `<button class="icon-btn sheet__close" data-action="close-sheet" aria-label="Close disruption details">${icon("close")}</button>`}</div>
    <div class="sheet__scroll">${v.head}${v.body}</div>${v.bar}</section>`;
}

/* ---------- Account, Plan, Tickets ---------- */
function accountScreen() {
  const opt = (v, label, help) => `<label class="setting"><span class="grow"><span class="setting__title md-typescale-body-large">${label}</span><span class="muted md-typescale-body-small">${help}</span></span>
    <input type="radio" name="notif" value="${v}" ${state.notif === v ? "checked" : ""}></label>`;
  const denied = state.notif === "push" && state.permDenied
    ? `<div class="perm" role="status"><span class="perm__text md-typescale-body-medium">${icon("info")}<span>Notifications are off in your phone settings</span></span><button class="btn btn--text" data-action="open-settings">Open settings</button></div>` : "";
  return `<div class="screen">${appbar("Account")}<div class="screen__body">
    <section aria-labelledby="da"><h2 id="da" class="md-typescale-title-medium">Disruption alerts</h2>
      <p class="muted md-typescale-body-small">About saved and recently planned trips only. Separate from marketing.</p>
      <fieldset aria-labelledby="da">${opt("push", "Push notifications", "Notification plus a badge and card in the app")}${denied}${opt("inapp", "In-app only", "Badge and card in the app, no push")}${opt("off", "Off", "No push and no badge. You'll still see your trip's status in the app.")}</fieldset></section>
    <hr class="divider">
    <section aria-labelledby="mk"><h2 id="mk" class="md-typescale-title-medium">Marketing</h2>
      <label class="setting"><span class="grow"><span class="setting__title md-typescale-body-large">Offers and news</span><span class="muted md-typescale-body-small">Does not affect disruption alerts</span></span>
        <input type="checkbox" role="switch" name="marketing" ${state.marketing ? "checked" : ""}></label></section>
  </div></div>`;
}
const stub = (title, text) => `<div class="screen">${appbar(title)}<div class="screen__body"><section class="card card--outlined placeholder"><p class="md-typescale-title-medium">Placeholder</p><p class="muted">${text}</p></section></div></div>`;
const planScreen = () => stub("Plan", "Normal journey planning is not part of this prototype. Riders arrive here from “Plan my own route” on the disruption screen.");
const ticketsScreen = () => stub("Tickets", "Ticket validity comes from the ticketing system and is shown in the app, not decided by it. This screen is a placeholder.");

/* ---------- Shell ---------- */
function navbar() {
  const items = [["home", "Home", "home"], ["plan", "Plan", "plan"], ["tickets", "Tickets", "tickets"], ["account", "Account", "account"]];
  return `<nav class="navbar" aria-label="Main">${items.map(([k, label, ic]) => {
    const badge = k === "home" && showBadge();
    return `<button data-action="tab" data-tab="${k}" ${state.tab === k ? 'aria-current="page"' : ""}>
      <span class="pill">${icon(ic)}${badge ? `<span class="badge" aria-hidden="true">1</span>` : ""}</span>
      <span>${label}${badge ? `<span class="sr-only"> (1 disruption)</span>` : ""}</span></button>`;
  }).join("")}</nav>`;
}
/* ---------- Simulated iOS around the app (prototype chrome, not the product design) ---------- */
const PUSH_DELAY_MS = 3000;
let pushTimer;
const clock = () => (state.phase !== "ended" ? "07:32" : state.early ? "07:35" : "08:55");
const statusbar = () => `<div class="statusbar" aria-hidden="true"><span class="md-typescale-title-small">${clock()}</span>
  <span class="statusbar__icons">${icon("signal")}${icon("wifi")}${icon("battery")}</span></div><span class="notch" aria-hidden="true"></span>`;
const notification = () => `<button class="notif" data-action="open-from-push">
  <span class="notif__head"><span class="notif__icon">${icon("train")}</span><span class="md-typescale-label-medium">HARBOURLINE</span><span class="md-typescale-label-medium notif__time">now</span></span>
  <span class="md-typescale-title-small">${state.phase === "ended" ? "Service is running again" : "Your trip is disrupted"}</span>
  <span class="md-typescale-body-medium">${state.phase === "ended" ? `${ALERT.reason} has ended. ${ORIGINAL.line} has been running normally since ${ALERT.endedAt}. Issued ${ALERT.endedAt} by ${ALERT.issuer}.` : `${ALERT.reason}. ${ALERT.impact} Estimated end ${ALERT.estEnd}. Issued ${ALERT.issued} by ${ALERT.issuer}.`}</span></button>`;

function lockScreen() {
  return `<div class="os os--lock" tabindex="-1" role="region" aria-label="Lock screen">
    <div class="lock__top"><p class="md-typescale-title-medium">Tuesday 8 September</p><p class="lock__clock md-typescale-display-large">${clock()}</p></div>
    <div class="lock__slot" role="status" aria-live="polite">${state.pushShown ? notification() : ""}</div>
    <span class="quick quick--left" aria-hidden="true">${icon("flashlight")}</span><span class="quick quick--right" aria-hidden="true">${icon("camera")}</span>
    <button class="unlock" data-action="unlock"><span class="md-typescale-label-medium">Swipe up to unlock</span><span class="indicator"></span></button></div>`;
}

function startLock() {
  clearTimeout(pushTimer);
  state.os = "lock"; state.pushShown = false; focusTarget = ".os";
  pushTimer = setTimeout(() => {
    state.pushShown = true;
    const slot = $(".lock__slot", phone);
    if (state.os === "lock" && slot) slot.innerHTML = notification(); // live region already in the page, so it is announced
  }, PUSH_DELAY_MS);
}

function ticketDialog() {
  if (state.confirm === null) return "";
  const a = ALTS[state.confirm], inv = a.ticket === "invalid", where = a.mode === "bus" ? a.line : a.line;
  const title = inv ? "Your ticket isn't valid on this trip" : "We can't confirm your ticket";
  const body = inv
    ? `<p>Your ticket isn't accepted on ${where}. You'll need a separate ticket for this trip, or you could be fined.</p><p>Confirmed by the ticketing system.</p>`
    : `<p>The ticketing system hasn't confirmed whether your ticket is valid on ${where}. Check before you travel to avoid a fine.</p>`;
  return `<div class="dialog-scrim" data-action="dismiss-dialog"></div>
  <section class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-body">
    <span class="dialog__icon ${inv ? "dialog__icon--error" : ""}">${icon(inv ? "cancel" : "help")}</span>
    <h2 id="dialog-title" class="md-typescale-headline-small">${title}</h2>
    <div id="dialog-body" class="dialog__body md-typescale-body-medium">${body}</div>
    <div class="dialog__actions"><button class="btn btn--tonal btn--block" data-action="choose-other" data-id="${a.id}">Choose another option</button>
      <button class="btn btn--text btn--block" data-action="switch" data-id="${a.id}" data-confirmed="1">Switch anyway</button></div></section>`;
}

let lastScreen = null, lastSheet = false;
function render() {
  const s = state.tab; // the screen under the sheet
  const hasSheet = state.stack.length > 0;
  if (state.os === "app" && state.phase === "ended" && (s === "home" || hasSheet)) state.endedSeen = true;
  const screens = { home: homeScreen, plan: planScreen, tickets: ticketsScreen, account: accountScreen };
  if (state.os !== "lock") clearTimeout(pushTimer);
  phone.dataset.os = state.os;
  const appHtml = screens[s]() + navbar() + (hasSheet ? sheet() + ticketDialog() : "") +
    (state.snack ? `<div class="snackbar ${hasSheet ? "snackbar--high" : ""}" role="status"><span>${state.snack.text}</span>${state.snack.action ? `<button class="btn btn--text" data-action="${state.snack.action}">${state.snack.label}</button>` : ""}<button class="icon-btn" data-action="dismiss-snack" aria-label="Dismiss">${icon("close")}</button></div>` : "") +
    `<span class="indicator indicator--app" aria-hidden="true"></span>`;
  phone.innerHTML = statusbar() + (state.os === "lock" ? lockScreen() : appHtml);
  phone.dataset.sheet = hasSheet ? "open" : "";
  phone.dataset.snack = state.snack ? "on" : "";
  if (hasSheet && state.confirm !== null) phone.querySelector(".sheet").setAttribute("inert", "");
  if (hasSheet) {
    phone.querySelectorAll(".screen, .navbar").forEach((el) => { el.setAttribute("inert", ""); el.querySelectorAll("[data-focus]").forEach((n) => n.removeAttribute("data-focus")); });
    if (!lastSheet) phone.querySelector(".sheet").classList.add("sheet--enter"), phone.querySelector(".scrim").classList.add("scrim--enter");
  } else if (state.os === "app" && s !== lastScreen) $(".screen", phone)?.classList.add("screen--enter");
  const sheetNow = hasSheet && state.os === "app";
  if (sheetNow && !lastSheet) history.pushState({ sheet: 1 }, ""); // so the back gesture closes the sheet
  else if (!sheetNow && lastSheet && history.state && history.state.sheet) history.back();
  lastSheet = sheetNow;
  lastScreen = state.os === "app" ? s : lastScreen;
  const bar = $(".actionbar", phone), sb = $(".snackbar", phone);
  if (bar && sb) sb.style.setProperty("--bar-height", bar.offsetHeight + "px");
  syncControls();
  if (focusTarget) {
    const el = $(focusTarget, phone) || $(focusTarget) || $("[data-focus]", phone);
    if (el) el.focus({ preventScroll: true });
    focusTarget = null;
  }
}

function syncControls() {
  const p = presetName();
  document.querySelectorAll('input[name="preset"]').forEach((i) => (i.checked = i.value === p));
  document.querySelectorAll('input[name="ctl-notif"]').forEach((i) => (i.checked = i.value === state.notif));
  document.querySelectorAll('input[name="ctl-orig"]').forEach((i) => (i.checked = i.value === state.origStatus));
  document.querySelector('input[name="ctl-perm"]').checked = state.permDenied;
  $("#show-push").disabled = !(state.notif === "push" && !state.permDenied && ((state.phase === "affected" || state.phase === "noalt") && !quiet() || state.phase === "ended" && canSwitchBack()));
}

/* ---------- Actions ---------- */
const SNACK_MS = 10000; // WCAG 2.2.1: at least 10 s, paused while the rider hovers or focuses it, or until dismissed
function armSnack() { clearTimeout(snackTimer); snackTimer = setTimeout(() => { state.snack = null; render(); }, SNACK_MS); }
function snack(text, action, label) {
  state.snack = { text, action, label };
  clearTimeout(snackTimer);
  armSnack();
}
function go(screen, focus) { state.stack.push(screen); focusTarget = focus || "[data-focus]"; }
function toHome() { state.stack = []; state.tab = "home"; focusTarget = "[data-focus]"; }

const actions = {
  tab: (el) => { state.tab = el.dataset.tab; state.stack = []; focusTarget = "[data-focus]"; },
  "open-disruption": () => { state.sheetFull = false; go("disruption"); },
  "open-from-push": () => { state.os = "app"; state.tab = "home"; state.stack = ["disruption"]; state.sheetFull = true; focusTarget = "[data-focus]"; },
  "show-push": () => startLock(),
  unlock: () => { state.os = "app"; state.tab = "home"; state.stack = []; focusTarget = "[data-focus]"; }, // straight into the app
  back: () => { state.stack.pop(); focusTarget = state.stack.length ? "[data-focus]" : "[data-action=open-disruption]"; },
  "close-sheet": () => { state.confirm = null; state.stack = []; focusTarget = "[data-action=open-disruption]"; },
  "choose-other": (el) => { state.confirm = null; state.stack = ["disruption"]; focusTarget = `[data-action=open-alt][data-id="${el.dataset.id}"]`; },
  "dismiss-dialog": () => { const id = state.confirm; state.confirm = null; focusTarget = "[data-action=switch]"; },
  "open-settings": () => { focusTarget = null; snack("Opens your phone's settings (not simulated in this prototype)."); },
  "own-way": () => { record("Suggestions stopped"); state.ownWay = true; state.stack = []; focusTarget = "[data-action=open-disruption]"; snack("Suggestions off for this trip.", "undo-own-way", "Undo"); },
  "undo-own-way": (el) => { if (el.closest(".snackbar")) unrecord((t) => t === "Suggestions stopped"); else record("Suggestions on again"); state.ownWay = false; state.snack = null; clearTimeout(snackTimer); focusTarget = state.stack.length ? "#sheet-title" : "[data-action=open-disruption]"; },
  "dismiss-snack": () => { state.snack = null; clearTimeout(snackTimer); focusTarget = null; },
  "toggle-facts": () => { state.factsOpen = !state.factsOpen; focusTarget = "[data-action=toggle-facts]"; },
  "open-alt": (el) => { state.detailId = Number(el.dataset.id); go("detail"); },
  switch: (el) => {
    const a = ALTS[Number(el.dataset.id)];
    if (a.ticket !== "valid" && !el.dataset.confirmed) { state.confirm = a.id; state.snack = null; clearTimeout(snackTimer); focusTarget = "[data-action=choose-other]"; return; } // valid tickets switch in one tap
    state.confirm = null;
    record(switchedLine(a));
    state.onAlt = a.id; state.ownWay = false; state.stack = ["disruption"]; focusTarget = "[data-focus]";
    snack("Trip switched.", "switch-back", "Undo");
  },
  "switch-back": (el) => {
    if (el.closest(".snackbar")) unrecord((t) => t.startsWith("You switched to"));
    else record(`You switched back to the ${ORIGINAL.dep} on ${ORIGINAL.line}`);
    state.onAlt = null;
    if (state.phase === "ended") { state.phase = "clear"; toHome(); snack("Back on your original trip."); return; }
    state.stack = ["disruption"]; focusTarget = "[data-focus]";
    snack("Back on your original trip.");
  },
  keep: () => { if (state.onAlt !== null) record(`You kept the ${ALTS[state.onAlt].dep} on ${ALTS[state.onAlt].line}`); state.phase = "clear"; toHome(); snack("Keeping your current trip."); },
  dismiss: () => { state.dismissed = true; toHome(); },
  recheck: () => snack("Still no alternative. We will show options here as soon as there are any."),
  "search-plan": () => { state.stack = []; state.tab = "plan"; focusTarget = "[data-focus]"; },
  "open-tickets": () => { state.stack = []; state.tab = "tickets"; focusTarget = "[data-focus]"; },
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const act = el.dataset.action;
  if (el.closest(".snackbar")) { state.snack = null; clearTimeout(snackTimer); }
  if (actions[act]) { actions[act](el); render(); }
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.closest(".controls")) { state.snack = null; state.confirm = null; clearTimeout(snackTimer); }
  if (t.name === "preset") { Object.assign(state, { early: false, endedSeen: false, dismissed: false }, PRESETS[t.value], { os: "app", ownWay: false });
    state.log = state.onAlt === null ? [] : [{ t: "07:30", text: switchedLine(ALTS[state.onAlt]) }]; /* preset "already switched" scenarios */ toHome(); focusTarget = null; }
  else if (t.name === "ctl-notif") { state.notif = t.value; focusTarget = null; }
  else if (t.name === "ctl-perm") { state.permDenied = t.checked; focusTarget = null; }
  else if (t.name === "ctl-orig") { state.origStatus = t.value; focusTarget = null; }
  else if (t.name === "notif") { state.notif = t.value; focusTarget = `input[name="notif"][value="${t.value}"]`; }
  else if (t.name === "marketing") { state.marketing = t.checked; focusTarget = 'input[name="marketing"]'; }
  else return;
  render();
});
$("#theme").addEventListener("change", (e) => { document.documentElement.className = e.target.value; });
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab" && state.os === "app" && state.stack.length) { // keep focus inside the modal sheet
    const items = [...phone.querySelectorAll(state.confirm !== null ? ".dialog button:not([disabled])" : ".sheet button:not([disabled])")].filter((b) => b.getClientRects().length);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1], cur = document.activeElement;
    if (!phone.contains(cur) || !cur.closest(state.confirm !== null ? ".dialog" : ".sheet")) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && cur === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
    return;
  }
  if (e.key !== "Escape") return;
  if (state.os !== "app") { state.os = "app"; focusTarget = "#show-push"; render(); }
  else if (state.confirm !== null) { actions["dismiss-dialog"](); render(); } // Escape closes the dialog only
  else if (state.stack.length) { actions["close-sheet"](); render(); } // Escape closes the sheet
});
const holdSnack = (e) => { if (e.target.closest && e.target.closest(".snackbar")) clearTimeout(snackTimer); };
const resumeSnack = (e) => { if (state.snack && e.target.closest && e.target.closest(".snackbar")) armSnack(); };
phone.addEventListener("focusin", holdSnack); phone.addEventListener("mouseover", holdSnack);
phone.addEventListener("focusout", resumeSnack); phone.addEventListener("mouseout", resumeSnack);
window.addEventListener("popstate", () => { // back gesture / browser back closes the sheet
  if (state.confirm !== null) { actions["dismiss-dialog"](); history.pushState({ sheet: 1 }, ""); render(); }
  else if (state.stack.length) { actions["close-sheet"](); render(); }
});

render();
