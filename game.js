// ============================================================
//  DETECTIVE CASE FILES — HIGH DIFFICULTY ENGINE
//  Scoring:  Start = 500 | Correct = +300 | Wrong = -400 | Hint = -300
//  Game Over conditions: Timer hits 0  OR  Score drops below 0
// ============================================================

const SCORE_START        = 500;
const SCORE_CORRECT      = 300;
const SCORE_WRONG        = -400;
const SCORE_HINT         = -300;
const SCORE_LEVEL_BONUS  = 1000;
const SCORE_TIME_BONUS   = 10; // per second remaining

// ------------------------------------------------------------
//  LEVEL DEFINITIONS
//  Simple data structure: an array of clue/zone pairs and decoys.
//  Everything is visible from the start.
// ------------------------------------------------------------
const levels = [
    {
        title: "Case 01: The Hargrove Murder",
        description: "A body was found in a locked study. The scene has been staged. Reconstruct the sequence of events using the evidence gathered.",
        timeLimit: 240,
        maxHints: 3,
        pairs: [
            {
                clue: { id: "wax_seal", name: "Broken Wax Seal", icon: "🔴", desc: "A fragment of red wax bearing a family crest. The edges are unevenly snapped." },
                zone: { id: "letter_opener", match: "wax_seal", name: "Silver Letter Opener", desc: "Found on the desk. The tip is slightly bent, indicating it was used to pry something." }
            },
            {
                clue: { id: "cipher_key", name: "Cipher Key", icon: "📜", desc: "A piece of paper with a substitution cipher grid found in a hidden pocket." },
                zone: { id: "safe_dial", match: "cipher_key", name: "Wall Safe Dial", desc: "A rotary dial safe behind a painting. The combination is unknown but requires a specific translation matrix." }
            },
            {
                clue: { id: "study_map", name: "Study Blueprint", icon: "🗺️", desc: "An architectural drawing of the mansion's east wing. One wall is thicker than the others." },
                zone: { id: "hidden_door", match: "study_map", name: "Bookshelf Gap", desc: "A slight draft is coming from behind the encyclopedia set. The dimensions don't match the exterior." }
            }
        ],
        decoys: [
            { type: "clue", id: "torn_note", name: "Torn Note", icon: "📄", desc: "Reads: 'Meet me at midnight'. Found near the fireplace. The handwriting matches the victim." },
            { type: "clue", id: "wine_glass", name: "Wine Glass", icon: "🍷", desc: "Half-full of a dark red vintage. Found on the side table. No fingerprints are present." },
            { type: "zone", id: "writing_desk", match: null, name: "Writing Desk Drawer", desc: "An antique oak desk. The top drawer is ajar, but the lock mechanism is intact." }
        ],
        hints: [
            "What tool would cause a wax seal to snap unevenly and bend its own tip?",
            "A substitution cipher requires a mechanism to input the translated code.",
            "Architectural inconsistencies often point to hidden structural features."
        ]
    },
    {
        title: "Case 02: The Docklands Smuggler",
        description: "A tip-off led you to a smugglers' warehouse. Evidence must be pieced together to crack the shipment manifest code and locate the contraband.",
        timeLimit: 240,
        maxHints: 3,
        pairs: [
            {
                clue: { id: "bolt_cutters", name: "Heavy Bolt Cutters", icon: "✂️", desc: "Industrial grade. The jaws are scuffed from recent use on hardened steel." },
                zone: { id: "cargo_crate", match: "bolt_cutters", name: "Secured Cargo Crate", desc: "A massive wooden crate secured with a thick steel padlock." }
            },
            {
                clue: { id: "radio_freq", name: "Intercepted Frequency", icon: "📻", desc: "A scrap of paper noting '104.7 MHz - Encrypted'." },
                zone: { id: "signal_decoder", match: "radio_freq", name: "Signal Decoder", desc: "A black box device attached to the warehouse antenna. It requires an input frequency." }
            },
            {
                clue: { id: "manifest_code", name: "Decrypted Code", icon: "🔢", desc: "A numeric sequence obtained from the signal decoder: 7-7-3-4." },
                zone: { id: "warehouse_log", match: "manifest_code", name: "Digital Log Terminal", desc: "A secured computer terminal requesting a 4-digit access code." }
            }
        ],
        decoys: [
            { type: "clue", id: "lock_pick", name: "Lock Pick Set", icon: "🪛", desc: "A standard set of torsion wrenches and picks. Perfect for pin-tumbler locks." },
            { type: "clue", id: "shipping_manifest", name: "Shipping Manifest", icon: "📋", desc: "A list of legitimate cargo. Contains standard tracking numbers." },
            { type: "zone", id: "office_door", match: null, name: "Foreman's Office Door", desc: "A standard wooden door with a pin-tumbler lock. Locked tight." }
        ],
        hints: [
            "A thick steel padlock cannot be picked with standard tools. It requires brute force.",
            "An encrypted frequency needs to be inputted into a device capable of intercepting it.",
            "The decrypted 4-digit code is the key to accessing the digital records."
        ]
    },
    {
        title: "Case 03: The Senator's Blackmail",
        description: "You've broken into a corrupt senator's office. Multiple documents look incriminating, but only one sequence unlocks the real evidence vault.",
        timeLimit: 240,
        maxHints: 3,
        pairs: [
            {
                clue: { id: "security_pass", name: "Guest Pass", icon: "🪪", desc: "A visitor badge issued today. It has an embedded magnetic strip." },
                zone: { id: "badge_reader", match: "security_pass", name: "Private Elevator Reader", desc: "A card swipe terminal next to the private elevator. Requires magnetic authentication." }
            },
            {
                clue: { id: "combo_paper", name: "Shredded Memo", icon: "🗑️", desc: "Carefully taped back together. It reads: 'Override: Delta-Actual'." },
                zone: { id: "shredder_bypass", match: "combo_paper", name: "Vault Override Console", desc: "A voice-recognition terminal requesting the daily override phrase." }
            },
            {
                clue: { id: "evidence_folder", name: "Red Folder", icon: "📁", desc: "Contains financial records linking the senator to offshore shell companies. Marked 'Classified'." },
                zone: { id: "vault_slot", match: "evidence_folder", name: "Evidence Deposit Box", desc: "A secure pneumatic tube designed to transport classified documents to the archivist." }
            }
        ],
        decoys: [
            { type: "clue", id: "fake_keycard", name: "Staff ID", icon: "💳", desc: "An RFID staff badge. Expired two days ago." },
            { type: "clue", id: "black_folder", name: "Black Folder", icon: "📂", desc: "Contains public relations talking points and speech drafts. Marked 'Urgent'." },
            { type: "zone", id: "safe_keypad", match: null, name: "Office Safe Keypad", desc: "A numeric keypad on a small wall safe. Requires a 6-digit PIN." }
        ],
        hints: [
            "An RFID badge won't work on a magnetic swipe reader. Look for a pass with a strip.",
            "A voice-recognition terminal requires a spoken phrase, not a PIN.",
            "Only documents marked 'Classified' are accepted by the secure pneumatic transport."
        ]
    }
];

