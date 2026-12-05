// =====================================================
// DATA SCIENCE LEARNING PAGE
// =====================================================

// const API_URL = "http://localhost:3000";
const API_URL = "https://placement-preparation-tracker-ltlg.onrender.com";
const TOPICS_ENDPOINT = "/api/data-science";
const DASHBOARD_ENDPOINT = "/api/dashboard/";
const STORAGE_KEY = "devtrack_datascience_status_v1";

const DEFAULT_DATA_SCIENCE = [
    {
        technology: "Python for Data Science",
        Topics: [
            { title: "Python Basics & Control Flow" },
            { title: "Functions, Lambdas & Decorators" },
            { title: "Data Structures & Comprehensions" },
            { title: "OOP & Modular Scripting" },
            { title: "Error Handling & Logging" },
            { title: "Virtual Environments & Packaging" },
            { title: "File Handling (CSV, JSON, Parquet)" },
            { title: "Git & GitHub Workflows" }
        ]
    },
    {
        technology: "NumPy & Pandas",
        Topics: [
            { title: "NumPy Arrays & Shapes" },
            { title: "Vectorization & Broadcasting" },
            { title: "DataFrame Indexing & Filtering" },
            { title: "Cleaning Missing & Duplicate Data" },
            { title: "String, DateTime & Categorical Ops" },
            { title: "GroupBy, Aggregations & Pivots" },
            { title: "Merging, Joining & Reshaping" },
            { title: "Memory Optimization & Chunking" }
        ]
    },
    {
        technology: "Linear Algebra & Calculus",
        Topics: [
            { title: "Vectors, Matrices & Tensors" },
            { title: "Matrix Multiplication & Transpose" },
            { title: "Inverse, Rank & Determinants" },
            { title: "Eigenvalues & SVD" },
            { title: "Norms & Distance Metrics" },
            { title: "Derivatives & Partial Derivatives" },
            { title: "Chain Rule, Gradients & Jacobians" },
            { title: "Gradient Descent & Convexity" }
        ]
    },
    {
        technology: "Probability & Statistics",
        Topics: [
            { title: "Probability & Conditional Rules" },
            { title: "Bayes' Theorem & Bayesian Updating" },
            { title: "Discrete Probability Distributions" },
            { title: "Continuous Probability Distributions" },
            { title: "Descriptive Stats & Dispersion" },
            { title: "Covariance & Correlation" },
            { title: "Sampling & Central Limit Theorem" },
            { title: "Confidence Intervals & Causation" }
        ]
    },
    {
        technology: "Hypothesis Testing & A/B Testing",
        Topics: [
            { title: "Null & Alternative Hypotheses" },
            { title: "P-Values, Alpha & Statistical Power" },
            { title: "Type I & Type II Errors" },
            { title: "T-Tests & Chi-Square Tests" },
            { title: "ANOVA & Non-Parametric Tests" },
            { title: "Multiple Testing Corrections" },
            { title: "A/B Test Design & Sample Size" },
            { title: "Guardrail Metrics & Uplift Analysis" }
        ]
    },
    {
        technology: "SQL & Data Warehousing",
        Topics: [
            { title: "Relational Modeling & Normalization" },
            { title: "Filtering, Aggregations & Joins" },
            { title: "Subqueries & CTEs" },
            { title: "SQL Window Functions" },
            { title: "Indexes & Query Tuning" },
            { title: "NoSQL & MongoDB Aggregations" },
            { title: "Star & Snowflake Schemas" },
            { title: "ETL & ELT Pipelines" }
        ]
    },
    {
        technology: "Exploratory Data Analysis",
        Topics: [
            { title: "EDA Checklists & Data Audits" },
            { title: "Univariate & Bivariate Analysis" },
            { title: "Outlier & Anomaly Inspection" },
            { title: "Distribution & Relationship Plots" },
            { title: "Visual Encoding & Color Scales" },
            { title: "Avoiding Misleading Charts" },
            { title: "Interactive Plots (Plotly/Altair)" },
            { title: "BI Dashboards & Data Storytelling" }
        ]
    },
    {
        technology: "Feature Engineering",
        Topics: [
            { title: "Train/Validation/Test Splits" },
            { title: "Preventing Data Leakage" },
            { title: "Scaling & Skewness Transforms" },
            { title: "Categorical Encoding Techniques" },
            { title: "Missing Value Imputation" },
            { title: "Domain & DateTime Features" },
            { title: "Feature Selection Methods" },
            { title: "Reproducible ML Pipelines" }
        ]
    },
    {
        technology: "Supervised Machine Learning",
        Topics: [
            { title: "Linear & Regularized Regression" },
            { title: "Logistic Regression & Classification" },
            { title: "KNN & Support Vector Machines" },
            { title: "Decision Trees & Pruning" },
            { title: "Random Forests & Bagging" },
            { title: "Gradient Boosting (XGBoost/LightGBM)" },
            { title: "Cross-Validation Strategies" },
            { title: "Metrics, Imbalance & Tuning" }
        ]
    },
    {
        technology: "Unsupervised & Recommenders",
        Topics: [
            { title: "K-Means & K-Medoids Clustering" },
            { title: "DBSCAN & Hierarchical Clustering" },
            { title: "Cluster Evaluation Metrics" },
            { title: "PCA Dimensionality Reduction" },
            { title: "t-SNE & UMAP Visualizations" },
            { title: "Anomaly & Outlier Detection" },
            { title: "Content & Collaborative Filtering" },
            { title: "Cold-Start & Ranking Metrics" }
        ]
    },
    {
        technology: "Time Series Forecasting",
        Topics: [
            { title: "Trend, Seasonality & Decomposition" },
            { title: "Stationarity, ADF & Differencing" },
            { title: "ACF & PACF Diagnostics" },
            { title: "Exponential Smoothing Methods" },
            { title: "ARIMA, SARIMA & SARIMAX" },
            { title: "Lag, Rolling & Calendar Features" },
            { title: "Time-Series Backtesting" },
            { title: "Neural & Probabilistic Forecasting" }
        ]
    },
    {
        technology: "Deep Learning & Neural Nets",
        Topics: [
            { title: "Perceptrons, MLPs & Activations" },
            { title: "Loss Functions & Backpropagation" },
            { title: "Optimizers & LR Schedulers" },
            { title: "Regularization, BatchNorm & Dropout" },
            { title: "CNNs & Vision Transfer Learning" },
            { title: "RNNs, LSTMs, GRUs & Attention" },
            { title: "Transformer Architecture" },
            { title: "PyTorch/TensorFlow Training Loops" }
        ]
    },
    {
        technology: "Natural Language Processing",
        Topics: [
            { title: "Text Cleaning & Subword Tokenization" },
            { title: "Bag-of-Words, TF-IDF & N-Grams" },
            { title: "Word & Sentence Embeddings" },
            { title: "Text Classification & Topic Modeling" },
            { title: "Named Entity Recognition (NER)" },
            { title: "Semantic Search & Retrieval" },
            { title: "Transformer Families & Fine-Tuning" },
            { title: "NLP Evaluation & Multilingual Text" }
        ]
    },
    {
        technology: "Generative AI & RAG",
        Topics: [
            { title: "Decoding & Structured Outputs" },
            { title: "Prompt Engineering & Instructions" },
            { title: "Chunking & Embedding Selection" },
            { title: "Vector Search, Hybrid & Reranking" },
            { title: "RAG Pipelines & Context Grounding" },
            { title: "Tool Calling & MCP Integrations" },
            { title: "Stateful Agents & Human-in-the-Loop" },
            { title: "LoRA/QLoRA, Evals & Guardrails" }
        ]
    },
    {
        technology: "MLOps & Deployment",
        Topics: [
            { title: "Model Serving & Inference APIs" },
            { title: "Docker & Runtime Environments" },
            { title: "Experiment Tracking & Registry" },
            { title: "CI/CD for Data & ML" },
            { title: "Cloud Compute & Model Hosting" },
            { title: "Distributed Processing (PySpark)" },
            { title: "Drift Detection & Observability" },
            { title: "Rollbacks, Privacy & Governance" }
        ]
    }
];

