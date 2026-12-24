/* App state, navigation and screens. */
(function () {
  const { config, createReviewGenerator, createPet } = globalThis.ND;
  const { h, Heading, Button, LinkButton, TextButton, TopBar, OptionTile, ReviewCard } = globalThis.ND.ui;
  const { questions, googleReviewsUrl, unhappyAnswers } = config;

  // Steps: one per question, then the result, then done.
  const RESULT = questions.length;
  const DONE = RESULT + 1;
  const REACTION_TIME = 850; // lets the pet react before the next question

  const freshState = () => ({
    answers: {},
    reviews: [],
    selectedId: null,
    editingId: null,
    copied: false,
  });
  let state = freshState();
  let step = 0;
  let advanceTimer = 0;

  const generate = createReviewGenerator();
  const pet = createPet();
  const topBar = TopBar({ onBack: () => history.back() });
  const content = h("div", { class: "content" });
  // The website's feedback sheet gives its own element; Feedback.html has #app
  const app = globalThis.ND.root ?? document.getElementById("app");
  app.append(topBar.element, h("div", { class: "stage" }, pet.element), content);

  const isUnhappy = () =>
    questions.some((q) => state.answers[q.id] === unhappyAnswers[q.id]);

  /* ---------- Navigation (works with the phone's Back button) ---------- */

  function goTo(next) {
    history.pushState({ feedback: next, depth: (history.state?.depth ?? 0) + 1 }, "");
    show(next);
  }

  function show(next) {
    clearTimeout(advanceTimer);
    // After a reload the answers are gone, so never land past a missing one.
    const missing = questions.findIndex((q) => !state.answers[q.id]);
    const furthest = missing === -1 ? DONE : missing;
    const target = Math.min(next, furthest);
    const direction = target < step ? "back" : "forward";
    step = target;
    state.editingId = null;
    render(direction);
    currentScreen().act();
    topBar.element.scrollIntoView();
    content.querySelector("h1").focus({ preventScroll: true });
  }

  window.addEventListener("popstate", (event) => {
    if (event.state?.feedback != null) return show(event.state.feedback);
    clearTimeout(advanceTimer); // the sheet was closed
    pet.rest();
  });
  app.getRootNode().host?.addEventListener("feedback:open", () => {
    if (step === DONE) state = freshState();
    show(0);
  });

  function currentScreen() {
    if (step < RESULT) {
      return { name: "question", build: QuestionScreen, act: step === 0 ? pet.greet : pet.ask };
    }
    if (isUnhappy()) return { name: "sorry", build: SorryScreen, act: pet.apologise };
    if (step === RESULT) return { name: "reviews", build: ReviewsScreen, act: pet.celebrate };
    return { name: "done", build: DoneScreen, act: pet.thumbsUp };
  }

  /** direction animates a screen change; leave it out for in-place updates. */
  function render(direction) {
    const { name, build } = currentScreen();
    app.dataset.screen = name;
    topBar.update({ canGoBack: step > 0, progress: Math.min(step + 1, RESULT) / RESULT });
    content.replaceChildren(
      h("section", { class: "screen" + (direction ? ` enter-${direction}` : "") }, build()));
  }

  /** Re-render in place, keeping keyboard focus. */
  function refresh(focusSelector) {
    render();
    content.querySelector(focusSelector)?.focus({ preventScroll: true });
  }

  function restart() {
    state = freshState();
    goTo(0);
  }

  /* ---------- Actions ---------- */

  function answer(question, option, tile) {
    if (state.answers[question.id] !== option.id) state.reviews = [];
    state.answers[question.id] = option.id;
    tile.parentElement.querySelectorAll(".option").forEach((el) =>
      el.setAttribute("aria-pressed", String(el === tile)));
    pet.react(option.pet);

    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(() => {
      if (step + 1 === RESULT && !isUnhappy() && !state.reviews.length) suggest();
      goTo(step + 1);
    }, REACTION_TIME);
  }

  /** Writes three new suggestions, keeping any the customer has edited. */
  function suggest() {
    const edited = new Map(state.reviews.filter((r) => r.edited).map((r) => [r.id, r]));
    state.reviews = generate(state.answers).map((r) => edited.get(r.id) ?? r);
    state.selectedId ??= state.reviews.find((r) => r.best).id;
    state.editingId = null;
  }

  const selectedReview = () => state.reviews.find((r) => r.id === state.selectedId);
  const selectedText = () => selectedReview().text.trim();

  function finishEditing() {
    state.editingId = null;
    if (!selectedText()) {
      // An emptied review can't be copied, so write a new one.
      selectedReview().edited = false;
      suggest();
    }
    refresh(".review__edit");
  }

  /**
   * Copies before the new tab opens. The synchronous path goes first because
   * the async clipboard API fails once this page loses focus to the new tab.
   */
  async function copyText(text) {
    const field = h("textarea", { class: "copy-field", readonly: true, "aria-hidden": "true" });
    field.value = text;
    app.append(field); // inside the sheet, where it can be selected
    field.select();
    field.setSelectionRange(0, text.length);
    let copied = false;
    try { copied = document.execCommand("copy"); } catch { /* use the fallback */ }
    field.remove();
    if (copied) return true;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  async function shareOnGoogle() {
    if (!selectedText()) return content.querySelector(".review__editor")?.focus();
    state.copied = await copyText(selectedText());
    const tab = window.open(googleReviewsUrl, "_blank");
    if (tab) tab.opener = null;
    goTo(DONE);
  }

  async function copyAgain() {
    state.copied = await copyText(selectedText());
    refresh("h1");
    pet.thumbsUp();
  }

  /** Opens a chat with the customer's answers filled in; they press send. */
  function whatsappUrl() {
    const answers = questions.map((q) => {
      const chosen = q.options.find((o) => o.id === state.answers[q.id]);
      return `${q.title} ${chosen.label}`;
    });
    const message = ["Hi Nagarjuna Digitals, here is my feedback:", ...answers, "", "What went wrong: "].join("\n");
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /* ---------- Screens: each returns the contents of the page ---------- */

  function QuestionScreen() {
    const question = questions[step];
    return [
      h("p", { class: "count" }, `Question ${step + 1} of ${questions.length}`),
      Heading(question.title),
      h("div", { class: "options", role: "group", "aria-labelledby": "heading" },
        question.options.map((option) =>
          OptionTile({
            option,
            selected: state.answers[question.id] === option.id,
            onSelect: (chosen, tile) => answer(question, chosen, tile),
          }))),
      step === 0 && h("p", { class: "footnote" },
        "Printing shop in Kakinada for flex banners, vinyl printing, posters, business cards and shop boards."),
    ];
  }

  const ReviewsScreen = () => [
    Heading("Thank you! Pick your review"),
    h("div", { class: "reviews", role: "radiogroup", "aria-labelledby": "heading" },
      state.reviews.map((review) =>
        ReviewCard({
          review,
          selected: review.id === state.selectedId,
          editing: review.id === state.editingId,
          onSelect: (id) => {
            state.selectedId = id;
            state.editingId = null;
            refresh(`#review-${id}`);
          },
          onEdit: (id) => {
            state.editingId = id;
            refresh(".review__editor");
          },
          onInput: (id, text) => Object.assign(selectedReview(), { text, edited: true }),
          onDone: finishEditing,
        }))),
    TextButton({
      label: "Show different wording",
      name: "more",
      onClick: () => { suggest(); refresh(".more"); },
    }),
    h("div", { class: "dock" },
      Button({ label: "Share your feedback on Google", onClick: shareOnGoogle }),
      h("p", { class: "dock__note" }, "We’ll copy it. You paste it and choose your stars.")),
  ];

  /** Shown for unhappy answers. Google stays available to every customer. */
  const SorryScreen = () => [
    Heading("Sorry! We will improve."),
    h("p", { class: "lead" },
      "Thank you for your honest feedback. We appreciate it, and we will work on our service and quality."),
    h("div", { class: "actions" },
      config.whatsappNumber && LinkButton({ label: "Tell us on WhatsApp", href: whatsappUrl() }),
      LinkButton({ label: "Share your feedback on Google", href: googleReviewsUrl, outline: true })),
  ];

  const DoneScreen = () => [
    Heading(state.copied ? "Copied! Now paste it on Google" : "Copy this, then paste it on Google"),
    !state.copied && h("p", { class: "manual-copy" }, selectedText()),
    h("ol", { class: "steps" },
      h("li", {}, "Choose your own star rating"),
      h("li", {}, "Press and hold, then tap Paste"),
      h("li", {}, "Edit it if you like, then post")),
    h("div", { class: "actions" },
      LinkButton({ label: "Open Google Reviews", href: googleReviewsUrl }),
      h("div", { class: "actions__row" },
        TextButton({ label: "Copy again", onClick: copyAgain }),
        TextButton({ label: "Start over", onClick: restart }))),
  ];

  history.replaceState({ ...history.state, feedback: 0 }, "");
  render();
  pet.enter();
})();