// ─── GAME STATE ───────────────────────────────────────────────
let score          = SCORE_START;
let currentLevelIndex = 0;
let timeLeft       = 0;
let hintsLeft      = 0;
let timerInterval  = null;
let activeClues    = [];
let activeSlots    = [];
let solvedCount    = 0;
let totalPairs     = 0;   // Number of correct pairs to solve
let wrongAttempts  = 0;
let activeDraggedId = null;
let currentHintIndex = 0; // Track which hint to show next

// ─── DOM REFERENCES ───────────────────────────────────────────
const menuScreen         = document.getElementById("menu-screen");
const gameScreen         = document.getElementById("game-screen");
const gameOverScreen     = document.getElementById("game-over-screen");
const gameCompleteScreen = document.getElementById("game-complete-screen");

const levelDisplay       = document.getElementById("level-display");
const totalLevelsDisplay = document.getElementById("total-levels-display");
const caseTitle          = document.getElementById("case-title");
const caseDescription    = document.getElementById("case-description");
const timerDisplay       = document.getElementById("timer-display");
const scoreDisplay       = document.getElementById("score-display");
const hintsCount         = document.getElementById("hints-count");
const hintBtn            = document.getElementById("hint-btn");
const hintBox            = document.getElementById("hint-box");
const hintText           = document.getElementById("hint-text");
const toast              = document.getElementById("toast-notification");
const cluesContainer     = document.getElementById("clues-container");
const dropzonesContainer = document.getElementById("dropzones-container");
const scoreboardBody     = document.getElementById("scoreboard-body");

