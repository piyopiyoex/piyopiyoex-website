const eventFilters = document.querySelector("#event-filters");
const eventFilterButtons = eventFilters.querySelectorAll("button");
const eventFilterStatus = eventFilters.querySelector('[role="status"]');
const eventList = document.querySelector("#event-list");
const eventDisplayLimit = 5;
const largeEventMinimumSignups = 20;
const tagButtons = [...eventFilterButtons].filter(button => button.value !== "all");

// Each event stores its tag IDs and any verified signup count in index.html.
const events = Array.from(eventList.children, element => {
  const date = element.querySelector("time").dateTime;
  const upcoming = element.querySelector(".event-upcoming");
  if (upcoming) upcoming.hidden = Date.parse(date) <= Date.now();

  const tags = element.dataset.tags?.match(/\S+/g) ?? [];
  if (Number(element.dataset.signups) >= largeEventMinimumSignups) tags.push("large");

  const tagList = document.createElement("div");
  tagList.className = "event-tags";
  for (const button of tagButtons) {
    if (!tags.includes(button.value)) continue;
    const tag = document.createElement("span");
    tag.textContent = button.textContent;
    tagList.append(tag);
  }
  if (tagList.childElementCount > 0) element.lastElementChild.append(tagList);

  return { element, tags, date };
});

events.sort((first, second) => second.date.localeCompare(first.date));
eventList.append(...events.map(event => event.element));

function filterEvents(selectedButton) {
  const category = selectedButton.value;
  let visibleCount = 0;

  for (const { element, tags } of events) {
    const matches = category === "all" || tags.includes(category);
    element.hidden = !matches || visibleCount >= eventDisplayLimit;
    if (!element.hidden) visibleCount++;
  }

  for (const button of eventFilterButtons) {
    button.setAttribute("aria-pressed", String(button === selectedButton));
  }

  eventFilterStatus.textContent = visibleCount === 0 ? "このタグのイベントはありません。" : "";
}

for (const button of eventFilterButtons) {
  button.addEventListener("click", () => filterEvents(button));
}

filterEvents(eventFilters.querySelector('[aria-pressed="true"]'));
eventFilters.hidden = false;
