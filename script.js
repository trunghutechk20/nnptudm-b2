let products = [];
let filtered = [];
let nameAsc = true;
let priceAsc = true;

// ⚠️ SỬA LINK NÀY SAU KHI UP GITHUB
const API = "https://raw.githubusercontent.com/USERNAME/REPO_NAME/main/db.json";

async function loadData() {
    const res = await fetch(API);
    const data = await res.json();
    products = data.products;
    filtered = [...products];
    render(filtered);
}

loadData();

function render(arr) {
    const body = document.getElementById("tableBody");
    body.innerHTML = "";

    arr.forEach(p => {
        body.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.price.toLocaleString()}</td>
            </tr>
        `;
    });
}

function searchProduct(e) {
    const keyword = e.target.value.toLowerCase();
    filtered = products.filter(p =>
        p.name.toLowerCase().includes(keyword)
    );
    render(filtered);
}

function sortByName() {
    filtered.sort((a, b) =>
        nameAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
    nameAsc = !nameAsc;
    render(filtered);
}

function sortByPrice() {
    filtered.sort((a, b) =>
        priceAsc ? a.price - b.price : b.price - a.price
    );
    priceAsc = !priceAsc;
    render(filtered);
}
