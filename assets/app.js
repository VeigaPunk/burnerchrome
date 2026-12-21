(function () {
  const burger = document.querySelector("[data-burger]");
  const mob = document.querySelector("[data-mob]");
  if (burger && mob) {
    const setMenu = (open) => {
      mob.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    burger.addEventListener("click", () => setMenu(!mob.classList.contains("open")));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !mob.classList.contains("open")) return;
      setMenu(false);
      burger.focus();
    });
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    // The first text node is the visible label; the rest names the snippet for screen readers.
    const label = btn.firstChild;
    const idle = label.data;
    let timer;
    btn.addEventListener("click", async () => {
      const code = document.getElementById(btn.dataset.copy);
      try {
        await navigator.clipboard.writeText(code.textContent);
        label.data = "Copied";
      } catch {
        label.data = "Failed";
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.data = idle;
      }, 1600);
    });
  });

  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = [...root.querySelectorAll("[data-tab]")];
    const panes = root.querySelectorAll("[data-pane]");
    const select = (tab) => {
      tabs.forEach((t) => {
        t.setAttribute("aria-selected", String(t === tab));
        t.tabIndex = t === tab ? 0 : -1;
      });
      panes.forEach((p) => {
        p.hidden = p.dataset.pane !== tab.dataset.tab;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const next = {
          ArrowRight: tabs[(i + 1) % tabs.length],
          ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length],
          Home: tabs[0],
          End: tabs[tabs.length - 1],
        }[e.key];
        if (!next) return;
        e.preventDefault();
        select(next);
        next.focus();
      });
    });
  });
})();
