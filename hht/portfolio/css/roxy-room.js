const chant = document.querySelector("#roxy-chant");
const pageStatus = document.querySelector("#page-status");
const previousButton = document.querySelector("#previous-page");
const nextButton = document.querySelector("#next-page");
const phrase = "ロキシーロキシー";
const phrasesPerPage = 1000;
const totalPhrases = 100000;
const totalPages = totalPhrases / phrasesPerPage;
let currentPage = 0;

function renderPage() {
  const firstPhrase = currentPage * phrasesPerPage + 1;
  const lastPhrase = firstPhrase + phrasesPerPage - 1;
  chant.value = phrase.repeat(phrasesPerPage);
  pageStatus.textContent = `${currentPage + 1} / ${totalPages}ページ（${firstPhrase.toLocaleString("ja-JP")}〜${lastPhrase.toLocaleString("ja-JP")}回目）`;
  previousButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === totalPages - 1;
  chant.scrollTop = 0;
}

previousButton.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage -= 1;
    renderPage();
  }
});

nextButton.addEventListener("click", () => {
  if (currentPage < totalPages - 1) {
    currentPage += 1;
    renderPage();
  }
});

renderPage();
