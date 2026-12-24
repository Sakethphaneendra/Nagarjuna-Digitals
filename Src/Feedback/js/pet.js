/*
 * The shop's mascot. One element stays on the page for the whole visit and
 * acts out short scripts: walk in, ask, react, celebrate, apologise.
 * With "reduce motion" switched on it only changes pose.
 */
(function (root) {
  const ND = (root.ND = root.ND || {});
  const POSES = ["side", "stand", "wave", "clipboard", "jump", "wink", "think", "sorry"];
  const FOLDER = new URL("../assets/pet/", document.currentScript.src).href;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const MOVES = {
    walkIn: [
      Array.from({ length: 11 }, (_, i) => ({
        transform: `translate(${(10 - i) * 13}%, ${i % 2 ? -5 : 0}%) rotate(${i === 10 ? 0 : i % 4 < 2 ? 4 : -4}deg)`,
      })),
      { duration: 1500, easing: "linear" },
    ],
    hop: [
      [
        { transform: "none" },
        { transform: "scale(1.07, 0.9)", offset: 0.2 },
        { transform: "translateY(-13%) scale(0.96, 1.05)", offset: 0.5 },
        { transform: "scale(1.06, 0.93)", offset: 0.8 },
        { transform: "none" },
      ],
      { duration: 460, easing: "ease-out" },
    ],
    sway: [
      [0, -4, 4, -4, 4, 0].map((deg) => ({ transform: `rotate(${deg}deg)` })),
      { duration: 1100, easing: "ease-in-out" },
    ],
    tilt: [
      [0, -5, -5, 0].map((deg) => ({ transform: `rotate(${deg}deg)` })),
      { duration: 1000, easing: "ease-in-out" },
    ],
    tremble: [
      [0, -1.2, 1.2, -1.2, 1.2, -1.2, 0].map((x) => ({ transform: `translateX(${x}%)` })),
      { duration: 600 },
    ],
  };

  // How the pet moves when it takes a pose as a reaction.
  const REACTION_MOVE = { jump: "hop", wink: "hop", think: "tilt", sorry: "tremble" };

  ND.createPet = function createPet() {
    const { h } = ND.ui;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const frames = Object.fromEntries(POSES.map((name) => [
      name,
      h("img", { class: "pet__frame", src: `${FOLDER}${name}.webp`, alt: "", width: 700, height: 600 }),
    ]));
    const actor = h("div", { class: "pet__actor" },
      h("div", { class: "pet__breath" }, Object.values(frames)));
    const element = h("div", { class: "pet", "aria-hidden": "true" },
      h("span", { class: "pet__shadow" }), actor);

    let script = 0; // starting a new script stops the previous one

    async function pose(name, id) {
      await frames[name].decode().catch(() => {}); // never swap to a blank frame
      if (id !== script) return;
      for (const [key, frame] of Object.entries(frames)) frame.classList.toggle("is-shown", key === name);
    }

    async function move(name) {
      if (reduceMotion.matches) return;
      await actor.animate(...MOVES[name]).finished.catch(() => {});
    }

    /** Steps: { pose, move, wait }. They run in order; loop repeats them. */
    async function run(steps, { loop = false } = {}) {
      const id = ++script;
      actor.getAnimations().forEach((animation) => animation.cancel());
      do {
        for (const step of steps) {
          if (step.pose) await pose(step.pose, id);
          if (id !== script) return false;
          if (step.move) await move(step.move);
          if (step.wait) await wait(step.wait);
          if (id !== script) return false;
        }
      } while (loop && !reduceMotion.matches);
      return true;
    }

    const greeting = [{ pose: "wave", move: "sway" }, { pose: "stand", wait: 4500 }];

    return {
      element,
      async enter() {
        const done = await run([{ pose: "side", move: "walkIn" }, { pose: "stand", move: "hop" }]);
        if (done) run(greeting, { loop: true });
      },
      rest: () => run([]),
      greet: () => run(greeting, { loop: true }),
      ask: () => run([{ pose: "clipboard", move: "hop", wait: 5000 }], { loop: true }),
      react: (name) => run([{ pose: name, move: REACTION_MOVE[name] }]),
      celebrate: () => run([
        { pose: "jump", move: "hop" }, { move: "hop" }, { wait: 900 }, { pose: "wink", move: "hop" },
      ]),
      thumbsUp: () => run([{ pose: "wink", move: "hop", wait: 5000 }], { loop: true }),
      apologise: () => run([
        { pose: "sorry", move: "tremble", wait: 3200 }, { pose: "think", move: "tilt", wait: 2600 },
      ], { loop: true }),
    };
  };
})(globalThis);
