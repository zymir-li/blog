const bar = document.querySelector<HTMLElement>(".reading");
const menu = bar?.querySelector("details");
const nav = menu?.querySelector("nav");
if (bar) {
  const syncBar = () => bar.classList.toggle("scrolled", scrollY > 12);
  syncBar();
  window.addEventListener("scroll", syncBar, { passive: true });
}

if (bar && menu && nav) {
  const summary = menu.querySelector("summary")!;
  const links = Array.from(nav.querySelectorAll("a"));
  const headings = links.map(link =>
    document.getElementById(decodeURIComponent(link.hash.slice(1)))
  );
  let current: HTMLAnchorElement | undefined;
  let frame = 0;
  const update = () => {
    frame = 0;

    if (!menu.open) return;
    const boundary = Math.min(180, innerHeight * 0.25);
    let index = headings.findLastIndex(
      el => el && el.getBoundingClientRect().top <= boundary
    );
    if (
      scrollY > 0 &&
      scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    ) {
      const selected = headings.findIndex(
        el => el?.matches(":target") && el.getBoundingClientRect().top >= 0
      );
      index = selected >= 0 ? selected : links.length - 1;
    }
    const link = links[Math.max(index, 0)];
    if (!link) return;
    if (link !== current) {
      current?.removeAttribute("aria-current");
      link.setAttribute("aria-current", "location");
      current = link;
    }
    const y = link.offsetTop;
    nav.style.setProperty("--position", y + link.offsetHeight / 2 - 8 + "px");
    if (
      y < nav.scrollTop ||
      y + link.offsetHeight > nav.scrollTop + nav.clientHeight
    )
      nav.scrollTop = Math.max(0, y - nav.clientHeight / 2);
  };
  const refresh = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  menu.addEventListener("toggle", refresh);
  window.addEventListener("hashchange", refresh);
  window.addEventListener("scroll", refresh, { passive: true });
  window.addEventListener("resize", refresh);
  new ResizeObserver(refresh).observe(document.querySelector("main")!);
  nav.addEventListener("click", e => {
    if (e.target instanceof Element && e.target.closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      summary.focus({ preventScroll: true });
    }
  });
  for (const event of ["pointerdown", "focusin"]) {
    document.addEventListener(event, e => {
      if (menu.open && e.target instanceof Node && !menu.contains(e.target))
        menu.open = false;
    });
  }
}

for (const pre of document.querySelectorAll<HTMLPreElement>(
  "main pre.astro-code"
)) {
  const code = pre.querySelector("code");
  if (!code) continue;
  const block = document.createElement("div");
  block.className = "snippet";
  const tools = document.createElement("div");
  tools.className = "snippet-tools";
  const copy = document.createElement("button");
  const initial = "复制";
  copy.textContent = initial;
  copy.setAttribute("aria-live", "polite");
  let reset = 0;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent || "");
      copy.textContent = "已复制";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      copy.textContent = "已选中，请手动复制";
    }
    clearTimeout(reset);
    reset = window.setTimeout(() => (copy.textContent = initial), 2000);
  };
  tools.append(copy);
  pre.before(block);
  block.append(pre, tools);
}

// Let the browser size columns from their content. Only the table scrolls.
for (const table of document.querySelectorAll("main table")) {
  const wrapper = document.createElement("div");
  wrapper.className = "table-scroll";
  table.before(wrapper);
  wrapper.append(table);
}
