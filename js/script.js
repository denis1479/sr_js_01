let newspapers = [];

class NewspaperCatalog {
    constructor(data) {
        this.data = data;
    }

    getPrinted() {
        return this.data.filter(item => item.type === "printed");
    }
    getElectronic() {
        return this.data.filter(item => item.type === "electronic");
    }

    getInternational() {
        return this.data.filter(item => item.type === "international");
    }

    renderList(items, listId) {
        const ul = document.getElementById(listId);
        ul.innerHTML = "";

        for (let item of items) {
            let li = document.createElement("li");
            let text = item.name;
            if (item.url) {
                text += ` <a href="${item.url}" target="_blank">[перейти]</a>`;
            }
            li.innerHTML = text;
            ul.appendChild(li);
        }
    }
}

function loadData() {
    const BIN_ID = "692963a443b1c97be9ca5341";

    const url = `https://api.jsonbin.io/v3/b/${BIN_ID}/latest`;

    fetch(url)
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error("Не вдалося завантажити дані");
            }
        })
        .then(json => {
            newspapers = json.record;
            processData();
            showCatalog();
            document.getElementById("loading").style.display = "none";
        })
        .catch(err => {
            document.getElementById("loading").style.display = "none";
            document.getElementById("error").textContent = "Помилка: " + err.message;
            document.getElementById("error").style.display = "block";
        });
}

function processData() {
    window.catalog = new NewspaperCatalog(newspapers);
}

function showCatalog() {
    catalog.renderList(catalog.getPrinted(), "printed");
    catalog.renderList(catalog.getElectronic(), "electronic");
    catalog.renderList(catalog.getInternational(), "international");
}

window.onload = function() {
    loadData();
};