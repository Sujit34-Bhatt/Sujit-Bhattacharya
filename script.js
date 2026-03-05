const modules = [
  {
    title: "Early Antenatal Engagement",
    level: "Beginner",
    duration: "20 min",
    context:
      "Useful for students and field trainees learning how delayed registration increases pregnancy risk and missed screening opportunities.",
    curriculum: [
      "Importance of first-trimester ANC registration",
      "4+ ANC contacts and risk tracking",
      "Referral triggers and follow-up planning",
    ],
    lessons: [
      "Use a household risk checklist in simple language.",
      "Map barriers: transport, family permissions, and clinic timings.",
      "Close each interaction with one date-bound ANC action.",
    ],
    practices: [
      "Example: A mother says she will wait until the 5th month. Respond with one safety reason for early ANC and co-fix a visit date.",
      "Example: Role-play a conversation with mother-in-law and husband to secure support for the next visit.",
    ],
  },
  {
    title: "Nutrition & Anaemia Messaging",
    level: "Intermediate",
    duration: "25 min",
    context:
      "Designed for MBBS/public health students and NGOs to connect counselling with anaemia reduction and maternal outcomes.",
    curriculum: [
      "Anaemia basics and maternal consequences",
      "IFA adherence counselling",
      "Low-cost local diet diversity planning",
    ],
    lessons: [
      "Turn abstract nutrition advice into meal-level examples.",
      "Address side-effects of iron tablets with practical tips.",
      "Use family influencers to support food and rest routines.",
    ],
    practices: [
      "Example: Build a 1-day affordable meal chart using locally available foods in a rural block.",
      "Example: Counsel a mother who stopped IFA due to nausea and constipation.",
    ],
  },
  {
    title: "Birth Preparedness Dialogue",
    level: "Intermediate",
    duration: "22 min",
    context:
      "Helps budding researchers and NGO programme staff standardize preparedness messaging before labour onset.",
    curriculum: [
      "Danger signs in late pregnancy",
      "Transport and referral preparedness",
      "Financial and blood-donor readiness",
    ],
    lessons: [
      "Prepare a simple 'who-does-what' emergency map.",
      "Check decision-maker alignment before EDD window.",
      "Verify nearest functional facility and backup options.",
    ],
    practices: [
      "Example: Conduct a micro-drill where the family must identify emergency transport within 10 minutes.",
      "Example: Convert a home-delivery preference into a safety-first institutional delivery plan.",
    ],
  },
  {
    title: "Postpartum Communication",
    level: "Advanced",
    duration: "24 min",
    context:
      "Supports advanced learners in linking communication quality with early breastfeeding, PNC uptake, and newborn safety.",
    curriculum: [
      "Immediate postpartum care priorities",
      "Exclusive breastfeeding communication",
      "PNC follow-up and danger sign response",
    ],
    lessons: [
      "Use teach-back to verify mother and caregiver understanding.",
      "Normalize help-seeking for postpartum complications.",
      "Co-design follow-up reminders for the first 6 weeks.",
    ],
    practices: [
      "Example: Counsel a family where prelacteal feeds are planned due to local belief.",
      "Example: Build a 7-day postpartum communication script for an ASHA home visit.",
    ],
  },
];

const scenario = {
  question:
    "A pregnant woman says, 'I missed my last ANC visit because my mother-in-law thinks it is not necessary every month.' What is your best first response?",
  options: [
    {
      text: "You must go, otherwise there will be problems. Tell her she is wrong.",
      good: false,
      feedback:
        "This can increase resistance. Begin with empathy and shared planning.",
    },
    {
      text: "I understand it can be difficult. Can we discuss her concerns and plan your next visit together?",
      good: true,
      feedback:
        "Great response: empathetic, collaborative, and family-inclusive.",
    },
    {
      text: "If she does not agree, skip this month and we will see later.",
      good: false,
      feedback:
        "Delaying ANC may increase risk. Encourage timely care with respectful dialogue.",
    },
  ],
};

let score = 0;
let answered = false;

function renderList(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderModules(filter = "All") {
  const list = document.getElementById("moduleList");
  const filteredModules =
    filter === "All" ? modules : modules.filter((module) => module.level === filter);

  if (!filteredModules.length) {
    list.innerHTML = '<article class="card"><p>No modules available for this filter.</p></article>';
    return;
  }

  list.innerHTML = filteredModules
    .map(
      (module) => `
      <article class="card module-card">
        <div class="module-head">
          <span class="badge">${module.level}</span>
          <p class="muted module-time"><strong>Estimated time:</strong> ${module.duration}</p>
        </div>
        <h3>${module.title}</h3>
        <p><strong>Learning context:</strong> ${module.context}</p>

        <div class="module-section">
          <h4>Curriculum</h4>
          ${renderList(module.curriculum)}
        </div>

        <div class="module-section">
          <h4>Lessons</h4>
          ${renderList(module.lessons)}
        </div>

        <div class="module-section practice">
          <h4>Practice with examples</h4>
          ${renderList(module.practices)}
        </div>
      </article>
    `
    )
    .join("");
}

function renderScenario() {
  document.getElementById("scenarioQuestion").textContent = scenario.question;
  const optionsHost = document.getElementById("scenarioOptions");
  const feedback = document.getElementById("scenarioFeedback");
  const scoreText = document.getElementById("scenarioScore");

  optionsHost.innerHTML = "";

  scenario.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.type = "button";
    button.textContent = option.text;
    button.addEventListener("click", () => {
      feedback.textContent = option.feedback;
      feedback.className = `feedback ${option.good ? "good" : "improve"}`;

      if (!answered && option.good) {
        score += 1;
      }

      answered = true;
      scoreText.textContent = `Your score: ${score}/1`;
    });
    optionsHost.appendChild(button);
  });
}

function createPlan(event) {
  event.preventDefault();
  const formData = new FormData(event.target);

  const name = formData.get("name");
  const stage = formData.get("stage");
  const challenge = formData.get("challenge");
  const language = formData.get("language");

  const plan = `
    <h3>Counselling Plan for ${name}</h3>
    <p><strong>Pregnancy stage:</strong> ${stage}</p>
    <p><strong>Main challenge:</strong> ${challenge}</p>
    <p><strong>Preferred language:</strong> ${language}</p>
    <ol>
      <li>Open with trust-building: ask what is going well and what feels difficult this week.</li>
      <li>Use one clear maternal/newborn safety message in ${language} and connect it to daily life.</li>
      <li>Invite one key family member and agree on a single practical commitment.</li>
      <li>Close with teach-back: ask the mother to repeat the agreed step and follow-up date.</li>
    </ol>
  `;

  const output = document.getElementById("planOutput");
  output.innerHTML = plan;
  output.classList.remove("hidden");
}

document.getElementById("levelFilter").addEventListener("change", (event) => {
  renderModules(event.target.value);
});

document.getElementById("plannerForm").addEventListener("submit", createPlan);

renderModules();
renderScenario();
