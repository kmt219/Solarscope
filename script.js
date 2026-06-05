const toast = document.querySelector("[data-toast]");
const dialog = document.querySelector("[data-dialog]");
const loginScreen = document.querySelector("[data-login-screen]");
const appShell = document.querySelector("[data-app-shell]");
const loginForm = document.querySelector("[data-login-form]");
const loginEmail = document.querySelector("[data-login-email]");
const loginPassword = document.querySelector("[data-login-password]");
const profileDialog = document.querySelector("[data-profile-dialog]");
const accountEmail = document.querySelector("[data-account-email]");
const clientName = document.querySelector("[data-client-name]");
const address = document.querySelector("[data-address]");
const pageEyebrow = document.querySelector(".topbar .eyebrow");
const pageTitle = document.querySelector("h1");
const workspaceKicker = document.querySelector("[data-workspace-kicker]");
const workspaceTitle = document.querySelector("[data-workspace-title]");
const insightsKicker = document.querySelector("[data-insights-kicker]");
const insightsTitle = document.querySelector("[data-insights-title]");
const recommendations = document.querySelector("[data-recommendations]");
const tableKicker = document.querySelector("[data-table-kicker]");
const tableTitle = document.querySelector("[data-table-title]");
const chartKicker = document.querySelector("[data-chart-kicker]");
const chartTitle = document.querySelector("[data-chart-title]");
const activityKicker = document.querySelector("[data-activity-kicker]");
const activityTitle = document.querySelector("[data-activity-title]");
const table = document.querySelector("[data-table]");
const chart = document.querySelector("[data-chart]");
const activity = document.querySelector("[data-activity]");
const caseStudyShowcase = document.querySelector("[data-case-study-showcase]");
const caseStudyGrid = document.querySelector("[data-case-study-grid]");
const mapBoard = document.querySelector(".map-board");
const progressValue = document.querySelector(".progress-panel strong");
const progressBar = document.querySelector(".progress-track span");
const layerButton = document.querySelector("[data-layer]");
const metricCards = document.querySelectorAll(".metric-card");

const pageByFile = {
  "index.html": "Home",
  "overview.html": "Home",
  "case-study.html": "Case Study",
  "site-analysis.html": "Case Study",
  "solar-potential.html": "Solar Potential",
  "roof-segments.html": "Roof Segments",
  "client-reports.html": "Client Reports"
};

const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
const currentPageFromUrl = pageByFile[currentFile] || "Home";
console.log("SolarScope script.js v2.5 loaded. currentFile:", currentFile, "currentPageFromUrl:", currentPageFromUrl);


