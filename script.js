// Week 5 DOM Manipulation functions:
// - showFilter / showAddNew toggle menus
// - filterArticles shows/hides articles by type
// - addNewArticle appends a new styled article to the list

function showFilter() {
  const filterForm = document.getElementById("filterContent");
  const newForm = document.getElementById("newContent");

  const filterIsVisible = getComputedStyle(filterForm).display !== "none";

  if (filterIsVisible) {
    filterForm.style.display = "none";
    return;
  }

  // show filter, hide add-new
  filterForm.style.display = "block";
  newForm.style.display = "none";
}

function showAddNew() {
  const filterForm = document.getElementById("filterContent");
  const newForm = document.getElementById("newContent");

  const newIsVisible = getComputedStyle(newForm).display !== "none";

  if (newIsVisible) {
    newForm.style.display = "none";
    return;
  }

  // show add-new, hide filter
  newForm.style.display = "flex";
  filterForm.style.display = "none";
}

function filterArticles() {
  const showOpinion = document.getElementById("opinionCheckbox").checked;
  const showRecipe = document.getElementById("recipeCheckbox").checked;
  const showUpdate = document.getElementById("updateCheckbox").checked;

  const articles = document.querySelectorAll("#articleList article");

  articles.forEach((article) => {
    const isOpinion = article.classList.contains("opinion");
    const isRecipe = article.classList.contains("recipe");
    const isUpdate = article.classList.contains("update");

    let shouldShow = true;

    if (isOpinion) shouldShow = showOpinion;
    if (isRecipe) shouldShow = showRecipe;
    if (isUpdate) shouldShow = showUpdate;

    article.style.display = shouldShow ? "" : "none";
  });
}

function addNewArticle() {
  const titleEl = document.getElementById("inputHeader");
  const textEl = document.getElementById("inputArticle");

  const title = titleEl.value.trim();
  const text = textEl.value.trim();

  const type = getSelectedType(); // "opinion" | "recipe" | "update"
  if (!title || !text || !type) {
    alert("Please enter a title, select a type, and enter text.");
    return;
  }

  const articleList = document.getElementById("articleList");

  const article = document.createElement("article");
  article.classList.add(type);

  const marker = document.createElement("span");
  marker.className = "marker";
  marker.textContent = markerText(type);

  const h2 = document.createElement("h2");
  h2.textContent = title;

  const pText = document.createElement("p");
  pText.textContent = text;

  const pLink = document.createElement("p");
  const a = document.createElement("a");
  a.href = "moreDetails.html";
  a.textContent = "Read more...";
  pLink.appendChild(a);

  article.appendChild(marker);
  article.appendChild(h2);
  article.appendChild(pText);
  article.appendChild(pLink);

  // Add it to the list
  articleList.appendChild(article);

  // Clear inputs
  titleEl.value = "";
  textEl.value = "";
  clearTypeSelection();

  // Keep filtering consistent after adding
  filterArticles();
}

function getSelectedType() {
  const opinion = document.getElementById("opinionRadio");
  const recipe = document.getElementById("recipeRadio");
  const update = document.getElementById("lifeRadio");

  if (opinion.checked) return "opinion";
  if (recipe.checked) return "recipe";
  if (update.checked) return "update";
  return "";
}

function clearTypeSelection() {
  document.getElementById("opinionRadio").checked = false;
  document.getElementById("recipeRadio").checked = false;
  document.getElementById("lifeRadio").checked = false;
}

function markerText(type) {
  if (type === "opinion") return "Opinion";
  if (type === "recipe") return "Recipe";
  return "Update";
}

// Make sure the initial checkbox state applies on load
document.addEventListener("DOMContentLoaded", () => {
  // your CSS starts filterContent as display:block, so apply filter immediately
  filterArticles();
});