let modulesList = [];
let selectedModuleIndex = 0;
let activeTopicContext = null; // { modIdx, topicTitle }
let statusMap = loadSavedStatuses();


// =====================================================
// DOM ELEMENTS
// =====================================================

const sidebar = document.querySelector("#sidebar");
const menuBtn = document.querySelector("#menuBtn");
const overlay = document.querySelector("#overlay");
const themeBtn = document.querySelector("#themeBtn");

const technologyNavigation = document.querySelector("#technologyNavigation");
const mobileTechnologyNavigation = document.querySelector("#mobileTechnologyNavigation");
const mobileMoreBtn = document.querySelector("#mobileMoreBtn");
const mobileMoreMenu = document.querySelector("#mobileMoreMenu");

const overallPercentageEl = document.querySelector("#overallPercentage");
const overallProgressBarEl = document.querySelector("#overallProgressBar");
const technologyContainer = document.querySelector("#technologyContainer");
const selectedTechnologyEl = document.querySelector("#selectedTechnology");
const topicsContainer = document.querySelector("#topicsContainer");

const statusModal = document.querySelector("#statusModal");
const modalTopicName = document.querySelector("#modalTopicName");
const closeModalBtn = document.querySelector("#closeModal");
const cancelStatusBtn = document.querySelector("#cancelStatus");
const saveStatusBtn = document.querySelector("#saveStatus");


