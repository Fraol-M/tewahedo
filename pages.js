// Search the English and Amharic names, even after changing language.
const lookup = document.querySelector("#lookup");
if (lookup) {
  lookup.addEventListener("input", () => {
    const q = lookup.value.trim().toLowerCase();
    let matches = 0;
    document.querySelectorAll(".saints-index li").forEach((item, index) => {
      const day = TewahedoObservances.monthly[index + 1];
      const names = [day.title, day.amharic, day.shortTitle].join(" ").toLowerCase();
      item.hidden = /^\d+$/.test(q) ? Number(q) !== day.day : !names.includes(q);
      if (!item.hidden) matches++;
    });
    document.querySelector("#empty").hidden = matches > 0;
  });
}

// Keep the message local until the visitor chooses how to share it.
const draft = document.querySelector("#draft");
if (draft) {
  const subject = draft.querySelector("#subject");
  const message = draft.querySelector("#message");
  const status = draft.querySelector("#status");
  const show = (text) => {
    status.textContent = text;
    TewahedoI18n.localize(status);
  };
  draft.oninput = () => {
    message.setCustomValidity("");
    status.textContent = "";
    draft.querySelector("[readonly]")?.remove();
  };
  function valid() {
    message.setCustomValidity(message.value.trim() ? "" : TewahedoI18n.t("Write a message first."));
    return draft.reportValidity();
  }
  draft.onsubmit = (event) => {
    event.preventDefault();
    if (valid())
      location.href = "mailto:?subject=" + encodeURIComponent(subject.value) + "&body=" + encodeURIComponent(message.value);
  };
  draft.querySelector("#copy").onclick = async () => {
    if (!valid()) return;
    const content = subject.value + "\n\n" + message.value;
    try {
      await navigator.clipboard.writeText(content);
      show("Draft copied.");
    } catch {
      show("Select and copy the draft below.");
      const area = draft.querySelector("[readonly]") || document.createElement("textarea");
      area.readOnly = true;
      area.setAttribute("aria-labelledby", "status");
      area.value = content;
      draft.append(area);
      area.select();
    }
  };
}
