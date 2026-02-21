const precioPaleo = 3000;
const precioBio = 2000;
const precioAstro = 2500;
const precioHist = 1000;
const precioMin = 1200;

const selectorExpo = document.getElementById("selector-expo");
const precio = document.getElementById("precioExpo");

selectorExpo.addEventListener("change", () => {
    let precioExpo = 0;
    if (selectorExpo.value === "1") {
        precioExpo = precioPaleo;
    } else if (selectorExpo.value === "2") {
        precioExpo = precioBio;
    } else if (selectorExpo.value === "3") {
        precioExpo = precioAstro;
    } else if (selectorExpo.value === "4") {
        precioExpo = precioHist;
    } else if (selectorExpo.value === "5") {
        precioExpo = precioMin;
    }
    precio.textContent = "Precio: $" + precioExpo + " por persona";
});