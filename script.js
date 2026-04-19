const pdfLibrary = {
  1: "CHAPTER 1.pdf",
  2: "CHAPTER 2.pdf",
  3: "Chapter 3 .pdf"
};

const chapters = Array.from({ length: 20 }, (_, index) => {
  const number = index + 1;
  const pdfPath = pdfLibrary[number] || "";

  return {
    number,
    title: `Chapter ${number}`,
    pdfPath
  };
});

const grid = document.getElementById("chapter-grid");
const template = document.getElementById("chapter-card-template");
const publishedCount = document.getElementById("published-count");
const statusLine = document.getElementById("status-line");

const printCard = {
  title: "Print into a book",
  subtitle:
    "When chapter twenty finally arrives, this is where it into the real thing.",
  mark: "20"
};

function createChapterCard(chapter, index) {
  const card = template.content.firstElementChild.cloneNode(true);
  const type = card.querySelector(".chapter-type");
  const title = card.querySelector(".chapter-title");
  const meta = card.querySelector(".chapter-meta");
  const mark = card.querySelector(".chapter-mark");

  card.style.transitionDelay = `${index * 45}ms`;
  title.textContent = chapter.title;
  mark.textContent = "?";

  if (chapter.pdfPath) {
    type.textContent = "Chapter tucked inside";
    meta.textContent = "Open the PDF";
    card.classList.add("is-link", "is-available");
    card.tabIndex = 0;
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", `Open ${chapter.title} PDF`);

    const openPdf = () => {
      window.open(chapter.pdfPath, "_blank", "noopener,noreferrer");
    };

    card.addEventListener("click", openPdf);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPdf();
      }
    });
  } else {
    type.textContent = "Still hidden";
    meta.textContent = "A beautiful little mystery.";
    card.classList.add("is-locked");
  }

  return card;
}

function createPrintCard(index) {
  const card = template.content.firstElementChild.cloneNode(true);
  const type = card.querySelector(".chapter-type");
  const title = card.querySelector(".chapter-title");
  const meta = card.querySelector(".chapter-meta");
  const mark = card.querySelector(".chapter-mark");

  card.classList.add("is-cta");
  card.style.transitionDelay = `${index * 45}ms`;
  type.textContent = "Final gift";
  title.textContent = printCard.title;
  meta.textContent = printCard.subtitle;
  mark.textContent = printCard.mark;

  return card;
}

function renderGrid() {
  const availableCount = chapters.filter((chapter) => chapter.pdfPath).length;
  publishedCount.textContent = availableCount;
  statusLine.textContent =
    availableCount === 0
      ? "Nothing uploaded yet. The shelf is waiting."
      : `${availableCount} chapter${availableCount === 1 ? "" : "s"} already tucked into the shelf.`;

  chapters.forEach((chapter, index) => {
    grid.appendChild(createChapterCard(chapter, index));
  });

  grid.appendChild(createPrintCard(chapters.length));

  requestAnimationFrame(() => {
    Array.from(grid.children).forEach((card) => {
      card.classList.add("visible");
    });
  });
}

renderGrid();