const pages = {
  Home: {
    title: "Find the best solar panel zones from satellite imagery.",
    workspaceKicker: "Portfolio map",
    workspaceTitle: "Riverside Commerce Park",
    insightsKicker: "Recommendations",
    insightsTitle: "Install priority",
    tableKicker: "Pipeline",
    tableTitle: "Solar site queue",
    chartKicker: "Weekly overview",
    chartTitle: "Survey activity",
    activityKicker: "Activity",
    activityTitle: "Recent updates",
    progress: 84,
    metrics: [
      ["Annual generation", "18.4 MWh", "+12.6% above nearby average"],
      ["Usable roof area", "1,280 sq ft", "38 panel fit estimate"],
      ["Shade impact", "Low", "Peak loss near 4:20 PM"],
      ["Payback period", "5.8 years", "Based on local tariff model"]
    ],
    recommendations: [
      ["South warehouse roof", "Best sun path, simple wiring route, low shade exposure."],
      ["Visitor parking canopy", "Useful expansion zone with strong client-facing visibility."],
      ["Admin block roof", "Viable after trimming east-side tree canopy."]
    ],
    rows: [
      ["Riverside Commerce", "18.4 MWh", "84%", "Ready"],
      ["Hillview School", "9.7 MWh", "66%", "Review"],
      ["North Clinic", "13.2 MWh", "72%", "Survey"]
    ],
    bars: [72, 58, 86, 64, 92, 78],
    updates: [
      ["✓", "Imagery synced", "New satellite layer added for Riverside Commerce Park."],
      ["☼", "Potential model refreshed", "Tariff and irradiance assumptions updated."],
      ["◇", "Client draft ready", "Overview report is ready for review."]
    ]
  },
  "Case Study": {
    title: "Explore solar case studies backed by satellite site analysis.",
    workspaceKicker: "Featured case study",
    workspaceTitle: "Riverside Commerce Park",
    insightsKicker: "Case study wins",
    insightsTitle: "What worked",
    tableKicker: "Case studies",
    tableTitle: "Client project library",
    chartKicker: "Weekly overview",
    chartTitle: "Savings by project",
    activityKicker: "Activity",
    activityTitle: "Case study updates",
    progress: 89,
    metrics: [
      ["Completed projects", "18", "Commercial and school sites"],
      ["Avg energy offset", "63%", "Across published studies"],
      ["Avg payback", "5.4 years", "Utility savings modeled"],
      ["Client approval", "92%", "Proposal-to-install conversion"]
    ],
    recommendations: [
      ["Warehouse retrofit", "1,280 sq ft roof zone produced a 38-panel layout with low shade risk."],
      ["School campus rollout", "Three buildings were prioritized by energy offset and easy service access."],
      ["Clinic backup-ready design", "Solar layout was paired with future battery expansion planning."]
    ],
    rows: [
      ["Riverside Commerce", "18.4 MWh", "31% savings", "Published"],
      ["Hillview School", "22.1 MWh", "68% offset", "Published"],
      ["North Clinic", "13.2 MWh", "5.1 yr ROI", "Draft"]
    ],
    bars: [54, 68, 46, 72, 63, 81],
    updates: [
      ["▦", "New case added", "Hillview School study now includes three-building comparison."],
      ["◐", "Before/after map ready", "Shade reduction view added to Riverside Commerce Park."],
      ["↔", "ROI story updated", "North Clinic report now includes battery-ready pathway."]
    ],
    caseStudies: [
      {
        title: "Riverside Commerce Park",
        type: "Commercial warehouse",
        location: "Austin, TX",
        image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80",
        summary: "Satellite analysis identified three high-yield roof planes and removed shaded HVAC zones before the site visit.",
        results: ["18.4 MWh", "31% savings", "5.8 yr ROI"]
      },
      {
        title: "Hillview School Campus",
        type: "Education",
        location: "Sacramento, CA",
        image: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=900&q=80",
        summary: "The campus rollout prioritized classroom blocks with the cleanest cable runs and highest midday irradiance.",
        results: ["22.1 MWh", "68% offset", "3 roofs"]
      },
      {
        title: "North Clinic Retrofit",
        type: "Healthcare",
        location: "Phoenix, AZ",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
        summary: "A battery-ready solar layout was modeled around emergency-load needs and late-afternoon utility rates.",
        results: ["13.2 MWh", "5.1 yr ROI", "91% fit"]
      },
      {
        title: "Harbor Cold Storage",
        type: "Industrial",
        location: "Tampa, FL",
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",
        summary: "Large flat-roof zones were grouped into install phases to keep refrigeration operations online.",
        results: ["34.7 MWh", "42 panels", "24% peak cut"]
      },
      {
        title: "Oakline Retail Plaza",
        type: "Retail",
        location: "Denver, CO",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",
        summary: "Parking canopy and tenant roof options were compared for customer visibility and payback speed.",
        results: ["19.6 MWh", "7 tenants", "6.2 yr ROI"]
      },
      {
        title: "Meadowview Apartments",
        type: "Multi-family",
        location: "Raleigh, NC",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
        summary: "Roof segment scoring helped the owner choose the highest-return buildings for the first install phase.",
        results: ["16.9 MWh", "54% offset", "Phase 1 ready"]
      }
    ]
  },
  "Solar Potential": {
    title: "Compare generation estimates, savings, and sunlight exposure.",
    workspaceKicker: "Potential model",
    workspaceTitle: "Generation heatmap",
    insightsKicker: "Optimization",
    insightsTitle: "Energy upside",
    tableKicker: "Scenarios",
    tableTitle: "Output comparison",
    chartKicker: "Weekly overview",
    chartTitle: "Forecast confidence",
    activityKicker: "Activity",
    activityTitle: "Model changes",
    progress: 91,
    metrics: [
      ["Peak system size", "16.8 kW", "Premium mono panels"],
      ["Annual savings", "$4,920", "Utility offset estimate"],
      ["CO2 reduction", "13.1 tons", "Annual avoided emissions"],
      ["Confidence", "91%", "Weather normalized"]
    ],
    recommendations: [
      ["Use high-output modules", "Best match for limited south-facing roof area."],
      ["Add inverter headroom", "Supports future canopy expansion."],
      ["Prioritize Block A", "Highest irradiance and cleanest cable path."]
    ],
    rows: [
      ["Conservative", "14.9 MWh", "76%", "Low"],
      ["Recommended", "18.4 MWh", "91%", "Best"],
      ["Expanded", "22.8 MWh", "83%", "High"]
    ],
    bars: [70, 74, 79, 83, 88, 91],
    updates: [
      ["☀", "Irradiance loaded", "Solar access values updated for all roof planes."],
      ["↯", "Savings estimated", "Rate plan assumptions added to the model."],
      ["✓", "Scenario selected", "Recommended scenario is ready for proposal."]
    ]
  },
  "Roof Segments": {
    title: "Review each roof section before creating an install plan.",
    workspaceKicker: "Roof segments",
    workspaceTitle: "Panel layout zones",
    insightsKicker: "Segment quality",
    insightsTitle: "Best roof planes",
    tableKicker: "Segments",
    tableTitle: "Roof plane inventory",
    chartKicker: "Weekly overview",
    chartTitle: "Usable area by zone",
    activityKicker: "Activity",
    activityTitle: "Layout updates",
    progress: 74,
    metrics: [
      ["Roof planes", "7", "3 high-priority zones"],
      ["Panel capacity", "38", "Standard 430 W modules"],
      ["Setback loss", "14%", "Fire and service access"],
      ["Azimuth fit", "Strong", "South and west planes"]
    ],
    recommendations: [
      ["Lock Block A layout", "28 panels fit without obstruction conflicts."],
      ["Reserve west plane", "Useful for afternoon peak production."],
      ["Skip north plane", "Poor yield after setback and shade losses."]
    ],
    rows: [
      ["Block A South", "620 sq ft", "92%", "Use"],
      ["Block B West", "410 sq ft", "81%", "Use"],
      ["Admin North", "250 sq ft", "38%", "Skip"]
    ],
    bars: [92, 81, 76, 58, 46, 38],
    updates: [
      ["▰", "Panel grid placed", "Primary roof now fits 28 modules."],
      ["#", "Setbacks applied", "Code setbacks removed 210 sq ft from layout."],
      ["◇", "Segment labels synced", "Names now match the proposal report."]
    ]
  },
  "Client Reports": {
    title: "Prepare client-ready summaries with maps and recommendations.",
    workspaceKicker: "Client report",
    workspaceTitle: "Proposal preview",
    insightsKicker: "Report sections",
    insightsTitle: "Ready to export",
    tableKicker: "Reports",
    tableTitle: "Client deliverables",
    chartKicker: "Weekly overview",
    chartTitle: "Report completion",
    activityKicker: "Activity",
    activityTitle: "Client timeline",
    progress: 88,
    metrics: [
      ["Draft reports", "4", "2 ready for client review"],
      ["Avg approval time", "3.2 days", "Last 30 days"],
      ["PDF readiness", "88%", "Missing utility bill only"],
      ["Proposal value", "$78.4k", "Estimated project size"]
    ],
    recommendations: [
      ["Add utility bill", "Final ROI table needs the current rate schedule."],
      ["Include canopy visual", "Client requested parking-lot solar option."],
      ["Send executive summary", "Decision maker prefers a one-page overview."]
    ],
    rows: [
      ["Riverside Commerce", "Proposal", "88%", "Draft"],
      ["Hillview School", "Survey Pack", "72%", "Draft"],
      ["North Clinic", "ROI Summary", "100%", "Sent"]
    ],
    bars: [42, 55, 61, 74, 82, 88],
    updates: [
      ["◇", "PDF draft created", "Proposal summary generated from current analysis."],
      ["✓", "Images attached", "Satellite and roof-zone maps added to appendix."],
      ["↯", "ROI table updated", "Payback calculation refreshed with latest assumptions."]
    ]
  }
};

