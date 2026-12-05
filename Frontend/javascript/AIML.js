// =====================================================
// AI/ML LEARNING PAGE
// =====================================================

// const API_URL = "http://localhost:3000";
const API_URL = "https://placement-preparation-tracker-ltlg.onrender.com";
const TOPICS_ENDPOINT = "/api/ai-ml";
const DASHBOARD_ENDPOINT = "/api/dashboard/";
const STORAGE_KEY = "devtrack_aiml_status_v1";

const DEFAULT_AI_ML = [
    {
        technology: "Python & Data Toolkit",
        Topics: [
            { title: "Python Basics, Loops & Functions" },
            { title: "NumPy Arrays & Vectorization" },
            { title: "Pandas DataFrames & Cleaning" },
            { title: "Matplotlib & Seaborn Visuals" },
            { title: "Jupyter, Virtual Envs & Git" },
            { title: "Data Leakage & Train/Test Splits" },
            { title: "Feature Scaling & Encoding" },
            { title: "Scikit-Learn Pipelines" }
        ]
    },
    {
        technology: "Math for AI & ML",
        Topics: [
            { title: "Vectors, Matrices & Dot Products" },
            { title: "Eigenvalues, SVD & Vector Spaces" },
            { title: "Derivatives, Gradients & Chain Rule" },
            { title: "Gradient Descent & Optimizers" },
            { title: "Probability & Bayes' Theorem" },
            { title: "Distributions, Mean & Variance" },
            { title: "Hypothesis Testing & P-Values" },
            { title: "Information Theory & Cross-Entropy" }
        ]
    },
    {
        technology: "Supervised Learning",
        Topics: [
            { title: "Linear & Polynomial Regression" },
            { title: "Ridge, Lasso & ElasticNet" },
            { title: "Logistic Regression & Log Loss" },
            { title: "Decision Trees & Random Forests" },
            { title: "XGBoost, LightGBM & CatBoost" },
            { title: "Support Vector Machines & Kernels" },
            { title: "KNN & Naive Bayes" },
            { title: "Bias-Variance & Cross-Validation" }
        ]
    },
    {
        technology: "Unsupervised & Evaluation",
        Topics: [
            { title: "K-Means & Hierarchical Clustering" },
            { title: "DBSCAN & Cluster Metrics" },
            { title: "PCA, t-SNE & UMAP" },
            { title: "Anomaly Detection & Isolation Forest" },
            { title: "Precision, Recall, F1 & ROC-AUC" },
            { title: "MAE, MSE, RMSE & R-Squared" },
            { title: "Class Imbalance & Calibration" },
            { title: "Hyperparameter Tuning & SHAP" }
        ]
    },
    {
        technology: "Deep Learning Foundations",
        Topics: [
            { title: "Perceptrons & Multi-Layer Perceptrons" },
            { title: "Activation Functions (ReLU, GELU, Softmax)" },
            { title: "Computation Graphs & Backpropagation" },
            { title: "SGD, Adam & AdamW Optimizers" },
            { title: "BatchNorm, LayerNorm & Dropout" },
            { title: "PyTorch Tensors, Autograd & Training Loops" },
            { title: "Overfitting, Early Stopping & Schedulers" },
            { title: "Mixed Precision & GPU Training" }
        ]
    },
    {
        technology: "Computer Vision & CNNs",
        Topics: [
            { title: "Convolutions, Padding & Stride" },
            { title: "Pooling & Classic CNN Architectures" },
            { title: "Data Augmentation & Image Pipelines" },
            { title: "Transfer Learning & Fine-Tuning" },
            { title: "Object Detection Concepts" },
            { title: "Image Segmentation Basics" },
            { title: "Embeddings & Visual Search" },
            { title: "OpenCV & Vision Model Evaluation" }
        ]
    },
    {
        technology: "NLP & Sequence Models",
        Topics: [
            { title: "Tokenization, Stemming & Lemmatization" },
            { title: "TF-IDF, Word2Vec & Embeddings" },
            { title: "RNNs, LSTMs, GRUs & Seq2Seq" },
            { title: "Attention Mechanism & Transformers" },
            { title: "Self-Attention & Positional Encoding" },
            { title: "Encoder, Decoder & Encoder-Decoder Models" },
            { title: "Text Classification, NER & Summarization" },
            { title: "Dense Retrieval & Reranking" }
        ]
    },
    {
        technology: "LLMs, RAG & Agents",
        Topics: [
            { title: "Prompt Engineering & Structured Outputs" },
            { title: "Chunking, Embeddings & Vector DBs" },
            { title: "Retrieval-Augmented Generation (RAG)" },
            { title: "Fine-Tuning with LoRA & QLoRA" },
            { title: "Tool Calling & MCP Integrations" },
            { title: "Agentic Workflows & State Graphs" },
            { title: "LLM Evaluation, Hallucinations & Evals" },
            { title: "Guardrails, Latency & Token Cost" }
        ]
    },
    {
        technology: "MLOps & Model Deployment",
        Topics: [
            { title: "Model Serialization & FastAPI Serving" },
            { title: "Docker Containers for ML Services" },
            { title: "Experiment Tracking & Model Registry" },
            { title: "CI/CD Pipelines for ML Workflows" },
            { title: "Data Drift, Concept Drift & Monitoring" },
            { title: "Quantization, ONNX & Inference Tuning" },
            { title: "Logging, Observability & Rollbacks" },
            { title: "AI Safety, Privacy & Governance" }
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
        "AI/ML": "./AiMl.html",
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
            link.className = `nav-item ${tech === "AI/ML" ? "active" : ""}`;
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
            if (idx < 1) {
                const link = document.createElement("a");
                link.className = `mobile-nav-item ${tech === "AI/ML" ? "active" : ""}`;
                link.href = getTechnologyRoute(tech);
                link.innerHTML = `
                    <span>${escapeHTML(getSkillIcon(tech))}</span>
                    <small>${escapeHTML(tech.split(" ")[0])}</small>
                `;
                mobileTechnologyNavigation.appendChild(link);
            } else {
                const moreLink = document.createElement("a");
                moreLink.className = `mobile-nav-item ${tech === "AI/ML" ? "active" : ""}`;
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
                <p>No AI/ML modules found.</p>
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
// API LOADING (WITH FALLBACK TO DEFAULT_AI_ML)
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

async function loadAiMlTopics() {
    try {
        const res = await axios.get(`${API_URL}${TOPICS_ENDPOINT}`, {
            withCredentials: true
        });
        const list = Array.isArray(res.data) ? res.data : res.data?.aiMlTopics || res.data?.topics;
        if (Array.isArray(list) && list.length > 0) {
            modulesList = list;
            return;
        }
    } catch (err) {
        console.warn("Using local AI/ML syllabus fallback:", err.message);
    }

    modulesList = DEFAULT_AI_ML;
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
    await Promise.all([loadUserContext(), loadAiMlTopics()]);
    updateOverallProgress();
    renderModules();
    renderTopics(false);
});