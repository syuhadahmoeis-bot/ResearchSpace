
document.addEventListener("DOMContentLoaded", function () {

    // Check login
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location.href = "index.html";
        return;
    }

    // Get user's research papers
    const storageKey = `researchPapers_${currentUser.email.toLowerCase()}`;

    let papers = [];

    try {
        papers = JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch (error) {
        papers = [];
    }

    // Get HTML elements
    const collectionTotal = document.getElementById("collectionTotal");
    const collectionRead = document.getElementById("collectionRead");
    const collectionPending = document.getElementById("collectionPending");

    const collectionSearch = document.getElementById("collectionSearch");
    const collectionFilter = document.getElementById("collectionFilter");
    const collectionContainer = document.getElementById("collectionContainer");

    const logoutButton = document.getElementById("logoutButton");

    // Make text safe to compare
    function normalise(value) {
        return String(value ?? "").trim().toLowerCase();
    }

    // Update collection statistics
    function updateStatistics() {

        const total = papers.length;

        const read = papers.filter(paper =>
            normalise(paper.status) === "read"
        ).length;

        const pending = papers.filter(paper =>
            normalise(paper.status) !== "read"
        ).length;

        collectionTotal.textContent = total;
        collectionRead.textContent = read;
        collectionPending.textContent = pending;
    }

    // Escape HTML for safe display
    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (character) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    // Convert DOI or URL into a clickable link
    function getPaperLink(value) {

        const link = String(value || "").trim();

        if (!link) return "";

        if (/^https?:\/\//i.test(link)) {
            return link;
        }

        if (/^10\.\d{4,9}\//i.test(link)) {
            return `https://doi.org/${link}`;
        }

        return "";
    }

    // Get status styling
    function getStatusClass(status) {

        const normalStatus = normalise(status);

        if (normalStatus === "read") return "status-read";
        if (normalStatus === "reading") return "status-reading";

        return "status-to-read";
    }

    // Display collection cards
    function displayCollection(filteredPapers) {

        if (filteredPapers.length === 0) {

            collectionContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">
                        <i class="bi bi-journal-bookmark"></i>
                    </div>

                    <h4>No Research Papers Found</h4>

                    <p>
                        Your collection is currently empty or no papers match your search.
                    </p>

                    <a href="papers.html" class="btn collection-empty-btn">
                        <i class="bi bi-plus-lg me-2"></i>
                        Add Research Paper
                    </a>
                </div>
            `;

            return;
        }

        collectionContainer.innerHTML = filteredPapers.map(paper => {

            const title = escapeHTML(paper.title || "Untitled Research Paper");
            const author = escapeHTML(paper.author || "Unknown Author");
            const year = escapeHTML(paper.year || "Year not specified");
            const journal = escapeHTML(paper.journal || "Journal not specified");
            const topic = escapeHTML(paper.topic || "Uncategorised");

            const status = paper.status || "To Read";
            const notes = escapeHTML(paper.notes || "");

            const paperLink = getPaperLink(paper.doi);
            const statusClass = getStatusClass(status);

            return `
                <article class="collection-card">

                    <div class="paper-card-top">

                        <div class="paper-icon">
                            <i class="bi bi-file-earmark-text"></i>
                        </div>

                        <span class="status-badge ${statusClass}">
                            ${escapeHTML(status)}
                        </span>

                    </div>

                    <div class="paper-card-body">

                        <span class="paper-topic">
                            <i class="bi bi-bookmark me-1"></i>
                            ${topic}
                        </span>

                        <h5 class="paper-card-title">
                            ${title}
                        </h5>

                        <p class="paper-card-author">
                            <i class="bi bi-person me-1"></i>
                            ${author}
                        </p>

                        <div class="paper-card-details">

                            <span>
                                <i class="bi bi-calendar3 me-1"></i>
                                ${year}
                            </span>

                            <span>
                                <i class="bi bi-journal me-1"></i>
                                ${journal}
                            </span>

                        </div>

                        ${notes ? `
                            <p class="paper-card-notes">
                                <strong>My Notes:</strong> ${notes}
                            </p>
                        ` : ""}

                    </div>

                    <div class="paper-card-footer">

                        <span class="collection-paper-label">
                            <i class="bi bi-book-half me-1"></i>
                            Research Paper
                        </span>

                        ${paperLink ? `
                            <a href="${escapeHTML(paperLink)}"
                               target="_blank"
                               rel="noopener noreferrer"
                               class="paper-open-btn">
                                View Paper
                                <i class="bi bi-arrow-up-right ms-1"></i>
                            </a>
                        ` : `
                            <span class="paper-no-link">
                                No link available
                            </span>
                        `}

                    </div>

                </article>
            `;

        }).join("");
    }

    // Search and filter collection
    function filterCollection() {

        const searchValue = normalise(collectionSearch.value);
        const filterValue = normalise(collectionFilter.value);

        const filteredPapers = papers.filter(paper => {

            // Search through paper information
            const searchableText = [
                paper.title,
                paper.author,
                paper.topic,
                paper.journal,
                paper.year,
                paper.notes
            ].map(value => normalise(value)).join(" ");

            const matchesSearch = searchableText.includes(searchValue);

            // Support different All Status option values
            const matchesFilter =
                filterValue === "" ||
                filterValue === "all" ||
                filterValue === "all status" ||
                normalise(paper.status) === filterValue;

            return matchesSearch && matchesFilter;
        });

        displayCollection(filteredPapers);
    }

    // Search event
    collectionSearch.addEventListener("input", filterCollection);

    // Filter event
    collectionFilter.addEventListener("change", filterCollection);

    // Logout
    logoutButton.addEventListener("click", function () {

        localStorage.removeItem("currentUser");
        window.location.href = "index.html";

    });

    // Initialize page
    updateStatistics();
    filterCollection();

});

