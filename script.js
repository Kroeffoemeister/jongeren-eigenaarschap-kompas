// Data van de zes fases; eenvoudig aanpasbaar op een centrale plek.
const phases = [
  {
    id: 1,
    name: "Informeren",
    institutionRole: "De instelling zendt informatie.",
    youthRole: "Jongeren zijn ontvangers.",
    influence: "Geen invloed.",
    keyQuestion: "Weten jongeren dat het bestaat?",
    leisureValue: "Lage betrokkenheid; cultuur blijft aanbodgericht.",
    example: "Een instelling promoot vooral via social posts en flyers, zonder jongeren te betrekken in inhoudelijke keuzes."
  },
  {
    id: 2,
    name: "Raadplegen",
    institutionRole: "De instelling vraagt om mening of feedback.",
    youthRole: "Jongeren geven input.",
    influence: "Beperkt.",
    keyQuestion: "Wordt de input van jongeren echt gebruikt?",
    leisureValue: "Eerste vorm van erkenning, maar nog weinig eigenaarschap.",
    example: "Jongeren worden via een vragenlijst of nagesprek gevraagd om feedback op een bestaand programma."
  },
  {
    id: 3,
    name: "Betrekken",
    institutionRole: "De instelling betrekt jongeren bij projecten of activiteiten.",
    youthRole: "Jongeren zijn actieve deelnemers.",
    influence: "Deels aanwezig.",
    keyQuestion: "Zijn jongeren alleen deelnemer of ook mede-vormgever?",
    leisureValue: "Meer aansluiting door actieve deelname, maar vaak tijdelijk.",
    example: "Jongeren doen mee in een tijdelijk projectteam of eventcrew, maar zonder vaste rol in de organisatie."
  },
  {
    id: 4,
    name: "Co-creëren",
    institutionRole: "De instelling ontwikkelt samen met jongeren.",
    youthRole: "Jongeren zijn mede-makers.",
    influence: "Duidelijk aanwezig.",
    keyQuestion: "Ontstaat het concept samen met jongeren?",
    leisureValue: "Hoge betrokkenheid door creativiteit, sociale interactie en herkenning.",
    example: "Een programma wordt samen ontwikkeld met jongeren die meedenken over vorm, thema en publieksaanpak."
  },
  {
    id: 5,
    name: "Meebeslissen",
    institutionRole: "De instelling deelt keuzes en verantwoordelijkheid.",
    youthRole: "Jongeren beslissen mee over onderdelen.",
    influence: "Groot.",
    keyQuestion: "Hebben jongeren invloed op echte keuzes?",
    leisureValue: "Cultuur wordt betekenisvoller doordat jongeren verantwoordelijkheid ervaren.",
    example: "Jongeren beslissen mee over onderdelen van de programmering, bijvoorbeeld selectie van thema's of activiteiten."
  },
  {
    id: 6,
    name: "Mede-eigenaarschap",
    institutionRole: "De instelling deelt eigenaarschap structureel.",
    youthRole: "Jongeren hebben een vaste of betaalde rol binnen de organisatie.",
    influence: "Structureel.",
    keyQuestion: "Zijn jongeren onderdeel van het systeem?",
    leisureValue: "Maximale betrokkenheid, identificatie en duurzame verbinding.",
    example: "Jongeren hebben een structurele, vaak betaalde rol binnen het team en dragen doorlopend bij aan richting en beleid."
  }
];

const phaseRoute = document.getElementById("phaseRoute");
const detailTitle = document.getElementById("detailTitle");
const detailInstitution = document.getElementById("detailInstitution");
const detailYouth = document.getElementById("detailYouth");
const detailInfluence = document.getElementById("detailInfluence");
const detailQuestion = document.getElementById("detailQuestion");
const detailValue = document.getElementById("detailValue");
const detailExample = document.getElementById("detailExample");
const tensionGrid = document.getElementById("tensionGrid");
const tensionDetail = document.getElementById("tensionDetail");
const projectToggle = document.getElementById("projectToggle");
const projectContent = document.getElementById("projectContent");
const progressStep = 360 / phases.length;
const tensionExplanations = {
  participatie: "De verschuiving naar eigenaarschap is belangrijk omdat jongeren dan niet alleen reageren, maar mede richting geven aan programmering en besluitvorming.",
  bereik: "Bereik zonder betekenis blijft vluchtig. Betekenis zorgt voor herkenning, terugkeer en duurzame relatie tussen jongeren en instelling.",
  controle: "Gedeelde verantwoordelijkheid maakt participatie geloofwaardig: jongeren krijgen ruimte om mede te bepalen in plaats van alleen uit te voeren.",
  tijdelijk: "Structurele rollen zorgen voor continuiteit. Zonder structurele inbedding blijft participatie vaak incidenteel en afhankelijk van losse projecten."
};