// =====================================================
// SIDEBAR & THEME
// =====================================================

function openSidebar() {
    sidebar?.classList.add("open");
    overlay?.classList.add("show");
}

function closeSidebar() {
    sidebar?.classList.remove("open");
    overlay?.classList.remove("show");
}

menuBtn?.addEventListener("click", openSidebar);
overlay?.addEventListener("click", closeSidebar);

themeBtn?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

mobileMoreBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!mobileMoreMenu) return;
    mobileMoreMenu.hidden = !mobileMoreMenu.hidden;
});

document.addEventListener("click", (e) => {
    if (
        mobileMoreMenu &&
        !mobileMoreMenu.hidden &&
        !mobileMoreMenu.contains(e.target) &&
        !mobileMoreBtn?.contains(e.target)
    ) {
        mobileMoreMenu.hidden = true;
    }
});


// =====================================================
// PROFILE & NAV RENDERING
// =====================================================

function renderProfile(user) {
    if (!user) return;

    const name = user.name || user.username || "Vivek Singh";
    const username = user.username || "user";
    const initial = name.charAt(0).toUpperCase();

    const headerName = document.querySelector("#headerName");
    const headerUsername = document.querySelector("#headerUsername");
    const headerAvatar = document.querySelector("#headerAvatar");
    const sidebarName = document.querySelector("#sidebarName");
    const sidebarUsername = document.querySelector("#sidebarUsername");
    const sidebarAvatar = document.querySelector("#sidebarAvatar");

    if (headerName) headerName.textContent = name;
    if (headerUsername) headerUsername.textContent = `@${username}`;
    if (headerAvatar) headerAvatar.textContent = initial;
    if (sidebarName) sidebarName.textContent = name;
    if (sidebarUsername) sidebarUsername.textContent = `@${username}`;
    if (sidebarAvatar) sidebarAvatar.textContent = initial;
}

function getSkillIcon(name) {
    const icons = {
        "DSA": "DS",
        "MERN": "M",
        "Spring Boot": "SB",
        "AI/ML": "AI",
        "Data Science": "DS",
        "Cyber Security": "CS",
        "App Development": "AD"
    };
    return icons[name] || "P";
}

function getTechnologyRoute(technology) {
    const routes = {
        "MERN": "./mern.html",
        "Spring Boot": "./springBoot.html",
        "AI/ML": "./aiMl.html",
        "Data Science": "./DataScience.html",
        "Cyber Security": "./cyberSecurity.html",
        "App Development": "./appDevelopment.html"
    };
    return routes[technology] || "#";
}

