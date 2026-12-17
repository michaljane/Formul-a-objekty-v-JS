"use strict";
// 1. Vlastní typy a struktura jednoho záznamu
// 2. Pole objektů slouží jako paměť aplikace
// TODO: Vytvořte prázdné typované pole zaznamy.
const zaznamy = [];
// 3. Funkce pro výpočet rychlosti a určení kategorie
// TODO: Převeďte vzdálenost v metrech a čas v minutách na rychlost v km/h.
function vypocitejRychlost(delka, casMin) {
    return (delka / 1000) / (casMin / 60);
}
// Orientační hranice pro chůzi a běh, rychlost je v km/h.
function urciKategorii(rychlost) {
    if (rychlost < 3)
        return "Velmi pomalý";
    if (rychlost < 5)
        return "Pomalý";
    if (rychlost < 8)
        return "Běžné tempo";
    if (rychlost < 12)
        return "Rychlý";
    return "Velmi rychlý";
}
const rychlost = vypocitejRychlost(1000, 10);
console.log(urciKategorii(rychlost));
// 4. Přístup k HTML prvkům (typování DOM)
const formular = document.querySelector("#rychlost-form");
const jmenoInput = document.querySelector("#jmeno");
const delkaInput = document.querySelector("#delka");
const casInput = document.querySelector("#cas");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
if (!formular || !jmenoInput || !delkaInput || !casInput ||
    !razeniInput || !radky || !tabulka || !prazdne ||
    !pocet || !stav || !vymazat) {
    throw new Error("V HTML chybí některý požadovaný prvek.");
}
// 5. Seřazení pole podle vybrané možnosti
function seradZaznamy() {
    const hodnotaRazeni = razeniInput.value;
    if (hodnotaRazeni !== "rychlost-vzestupne" &&
        hodnotaRazeni !== "rychlost-sestupne" &&
        hodnotaRazeni !== "jmeno") {
        throw new Error(`Neznámý způsob řazení: ${hodnotaRazeni}`);
    }
    const razeni = hodnotaRazeni;
    switch (razeni) {
        case "rychlost-vzestupne":
            zaznamy.sort((a, b) => a.rychlost - b.rychlost);
            break;
        case "rychlost-sestupne":
            zaznamy.sort((a, b) => b.rychlost - a.rychlost);
            break;
        case "jmeno":
            zaznamy.sort((a, b) => a.jmeno.localeCompare(b.jmeno, "cs", { sensitivity: "base" }));
            break;
    }
}
// 6. Zobrazení celého pole v tabulce
function vykresliTabulku() {
    seradZaznamy();
    radky.replaceChildren();
    zaznamy.forEach((zaznam, index) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(index + 1),
            zaznam.jmeno,
            `${zaznam.delka.toLocaleString("cs-CZ")} m`,
            `${zaznam.cas.toLocaleString("cs-CZ")} min`,
            `${zaznam.rychlost.toFixed(1).replace(".", ",")} km/h`,
            zaznam.kategorie
        ];
        hodnoty.forEach((hodnota) => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            tr.appendChild(td);
        });
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = `${n} ${n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů"}`;
    tabulka.hidden = n === 0;
    prazdne.hidden = n !== 0;
}
// 7. Odeslání formuláře – připravený posluchač
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    // TODO: Přečtěte a ověřte vstupy, vypočítejte rychlost, uložte záznam a aktualizujte stránku.
    const jmeno = jmenoInput.value.trim();
    const delka = delkaInput.valueAsNumber;
    const casMin = casInput.valueAsNumber;
    if (jmeno.length === 0 || !Number.isFinite(delka) || delka <= 0 ||
        !Number.isFinite(casMin) || casMin <= 0) {
        stav.textContent = "Zkontrolujte jméno, délku a čas.";
        return;
    }
    const rychlost = vypocitejRychlost(delka, casMin);
    const zaznam = {
        jmeno, delka, cas: casMin, rychlost,
        kategorie: urciKategorii(rychlost)
    };
    zaznamy.push(zaznam);
    console.log(zaznamy);
    vykresliTabulku();
});
razeniInput.addEventListener("change", () => {
    vykresliTabulku();
});
vymazat.addEventListener("click", () => {
    zaznamy.length = 0;
    vykresliTabulku();
    stav.textContent = "Všechny záznamy byly vymazány.";
});