const layers = ["solar", "shade", "grid", "measure"];
let activePage = "Home";
let layerIndex = 0;
let sortAscending = true;
let toastTimer;

function showToast(message) {
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function animateCounter(el, targetText, duration) {
  duration = duration || 1100;
  var match = targetText.match(/^([^0-9$]*)(\$?)([0-9]+(?:[.,][0-9]+)?)(.*)$/);
  if (!match) { el.textContent = targetText; return; }
  var prefix = match[1];
  var dollar = match[2];
  var numStr = match[3].replace(",", ".");
  var suffix = match[4];
  var target = parseFloat(numStr);
  var hasDecimal = numStr.includes(".");
  var decimals = hasDecimal ? numStr.split(".")[1].length : 0;
  var hasComma = match[3].includes(",");
  var start = performance.now();
  function tick(now) {
    var p = Math.min((now - start) / duration, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    var cur = target * eased;
    var formatted = cur.toFixed(decimals);
    el.textContent = prefix + dollar + (hasComma ? formatted.replace(".", ",") : formatted) + suffix;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = targetText;
  }
  requestAnimationFrame(tick);
}

function updateNavLinks(email) {
  document.querySelectorAll("[data-view]").forEach((link) => {
    try {
      const href = link.getAttribute("href");
      if (!href) return;
      
      const parts = href.split("?");
      const base = parts[0];
      const query = parts[1] || "";
      
      const searchParams = new URLSearchParams(query);
      if (email) {
        searchParams.set("logged_in", "true");
        searchParams.set("email", email);
      } else {
        searchParams.delete("logged_in");
        searchParams.delete("email");
      }
      
      const newQuery = searchParams.toString();
      link.setAttribute("href", newQuery ? `${base}?${newQuery}` : base);
    } catch (e) {
      console.warn("Failed to update nav link:", link, e);
    }
  });
}

function showDashboard(email) {
  console.log("showDashboard starting for email:", email);
  try {
    sessionStorage.setItem("solarScopeEmail", email);
    console.log("Saved email to sessionStorage");
  } catch (e) {
    console.warn("sessionStorage is not available:", e);
  }
  
  // Update browser history URL params to retain state on refresh
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("logged_in", "true");
    url.searchParams.set("email", email);
    window.history.replaceState({}, "", url.toString());
    console.log("Updated history state:", url.toString());
  } catch (e) {
    console.warn("window.history.replaceState is not available:", e);
  }

  // Ensure navbar links propagate login parameters
  updateNavLinks(email);
  console.log("Updated navbar links with session parameters");

  if (!currentPageFromUrl) {
    console.log("currentPageFromUrl is falsy, redirecting to index.html");
    window.location.href = `index.html?logged_in=true&email=${encodeURIComponent(email)}`;
    return;
  }
  if (accountEmail) accountEmail.textContent = email;
  if (loginScreen) {
    loginScreen.classList.add("is-hidden");
    console.log("Hid loginScreen");
  }
  if (appShell) {
    appShell.classList.remove("is-hidden");
    console.log("Showed appShell");
  }
  console.log("Calling renderPage for:", currentPageFromUrl);
  renderPage(currentPageFromUrl, false);
  showToast(`Signed in as ${email}.`);
}

function showLogin() {
  try {
    sessionStorage.removeItem("solarScopeEmail");
  } catch (e) {
    console.warn("sessionStorage is not available:", e);
  }

  // Clear query parameters from navigation links
  updateNavLinks(null);

  if (currentPageFromUrl) {
    window.location.href = "index.html";
    return;
  }
  
  // Clear search parameters from current page
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete("logged_in");
    url.searchParams.delete("email");
    window.history.replaceState({}, "", url.toString());
  } catch (e) {
    console.warn("window.history.replaceState is not available:", e);
  }

  if (appShell) appShell.classList.add("is-hidden");
  if (loginScreen) loginScreen.classList.remove("is-hidden");
  if (profileDialog && profileDialog.open) {
    profileDialog.close();
  }
  if (loginPassword) loginPassword.value = "";
  showToast("Logged out.");
}


