function pozdrav() {
    let jmeno = prompt("Zadej své jméno:");
    document.getElementById("pozdrav").innerText = "Ty jsi " + jmeno + "? Pěkně Tě vítám"
}

function jdenaples() {
    let jde = prompt("Jdeš na ples?");
    if (jde === "ano")
        document.getElementById("jdenaples").innerText = "Tak si to užij"
    else if (jde === "ne")
        document.getElementById("jdenaples").innerText = "Co si o sobě myslíš"
    else
        document.getElementById("jdenaples").innerText = "Nauč se mluvit"
}



function datum() {

    let dnes = new Date();
    let den = dnes.getDate();
    let mesic = dnes.getMonth() + 1;
    let rok = dnes.getFullYear();
    let dny = ["neděle", "pondělí", "úterý", "středa", "čtvrtek", "pátek", "sobota"]
    let denvtydnu = dnes.getDay()
    document.getElementById("datum").innerText = "Dnes je " + den + ". " + dny[denvtydnu] + ", " + mesic + ". " + rok
}

function doplesu() {
    let dnes = new Date();
    let nyni = dnes.getTime()
    let stedry = new Date(2027, 0, 23)
    let den = stedry.getTime()
    let zbyva = Math.floor((den - nyni) / (1000 * 60 * 60 * 24))
    document.getElementById("doplesu").innerText = zbyva + " dní zbývá do plesu"

}

pozdrav()
jdenaples()
datum()
doplesu()