function toggleQuoteContext(quoteElement) {
  const targetId = quoteElement.dataset.quote;
  if (!targetId) return;
  const context = document.getElementById(targetId);
  if (!context) return;

  const isHidden = context.hasAttribute("hidden");
  if (isHidden) {
    context.removeAttribute("hidden");
    requestAnimationFrame(() => context.classList.add("is-open"));
    quoteElement.setAttribute("aria-expanded", "true");
  } else {
    context.classList.remove("is-open");
    setTimeout(() => {
      if (!context.classList.contains("is-open")) {
        context.setAttribute("hidden", "");
      }
    }, 260);
    quoteElement.setAttribute("aria-expanded", "false");
  }
}

/**
 * Rendert de klikbare faseknoppen.
 */
function renderPhaseButtons() {
  phases.forEach((phase, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "phase-button";
    button.dataset.phaseId = String(phase.id);
    button.setAttribute("aria-label", `Selecteer fase ${phase.id}: ${phase.name}`);
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `
      <strong>Fase ${phase.id}</strong>
      <span>${phase.name}</span>
    `;

    button.addEventListener("click", () => {
      setActivePhase(phase.id);
    });

    phaseRoute.appendChild(button);

    // Standaard staat fase 1 actief.
    if (index === 0) {
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      updateDetails(phase);
    }
  });
}

/**
 * Zet de actieve fase visueel en vult detailinformatie.
 * @param {number} phaseId - Het ID van de geselecteerde fase.
 */
function setActivePhase(phaseId) {
  const selectedPhase = phases.find((phase) => phase.id === phaseId);
  if (!selectedPhase) return;

  document.querySelectorAll(".phase-button").forEach((button) => {
    const buttonPhaseId = Number(button.dataset.phaseId);
    const isActive = buttonPhaseId === phaseId;
    const isComplete = buttonPhaseId < phaseId;
    button.classList.toggle("active", isActive);
    button.classList.toggle("is-complete", isComplete);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateDetails(selectedPhase);
  updateCompassProgress(phaseId);
}

/**
 * Schrijft de fase-informatie naar het detailpaneel.
 * @param {object} phase - Object met inhoud van de gekozen fase.
 */
function updateDetails(phase) {
  detailTitle.textContent = `Fase ${phase.id}: ${phase.name}`;
  detailInstitution.textContent = phase.institutionRole;
  detailYouth.textContent = phase.youthRole;
  detailInfluence.textContent = phase.influence;
  detailQuestion.textContent = phase.keyQuestion;
  detailValue.textContent = phase.leisureValue;
  detailExample.textContent = phase.example;
}

/**
 * Laat progressie zien in het radiale groeimodel.
 * @param {number} phaseId - Actieve fase.
 */
function updateCompassProgress(phaseId) {
  const boundedPhase = Math.max(1, Math.min(phases.length, phaseId));
  const progressAngle = progressStep * boundedPhase - 0.01;
  phaseRoute.style.setProperty("--progress-angle", `${progressAngle}deg`);
}

function initTensionInteraction() {
  if (!tensionGrid || !tensionDetail) return;

  tensionDetail.textContent = tensionExplanations.participatie;

  tensionGrid.querySelectorAll(".tension-row").forEach((row) => {
    row.addEventListener("click", () => {
      tensionGrid.querySelectorAll(".tension-row").forEach((item) => item.classList.remove("active"));
      row.classList.add("active");
      tensionDetail.textContent = tensionExplanations[row.dataset.tension] || "";
    });
  });
}

/**
 * Subtiele scroll-reveal voor editorial secties.
 */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealElements.forEach((element) => observer.observe(element));
}

function initQuoteInteractions() {
  const interactiveQuotes = document.querySelectorAll(".interactive-quote");
  interactiveQuotes.forEach((quote) => {
    quote.addEventListener("click", () => toggleQuoteContext(quote));
    quote.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleQuoteContext(quote);
      }
    });
  });
}

function initProjectToggle() {
  if (!projectToggle || !projectContent) return;
  projectToggle.addEventListener("click", () => {
    const expanded = projectToggle.getAttribute("aria-expanded") === "true";
    projectToggle.setAttribute("aria-expanded", String(!expanded));
    if (expanded) {
      projectContent.setAttribute("hidden", "");
    } else {
      projectContent.removeAttribute("hidden");
    }
  });
}

renderPhaseButtons();
setActivePhase(1);
initRevealAnimations();
initTensionInteraction();
initQuoteInteractions();
initProjectToggle();