function renderMetrics(metrics) {
  if (!metricCards || metricCards.length === 0) return;
  metricCards.forEach((card, index) => {
    const data = metrics[index];
    if (!data) return;
    const p = card.querySelector("p");
    const strong = card.querySelector("strong");
    const small = card.querySelector("small");
    if (p) p.textContent = data[0];
    if (strong) animateCounter(strong, data[1]);
    if (small) small.textContent = data[2];
  });
}

function renderRecommendations(items) {
  if (!recommendations) return;
  recommendations.innerHTML = items
    .map(
      (item, index) => `
        <article class="recommendation">
          <span class="rank">${index + 1}</span>
          <div>
            <strong>${item[0]}</strong>
            <p>${item[1]}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderTable(rows) {
  if (!table) return;
  const sortedRows = [...rows].sort((a, b) => {
    return sortAscending ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0]);
  });
  table.innerHTML = `
    <div class="table-row header">
      <span>Name</span>
      <span>Metric</span>
      <span>Score</span>
      <span>Status</span>
    </div>
    ${sortedRows
      .map(
        (row) => `
          <div class="table-row">
            <strong>${row[0]}</strong>
            <span>${row[1]}</span>
            <span>${row[2]}</span>
            <span class="status-chip">${row[3]}</span>
          </div>
        `
      )
      .join("")}
  `;
}

function renderChart(values) {
  if (!chart) return;
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  chart.innerHTML = values
    .map(
      (value, index) => `
        <div class="bar-item">
          <span class="bar-fill" style="height:${value}%">
            <span class="bar-tooltip">${value}%</span>
          </span>
          <span>${days[index]}</span>
        </div>
      `
    )
    .join("");
}

function renderActivity(items) {
  if (!activity) return;
  activity.innerHTML = items
    .map(
      (item) => `
        <article class="activity-item">
          <span class="activity-dot">${item[0]}</span>
          <div>
            <strong>${item[1]}</strong>
            <p>${item[2]}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCaseStudies(page) {
  if (!caseStudyShowcase || !caseStudyGrid) return;
  if (!page.caseStudies) {
    caseStudyShowcase.classList.add("is-hidden");
    caseStudyGrid.innerHTML = "";
    return;
  }

  caseStudyShowcase.classList.remove("is-hidden");
  caseStudyGrid.innerHTML = page.caseStudies
    .map(
      (study) => `
        <article class="case-card">
          <img src="${study.image}" alt="${study.title} solar case study" />
          <div class="case-card-body">
            <div class="case-tags">
              <span>${study.type}</span>
              <span>${study.location}</span>
            </div>
            <h4>${study.title}</h4>
            <p>${study.summary}</p>
            <div class="case-results">
              ${study.results
                .map(
                  (result, index) => `
                    <span>
                      <strong>${result}</strong>
                      <small>${["Output", "Impact", "Result"][index]}</small>
                    </span>
                  `
                )
                .join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderPage(pageName, shouldToast = true) {
  console.log("renderPage executing for pageName:", pageName);
  const page = pages[pageName];
  if (!page) {
    console.warn("No data page defined for:", pageName);
    return;
  }
  activePage = pageName;
  document.title = `${pageName} | SolarScope Satellite Planner`;
  if (pageEyebrow) pageEyebrow.textContent = pageName;
  if (pageTitle) pageTitle.textContent = page.title;
  if (workspaceKicker) workspaceKicker.textContent = page.workspaceKicker;
  if (workspaceTitle) workspaceTitle.textContent = page.workspaceTitle;
  if (insightsKicker) insightsKicker.textContent = page.insightsKicker;
  if (insightsTitle) insightsTitle.textContent = page.insightsTitle;
  if (tableKicker) tableKicker.textContent = page.tableKicker;
  if (tableTitle) tableTitle.textContent = page.tableTitle;
  if (chartKicker) chartKicker.textContent = page.chartKicker;
  if (chartTitle) chartTitle.textContent = page.chartTitle;
  if (activityKicker) activityKicker.textContent = page.activityKicker;
  if (activityTitle) activityTitle.textContent = page.activityTitle;
  if (progressValue) progressValue.textContent = `${page.progress}%`;
  // Animate progress bar: reset to 0 then slide to target
  if (progressBar) {
    progressBar.style.transition = "none";
    progressBar.style.width = "0%";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      progressBar.style.transition = "";
      progressBar.style.width = `${page.progress}%`;
    }));
  }

  renderMetrics(page.metrics);
  renderRecommendations(page.recommendations);
  renderTable(page.rows);
  renderChart(page.bars);
  renderActivity(page.updates);
  renderCaseStudies(page);

  // Trigger scroll-reveal on newly rendered cards
  setTimeout(setupScrollReveal, 60);

  if (shouldToast) {
    showToast(`${pageName} dashboard loaded.`);
  }
}

function setTool(toolName) {
  document.querySelectorAll("[data-tool]").forEach((button) => {
    button.classList.toggle("active", button.dataset.tool === toolName);
  });

  if (mapBoard) {
    mapBoard.classList.remove("layer-shade", "layer-grid", "layer-measure");
    if (toolName !== "solar") {
      mapBoard.classList.add(`layer-${toolName}`);
    }
  }

  const labels = {
    solar: "Solar zone layer is active.",
    shade: "Shade risk layer is active.",
    grid: "Grid overlay is active.",
    measure: "Measurement tool is active."
  };
  showToast(labels[toolName]);
}

document.querySelectorAll("[data-view]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const view = link.dataset.view;
    document.querySelectorAll("[data-view]").forEach((item) => {
      item.classList.toggle("active", item === link);
    });
    renderPage(view);
  });
});

const searchInput = document.querySelector("[data-search]");
if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    const raw = event.target.value.trim();
    const query = raw.toLowerCase();

    // Reset table state
    if (table) {
      table.querySelectorAll(".table-row:not(.header)").forEach(row => {
        row.classList.remove("search-hidden", "search-active");
      });
    }
    // Hide result count badge
    const countEl = document.querySelector(".search-count");
    if (countEl) countEl.classList.remove("visible");

    if (!query) {
      if (workspaceTitle && pages[activePage]) {
        workspaceTitle.textContent = pages[activePage].workspaceTitle;
      }
      return;
    }

    if (workspaceTitle) workspaceTitle.textContent = raw;

    // Live-filter table rows
    if (table) {
      let matchCount = 0;
      table.querySelectorAll(".table-row:not(.header)").forEach(row => {
        const text = row.textContent.toLowerCase();
        const hit = text.includes(query);
        row.classList.toggle("search-hidden", !hit);
        row.classList.toggle("search-active", hit);
        if (hit) matchCount++;
      });

      // Show / update result count badge
      let badge = document.querySelector(".search-count");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "search-count";
        const heading = table.closest("article")?.querySelector(".section-heading");
        if (heading) heading.appendChild(badge);
      }
      badge.textContent = matchCount > 0
        ? `${matchCount} result${matchCount !== 1 ? "s" : ""}`
        : "No results";
      badge.classList.add("visible");

      showToast(matchCount > 0
        ? `${matchCount} match${matchCount !== 1 ? "es" : ""} for \"${raw}\".`
        : `No results for \"${raw}\".`);
    } else {
      showToast(`Showing satellite estimate for \"${raw}\".`);
    }
  });
}

