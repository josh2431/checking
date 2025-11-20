// === GLOBAL ELEMENTS ===
const storyBox = document.querySelector(".story");
const noteBox = document.getElementById("note");
const meterFill = document.getElementById("meter-fill");
const meterPercent = document.getElementById("meter-percent");
const memoryGallery = document.getElementById("memory-gallery");
const loveLetter = document.getElementById("love-letter");

let affection = 100;

// === HEART RAIN ===
const btnHearts = document.getElementById("btn-hearts");
btnHearts.addEventListener("click", () => {
    for (let i = 0; i < 15; i++) createHeart();
    increaseMeter(5);
    showMessage("Hearts!");
});

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    const size = Math.random() * 25 + 20;
    const x = Math.random() * window.innerWidth;
    const duration = Math.random() * 3 + 2;

    Object.assign(heart.style, {
        width: size + "px",
        height: size + "px",
        left: x + "px",
        top: "-40px",
        position: "fixed",
        opacity: "0.9",
        transition: `transform ${duration}s ease-out, opacity ${duration}s ease-out`
    });

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform = `translateY(${window.innerHeight + 120}px)`;
        heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), duration * 1000);
}

// === REVEAL BUTTON ===
const btnReveal = document.getElementById("btn-reveal");
let revealed = false;

btnReveal.addEventListener("click", () => {
    if (!revealed) {
        revealed = true;
        noteBox.style.display = "block";
        btnReveal.innerText = "Hide my thoughts";
    } else {
        revealed = false;
        noteBox.style.display = "none";
        btnReveal.innerText = "My honest thoughts";
    }
});

// === MEMORIES BUTTON ===
const btnMemories = document.getElementById("btn-memories");
btnMemories.addEventListener("click", () => {
    memoryGallery.style.display = 'block';
    memoryGallery.scrollIntoView({ behavior: 'smooth' });
});

// === CONFESSION MODAL ===
const btnConfess = document.getElementById("btn-confess");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("close-modal");

btnConfess.addEventListener("click", () => {
    modal.classList.add("open");
    document.body.style.overflow = 'hidden';
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("open");
    document.body.style.overflow = 'auto';
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("open");
        document.body.style.overflow = 'auto';
    }
});

// === AFFECTION METER ===
function increaseMeter(amount) {
    affection = Math.min(100, affection + amount);
    meterFill.style.width = affection + "%";
    meterPercent.textContent = affection + "%";
}

// === FIXED showMessage() ===
function showMessage(text, duration = 2000) {
    const existing = document.querySelector('.floating-message');
    if (existing) existing.remove();

    const msg = document.createElement("div");
    msg.className = "floating-message";
    msg.textContent = text;

    msg.style.cssText = `
        position: fixed;
        top: -40px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--pink);
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 2000;
        transition: all .4s ease;
    `;

    document.body.appendChild(msg);

    requestAnimationFrame(() => {
        msg.style.top = "20px";
        msg.style.opacity = "1";
    });

    setTimeout(() => {
        msg.style.top = "-40px";
        msg.style.opacity = "0";
        setTimeout(() => msg.remove(), 400);
    }, duration);
}

const interactiveNodes = Array.from(document.querySelectorAll('#interactive-items > div'));

const messages = {
    'interactive-cat': { msg: "ORENJI! your posa", amount: 5 },
    'interactive-f1': { msg: "My favorite F1 fan", amount: 5 },
    'interactive-fish': { msg: "Beta Fish are so pretty", amount: 5 },
    'interactive-hamster': { msg: "And Hamsters are so cute", amount: 5 },
    'interactive-flowers': { msg: "愛してる", amount: 5 }
};

interactiveNodes.forEach(node => {
    node.addEventListener('click', () => activateInteractive(node));
    node.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activateInteractive(node);
        }
    });
});

function activateInteractive(node) {
    const id = node.id;
    if (messages[id]) {
        showMessage(messages[id].msg);
        increaseMeter(messages[id].amount);
    }

    // Create floating clones for ALL interactive elements
    const svg = node.querySelector('svg');
    if (svg) {
        for (let i = 0; i < 4; i++) createFloatingClone(svg, node);
    }
}

function createFloatingClone(svgNode, sourceNode) {
    const clone = svgNode.cloneNode(true);
    clone.classList.add('float-clone');

    const rect = sourceNode.getBoundingClientRect();
    clone.style.left = rect.left + rect.width / 2 + "px";
    clone.style.top = rect.top + rect.height / 2 + "px";

    document.body.appendChild(clone);

    clone.style.animation = 'floatAwaySVG 2.2s ease-out forwards';

    setTimeout(() => clone.remove(), 2200);
}

// === MEMORY DROPDOWNS ===
function initMemoryUI() {
    const toggles = Array.from(document.querySelectorAll('.mem-toggle'));
    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            const targetId = btn.getAttribute('aria-controls');
            const panel = document.getElementById(targetId);
            if (!panel) return;

            if (expanded) {
                btn.setAttribute('aria-expanded', 'false');
                panel.hidden = true;
            } else {
                btn.setAttribute('aria-expanded', 'true');
                panel.hidden = false;
            }
        });
    });

    // === READ MORE BUTTONS ===
    const readMoreButtons = Array.from(document.querySelectorAll('.read-more'));
    readMoreButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const memoryLetter = e.target.closest('.memory-letter');
            const fullLetter = memoryLetter.querySelector('.full-letter');
            const shortContent = memoryLetter.querySelector('p');
            
            if (fullLetter && shortContent) {
                if (fullLetter.hidden) {
                    // Show full letter
                    shortContent.style.display = 'none';
                    fullLetter.hidden = false;
                    button.textContent = 'Read less';
                } else {
                    // Show short content
                    shortContent.style.display = 'block';
                    fullLetter.hidden = true;
                    button.textContent = 'Read more';
                }
            }
        });
    });
}

// === LETTER MODAL FUNCTIONALITY ===
function initLetterModal() {
    const letterModal = document.getElementById('letter-modal');
    const letterClose = document.getElementById('letter-close');
    const letterModalTitle = document.getElementById('letter-modal-title');
    const letterModalBody = document.getElementById('letter-modal-body');

    // Close letter modal
    letterClose.addEventListener('click', () => {
        letterModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    });

    letterModal.addEventListener('click', (e) => {
        if (e.target === letterModal) {
            letterModal.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    });

    // Optional: If you want to use modal for full letters instead of expandable content
    const readMoreButtons = document.querySelectorAll('.read-more');
    readMoreButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const memoryItem = e.target.closest('.memory-item');
            const memToggle = memoryItem.querySelector('.mem-toggle');
            const fullLetter = memoryItem.querySelector('.full-letter');
            
            if (memToggle && fullLetter) {
                letterModalTitle.textContent = memToggle.textContent.trim();
                letterModalBody.innerHTML = fullLetter.innerHTML;
                letterModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });
}

// Initialize everything when DOM is loaded
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        initMemoryUI();
        initLetterModal();
    });
} else {
    initMemoryUI();
    initLetterModal();
}