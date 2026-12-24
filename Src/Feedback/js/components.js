/* Reusable UI pieces. Each returns a DOM element and holds no app state. */
(function (root) {
  const ND = (root.ND = root.ND || {});

  /** Small element builder: h("p", { class: "x", onclick: fn }, "text", child) */
  function h(tag, props = {}, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === false || value == null) continue;
      if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
      else el.setAttribute(key, value === true ? "" : value);
    }
    el.append(...children.flat().filter((child) => child));
    return el;
  }

  // Screen headings take focus on change so screen readers announce them.
  const Heading = (text) => h("h1", { class: "heading", id: "heading", tabindex: "-1" }, text);

  const Button = ({ label, onClick }) =>
    h("button", { type: "button", class: "button", onclick: onClick }, label);

  const LinkButton = ({ label, href, outline = false }) =>
    h("a", {
      class: "button" + (outline ? " button--outline" : ""), href, target: "_blank", rel: "noopener",
    }, label);

  const TextButton = ({ label, onClick, name = "" }) =>
    h("button", { type: "button", class: `text-button ${name}`, onclick: onClick }, label);

  /** Stays on the page for the whole visit, so the bar can fill smoothly. */
  function TopBar({ onBack }) {
    const fill = h("span", { class: "topbar__fill" });
    const backButton = h("button", {
      type: "button", class: "topbar__back", "aria-label": "Go back", onclick: onBack,
    });
    const element = h("header", { class: "topbar" },
      backButton,
      h("p", { class: "topbar__name" }, "Nagarjuna Digitals"),
      h("div", { class: "topbar__track", "aria-hidden": "true" }, fill));
    return {
      element,
      update({ canGoBack, progress }) {
        backButton.hidden = !canGoBack;
        fill.style.transform = `scaleX(${progress})`;
      },
    };
  }

  const OptionTile = ({ option, selected, onSelect }) =>
    h("button", {
      type: "button",
      class: "option",
      "aria-pressed": String(selected),
      onclick: (event) => onSelect(option, event.currentTarget),
    },
      h("span", { class: "option__emoji", "aria-hidden": "true" }, option.emoji),
      h("span", {}, option.label));

  /** One review suggestion. The whole card is the radio button's label. */
  function ReviewCard({ review, selected, editing, onSelect, onEdit, onInput, onDone }) {
    const badge = review.best && h("span", { class: "review__badge" }, "Best Pick ⭐");
    const editor = editing && h("textarea", {
      class: "review__editor", rows: "6", "aria-label": "Edit your review",
      oninput: (event) => onInput(review.id, event.target.value),
    });
    if (editor) editor.value = review.text;

    return h("div", { class: "review" + (selected ? " is-selected" : "") },
      editing
        ? [badge, editor]
        : h("label", { class: "review__pick" },
            h("input", {
              type: "radio", name: "review", id: `review-${review.id}`, class: "visually-hidden",
              checked: selected, onchange: () => onSelect(review.id),
            }),
            badge,
            h("span", { class: "review__text" }, review.text)),
      selected && TextButton({
        label: editing ? "Done editing" : "Edit",
        name: "review__edit",
        onClick: () => (editing ? onDone() : onEdit(review.id)),
      }));
  }

  ND.ui = { h, Heading, Button, LinkButton, TextButton, TopBar, OptionTile, ReviewCard };
})(globalThis);
