
// ================================================
// RESEARCHSPACE - RESEARCH TOPICS JAVASCRIPT
// ================================================


// 1. CHECK LOGGED-IN USER
const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (!currentUser || !currentUser.email) {

    window.location.href = "index.html";

}


// ================================================
// 2. GET RESEARCH PAPERS FROM LOCAL STORAGE
// ================================================

const storageKey = "researchPapers_" +
    currentUser.email.toLowerCase();

let papers = [];

let selectedTopic = null;


// ================================================
// 3. LOAD RESEARCH PAPERS
// ================================================

function loadResearchTopics() {

    try {

        const savedPapers = localStorage.getItem(storageKey);

        papers = savedPapers ? JSON.parse(savedPapers) : [];

        if (!Array.isArray(papers)) {
            papers = [];
        }

    } catch (error) {

        console.error("Unable to load research papers:", error);

        papers = [];

    }


    displayTopicSummary();

    displayTopics(papers);

}


// ================================================
// 4. GET UNIQUE RESEARCH TOPICS
// ================================================

function getUniqueTopics(paperList) {

    const topicGroups = {};

    paperList.forEach(paper => {

        const topic = String(
            paper.topic || "Uncategorized"
        ).trim();

        if (!topic) {
            return;
        }

        const topicKey = topic.toLowerCase();

        if (!topicGroups[topicKey]) {

            topicGroups[topicKey] = {

                name: topic,

                papers: []

            };

        }

        topicGroups[topicKey].papers.push(paper);

    });


    return Object.values(topicGroups);

}


// ================================================
// 5. DISPLAY TOPIC SUMMARY
// ================================================

function displayTopicSummary() {

    const topics = getUniqueTopics(papers);

    document.getElementById("totalTopics").textContent =
        topics.length;

    document.getElementById("totalTopicPapers").textContent =
        papers.length;

}


// ================================================
// 6. DISPLAY TOPIC CARDS
// ================================================

function displayTopics(paperList) {

    const topicContainer = document.getElementById(
        "topicContainer"
    );

    const topics = getUniqueTopics(paperList);


    document.getElementById("topicCountLabel").textContent =
        topics.length + (topics.length === 1 ? " Topic" : " Topics");


    if (topics.length === 0) {

        topicContainer.innerHTML = `

            <div class="col-12">

                <div class="topic-card text-center">

                    <div class="topic-card-icon mx-auto">

                        <i class="bi bi-journal-plus"></i>

                    </div>

                    <h5>No Research Topics Yet</h5>

                    <p>
                        Add research papers in My Papers to create your topics.
                    </p>

                </div>

            </div>

        `;

        return;

    }


    topicContainer.innerHTML = topics.map((topic, index) => {

        const isActive = selectedTopic &&
            selectedTopic.toLowerCase() === topic.name.toLowerCase();


        const icons = [

            "bi-book",

            "bi-cpu",

            "bi-mortarboard",

            "bi-globe",

            "bi-lightbulb",

            "bi-journal-richtext"

        ];

        const icon = icons[index % icons.length];


        return `

            <div class="col-md-6 col-lg-4">

                <div class="topic-card ${isActive ? "active" : ""}"
                    onclick="selectTopic('${escapeHTML(topic.name).replace(/'/g, "\\'")}')">

                    <div class="topic-card-icon">

                        <i class="bi ${icon}"></i>

                    </div>

                    <h5>
                        ${escapeHTML(topic.name)}
                    </h5>

                    <p>
                        Explore your saved research papers.
                    </p>

                    <span class="topic-paper-count">

                        ${topic.papers.length}
                        ${topic.papers.length === 1 ? "Paper" : "Papers"}

                    </span>

                    <i class="bi bi-arrow-right topic-card-arrow"></i>

                </div>

            </div>

        `;

    }).join("");

}


// ================================================
// 7. SELECT RESEARCH TOPIC
// ================================================

function selectTopic(topicName) {

    selectedTopic = topicName;

    const selectedPapers = papers.filter(paper => {

        return String(paper.topic || "").trim().toLowerCase() ===
            topicName.toLowerCase();

    });


    document.getElementById("selectedTopicName").textContent =
        topicName;


    document.getElementById("selectedTopicDescription").textContent =
        selectedPapers.length +
        (selectedPapers.length === 1
            ? " research paper found in this topic."
            : " research papers found in this topic.");


    displaySelectedTopicPapers(selectedPapers);

    displayTopics(getFilteredTopics());


    document.getElementById("selectedTopicSection").scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// ================================================
// 8. DISPLAY PAPERS UNDER SELECTED TOPIC
// ================================================

function displaySelectedTopicPapers(selectedPapers) {

    const tableBody = document.getElementById(
        "topicPapersTable"
    );


    if (selectedPapers.length === 0) {

        tableBody.innerHTML = `

            <tr>

                <td colspan="4" class="text-center py-4">

                    No papers found for this topic.

                </td>

            </tr>

        `;

        return;

    }


    tableBody.innerHTML = selectedPapers.map(paper => {

        let statusClass = "status-to-read";

        if (paper.status === "Reading") {
            statusClass = "status-reading";
        }

        if (paper.status === "Read") {
            statusClass = "status-read";
        }


        return `

            <tr>

                <td class="fw-semibold">
                    ${escapeHTML(paper.title)}
                </td>

                <td>
                    ${escapeHTML(paper.author)}
                </td>

                <td>
                    ${escapeHTML(paper.year)}
                </td>

                <td>

                    <span class="status-badge ${statusClass}">

                        ${escapeHTML(paper.status)}

                    </span>

                </td>

            </tr>

        `;

    }).join("");

}


// ================================================
// 9. SEARCH RESEARCH TOPICS
// ================================================

document.getElementById("topicSearch").addEventListener(
    "input",
    function() {

        displayTopics(getFilteredTopics());

    }
);


function getFilteredTopics() {

    const searchValue = document.getElementById(
        "topicSearch"
    ).value.toLowerCase().trim();


    return papers.filter(paper => {

        const topicName = String(
            paper.topic || "Uncategorized"
        ).trim();

        return topicName.toLowerCase().includes(searchValue);

    });

}


// ================================================
// 10. CLEAR TOPIC SELECTION
// ================================================

document.getElementById("clearTopicButton").addEventListener(
    "click",
    function() {

        selectedTopic = null;

        document.getElementById("selectedTopicName").textContent =
            "Selected Research Topic";


        document.getElementById("selectedTopicDescription").textContent =
            "Select a topic above to view its research papers.";


        document.getElementById("topicPapersTable").innerHTML = `

            <tr>

                <td colspan="4" class="text-center py-4">

                    Select a research topic to view papers.

                </td>

            </tr>

        `;


        displayTopics(getFilteredTopics());

    }
);


// ================================================
// 11. HTML TEXT SAFETY
// ================================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        };

        return entities[character];

    });

}


// ================================================
// 12. LOGOUT
// ================================================

document.getElementById("logoutButton").addEventListener(
    "click",
    function() {

        localStorage.removeItem("currentUser");

        window.location.href = "index.html";

    }
);


// ================================================
// 13. INITIALIZE PAGE
// ================================================

loadResearchTopics();


// ================================================
// END OF TOPICS JAVASCRIPT
// ================================================