function renderTechnologyNavigation(technologies = []) {
    const list = technologies.length > 0
        ? technologies
        : ["MERN", "Data Science", "AI/ML", "Spring Boot", "Cyber Security", "App Development"];

    if (technologyNavigation) {
        technologyNavigation.innerHTML = "";
        list.forEach((tech) => {
            const link = document.createElement("a");
            link.className = `nav-item ${tech === "Data Science" ? "active" : ""}`;
            link.href = getTechnologyRoute(tech);
            link.innerHTML = `
                <span class="nav-icon">${escapeHTML(getSkillIcon(tech))}</span>
                <span>${escapeHTML(tech)}</span>
            `;
            technologyNavigation.appendChild(link);
        });
    }

    if (mobileTechnologyNavigation && mobileMoreMenu) {
        mobileTechnologyNavigation.innerHTML = "";
        mobileMoreMenu.innerHTML = "";

        list.forEach((tech, idx) => {
            if (idx < 2) {
                const link = document.createElement("a");
                link.className = `mobile-nav-item ${tech === "Data Science" ? "active" : ""}`;
                link.href = getTechnologyRoute(tech);
                link.innerHTML = `
                    <span>${escapeHTML(getSkillIcon(tech))}</span>
                    <small>${escapeHTML(tech.split(" ")[0])}</small>
                `;
                mobileTechnologyNavigation.appendChild(link);
            } else {
                const moreLink = document.createElement("a");
                moreLink.className = `mobile-nav-item ${tech === "Data Science" ? "active" : ""}`;
                moreLink.href = getTechnologyRoute(tech);
                moreLink.innerHTML = `
                    <span>${escapeHTML(getSkillIcon(tech))}</span>
                    <small>${escapeHTML(tech)}</small>
                `;
                mobileMoreMenu.appendChild(moreLink);
            }
        });
    }
}


// =====================================================
// STATUS PERSISTENCE & PROGRESS CALCULATIONS
// =====================================================

function loadSavedStatuses() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function saveStatusesToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statusMap));
}

function normalizeStatus(raw) {
    if (!raw) return "pending";
    const val = String(raw).toLowerCase();
    if (val === "completed") return "completed";
    if (val === "progress" || val === "in_progress" || val === "in progress") return "progress";
    return "pending";
}

function getTopicStatus(modIdx, topic) {
    const key = `${modIdx}::${topic.title}`;
    if (statusMap[key]) return normalizeStatus(statusMap[key]);
    if (topic.status) return normalizeStatus(topic.status);
    return "pending";
}

function getModuleProgress(mod, modIdx) {
    const topics = Array.isArray(mod.Topics) ? mod.Topics : [];
    const total = topics.length;
    let completed = 0;

    topics.forEach((t) => {
        if (getTopicStatus(modIdx, t) === "completed") {
            completed += 1;
        }
    });

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
}

function updateOverallProgress() {
    let totalTopics = 0;
    let completedTopics = 0;

    modulesList.forEach((mod, idx) => {
        const stats = getModuleProgress(mod, idx);
        totalTopics += stats.total;
        completedTopics += stats.completed;
    });

    const overallPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    if (overallPercentageEl) {
        overallPercentageEl.textContent = `${overallPct}%`;
    }
    if (overallProgressBarEl) {
        overallProgressBarEl.style.width = `${Math.min(overallPct, 100)}%`;
    }
}


// =====================================================
// RENDER MODULES & TOPICS
// =====================================================

function renderModules() {
    if (!technologyContainer) return;

    technologyContainer.innerHTML = "";

    if (!Array.isArray(modulesList) || modulesList.length === 0) {
        technologyContainer.innerHTML = `
            <div class="emptyTopics">
                <div class="emptyIcon">📚</div>
                <p>No data science modules found.</p>
            </div>
        `;
        return;
    }

    modulesList.forEach((mod, idx) => {
        const techName = mod.technology || mod.mainHeading || `Module ${idx + 1}`;
        const { completed, total, percentage } = getModuleProgress(mod, idx);

        const card = document.createElement("div");
        card.className = `techCard ${idx === selectedModuleIndex ? "active" : ""}`;
        card.innerHTML = `
            <div class="techTop">
                <div class="techName">${escapeHTML(techName)}</div>
                <div class="techPercentage">${percentage}%</div>
            </div>
            <div class="techInfo">
                <span>${completed} / ${total} completed</span>
                <span>${percentage}%</span>
            </div>
            <div class="techProgress">
                <div
                    class="techProgressFill"
                    style="width: ${Math.min(percentage, 100)}%"
                ></div>
            </div>
        `;

        card.addEventListener("click", () => {
            selectedModuleIndex = idx;
            renderModules();
            renderTopics(true);
        });

        technologyContainer.appendChild(card);
    });
}

function getStatusBadgeInfo(status) {
    if (status === "completed") {
        return { label: "Completed", cls: "completed" };
    }
    if (status === "progress") {
        return { label: "In Progress", cls: "progress" };
    }
    return { label: "Pending", cls: "pending" };
}

