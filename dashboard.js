
// ================================================
// RESEARCHSPACE - DASHBOARD JAVASCRIPT
// ================================================


// 1. CHECK LOGGED-IN USER
const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (!currentUser || !currentUser.email) {

    // Redirect to Login if user is not logged in
    window.location.href = "index.html";

} else {

    // Continue loading dashboard
    loadDashboard();

}


// ================================================
// 2. LOAD DASHBOARD
// ================================================

function loadDashboard() {

    // Get current user's name
    const userNameElement = document.getElementById("userName");

    const name = currentUser.fullname ||
                 currentUser.name ||
                 currentUser.email.split("@")[0];

    userNameElement.textContent = name;


    // Get user's research papers
    const papers = getResearchPapers();


    // Update statistics
    updateStatistics(papers);


    // Display recent papers
    displayRecentPapers(papers);


    // Create reading progress chart
    createReadingChart(papers);


    // Activate logout button
    setupLogout();

}


// ================================================
// 3. GET RESEARCH PAPERS FROM LOCAL STORAGE
// ================================================

function getResearchPapers() {

    // Each user has their own paper collection
    const storageKey = "researchPapers_" +
                       currentUser.email.toLowerCase();

    let savedPapers = localStorage.getItem(storageKey);


    // Add sample papers for a new user
    if (savedPapers === null) {

        const samplePapers = [

            {
                id: 1,
                title: "The Role of Digital Libraries in Academic Research",
                author: "A. Rahman et al.",
                year: 2024,
                journal: "Sample Journal of Information Studies",
                topic: "Digital Libraries",
                doi: "",
                status: "Read",
                notes: "Sample research paper for demonstration.",
                createdAt: "2026-11-06T10:00:00"
            },

            {
                id: 2,
                title: "Artificial Intelligence in Higher Education",
                author: "S. Ahmad et al.",
                year: 2025,
                journal: "Sample Journal of Educational Technology",
                topic: "Artificial Intelligence",
                doi: "",
                status: "Reading",
                notes: "Sample research paper for demonstration.",
                createdAt: "2026-11-07T10:00:00"
            },

            {
                id: 3,
                title: "Information Management in the Digital Era",
                author: "M. Hassan et al.",
                year: 2023,
                journal: "Sample Journal of Information Management",
                topic: "Information Management",
                doi: "",
                status: "To Read",
                notes: "Sample research paper for demonstration.",
                createdAt: "2026-11-08T10:00:00"
            },

            {
                id: 4,
                title: "The Impact of Technology on Student Learning",
                author: "N. Abdullah et al.",
                year: 2024,
                journal: "Sample Journal of Education",
                topic: "Educational Technology",
                doi: "",
                status: "To Read",
                notes: "Sample research paper for demonstration.",
                createdAt: "2026-11-09T10:00:00"
            }

        ];


        // Save sample papers into Local Storage
        localStorage.setItem(
            storageKey,
            JSON.stringify(samplePapers)
        );

        return samplePapers;

    }


    // Return existing papers
    try {

        const papers = JSON.parse(savedPapers);

        return Array.isArray(papers) ? papers : [];

    } catch (error) {

        console.error("Unable to load research papers:", error);

        return [];

    }

}


// ================================================
// 4. UPDATE STATISTICS
// ================================================

function updateStatistics(papers) {

    // Count all research papers
    const totalPapers = papers.length;


    // Count papers by reading status
    const toRead = papers.filter(
        paper => paper.status === "To Read"
    ).length;


    const reading = papers.filter(
        paper => paper.status === "Reading"
    ).length;


    const read = papers.filter(
        paper => paper.status === "Read"
    ).length;


    // Display statistics
    document.getElementById("totalPapers").textContent = totalPapers;

    document.getElementById("toReadCount").textContent = toRead;

    document.getElementById("readingCount").textContent = reading;

    document.getElementById("readCount").textContent = read;

}


// ================================================
// 5. DISPLAY RECENT RESEARCH PAPERS
// ================================================

function displayRecentPapers(papers) {

    const tableBody = document.getElementById("recentPapers");


    // Show message if no papers are available
    if (papers.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center py-4">
                    No research papers found.
                    Start by adding your first paper!
                </td>
            </tr>
        `;

        return;

    }


    // Sort papers by latest date
    const recentPapers = [...papers]
        .sort((a, b) => {
            return new Date(b.createdAt || 0) -
                   new Date(a.createdAt || 0);
        })
        .slice(0, 3);


    // Display the three latest papers
    tableBody.innerHTML = recentPapers.map(paper => {

        let statusClass = "bg-warning-subtle text-dark";

        if (paper.status === "Reading") {
            statusClass = "bg-primary-subtle text-primary";
        }

        if (paper.status === "Read") {
            statusClass = "bg-success-subtle text-success";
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
                    <span class="badge rounded-pill ${statusClass}">
                        ${escapeHTML(paper.status)}
                    </span>
                </td>

            </tr>
        `;

    }).join("");

}


// ================================================
// 6. CREATE READING PROGRESS CHART
// ================================================

function createReadingChart(papers) {

    const chartCanvas = document.getElementById("readingChart");


    // Count reading status
    const toRead = papers.filter(
        paper => paper.status === "To Read"
    ).length;


    const reading = papers.filter(
        paper => paper.status === "Reading"
    ).length;


    const read = papers.filter(
        paper => paper.status === "Read"
    ).length;


    // Create Doughnut Chart
    new Chart(chartCanvas, {

        type: "doughnut",

        data: {

            labels: [
                "To Read",
                "Reading",
                "Read"
            ],

            datasets: [{

                data: [
                    toRead,
                    reading,
                    read
                ],

                backgroundColor: [
                    "#A68A52",
                    "#718267",
                    "#354532"
                ],

                borderWidth: 3,

                borderColor: "#FFFFFF",

                hoverOffset: 8

            }]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,

            cutout: "70%",

            plugins: {

                legend: {

                    display: true,

                    position: "bottom",

                    labels: {

                        usePointStyle: true,

                        pointStyle: "circle",

                        padding: 20,

                        color: "#50564B",

                        font: {
                            family: "DM Sans",
                            size: 11
                        }

                    }

                },

                tooltip: {

                    enabled: true

                }

            }

        }

    });

}


// ================================================
// 7. HTML TEXT SAFETY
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
// 8. LOGOUT FUNCTION
// ================================================

function setupLogout() {

    const logoutButton = document.getElementById("logoutButton");


    if (logoutButton) {

        logoutButton.addEventListener("click", function() {

            // Remove logged-in user information
            localStorage.removeItem("currentUser");


            // Redirect to Login page
            window.location.href = "index.html";

        });

    }

}


// ================================================
// END OF DASHBOARD JAVASCRIPT
// ================================================
