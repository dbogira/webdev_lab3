const gallery = document.getElementById("gallery");
const form = document.getElementById("param-form");
const posSelect = document.getElementById("in-pos");
const altInput = document.getElementById("in-alt");
const msg = document.getElementById("msg");

function updateAltField() {
    const imgs = gallery.querySelectorAll("img");
    altInput.value = imgs[posSelect.value].alt;
}

document.getElementById("btn-up").addEventListener("click", function () {
    const items = gallery.querySelectorAll(".item");
    gallery.appendChild(items[0]);
    updateAltField();
    msg.textContent = "Фрагменти зсунуто вище.";
});

document.getElementById("btn-down").addEventListener("click", function () {
    const items = gallery.querySelectorAll(".item");
    gallery.insertBefore(items[items.length - 1], items[0]);
    updateAltField();
    msg.textContent = "Фрагменти зсунуто нижче.";
});

posSelect.addEventListener("change", updateAltField);

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const w = document.getElementById("in-w").value;
    const h = document.getElementById("in-h").value;
    const b = document.getElementById("in-b").value;
    const imgs = gallery.querySelectorAll("img");

    imgs.forEach(function (img) {
        img.style.width = w + "px";
        img.style.height = h + "px";
        img.style.borderWidth = b + "px";
    });

    imgs[posSelect.value].alt = altInput.value.trim();
    msg.textContent = "Оновлено: " + w + "×" + h + " px, рамка " + b + " px.";
});

document.getElementById("btn-reset").addEventListener("click", function () {
    document.getElementById("in-w").value = 320;
    document.getElementById("in-h").value = 65;
    document.getElementById("in-b").value = 2;
    gallery.querySelectorAll("img").forEach(function (img) {
        img.style.width = "320px";
        img.style.height = "65px";
        img.style.borderWidth = "2px";
    });
    msg.textContent = "Повернуто початкові значення.";
});