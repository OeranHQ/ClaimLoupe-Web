const picker = document.querySelector("#condition");
const panels = document.querySelectorAll("[data-condition]");
const citations = document.querySelectorAll("[data-author-citation]");

function showCondition() {
  const selected = picker.value;
  for (const panel of panels) {
    panel.hidden = panel.dataset.condition !== selected;
  }
  for (const row of citations) {
    row.classList.toggle("cited", selected === "author");
  }
}

picker.addEventListener("change", showCondition);
showCondition();
picker.closest("label").hidden = false;
