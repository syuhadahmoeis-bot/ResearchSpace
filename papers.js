
// ================================================
// RESEARCHSPACE - MY PAPERS JAVASCRIPT
// ================================================


// 1. CHECK LOGGED-IN USER
const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (!currentUser || !currentUser.email) {

    window.location.href = "index.html";

}


// ================================================
// 2. GET USER'S PAPER STORAGE
// ================================================

const storageKey = "researchPapers_" +
    currentUser.email.toLowerCase();

let papers = [];

let deletePaperId = null;


// ================================================
// 3. LOAD PAPERS FROM LOCAL STORAGE
// ================================================

function loadPapers() {

    try {

        const savedPapers = localStorage.getItem(storageKey);

        papers = savedPapers ? JSON.parse(savedPapers) : [];

        if (!Array.isArray(papers)) {
            papers = [];
        }

    } catch (error) {

        console.error("Unable to load papers:", error);

        papers = [];

    }

    displayPapers(papers);

    updatePaperSummary();

}


// ================================================
// 4. SAVE PAPERS TO LOCAL STORAGE
// ================================================

function savePapers() {

    localStorage.setItem(
        storageKey,
        JSON.stringify(papers)
    );

}


// ================================================
// 5. DISPLAY RESEARCH PAPERS
// ================================================

function displayPapers(paperList) {

    const tableBody = document.getElementById("papersTableBody");

    if (paperList.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-5">

                    <i class="bi bi-journal-x fs-2"></i>

                    <p class="mt-2 mb-1 fw-semibold">
                        No research papers found
                    </p>

                    <small>
                        Add a new paper or try another search.
                    </small>

                </td>
            </tr>
        `;

        return;

    }


    tableBody.innerHTML = paperList.map(paper => {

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
                    ${escapeHTML(paper.topic)}
                </td>

                <td>
                    <span class="status-badge ${statusClass}">
                        ${escapeHTML(paper.status)}
                    </span>
                </td>

                <td class="text-nowrap">

                    <button class="action-btn edit-btn"
                        title="Edit Paper"
                        onclick="editPaper(${Number(paper.id)})">

                        <i class="bi bi-pencil-square"></i>

                    </button>

                    <button class="action-btn delete-btn"
                        title="Delete Paper"
                        onclick="showDeleteModal(${Number(paper.id)})">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    }).join("");

}


// ================================================
// 6. UPDATE PAPER SUMMARY
// ================================================

function updatePaperSummary() {

    const total = papers.length;

    const read = papers.filter(
        paper => paper.status === "Read"
    ).length;

    const toRead = papers.filter(
        paper => paper.status === "To Read"
    ).length;


    document.getElementById("paperTotal").textContent = total;

    document.getElementById("paperRead").textContent = read;

    document.getElementById("paperToRead").textContent = toRead;

}


// ================================================
// 7. ADD NEW PAPER
// ================================================

const paperForm = document.getElementById("paperForm");

paperForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const paperId = document.getElementById("paperId").value;


    const paperData = {

        title: document.getElementById("paperTitle").value.trim(),

        author: document.getElementById("paperAuthor").value.trim(),

        year: document.getElementById("paperYear").value,

        journal: document.getElementById("paperJournal").value.trim(),

        topic: document.getElementById("paperTopic").value.trim(),

        doi: document.getElementById("paperDoi").value.trim(),

        status: document.getElementById("paperStatus").value,

        notes: document.getElementById("paperNotes").value.trim()

    };


    // EDIT EXISTING PAPER
    if (paperId) {

        const index = papers.findIndex(
            paper => String(paper.id) === paperId
        );

        if (index !== -1) {

            papers[index] = {

                ...papers[index],

                ...paperData

            };

        }

    }


    // ADD NEW PAPER
    else {

        const newPaper = {

            id: Date.now(),

            ...paperData,

            createdAt: new Date().toISOString()

        };

        papers.push(newPaper);

    }


    // SAVE AND REFRESH
    savePapers();

    loadPapers();


    // CLOSE MODAL
    const modal = bootstrap.Modal.getInstance(
        document.getElementById("paperModal")
    );

    if (modal) {
        modal.hide();
    }


    // RESET FORM
    paperForm.reset();

    document.getElementById("paperId").value = "";

});


// ================================================
// 8. OPEN ADD PAPER FORM
// ================================================

document.getElementById("addPaperButton").addEventListener(
    "click",
    function() {

        paperForm.reset();

        document.getElementById("paperId").value = "";

        document.getElementById("paperModalTitle").textContent =
            "Add New Research Paper";

    }
);


// ================================================
// 9. EDIT RESEARCH PAPER
// ================================================

function editPaper(id) {

    const paper = papers.find(
        item => String(item.id) === String(id)
    );

    if (!paper) {
        return;
    }


    document.getElementById("paperId").value = paper.id;

    document.getElementById("paperTitle").value = paper.title;

    document.getElementById("paperAuthor").value = paper.author;

    document.getElementById("paperYear").value = paper.year;

    document.getElementById("paperJournal").value = paper.journal || "";

    document.getElementById("paperTopic").value = paper.topic;

    document.getElementById("paperDoi").value = paper.doi || "";

    document.getElementById("paperStatus").value = paper.status;

    document.getElementById("paperNotes").value = paper.notes || "";


    document.getElementById("paperModalTitle").textContent =
        "Edit Research Paper";


    const modal = new bootstrap.Modal(
        document.getElementById("paperModal")
    );

    modal.show();

}


// ================================================
// 10. SHOW DELETE CONFIRMATION
// ================================================

function showDeleteModal(id) {

    deletePaperId = id;

    const modal = new bootstrap.Modal(
        document.getElementById("deleteModal")
    );

    modal.show();

}


// ================================================
// 11. CONFIRM DELETE
// ================================================

document.getElementById("confirmDeleteButton").addEventListener(
    "click",
    function() {

        if (deletePaperId === null) {
            return;
        }


        papers = papers.filter(
            paper => String(paper.id) !== String(deletePaperId)
        );


        savePapers();

        loadPapers();


        deletePaperId = null;


        const modal = bootstrap.Modal.getInstance(
            document.getElementById("deleteModal")
        );

        if (modal) {
            modal.hide();
        }

    }
);


// ================================================
// 12. SEARCH PAPERS
// ================================================

document.getElementById("searchInput").addEventListener(
    "input",
    filterPapers
);


// ================================================
// 13. FILTER BY READING STATUS
// ================================================

document.getElementById("statusFilter").addEventListener(
    "change",
    filterPapers
);


function filterPapers() {

    const searchValue = document.getElementById(
        "searchInput"
    ).value.toLowerCase().trim();


    const selectedStatus = document.getElementById(
        "statusFilter"
    ).value;


    const filteredPapers = papers.filter(paper => {

        const matchesSearch =

            String(paper.title || "").toLowerCase().includes(searchValue) ||

            String(paper.author || "").toLowerCase().includes(searchValue) ||

            String(paper.topic || "").toLowerCase().includes(searchValue);


        const matchesStatus =

            selectedStatus === "All" ||

            paper.status === selectedStatus;


        return matchesSearch && matchesStatus;

    });


    displayPapers(filteredPapers);

}


// ================================================
// 14. HTML TEXT SAFETY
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
// 15. LOGOUT
// ================================================

document.getElementById("logoutButton").addEventListener(
    "click",
    function() {

        localStorage.removeItem("currentUser");

        window.location.href = "index.html";

    }
);


// ================================================
// 16. INITIALIZE PAGE
// ================================================

loadPapers();


// ================================================
// END OF PAPERS JAVASCRIPT
// ================================================
