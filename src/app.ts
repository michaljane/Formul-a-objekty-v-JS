// 1. Vlastní typy a struktura jednoho záznamu

type Kategorie = "Velmi pomalý" | "Pomalý" | "Běžné tempo" | "Rychlý" | "Velmi rychlý";

// TODO: Doplňte union typ Razeni s hodnotami "rychlost-vzestupne", "rychlost-sestupne" a "jmeno".
type Razeni = "rychlost-vzestupne" | "rychlost-sestupne" | "jmeno";
// TODO: Vytvořte interface ZaznamRychlost s poli jmeno, delka, cas, rychlost a kategorie.
interface ZaznamRychlost {
  jmeno: string;
  delka: number;
  cas: number;
  rychlost: number;
  kategorie: Kategorie;
}


// 2. Pole objektů slouží jako paměť aplikace
// TODO: Vytvořte prázdné typované pole zaznamy.
const zaznamy: ZaznamRychlost[] = [];

// 3. Funkce pro výpočet rychlosti a určení kategorie
// TODO: Převeďte vzdálenost v metrech a čas v minutách na rychlost v km/h.
function vypocitejRychlost(delka: number, casMin: number): number {
  return (delka / 1000) / (casMin / 60);
}


// Orientační hranice pro chůzi a běh, rychlost je v km/h.
function urciKategorii(rychlost: number): Kategorie {
  if (rychlost < 3) return "Velmi pomalý";
  if (rychlost < 5) return "Pomalý";
  if (rychlost < 8) return "Běžné tempo";
  if (rychlost < 12) return "Rychlý";
  return "Velmi rychlý";
}
const rychlost = vypocitejRychlost(1000, 10);
console.log(urciKategorii(rychlost));

// 4. Přístup k HTML prvkům (typování DOM)
const formular = document.querySelector("#rychlost-form") as HTMLFormElement;
const jmenoInput = document.querySelector("#jmeno") as HTMLInputElement;
const delkaInput = document.querySelector("#delka") as HTMLInputElement;
const casInput = document.querySelector("#cas") as HTMLInputElement;
const razeniInput = document.querySelector("#razeni") as HTMLSelectElement;
const radky = document.querySelector("#radky") as HTMLTableSectionElement;
const tabulka = document.querySelector("#tabulka") as HTMLTableElement;
const prazdne = document.querySelector("#prazdne") as HTMLParagraphElement;
const pocet = document.querySelector("#pocet") as HTMLParagraphElement;
const stav = document.querySelector("#stav") as HTMLParagraphElement;
const vymazat = document.querySelector("#vymazat") as HTMLButtonElement;

if (!formular || !jmenoInput || !delkaInput || !casInput ||
  !razeniInput || !radky || !tabulka || !prazdne ||
  !pocet || !stav || !vymazat) {
  throw new Error("V HTML chybí některý požadovaný prvek.");
}

// 5. Seřazení pole podle vybrané možnosti
function seradZaznamy(): void {
  const hodnotaRazeni = razeniInput.value;
  if (hodnotaRazeni !== "rychlost-vzestupne" &&
    hodnotaRazeni !== "rychlost-sestupne" &&
    hodnotaRazeni !== "jmeno") {
    throw new Error(`Neznámý způsob řazení: ${hodnotaRazeni}`);
  }

  const razeni: Razeni = hodnotaRazeni;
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
function vykresliTabulku(): void {
  seradZaznamy();
  radky.replaceChildren();

  zaznamy.forEach((zaznam: ZaznamRychlost, index: number) => {
    const tr = document.createElement("tr");
    const hodnoty: string[] = [
      String(index + 1),
      zaznam.jmeno,
      `${zaznam.delka.toLocaleString("cs-CZ")} m`,
      `${zaznam.cas.toLocaleString("cs-CZ")} min`,
      `${zaznam.rychlost.toFixed(1).replace(".", ",")} km/h`,
      zaznam.kategorie
    ];

    hodnoty.forEach((hodnota: string) => {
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
formular.addEventListener("submit", (udalost: SubmitEvent): void => {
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

  const zaznam: ZaznamRychlost = {
    jmeno, delka, cas: casMin, rychlost,
    kategorie: urciKategorii(rychlost)
  }
  zaznamy.push(zaznam);
  console.log(zaznamy);
  vykresliTabulku();

});

razeniInput.addEventListener("change", (): void => {
  vykresliTabulku();
});

vymazat.addEventListener("click", (): void => {
  zaznamy.length = 0;
  vykresliTabulku();
  stav.textContent = "Všechny záznamy byly vymazány.";
});