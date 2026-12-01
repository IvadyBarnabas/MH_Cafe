
let nap = 1;
let penz = 100;
let napiBevetel = 0;
let napiCel = 100;

let aktualisVendeg = "";
let aktualisRendeles = "";
let vanVendeg = false;
let napLezarva = false;

// HTML elemek

const napElem = document.getElementById("nap");
const celElem = document.getElementById("cel");
const bevetelElem = document.getElementById("bevetel");
const penzElem = document.getElementById("penz");

const karakterElem = document.getElementById("karakter");
const karakterNevElem = document.getElementById("vendegNev");
const beszedElem = document.getElementById("beszed");

const allapotElem = document.getElementById("allapot");
const celSavElem = document.getElementById("celSavBelso");

const konyvElem = document.getElementById("konyv");
const konyvGombElem = document.getElementById("konyvGomb");
const bezarasElem = document.getElementById("bezaras");
const termekListaElem = document.getElementById("termekLista");
const konyvNapElem = document.getElementById("konyvNap");

const napVegeElem = document.getElementById("napVege");
const napVegeSzovegElem = document.getElementById("napVegeSzoveg");
const napVegeCimElem = document.getElementById("napVegeCim");
const kovetkezoNapElem = document.getElementById("kovetkezoNap");

// Vendégek

const karakterek = [
    {
        nev: "Draculaura",
        kep: "kepek/draculaura.png"
    },
    {
        nev: "Clawdeen",
        kep: "kepek/clawdeen.png"
    },
    {
        nev: "Frankie",
        kep: "kepek/frankie.png"
    },
    {
        nev: "Lagoona",
        kep: "kepek/lagoona.png"
    },
    {
        nev: "Cleo",
        kep: "kepek/cleo.png"
    },
    {
        nev: "Ghoulia",
        kep: "kepek/ghoulia.png"
    },
    {
        nev: "Twyla",
        kep: "kepek/twyla.png"
    }
];

// Teljes termékkínálat
// A nap értéke azt jelenti, mikortól elérhető a termék.

const termekek = [

    // 1. nap

    {nev: "Vampire Kiss Latte", ar: 25, nap: 1},
    {nev: "Blood Orange Tea", ar: 20, nap: 1},
    {nev: "Midnight Brownie", ar: 20, nap: 1},
    {nev: "Bat Wing Cupcake", ar: 15, nap: 1},
    {nev: "Poison Berry Muffin", ar: 20, nap: 1},

    // 2. nap

    {nev: "Moonlight Milkshake", ar: 35, nap: 2},
    {nev: "Witch's Potion Tea", ar: 30, nap: 2},
    {nev: "Pink Monster Macaron", ar: 25, nap: 2},
    {nev: "Coffin Chocolate Cake", ar: 35, nap: 2},

    // 3. nap

    {nev: "Zombie Brain Donut", ar: 40, nap: 3},
    {nev: "Ghostly Vanilla Shake", ar: 45, nap: 3},
    {nev: "Black Widow Cheesecake", ar: 50, nap: 3},
    {nev: "Toxic Green Smoothie", ar: 40, nap: 3},

    // 4. nap

    {nev: "Dracula's Blood Elixir", ar: 60, nap: 4},
    {nev: "Haunted Caramel Frappé", ar: 55, nap: 4},
    {nev: "Monster Mash Cake", ar: 65, nap: 4},
    {nev: "Dark Magic Donut", ar: 50, nap: 4},

    // 5. nap

    {nev: "Queen of Darkness Cake", ar: 100, nap: 5},
    {nev: "Vampire Royal Frappé", ar: 85, nap: 5},
    {nev: "Forbidden Cherry Tart", ar: 90, nap: 5},
    {nev: "Monster High Deluxe Box", ar: 120, nap: 5}

];

// Napi célok

const napiCelok = [
    100,
    180,
    280,
    400,
    550,
    700,
    900,
    1100
];

// Kezdőállapot

function adatokFrissitese() {

    napElem.textContent = nap + ". NAP";
    celElem.textContent = napiCel;
    bevetelElem.textContent = napiBevetel;
    penzElem.textContent = penz;

    let szazalek = napiBevetel / napiCel * 100;

    if (szazalek > 100) {
        szazalek = 100;
    }

    celSavElem.style.width = szazalek + "%";

}

// Készletkönyv megnyitása

konyvGombElem.addEventListener("click", konyvKatt);