// ─── STATIC EVENT LISTENERS ───────────────────────────────────
document.getElementById("start-btn").addEventListener("click", startNewGame);
document.getElementById("reset-scores-btn").addEventListener("click", clearScoreboard);
hintBtn.addEventListener("click", requestHint);
document.getElementById("go-save-form").addEventListener("submit", e => saveScore(e, "go"));
document.getElementById("gc-save-form").addEventListener("submit", e => saveScore(e, "gc"));
document.getElementById("go-replay-btn").addEventListener("click", startNewGame);
document.getElementById("gc-replay-btn").addEventListener("click", startNewGame);

loadHighScoresTable();
totalLevelsDisplay.textContent = levels.length;

// ─── UTILITIES ────────────────────────────────────────────────
function formatTime(s) {
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

let toastTimer = null;
function showToast(message, type = "error") {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.className = "toast typewriter-text";
    if (type === "success") toast.classList.add("toast-success");
    if (type === "warning") toast.classList.add("toast-warning");
    toast.classList.remove("hidden");
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2400);
}

function updateScoreDisplay() {
    scoreDisplay.textContent = score;
    // Flash red when score is critically low
    scoreDisplay.classList.toggle("score-critical", score < 200);
}

// ─── GAME LIFECYCLE ───────────────────────────────────────────
function startNewGame() {
    score         = SCORE_START;
    currentLevelIndex = 0;
    wrongAttempts = 0;
    hideAllScreens();
    gameScreen.classList.add("active");
    loadLevel(0);
}

function loadLevel(index) {
    const level = levels[index];
    solvedCount  = 0;
    currentHintIndex = 0;
    hintsLeft    = level.maxHints;
    timeLeft     = level.timeLimit;
    totalPairs   = level.pairs.length;
    activeDraggedId = null;

    // Build arrays from pairs and decoys
    activeClues = [];
    activeSlots = [];

    level.pairs.forEach(p => {
        activeClues.push(p.clue);
        activeSlots.push({ ...p.zone, solved: false, isDecoy: false });
    });

    level.decoys.forEach(d => {
        if (d.type === "clue") {
            // Decoy clue
            activeClues.push({ id: d.id, name: d.name, icon: d.icon, desc: d.desc });
        } else if (d.type === "zone") {
            // Decoy zone
            activeSlots.push({ id: d.id, name: d.name, desc: d.desc, match: d.match, solved: false, isDecoy: true });
        }
    });

    // Shuffle arrays
    activeClues.sort(() => Math.random() - 0.5);
    activeSlots.sort(() => Math.random() - 0.5);

    // HUD
    levelDisplay.textContent     = index + 1;
    caseTitle.textContent        = level.title;
    caseDescription.textContent  = level.description;
    hintsCount.textContent       = hintsLeft;
    timerDisplay.textContent     = formatTime(timeLeft);
    updateScoreDisplay();
    hintBox.classList.add("hidden");

    renderClues();
    renderSlots();

    clearInterval(timerInterval);
    timerInterval = setInterval(tick, 1000);
}

// ─── TIMER ────────────────────────────────────────────────────
function tick() {
    timeLeft--;
    timerDisplay.textContent = formatTime(timeLeft);
    if (timeLeft <= 10) timerDisplay.classList.add("timer-critical");
    else                timerDisplay.classList.remove("timer-critical");
    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        triggerGameOver("timeout");
    }
}

// ─── RENDER ───────────────────────────────────────────────────
function renderClues() {
    cluesContainer.innerHTML = "";
    if (activeClues.length === 0) {
        cluesContainer.innerHTML = `<div class="empty-inventory typewriter-text">All relevant evidence has been filed.</div>`;
        return;
    }
    
    activeClues.forEach(clue => {
        const card = document.createElement("div");
        card.className = "clue-card"; // Removed decoy-tint class for high difficulty
        card.setAttribute("draggable", "true");
        card.setAttribute("id", `clue-${clue.id}`);
        card.innerHTML = `
            <div class="clue-icon">${clue.icon}</div>
            <div class="clue-details">
                <h4 class="typewriter-text">${clue.name}</h4>
                <p>${clue.desc}</p>
            </div>`;
        card.addEventListener("dragstart", handleDragStart);
        card.addEventListener("dragend",   handleDragEnd);
        cluesContainer.appendChild(card);
    });
}