const analyzeBtn = document.querySelector("[data-analyze]");
if (analyzeBtn) {
  analyzeBtn.addEventListener("click", () => {
    if (clientName) clientName.value = "";
    if (address) address.value = "";
    if (dialog) {
      dialog.showModal();
      if (clientName) clientName.focus();
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    console.log("Login form submit event triggered. preventDefault called.");
    event.preventDefault();
    if (!loginForm.checkValidity()) {
      console.log("Form validation failed.");
      loginForm.reportValidity();
      return;
    }
    const email = loginEmail ? loginEmail.value.trim() : "admin@solarscope.com";
    console.log("Form validated. Email entered:", email);
    showDashboard(email);
  });
}

const forgotBtn = document.querySelector("[data-forgot]");
if (forgotBtn) {
  forgotBtn.addEventListener("click", () => {
    showToast("Password reset link would be sent to your email in a connected backend.");
  });
}

const runAnalysisBtn = document.querySelector("[data-run-analysis]");
if (runAnalysisBtn) {
  runAnalysisBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const name = (clientName ? clientName.value.trim() : "") || "New Solar Site";
    const place = address ? address.value.trim() : "";
    if (workspaceTitle) workspaceTitle.textContent = name;
    if (progressValue) progressValue.textContent = "18%";
    if (progressBar) progressBar.style.width = "18%";
    if (dialog) dialog.close();
    showToast(place ? `Started satellite analysis for ${name} at ${place}.` : `Started satellite analysis for ${name}.`);

    setTimeout(() => {
      if (progressValue && pages[activePage]) progressValue.textContent = `${pages[activePage].progress}%`;
      if (progressBar && pages[activePage]) progressBar.style.width = `${pages[activePage].progress}%`;
      showToast("Analysis complete. Recommended zones are ready.");
    }, 1600);
  });
}

