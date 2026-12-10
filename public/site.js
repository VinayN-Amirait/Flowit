document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const mobile = matchMedia("(max-width: 1120px)");

function showMenu(open) {
  if (!menu || !navigation) return;
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navigation.dataset.open = String(open);
}

if (menu && navigation) {
  menu.addEventListener("click", () => showMenu(menu.getAttribute("aria-expanded") !== "true"));
  navigation.addEventListener("click", event => {
    if (event.target.closest("a")) showMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!menu.contains(event.target) && !navigation.contains(event.target)) showMenu(false);
  });
  mobile.addEventListener("change", () => showMenu(false));
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const counterObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      counterObserver.unobserve(entry.target);
      const { count, suffix } = entry.target.dataset;
      const targetNumber = Number(count);
      const start = performance.now();
      function advance(now) {
        const fraction = Math.min(1, (now - start) / 810);
        const value = Math.round(targetNumber * (1 - (1 - fraction) ** 3));
        entry.target.textContent = value + suffix;
        if (fraction < 1) requestAnimationFrame(advance);
      }
      requestAnimationFrame(advance);
    }
  }, { threshold: 0.45 });
  document.querySelectorAll("[data-count]").forEach(element => counterObserver.observe(element));
}

const filters = Array.from(document.querySelectorAll("[data-filter]"));
if (filters.length) {
  const items = Array.from(document.querySelectorAll("#insight-posts [data-category]"));
  const status = document.querySelector("[data-filter-status]");
  function selectFilter(category, updateURL = false) {
    for (const filter of filters) filter.setAttribute("aria-pressed", String(filter.dataset.filter === category));
    for (const item of items) item.hidden = category !== "All" && item.dataset.category !== category;
    const count = items.filter(item => !item.hidden).length;
    status.textContent = count === 1 ? "1 result shown." : `${count} results shown.`;
    if (updateURL) {
      const target = new URL(location.href);
      if (category === "All") target.searchParams.delete("category");
      else target.searchParams.set("category", category);
      history.replaceState(null, "", target);
    }
  }
  const initial = new URL(location.href).searchParams.get("category");
  selectFilter(filters.some(button => button.dataset.filter === initial) ? initial : "All");
  filters.forEach(button => button.addEventListener("click", () => selectFilter(button.dataset.filter, true)));
}

const shareLink = location.origin + location.pathname;
for (const link of document.querySelectorAll("[data-share]")) {
  const url = new URL(link.href);
  url.searchParams.set("url", shareLink);
  link.href = url.href;
}
const copyButton = document.querySelector("[data-copy-link]");
copyButton?.addEventListener("click", async () => {
  const status = document.querySelector(".share__status");
  try {
    await navigator.clipboard.writeText(shareLink);
    status.textContent = "Link copied.";
  } catch {
    status.textContent = "Copy the article URL from your browser.";
  }
});

const form = document.querySelector("#consultation-form");
if (form) {
  const status = document.querySelector("#form-status");
  const submit = form.querySelector('button[type="submit"]');
  const label = submit.querySelector("span");
  const interest = form.elements.namedItem("interest");
  const token = form.elements.namedItem("token");
  const initialInterest = new URL(location.href).searchParams.get("interest");
  const defaultLabel = label.textContent;

  function setStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state;
    status.hidden = false;
  }

  async function startForm() {
    try {
      const response = await fetch(form.action, { headers: { Accept: "application/json" }, cache: "no-store" });
      const data = await response.json();
      token.value = data.token || "";
      return data;
    } catch {
      return { ready: false, message: "The form is currently unavailable. Please email or WhatsApp FLOWIT." };
    }
  }

  if ([...interest.options].some(option => option.value === initialInterest)) interest.value = initialInterest;
  let configuration = startForm();
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    label.textContent = "Sending…";
    status.hidden = true;
    try {
      let config = await configuration;
      if (!config.ready) {
        configuration = startForm();
        config = await configuration;
      }
      if (!config.ready) {
        setStatus(config.message, "error");
        return;
      }
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        form.reset();
        setStatus(result.message, "success");
        configuration = startForm();
      } else {
        setStatus(result.message || "Your enquiry could not be sent. Please try again or contact FLOWIT directly.", "error");
        if (result.refresh) configuration = startForm();
      }
    } catch {
      setStatus("Your enquiry could not be confirmed. Please try again or contact FLOWIT by email or WhatsApp.", "error");
    } finally {
      submit.disabled = false;
      label.textContent = defaultLabel;
    }
  });
}

