// ========= PERSONALIZE HERE =========
const PERSONAL = {
  title: "Advent Calendar for Friends",
  startDate: "2026-12-01T00:00:00",
  // Replace the {who} token in each day message:
  who: "Friend"
};

// Set to true if you want each friend to have their own unlock progress
// based on their browser (recommended for “friends too”).
const USE_PERSONAL_PROGRESS = true;

const DAYS = 24;

// Put your images in /images as: day1.jpg ... day24.jpg
function imageForDay(day){
  return `images/day${day}.jpg`;
}

// Personalized carols/notes per day (edit these 24 messages)
const carols = {
  1: "Day 1\nDear {who},\nWishing you a cozy start to the season ✨",
  2: "Day 2\nDear {who},\nA little reminder: you’re loved more than you know.",
  3: "Day 3\nDear {who},\nToday’s vibe: hope, kindness, and tiny joys."
  // TODO: Add days 4..24
};

// ===== APP LOGIC =====
const grid = document.getElementById("grid");
const status = document.getElementById("status");
const title = document.getElementById("title");

title.textContent = PERSONAL.title;

const START = new Date(PERSONAL.startDate);

function dayKey(day){
  // If USE_PERSONAL_PROGRESS is true, each browser gets its own saved progress.
  // If false, we still save, but it’s the same storage key in that browser.
  const prefix = USE_PERSONAL_PROGRESS ? "advent-personal" : "advent-shared";
  return `${prefix}-opened-day-${day}`;
}

function isOpened(day){
  return localStorage.getItem(dayKey(day)) === "1";
}

function markOpened(day){
  localStorage.setItem(dayKey(day), "1");
}

function startOfLocal(date){
  const d = new Date(date);
  d.setHours(0,0,0,0);
  return d;
}

function getTodayDayNumber(){
  const now = startOfLocal(new Date());
  const start = startOfLocal(START);

  const msPerDay = 24 * 60 * 60 * 1000;
  const diffDays = Math.floor((now - start) / msPerDay);
  return diffDays + 1; // Day 1 on start date
}

function getCarol(day){
  const msg = carols[day] ?? `Day ${day}\n(Write your message for this day here.)`;
  return msg.replaceAll("{who}", PERSONAL.who);
}

function buildDayCard(day){
  const todayDay = getTodayDayNumber();
  const alreadyOpened = isOpened(day);

  const unlocked = alreadyOpened || (todayDay >= day && todayDay <= DAYS);

  const card = document.createElement("div");
  card.className = "day";

  const button = document.createElement("button");
  button.disabled = !unlocked;

  button.innerHTML = `
    <div class="badge">Day ${day}</div>
    <div class="sub">${alreadyOpened ? "Opened" : (todayDay >= day ? "Open" : "Locked")}</div>
  `;

  const reveal = document.createElement("div");
  reveal.className = "reveal";

  reveal.innerHTML = `
    <img src="${imageForDay(day)}" alt="Day ${day} picture">
    <div class="carol"></div>
  `;

  const carolEl = reveal.querySelector(".carol");
  carolEl.textContent = getCarol(day);

  if (alreadyOpened){
    card.appendChild(reveal);
  } else {
    card.appendChild(button);
  }

  button.addEventListener("click", () => {
    markOpened(day);
    card.innerHTML = "";
    card.appendChild(reveal);
    refreshStatus();
  });

  return card;
}

function refreshStatus(){
  const todayDay = getTodayDayNumber();
  if (todayDay < 1){
    status.textContent = "The calendar starts soon—check back for Day 1.";
  } else if (todayDay > DAYS){
    status.textContent = "Merry Christmas! All days are open.";
  } else {
    status.textContent = `Today is Day ${todayDay}. You can open only today’s window (and any you already opened).`;
  }
}

for (let day = 1; day <= DAYS; day++){
  grid.appendChild(buildDayCard(day));
}
refreshStatus();