function konyvKatt() {

    if (vanVendeg === false) {
        allapotElem.textContent =
            "Még nincs vendég a pénztárnál!";
        return;
    }

    if (napLezarva === true) {
        return;
    }

    konyvElem.hidden = false;

    termekListaElem.innerHTML = "";

    konyvNapElem.textContent = nap + ". napi kínálat";

    for (let i = 0; i < termekek.length; i++) {

        if (termekek[i].nap <= nap) {

            let gomb = document.createElement("button");

            gomb.className = "termek";

            gomb.innerHTML =
                "<strong>" + termekek[i].nev + "</strong>" +
                "<span>Ár: " + termekek[i].ar + " $</span>" +
                "Kiválasztás";

            gomb.addEventListener("click", function() {

                termekKatt(termekek[i]);

            });

            termekListaElem.appendChild(gomb);

        }

    }

}

// Készletkönyv bezárása

bezarasElem.addEventListener("click", function() {

    konyvElem.hidden = true;

});

// Termék kiválasztása

function termekKatt(termek) {

    if (termek.nev === aktualisRendeles.nev) {

        napiBevetel = napiBevetel + termek.ar;
        penz = penz + termek.ar;

        vanVendeg = false;

        konyvElem.hidden = true;

        adatokFrissitese();

        beszedElem.textContent =
            "Köszönöm! Nagyon finom volt! 💖";

        allapotElem.textContent =
            "Sikeres rendelés! +" + termek.ar + " $";

        // Megvizsgáljuk, teljesült-e a napi cél.

        if (napiBevetel >= napiCel) {

            napVege();

        } else {

            setTimeout(function() {

                karakterElem.hidden = true;
                karakterNevElem.textContent = "";
                beszedElem.textContent =
                    "A következő vendég hamarosan érkezik...";

                vendegErkezesIdozitese();

            }, 2000);

        }

    } else {

        beszedElem.textContent =
            "Ez nem az, amit rendeltem! Próbáld újra! 💀";

    }

}

// Véletlenszerű vendég érkezése

function vendegErkezik() {

    if (napLezarva === true) {
        return;
    }

    let karakterSzam =
        Math.floor(Math.random() * karakterek.length);

    aktualisVendeg = karakterek[karakterSzam];

    // Csak az aktuális napon elérhető termékek

    let elerhetoTermekek = [];

    for (let i = 0; i < termekek.length; i++) {

        if (termekek[i].nap <= nap) {

            elerhetoTermekek.push(termekek[i]);

        }

    }

    let rendelesSzam =
        Math.floor(Math.random() * elerhetoTermekek.length);

    aktualisRendeles = elerhetoTermekek[rendelesSzam];

    karakterElem.src = aktualisVendeg.kep;
    karakterElem.hidden = false;

    karakterNevElem.textContent = aktualisVendeg.nev;

    beszedElem.textContent =
        "Szia! Szeretnék egy " +
        aktualisRendeles.nev + "-t! 💗";

    allapotElem.textContent =
        "Válaszd ki a rendelést a készletkönyvből!";

    vanVendeg = true;

}

// Véletlenszerű várakozási idő

function vendegErkezesIdozitese() {

    if (napLezarva === true) {
        return;
    }

    allapotElem.textContent =
        "A következő vendégre vársz...";

    // 3 és 8 másodperc közötti várakozás

    let varakozas = Math.random() * 5000 + 3000;

    setTimeout(function() {

        if (napLezarva === false) {

            vendegErkezik();

        }

    }, varakozas);

}

// A nap lezárása

function napVege() {

    napLezarva = true;

    karakterElem.hidden = true;
    karakterNevElem.textContent = "";
    konyvElem.hidden = true;

    napVegeElem.hidden = false;

    napVegeCimElem.textContent =
        "🎉 SIKERES NAP! 🎉";

    napVegeSzovegElem.textContent =
        "Gratulálunk! Teljesítetted a " +
        nap + ". napi célt! A mai bevételed: " +
        napiBevetel + " $.";

    allapotElem.textContent =
        "A kávézó mára bezárt.";

}

// Következő nap

kovetkezoNapElem.addEventListener("click", kovetkezoNap);

function kovetkezoNap() {

    nap = nap + 1;

    napiBevetel = 0;

    napLezarva = false;
    vanVendeg = false;

    if (nap <= napiCelok.length) {

        napiCel = napiCelok[nap - 1];

    } else {

        napiCel = napiCelok[napiCelok.length - 1] + 
            (nap - napiCelok.length) * 200;

    }

    napVegeElem.hidden = true;

    karakterElem.hidden = true;

    karakterNevElem.textContent = "";

    beszedElem.textContent =
        "A kávézó kinyitott! Várjuk a vendégeket!";

    allapotElem.textContent =
        "Új nap kezdődött!";

    adatokFrissitese();

    vendegErkezesIdozitese();

}

// Játék indítása

adatokFrissitese();

vendegErkezesIdozitese();
