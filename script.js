const grid = document.getElementById("contentGrid");
const searchInput = document.getElementById("searchInput");

// Replace this with your actual AI image generation function/API
async function generateImage(lore) {
    // Example placeholder API call
    const prompt = `${lore.title} from ${lore.game}, realistic digital art`;
    // Using placeholder image for demonstration
    return `https://via.placeholder.com/400x200?text=${encodeURIComponent(lore.title)}`;
}

fetch("lore.json")
    .then(res => res.json())
    .then(async data => {
        window.loreData = data;
        const enrichedData = [];
        for (const lore of data) {
            lore.image = await generateImage(lore);
            enrichedData.push(lore);
        }
        displayLore(enrichedData);
    });

function displayLore(items) {
    grid.innerHTML = "";
    items.forEach(item => {
        grid.innerHTML += `
        <div class="card">
            <img src="${item.image}" alt="${item.title}">
            <div class="card-content">
                <h4>${item.title}</h4>
                <p><strong>Game:</strong> ${item.game}</p>
                <p>${item.description}</p>
                ${item.youtube ? `<a href="${item.youtube}" target="_blank">Watch on YouTube</a>` : ""}
            </div>
        </div>
        `;
    });
}

function searchLore() {
    const term = searchInput.value.toLowerCase();
    const filtered = window.loreData.filter(item =>
        item.title.toLowerCase().includes(term) ||
        item.game.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
    );
    displayLore(filtered);
}