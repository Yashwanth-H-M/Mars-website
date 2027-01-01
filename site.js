// The examples run entirely on this page. No model, extension or remote storage is involved.
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const menu = $(".menu");
const nav = $("#nav");
const compact = matchMedia("(max-width: 759px)");
function orderMenu() {
  toggleMenu(false);
  const actions = $(".actions");
  if (compact.matches) actions.after(nav);
  else actions.before(nav);
}
orderMenu();
compact.addEventListener("change", orderMenu);
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => toggleMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".bar")) toggleMenu(false);
});

const film = $("#movie");
const video = $("video");
for (const link of all(".film")) {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!film.showModal || !video.canPlayType("video/mp4")) return;
    event.preventDefault();
    film.showModal();
    if (!video.hasAttribute("src")) video.src = link.href;
    video.play().catch(() => {
      // The visible native controls allow manual playback when autoplay is blocked.
    });
  });
}
film.addEventListener("close", () => {
  video.pause();
  video.currentTime = 0;
});
for (const dialog of all("dialog")) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
}
$(".fare").addEventListener("click", () => $("#flights").showModal());
const replay = $("#replay");
replay.addEventListener("click", () => {
  if (reduced.matches) {
    $("#flights").showModal();
    return;
  }
  if ($(".sample").classList.contains("in-play")) return;
  $(".sample").classList.add("in-play");
  replay.setAttribute("aria-disabled", "true");
  $(".fare").disabled = true;
  $("#sample-status").textContent = "Comparing sample flights…";
  setTimeout(() => {
    $(".sample").classList.remove("in-play");
    replay.removeAttribute("aria-disabled");
    $(".fare").disabled = false;
    $("#sample-status").textContent = "The cheapest nonstop flight costs $742.";
  }, 2500);
});

// Keep the original budget and item filters. A shortlist changes only the sample catalog.
const catalog = all("#catalog li");
const budget = $("#budget");
const operation = $("#operation");
const result = $("#result");
const run = $("#run");
const stop = $("#stop");
const reset = $("#reset");
let mode = "agent";
let taskTimer;
let reviewing = false;
const explanations = {
  chat: "Ask which items fit the budget. The catalog stays unchanged.",
  agent: "Review the matches before adding them to the list.",
  turbo: "Add matching items to the sample list without a review.",
};
function setBusy(busy) {
  budget.disabled = operation.disabled = busy;
  run.hidden = busy;
  stop.hidden = !busy;
}
function clearExample() {
  clearTimeout(taskTimer);
  reviewing = false;
  setBusy(false);
  for (const item of catalog) item.classList.remove("match", "unmatched");
  $("#run span").textContent = "Run example";
  $("#state").textContent = mode[0].toUpperCase() + mode.slice(1);
  result.textContent = explanations[mode];
}
for (const choice of all("[data-mode]")) {
  choice.addEventListener("click", () => {
    for (const other of all("[data-mode]")) other.setAttribute("aria-pressed", String(choice === other));
    mode = choice.dataset.mode;
    clearExample();
  });
}
budget.addEventListener("change", clearExample);
operation.addEventListener("change", clearExample);
reset.addEventListener("click", () => {
  budget.selectedIndex = operation.selectedIndex = 0;
  clearExample();
});
stop.addEventListener("click", () => {
  clearExample();
  result.textContent = "Stopped. Nothing was added.";
  run.focus({ preventScroll: true });
});

function matches() {
  const limit = Number(budget.value.slice(1)) * 100;
  const items = catalog
    .filter(
      (item) => item.querySelector("small").textContent === "Kitchen" && Number(item.dataset.price) <= limit,
    )
    .sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
  return operation.value === "first" ? items.slice(0, 1) : items;
}
function describe(items) {
  return items
    .map(
      (item) =>
        item.children[1].firstChild.textContent.trim() + " (" + item.querySelector("b").textContent + ")",
    )
    .join(", ");
}
function applyList(items) {
  for (const item of catalog) item.classList.add(items.includes(item) ? "match" : "unmatched");
  result.textContent = "Added to sample list — " + describe(items) + ".";
  reviewing = false;
  $("#run span").textContent = "Run again";
}
function completeExample() {
  const returnFocus = document.activeElement === stop;
  setBusy(false);
  const items = matches();
  if (!items.length) result.textContent = "No kitchen items match this budget. Try a higher price.";
  else if (mode === "chat") result.textContent = "Within budget — " + describe(items) + ".";
  else if (mode === "agent") {
    reviewing = true;
    $("#run span").textContent = "Add to sample list";
    result.textContent = "Add " + describe(items) + "?";
  } else applyList(items);
  if (returnFocus) run.focus({ preventScroll: true });
}
run.addEventListener("click", () => {
  if (reviewing) return applyList(matches());
  const focusStop = document.activeElement === run;
  clearExample();
  setBusy(true);
  if (focusStop) stop.focus({ preventScroll: true });
  result.textContent = "Reading the four sample items…";
  taskTimer = setTimeout(() => {
    result.textContent = "Checking kitchen prices against " + budget.value + "…";
    taskTimer = setTimeout(completeExample, 800);
  }, 700);
});

const address = $("#address");
const copy = $("#copy");
let copyFeedback;
function clearCopy() {
  clearTimeout(copyFeedback);
  $("#copied").textContent = "";
  $("#copy span").textContent = "Copy";
}
for (const browser of all("[data-browser]")) {
  browser.addEventListener("click", () => {
    const edge = browser.dataset.browser === "edge";
    for (const other of all("[data-browser]")) other.setAttribute("aria-pressed", String(browser === other));
    $("#browser-name").textContent = edge ? "Edge’s" : "Chrome’s";
    address.textContent = browser.dataset.browser + "://extensions";
    $("#browser-note").textContent = edge
      ? "These steps use Edge’s developer mode. Some Chrome-specific features may differ in Edge."
      : "Use Chrome 125 or newer. Review the requested permissions before installing.";
    clearCopy();
  });
}
copy.addEventListener("click", async () => {
  const text = address.textContent;
  clearCopy();
  try {
    await navigator.clipboard.writeText(text);
    if (address.textContent !== text) return;
    $("#copied").textContent = "Copied " + text;
    $("#copy span").textContent = "Copied!";
    copyFeedback = setTimeout(clearCopy, 2400);
  } catch {
    if (address.textContent !== text) return;
    window.getSelection()?.selectAllChildren(address);
    $("#copied").textContent = "Address selected. Use your device’s Copy command.";
    $("#copy span").textContent = "Selected";
    copyFeedback = setTimeout(clearCopy, 4000);
  }
});