const exportBtn = document.querySelector("[data-export]");
if (exportBtn) {
  exportBtn.addEventListener("click", () => {
    showToast("Opening print dialog for the client PDF.");
    setTimeout(() => window.print(), 250);
  });
}

if (layerButton) {
  layerButton.addEventListener("click", () => {
    layerIndex = (layerIndex + 1) % layers.length;
    setTool(layers[layerIndex]);
  });
}

document.querySelectorAll("[data-tool]").forEach((button) => {
  button.addEventListener("click", () => {
    layerIndex = layers.indexOf(button.dataset.tool);
    setTool(button.dataset.tool);
  });
});

const sortTableBtn = document.querySelector("[data-sort-table]");
if (sortTableBtn) {
  sortTableBtn.addEventListener("click", () => {
    sortAscending = !sortAscending;
    if (pages[activePage]) {
      renderTable(pages[activePage].rows);
    }
    showToast(sortAscending ? "Table sorted A to Z." : "Table sorted Z to A.");
  });
}

const notificationsBtn = document.querySelector("[data-notifications]");
if (notificationsBtn) {
  // Inject notification badge
  notificationsBtn.style.position = "relative";
  const notifBadge = document.createElement("span");
  notifBadge.className = "notification-badge";
  notifBadge.textContent = "3";
  notifBadge.setAttribute("aria-label", "3 unread notifications");
  notificationsBtn.appendChild(notifBadge);

  notificationsBtn.addEventListener("click", () => {
    // Dismiss badge with animation
    if (notifBadge.parentNode) {
      notifBadge.style.transition = "transform 0.2s ease, opacity 0.2s ease";
      notifBadge.style.transform = "scale(0)";
      notifBadge.style.opacity = "0";
      setTimeout(() => notifBadge.remove(), 220);
    }
    showToast("3 updates: imagery synced, shade model refreshed, report draft ready.");
  });
}