function renderTopics(shouldScroll = false) {
    if (!topicsContainer) return;

    const mod = modulesList[selectedModuleIndex];
    if (!mod) {
        if (selectedTechnologyEl) selectedTechnologyEl.textContent = "Select a Module";
        topicsContainer.innerHTML = `
            <div class="emptyTopics">
                <div class="emptyIcon">📚</div>
                <p>Select a module above</p>
            </div>
        `;
        return;
    }

    const techName = mod.technology || mod.mainHeading || "Module";
    if (selectedTechnologyEl) {
        selectedTechnologyEl.textContent = `${techName} Topics`;
    }

    const topics = Array.isArray(mod.Topics) ? mod.Topics : [];
    topicsContainer.innerHTML = "";

    if (topics.length === 0) {
        topicsContainer.innerHTML = `
            <div class="emptyTopics">
                <div class="emptyIcon">📭</div>
                <p>No topics available in ${escapeHTML(techName)}.</p>
            </div>
        `;
        return;
    }

    topics.forEach((topic) => {
        const status = getTopicStatus(selectedModuleIndex, topic);
        const badge = getStatusBadgeInfo(status);

        const card = document.createElement("div");
        card.className = "topicCard";
        card.innerHTML = `
            <div class="topicTop">
                <div class="topicName">${escapeHTML(topic.title)}</div>
                <span class="status ${badge.cls}">${badge.label}</span>
            </div>
            <div class="topicTechnology">${escapeHTML(techName)}</div>
        `;

        card.addEventListener("click", () => {
            openStatusModal(selectedModuleIndex, topic);
        });

        topicsContainer.appendChild(card);
    });

    if (shouldScroll) {
        document.querySelector("#topicsSection")?.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }
}


// =====================================================
// STATUS MODAL
// =====================================================

function openStatusModal(modIdx, topic) {
    activeTopicContext = { modIdx, topicTitle: topic.title };
    const currentStatus = getTopicStatus(modIdx, topic);

    if (modalTopicName) {
        modalTopicName.textContent = topic.title;
    }

    const radios = statusModal?.querySelectorAll('input[name="topicStatus"]');
    radios?.forEach((radio) => {
        radio.checked = radio.value === currentStatus;
    });

    statusModal?.classList.add("show");
}

function closeStatusModal() {
    statusModal?.classList.remove("show");
    activeTopicContext = null;
}

closeModalBtn?.addEventListener("click", closeStatusModal);
cancelStatusBtn?.addEventListener("click", closeStatusModal);

statusModal?.addEventListener("click", (e) => {
    if (e.target === statusModal) {
        closeStatusModal();
    }
});

saveStatusBtn?.addEventListener("click", () => {
    if (!activeTopicContext) return;

    const checkedRadio = statusModal?.querySelector('input[name="topicStatus"]:checked');
    const chosenStatus = normalizeStatus(checkedRadio?.value || "pending");

    const key = `${activeTopicContext.modIdx}::${activeTopicContext.topicTitle}`;
    statusMap[key] = chosenStatus;
    saveStatusesToStorage();

    updateOverallProgress();
    renderModules();
    renderTopics(false);
    closeStatusModal();
});


// =====================================================
// API LOADING (WITH FALLBACK TO DEFAULT_DATA_SCIENCE)
// =====================================================

async function loadUserContext() {
    try {
        const res = await axios.get(`${API_URL}${DASHBOARD_ENDPOINT}`, {
            withCredentials: true
        });
        if (res.data?.user) {
            renderProfile(res.data.user);
            renderTechnologyNavigation(res.data.user.technologies || []);
        } else {
            renderTechnologyNavigation();
        }
    } catch {
        renderTechnologyNavigation();
    }
}

async function loadDataScienceTopics() {
    try {
        const res = await axios.get(`${API_URL}${TOPICS_ENDPOINT}`, {
            withCredentials: true
        });
        const list = Array.isArray(res.data) ? res.data : res.data?.dataScienceTopics;
        if (Array.isArray(list) && list.length > 0) {
            modulesList = list;
            return;
        }
    } catch (err) {
        console.warn("Using local Data Science syllabus fallback:", err.message);
    }

    modulesList = DEFAULT_DATA_SCIENCE;
}


// =====================================================
// HELPERS & INIT
// =====================================================

function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = value ?? "";
    return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", async () => {
    renderTechnologyNavigation();
    await Promise.all([loadUserContext(), loadDataScienceTopics()]);
    updateOverallProgress();
    renderModules();
    renderTopics(false);
});