function renderSlots() {
    dropzonesContainer.innerHTML = "";
    activeSlots.forEach(slot => {
        const zone = document.createElement("div");
        zone.className = "dropzone-slot";
        if (slot.solved)  zone.classList.add("solved");
        zone.setAttribute("id", `slot-${slot.id}`);
        zone.setAttribute("data-match", slot.match || "__none__");
        zone.setAttribute("data-decoy", slot.isDecoy ? "true" : "false");

        // Build content
        let inner = `<div class="dropzone-label"><h4 class="typewriter-text">${slot.name}</h4><p>${slot.desc}</p></div>`;
        if (slot.solved) {
            // Find the matching clue icon
            const level = levels[currentLevelIndex];
            const pair = level.pairs.find(p => p.zone.id === slot.id);
            const icon = pair ? pair.clue.icon : "✔️";
            inner += `<div class="stamp-container"><span class="stamp-text filed-stamp">FILED</span></div><span class="snapped-clue">${icon} Evidence Attached</span>`;
        }
        zone.innerHTML = inner;

        if (!slot.solved) {
            zone.addEventListener("dragover",  handleDragOver);
            zone.addEventListener("dragleave", handleDragLeave);
            zone.addEventListener("drop",      handleDrop);
        }
        dropzonesContainer.appendChild(zone);
    });
}

// ─── HINT SYSTEM ──────────────────────────────────────────────
function requestHint() {
    if (hintsLeft <= 0) {
        showToast("No records available to consult!", "warning");
        return;
    }
    
    const hints = levels[currentLevelIndex].hints;
    if (currentHintIndex >= hints.length) {
         showToast("No more relevant insights for this case.", "warning");
         return;
    }

    hintsLeft--;
    hintsCount.textContent = hintsLeft;

    applyScoreDelta(SCORE_HINT, "Records Consulted (-300 Credibility)", "warning");
    if (checkBankruptcy()) return;

    hintText.textContent = hints[currentHintIndex];
    hintBox.classList.remove("hidden");
    currentHintIndex++;
}

// ─── DRAG & DROP ──────────────────────────────────────────────
function handleDragStart(e) {
    activeDraggedId = this.id.replace("clue-", "");
    this.classList.add("dragging");
    e.dataTransfer.setData("text/plain", activeDraggedId);
    e.dataTransfer.effectAllowed = "move";
}

function handleDragEnd() {
    this.classList.remove("dragging");
    activeDraggedId = null;
}

function handleDragOver(e) {
    e.preventDefault();
    if (!this.classList.contains("solved")) this.classList.add("drag-over");
}

function handleDragLeave() {
    this.classList.remove("drag-over");
}

function handleDrop(e) {
    e.preventDefault();
    this.classList.remove("drag-over");
    if (this.classList.contains("solved")) return;

    const droppedId    = e.dataTransfer.getData("text/plain") || activeDraggedId;
    const targetMatch  = this.getAttribute("data-match");
    const isDecoySlot  = this.getAttribute("data-decoy") === "true";
    const slotId       = this.id.replace("slot-", "");
    const clueEl       = document.getElementById(`clue-${droppedId}`);

    if (!droppedId) return;

    if (droppedId === targetMatch && !isDecoySlot) {
        // ── CORRECT MATCH ──────────────────────────────────────
        const slot = activeSlots.find(s => s.id === slotId);
        if (slot) slot.solved = true;

        activeClues = activeClues.filter(c => c.id !== droppedId);

        applyScoreDelta(SCORE_CORRECT, "Evidence Corroborated! (+300 Credibility)", "success");
        hintBox.classList.add("hidden");

        renderClues();
        renderSlots();

        solvedCount++;
        if (solvedCount === totalPairs) handleLevelComplete();

    } else {
        // ── WRONG / DECOY DROP ─────────────────────────────────
        wrongAttempts++;
        const reason = "False Assumption! Evidence does not match. (-400 Credibility)";

        if (clueEl) {
            clueEl.classList.add("shake");
            setTimeout(() => clueEl.classList.remove("shake"), 450);
        }

        applyScoreDelta(SCORE_WRONG, reason, "error");
        checkBankruptcy();
    }
}