const profileBtn = document.querySelector("[data-profile]");
if (profileBtn) {
  profileBtn.addEventListener("click", () => {
    if (profileDialog) profileDialog.showModal();
  });
}

const waitlistForm = document.querySelector("[data-waitlist-form]");
if (waitlistForm) {
  waitlistForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const waitlistEmailInput = document.querySelector("[data-waitlist-email]");
    const email = waitlistEmailInput ? waitlistEmailInput.value.trim() : "";
    showToast(`${email} has been added to the SolarScope waitlist.`);
    event.currentTarget.reset();
  });
}

const logoutBtn = document.querySelector("[data-logout]");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    showLogin();
  });
}

// Mobile navigation toggle handler
const navToggle = document.querySelector(".mobile-nav-toggle");
const navbar = document.querySelector(".site-navbar");
if (navToggle && navbar) {
  navToggle.addEventListener("click", () => {
    const isActive = navbar.classList.toggle("mobile-nav-active");
    navToggle.setAttribute("aria-expanded", isActive);
  });
}

// Check login and display status on load
console.log("Executing onload check...");
if (currentPageFromUrl) {
  let email = null;
  try {
    email = sessionStorage.getItem("solarScopeEmail");
    console.log("Retrieved email from sessionStorage:", email);
  } catch (e) {
    console.warn("sessionStorage is not available:", e);
  }

  const urlParams = new URLSearchParams(window.location.search);
  const isUrlLoggedIn = urlParams.get("logged_in") === "true";
  const urlEmail = urlParams.get("email");
  console.log("URL params: isUrlLoggedIn =", isUrlLoggedIn, "urlEmail =", urlEmail);

  if (email || isUrlLoggedIn || currentPageFromUrl !== "Home") {
    const activeEmail = email || urlEmail || "admin@solarscope.com";
    console.log("Session verified. Active email:", activeEmail);
    
    // Save email back to sessionStorage if it was in the URL but not in storage
    if (urlEmail && !email) {
      try {
        sessionStorage.setItem("solarScopeEmail", urlEmail);
        console.log("Saved URL email back to sessionStorage");
      } catch (e) {
        // ignore
      }
    }

    // Persist session state across URL search params
    updateNavLinks(activeEmail);

    if (accountEmail) accountEmail.textContent = activeEmail;
    if (loginScreen) {
      loginScreen.classList.add("is-hidden");
      console.log("Hid loginScreen");
    }
    if (appShell) {
      appShell.classList.remove("is-hidden");
      console.log("Showed appShell");
    }
    
    document.querySelectorAll("[data-view]").forEach((item) => {
      item.classList.toggle("active", item.dataset.view === currentPageFromUrl);
    });
    
    console.log("Calling renderPage on load for:", currentPageFromUrl);
    renderPage(currentPageFromUrl, false);
  } else {
    // Requires login (e.g. index.html when not logged in)
    console.log("User not logged in. Showing login screen");
    if (loginScreen) loginScreen.classList.remove("is-hidden");
    if (appShell) appShell.classList.add("is-hidden");
  }
} else {
  // If it's a completely unmapped file, just make sure app shell is visible if there's no login screen
  console.log("Unmapped file path, showing app shell as fallback");
  if (loginScreen) {
    loginScreen.classList.remove("is-hidden");
    if (appShell) appShell.classList.add("is-hidden");
  } else {
    if (appShell) appShell.classList.remove("is-hidden");
  }
}

