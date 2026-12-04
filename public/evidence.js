const picker = document.querySelector(".condition-picker");
const trigger = picker.querySelector(".condition-trigger");
const value = picker.querySelector(".condition-value");
const list = picker.querySelector(".condition-options");
const options = Array.from(list.querySelectorAll("[role='option']"));
const panels = document.querySelectorAll("[data-condition]");
const citations = document.querySelectorAll("[data-author-citation]");

let selected = 0;
let active = 0;

function setActive(index) {
  options[active].classList.remove("is-active");
  active = index;
  options[active].classList.add("is-active");
  trigger.setAttribute("aria-activedescendant", options[active].id);
}

function openPicker() {
  list.hidden = false;
  trigger.setAttribute("aria-expanded", "true");
  setActive(selected);
}

function closePicker() {
  list.hidden = true;
  trigger.setAttribute("aria-expanded", "false");
  trigger.removeAttribute("aria-activedescendant");
  options[active].classList.remove("is-active");
}

function selectCondition(index) {
  selected = index;
  const option = options[index];
  const mode = option.dataset.mode;
  options.forEach((item) => item.setAttribute("aria-selected", String(item === option)));
  value.textContent = option.lastElementChild.textContent;
  trigger.dataset.mode = mode;

  for (const panel of panels) {
    panel.hidden = panel.dataset.condition !== mode;
  }
  for (const row of citations) {
    row.classList.toggle("cited", mode === "author");
  }

  closePicker();
}

trigger.addEventListener("click", () => {
  if (list.hidden) openPicker();
  else closePicker();
});

trigger.addEventListener("keydown", (event) => {
  const wasOpen = !list.hidden;
  switch (event.key) {
    case "ArrowDown":
    case "ArrowUp": {
      event.preventDefault();
      if (!wasOpen) {
        openPicker();
        return;
      }
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActive(Math.max(0, Math.min(active + direction, options.length - 1)));
      break;
    }
    case "Home":
    case "End":
      event.preventDefault();
      if (!wasOpen) openPicker();
      setActive(event.key === "Home" ? 0 : options.length - 1);
      break;
    case "Enter":
    case " ":
      event.preventDefault();
      if (wasOpen) selectCondition(active);
      else openPicker();
      break;
    case "Escape":
      if (wasOpen) {
        event.preventDefault();
        closePicker();
      }
      break;
    case "Tab":
      closePicker();
      break;
    default: {
      if (event.key.length !== 1 || event.altKey || event.ctrlKey || event.metaKey) return;
      const index = options.findIndex((option) =>
        option.textContent.trim().toLowerCase().startsWith(event.key.toLowerCase()),
      );
      if (index < 0) return;
      event.preventDefault();
      if (wasOpen) setActive(index);
      else selectCondition(index);
    }
  }
});

list.addEventListener("mousedown", (event) => event.preventDefault());
list.addEventListener("click", (event) => {
  const index = options.indexOf(event.target.closest("[role='option']"));
  if (index >= 0) selectCondition(index);
});

document.addEventListener("click", (event) => {
  if (!list.hidden && !picker.contains(event.target)) closePicker();
});
picker.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !picker.contains(event.relatedTarget)) closePicker();
});

picker.hidden = false;
