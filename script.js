//ТЕМА

const themeToggleBtn = document.getElementById("themeToggle");

function updateThemeIcon() {
    themeToggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

const currentHour = new Date().getHours();
if (currentHour < 7 || currentHour >= 21) {
    document.body.classList.add("dark");
}
updateThemeIcon(); 

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    updateThemeIcon();
});

//ПОПАП

const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("closeModal");
const openModalBtn = document.getElementById("openModalBtn");

setTimeout(() => {
    modal.classList.remove("hidden");
}, 60000);

closeModalBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

openModalBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

//LOCALSTORAGE

const storageContent = document.getElementById("storageContent");
const storageToggleBtn = document.getElementById("storageToggle");
const storageArrow = document.getElementById("storageArrow");

const browserData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language
};
localStorage.setItem("browserData", JSON.stringify(browserData));

const savedData = JSON.parse(localStorage.getItem("browserData"));
for (let key in savedData) {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${key}:</strong> ${savedData[key]}`; 
    storageContent.appendChild(p);
}

storageToggleBtn.addEventListener("click", () => {
    storageContent.classList.toggle("hidden");
    storageArrow.textContent = storageContent.classList.contains("hidden") ? "▼" : "▲";
});


//КОМЕНТАРІ

const commentsDiv = document.getElementById("comments");

fetch("https://jsonplaceholder.typicode.com/posts/11/comments")
    .then(response => response.json())
    .then(data => {
        data.forEach(comment => {
            const block = document.createElement("div");
            block.className = "comment-item";

            const shortName = comment.name.split(' ').slice(0, 2).join(' ');

            block.innerHTML = `
                <strong>${shortName}</strong>
                <p>${comment.body}</p>
            `;
            
            commentsDiv.appendChild(block);
        });
    })
    .catch(error => console.error("Помилка завантаження коментарів:", error));

    