// ============================================
// FEATURE ENHANCEMENTS v2.4
// ============================================

// --- Hero parallax on scroll ---
(function initParallax() {
  const heroImg = document.querySelector(".hero-visual img");
  const heroVisual = document.querySelector(".hero-visual");
  if (!heroImg || !heroVisual) return;
  heroImg.style.transform = "translateY(0) scale(1.07)";
  window.addEventListener("scroll", () => {
    const rect = heroVisual.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const offset = -rect.top * 0.1;
      heroImg.style.transform = `translateY(${offset}px) scale(1.07)`;
    }
  }, { passive: true });
})();

// --- Scroll-reveal IntersectionObserver ---
const _scrollRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      _scrollRevealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });

function setupScrollReveal() {
  document.querySelectorAll(
    ".metric-card, .case-card, .recommendation, .activity-item, .feature-panel"
  ).forEach(el => {
    if (!el.classList.contains("scroll-reveal")) {
      el.classList.add("scroll-reveal");
    }
    _scrollRevealObserver.observe(el);
  });
}

// Run on initial load
setupScrollReveal();

// --- Login button pulse ---
const _loginSubmitBtn = document.querySelector("[data-login-form] [type='submit']");
if (_loginSubmitBtn) {
  _loginSubmitBtn.classList.add("login-pulse");
  // Stop pulse while typing
  const _loginInputs = document.querySelectorAll("[data-login-email], [data-login-password]");
  _loginInputs.forEach(inp => {
    inp.addEventListener("focus", () => _loginSubmitBtn.classList.remove("login-pulse"));
  });
}

