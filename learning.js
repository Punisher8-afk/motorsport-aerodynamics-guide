(() => {
  const anatomy = document.querySelector("#aero-anatomy-demo");
  if (anatomy) {
    const parts = {
      "front-wing": {
        kicker: "01 · Front wing",
        title: "Guide the air at the front",
        copy: "The front wing creates front-end downforce and helps direct airflow around the front wheels and toward the floor.",
        tradeoff: "More front-wing load can add drag and must stay balanced with the rear of the car."
      },
      floor: {
        kicker: "02 · Floor",
        title: "Build downforce underneath",
        copy: "The shaped underbody guides air beneath the car. In modern F1, the floor is a major source of downforce when its airflow stays attached and stable.",
        tradeoff: "Floor performance is sensitive to ride height and disturbances; more downforce is not free of drag or setup compromises."
      },
      diffuser: {
        kicker: "03 · Diffuser",
        title: "Manage the air leaving the floor",
        copy: "The diffuser expands toward the rear and helps manage the flow exiting beneath the car, supporting the underbody's pressure and downforce effect.",
        tradeoff: "If the flow separates or becomes unstable, the underbody can lose aerodynamic performance."
      },
      "rear-wing": {
        kicker: "04 · Rear wing",
        title: "Add rear grip",
        copy: "The rear wing redirects airflow to create downforce over the back of the car, helping provide aerodynamic load to the rear tyres.",
        tradeoff: "A larger wing angle can add rear grip, but also increases drag and can reduce straight-line speed."
      }
    };
    const kicker = anatomy.querySelector("#part-kicker");
    const title = anatomy.querySelector("#part-title");
    const copy = anatomy.querySelector("#part-copy");
    const tradeoff = anatomy.querySelector("#part-tradeoff");

    function selectPart(key) {
      const part = parts[key];
      if (!part) return;
      anatomy.querySelectorAll("[data-aero-part]").forEach((control) => {
        control.setAttribute("aria-pressed", String(control.dataset.aeroPart === key));
      });
      kicker.textContent = part.kicker;
      title.textContent = part.title;
      copy.textContent = part.copy;
      tradeoff.textContent = part.tradeoff;
    }

    anatomy.addEventListener("click", (event) => {
      const control = event.target.closest("[data-aero-part]");
      if (control && anatomy.contains(control)) selectPart(control.dataset.aeroPart);
    });
    anatomy.addEventListener("keydown", (event) => {
      const control = event.target.closest(".anatomy-hotspot");
      if (!control || !anatomy.contains(control) || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      selectPart(control.dataset.aeroPart);
    });
  }

  const tracks = document.querySelector("#track-setup-demo");
  if (tracks) {
    const summaries = {
      monaco: "Monaco scenario selected: put cornering grip first, while accepting more drag on the straights.",
      monza: "Monza scenario selected: reduce drag for the long straights, while preserving enough aerodynamic grip for corners and braking."
    };
    const summary = document.querySelector("#track-summary");
    tracks.addEventListener("click", (event) => {
      const button = event.target.closest("[data-track-select]");
      if (!button || !tracks.contains(button)) return;
      const selectedTrack = button.dataset.trackSelect;
      tracks.querySelectorAll("[data-track-select]").forEach((control) => {
        control.setAttribute("aria-pressed", String(control === button));
      });
      tracks.querySelectorAll("[data-track-card]").forEach((card) => {
        card.classList.toggle("is-selected", card.dataset.trackCard === selectedTrack);
      });
      summary.textContent = summaries[selectedTrack];
    });
  }

  const quiz = document.querySelector("#aero-quiz");
  if (quiz) {
    const feedback = quiz.querySelector("#quiz-feedback");
    const answers = { q1: "four", q2: "tyre-load", q3: "straights" };
    quiz.addEventListener("submit", (event) => {
      event.preventDefault();
      const unanswered = Object.keys(answers).find((name) => !quiz.querySelector(`input[name="${name}"]:checked`));
      if (unanswered) {
        feedback.textContent = "Choose one answer for each question before checking your score.";
        quiz.querySelector(`input[name="${unanswered}"]`).focus();
        return;
      }
      const score = Object.entries(answers).reduce((total, [name, correctAnswer]) => {
        return total + Number(quiz.querySelector(`input[name="${name}"]:checked`).value === correctAnswer);
      }, 0);
      feedback.textContent = score === 3
        ? "3 out of 3 — great work. You have the key aero ideas."
        : `${score} out of 3 correct. Revisit the guide, change any answers you want, and try again.`;
    });
  }

  const groundEffect = document.querySelector("#ground-effect-demo");
  if (groundEffect) {
    const svg = groundEffect.querySelector("#ground-effect-svg");
    const attachedFlow = groundEffect.querySelector("#ground-flow-attached");
    const disturbedFlow = groundEffect.querySelector("#ground-flow-disturbed");
    const summary = groundEffect.querySelector("#ground-summary");
    const explanations = {
      attached: "With suitably controlled, attached flow, the underbody can create lower pressure beneath the car. The pressure difference adds load toward the track.",
      disturbed: "If underfloor flow separates or becomes unstable, the pressure difference can weaken or fluctuate. A very low ride height is not automatically better."
    };
    groundEffect.addEventListener("click", (event) => {
      const button = event.target.closest("[data-ground-mode]");
      if (!button || !groundEffect.contains(button)) return;
      const mode = button.dataset.groundMode;
      groundEffect.querySelectorAll("[data-ground-mode]").forEach((control) => {
        control.setAttribute("aria-pressed", String(control === button));
      });
      attachedFlow.style.display = mode === "attached" ? "" : "none";
      disturbedFlow.style.display = mode === "disturbed" ? "" : "none";
      svg.classList.toggle("is-disturbed", mode === "disturbed");
      summary.textContent = explanations[mode];
    });
  }

  const wakeDemo = document.querySelector("#wake-demo");
  if (wakeDemo) {
    const svg = wakeDemo.querySelector("#wake-svg");
    const straightFlow = wakeDemo.querySelector("#wake-flow-straight");
    const cornerFlow = wakeDemo.querySelector("#wake-flow-corner");
    const label = wakeDemo.querySelector("#wake-mode-label");
    const summary = wakeDemo.querySelector("#wake-summary");
    const modes = {
      straight: {
        label: "Straight · slipstream",
        summary: "On a straight, a car tucked into the wake can face less air resistance and gain a slipstream benefit. The effect varies with spacing, speed, and conditions."
      },
      corner: {
        label: "Corner · disturbed air",
        summary: "In a corner, a turbulent wake can make the following car's wings and floor less effective or less consistent, reducing available aerodynamic grip."
      }
    };
    wakeDemo.addEventListener("click", (event) => {
      const button = event.target.closest("[data-wake-mode]");
      if (!button || !wakeDemo.contains(button)) return;
      const mode = button.dataset.wakeMode;
      wakeDemo.querySelectorAll("[data-wake-mode]").forEach((control) => {
        control.setAttribute("aria-pressed", String(control === button));
      });
      straightFlow.style.display = mode === "straight" ? "" : "none";
      cornerFlow.style.display = mode === "corner" ? "" : "none";
      svg.dataset.mode = mode;
      label.textContent = modes[mode].label;
      summary.textContent = modes[mode].summary;
    });
  }

  const challenge = document.querySelector("#setup-challenge");
  if (challenge) {
    const scenarios = [
      {
        title: "Tight street circuit",
        prompt: "A track has many slow corners and short straights. Which aero priority is the better starting point?",
        answer: "downforce",
        right: "A higher-downforce bias can help the tyres through the corners. The trade-off is more drag on the short straights.",
        wrong: "For this layout, cornering grip is the stronger starting priority. More downforce usually brings more drag."
      },
      {
        title: "Long, fast circuit",
        prompt: "The lap has long straights and fewer demanding corners. Which priority may help the car reach higher speed?",
        answer: "low-drag",
        right: "Reducing drag can help on long straights. The team still needs enough downforce for braking and corners.",
        wrong: "With long straights, reducing drag is often a useful priority. The team must still keep enough grip for the corners."
      },
      {
        title: "Electric highway drive",
        prompt: "A road EV is cruising at highway speed and the goal is to use less energy. What should the shape prioritize?",
        answer: "low-drag",
        right: "Lower drag can reduce the energy needed to push through the air at highway speed, while stability and safety remain essential.",
        wrong: "For highway efficiency, reducing drag is usually the useful direction. A road car still needs safe, stable handling."
      }
    ];
    const progress = challenge.querySelector("#challenge-progress");
    const scoreOutput = challenge.querySelector("#challenge-score");
    const title = challenge.querySelector("#challenge-scenario");
    const prompt = challenge.querySelector("#challenge-prompt");
    const options = challenge.querySelector("#challenge-options");
    const feedback = challenge.querySelector("#challenge-feedback");
    const next = challenge.querySelector("#challenge-next");
    const badge = challenge.querySelector("#challenge-badge");
    const badgeTitle = challenge.querySelector("#challenge-badge-title");
    const badgeCopy = challenge.querySelector("#challenge-badge-copy");
    let scenarioIndex = 0;
    let score = 0;
    let answered = false;
    let complete = false;

    function renderScenario() {
      const scenario = scenarios[scenarioIndex];
      answered = false;
      progress.textContent = `Scenario ${scenarioIndex + 1} of ${scenarios.length}`;
      scoreOutput.textContent = `On target · ${score}/${scenarios.length}`;
      title.textContent = scenario.title;
      prompt.textContent = scenario.prompt;
      options.hidden = false;
      challenge.querySelectorAll("[data-challenge-answer]").forEach((button) => {
        button.disabled = false;
        button.setAttribute("aria-pressed", "false");
      });
      feedback.textContent = "Make your choice to reveal the trade-off.";
      badge.hidden = true;
      next.hidden = true;
      next.textContent = scenarioIndex === scenarios.length - 1 ? "See your result" : "Next scenario";
    }

    challenge.addEventListener("click", (event) => {
      const choice = event.target.closest("[data-challenge-answer]");
      if (choice && challenge.contains(choice) && !answered) {
        const scenario = scenarios[scenarioIndex];
        answered = true;
        const isCorrect = choice.dataset.challengeAnswer === scenario.answer;
        if (isCorrect) score += 1;
        challenge.querySelectorAll("[data-challenge-answer]").forEach((button) => {
          button.disabled = true;
          button.setAttribute("aria-pressed", String(button === choice));
        });
        scoreOutput.textContent = `On target · ${score}/${scenarios.length}`;
        feedback.textContent = isCorrect ? scenario.right : scenario.wrong;
        next.hidden = false;
        return;
      }

      if (!event.target.closest("#challenge-next")) return;
      if (complete) {
        scenarioIndex = 0;
        score = 0;
        complete = false;
        renderScenario();
        return;
      }
      if (scenarioIndex < scenarios.length - 1) {
        scenarioIndex += 1;
        renderScenario();
        return;
      }

      complete = true;
      progress.textContent = "Challenge complete";
      scoreOutput.textContent = `Final score · ${score}/${scenarios.length}`;
      title.textContent = `${score} of ${scenarios.length} choices on target`;
      prompt.textContent = "Aero decisions are trade-offs: circuits, vehicles, and conditions change what is worth prioritizing.";
      options.hidden = true;
      feedback.textContent = "Run it again to try a different strategy.";
      if (score === scenarios.length) {
        badgeTitle.textContent = "Aero strategist";
        badgeCopy.textContent = "You matched all three scenarios to their main aerodynamic trade-off.";
      } else if (score >= 2) {
        badgeTitle.textContent = "Pit-wall thinker";
        badgeCopy.textContent = "Strong calls. Review the trade-offs and try another lap.";
      } else {
        badgeTitle.textContent = "Aero learner";
        badgeCopy.textContent = "Good first run. Use the feedback to build your setup instincts.";
      }
      badge.hidden = false;
      next.textContent = "Try again";
    });
  }

  const development = document.querySelector("#development-demo");
  if (development) {
    const stages = {
      cfd: {
        label: "STAGE 01 · CFD",
        title: "Explore ideas in a digital model.",
        copy: "Computational Fluid Dynamics (CFD) numerically estimates how air moves around a modeled vehicle, including pressure and velocity patterns.",
        useful: "Comparing many design ideas and studying airflow in places that are difficult to instrument.",
        limits: "Results depend on geometry, mesh, equations, and boundary conditions. A simulation is an estimate that needs validation."
      },
      tunnel: {
        label: "STAGE 02 · WIND TUNNEL",
        title: "Measure in controlled moving air.",
        copy: "Engineers test a model in a wind tunnel and can compare forces, pressures, and flow patterns under repeatable conditions.",
        useful: "Checking whether design changes produce the expected trends and collecting measurements that can be compared with simulations.",
        limits: "A tunnel is not the whole track. Model scale, tunnel effects, moving ground, rotating wheels, and test setup can affect how well results match a real car."
      },
      track: {
        label: "STAGE 03 · TRACK",
        title: "Check how the car behaves in reality.",
        copy: "On-track tests bring the complete car, tyres, ride heights, airflow angles, and operating conditions together.",
        useful: "Comparing predictions with real measurements and driver feedback in the environment where the car must perform.",
        limits: "Wind, traffic, temperature, tyres, and changing setup make track data harder to control and interpret."
      }
    };
    const label = development.querySelector("#development-stage-label");
    const title = development.querySelector("#development-detail-title");
    const copy = development.querySelector("#development-stage-copy");
    const useful = development.querySelector("#development-stage-useful");
    const limits = development.querySelector("#development-stage-limits");
    development.addEventListener("click", (event) => {
      const button = event.target.closest("[data-test-stage]");
      if (!button || !development.contains(button)) return;
      const stage = stages[button.dataset.testStage];
      if (!stage) return;
      development.querySelectorAll("[data-test-stage]").forEach((control) => {
        control.setAttribute("aria-pressed", String(control === button));
      });
      label.textContent = stage.label;
      title.textContent = stage.title;
      copy.textContent = stage.copy;
      useful.textContent = stage.useful;
      limits.textContent = stage.limits;
    });
  }

  const sectionLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  if (sectionLinks.length) {
    let navFramePending = false;
    function updateSectionNavigation() {
      const marker = window.scrollY + (document.querySelector(".site-header").offsetHeight || 0) + 56;
      let activeLink = sectionLinks[0];
      sectionLinks.forEach((link) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (target && target.getBoundingClientRect().top + window.scrollY <= marker) {
          activeLink = link;
        }
      });
      sectionLinks.forEach((link) => {
        if (link === activeLink) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    function scheduleSectionNavigation() {
      if (navFramePending) return;
      navFramePending = true;
      window.requestAnimationFrame(() => {
        navFramePending = false;
        updateSectionNavigation();
      });
    }
    window.addEventListener("scroll", scheduleSectionNavigation, { passive: true });
    window.addEventListener("resize", scheduleSectionNavigation);
    window.addEventListener("hashchange", scheduleSectionNavigation);
    scheduleSectionNavigation();
  }
})();