// ─── SCORE HELPERS ────────────────────────────────────────────
function applyScoreDelta(delta, message, toastType) {
    score += delta;
    updateScoreDisplay();
    showToast(message, toastType);
}

function checkBankruptcy() {
    if (score < 0) {
        clearInterval(timerInterval);
        triggerGameOver("bankrupt");
        return true;
    }
    return false;
}

// ─── STATE TRANSITIONS ────────────────────────────────────────
function handleLevelComplete() {
    clearInterval(timerInterval);
    const timeBonus = timeLeft * SCORE_TIME_BONUS;
    score += SCORE_LEVEL_BONUS + timeBonus;
    updateScoreDisplay();
    showToast(`Case ${currentLevelIndex + 1} Solved! Time Bonus +${timeBonus} Credibility`, "success");

    setTimeout(() => {
        currentLevelIndex++;
        if (currentLevelIndex < levels.length) {
            loadLevel(currentLevelIndex);
        } else {
            triggerGameComplete();
        }
    }, 2500);
}

function triggerGameOver(reason) {
    clearInterval(timerInterval);
    hideAllScreens();

    const heading  = document.getElementById("go-heading");
    const subtitle = document.getElementById("go-subtitle");

    if (reason === "bankrupt") {
        heading.textContent  = "CASE CLOSED - DISMISSED";
        subtitle.textContent = "Your credibility dropped below zero. The precinct has taken you off the case.";
    } else {
        heading.textContent  = "CASE COLD - TIME'S UP";
        subtitle.textContent = "The trail went cold before you could piece together the evidence.";
    }

    document.getElementById("go-score").textContent  = Math.max(0, score);
    document.getElementById("go-wrong").textContent  = wrongAttempts;
    document.getElementById("go-levels").textContent = currentLevelIndex;
    document.getElementById("go-player-name").value  = "";
    gameOverScreen.classList.add("active");
}

function triggerGameComplete() {
    hideAllScreens();
    document.getElementById("gc-score").textContent = score;
    document.getElementById("gc-time").textContent  = formatTime(timeLeft);
    document.getElementById("gc-player-name").value = "";
    gameCompleteScreen.classList.add("active");
}

function hideAllScreens() {
    [menuScreen, gameScreen, gameOverScreen, gameCompleteScreen]
        .forEach(s => s.classList.remove("active"));
}

// ─── SCOREBOARD (localStorage) ────────────────────────────────
function saveScore(e, prefix) {
    e.preventDefault();
    const input = document.getElementById(`${prefix}-player-name`);
    const name  = input.value.trim().toUpperCase();
    if (!name || name.length > 3) return;

    const record = {
        name,
        score: Math.max(0, score),
        timeLeft: currentLevelIndex === levels.length ? formatTime(timeLeft) : "00:00",
        levelsSolved: currentLevelIndex,
        timestamp: Date.now()
    };

    let scores = JSON.parse(localStorage.getItem("detective_highscores")) || [];
    scores.push(record);
    scores.sort((a, b) => b.score - a.score || b.levelsSolved - a.levelsSolved);
    scores = scores.slice(0, 5);
    localStorage.setItem("detective_highscores", JSON.stringify(scores));

    input.value = "";
    loadHighScoresTable();
    hideAllScreens();
    menuScreen.classList.add("active");
    showToast("Report filed!", "success");
}

function loadHighScoresTable() {
    const scores = JSON.parse(localStorage.getItem("detective_highscores")) || [];
    scoreboardBody.innerHTML = "";
    if (scores.length === 0) {
        scoreboardBody.innerHTML = `<tr><td colspan="5" class="empty-msg typewriter-text">No closed cases on record.</td></tr>`;
        return;
    }
    scores.forEach((entry, i) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>#${i + 1}</strong></td>
            <td class="font-mono">${entry.name}</td>
            <td class="font-mono" style="color:var(--primary-color);font-weight:bold;">${entry.score}</td>
            <td class="font-mono">${entry.timeLeft}</td>
            <td>${entry.levelsSolved} / ${levels.length}</td>`;
        scoreboardBody.appendChild(row);
    });
}

function clearScoreboard() {
    if (confirm("Permanently clear all precinct records?")) {
        localStorage.removeItem("detective_highscores");
        loadHighScoresTable();
        showToast("Records cleared.", "warning");
    }
}
