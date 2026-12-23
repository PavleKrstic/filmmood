let frame = document.getElementById("trejler-frame");
let zanr = document.getElementById("film-zanr");
let naslov = document.getElementById("film-naslov");
let opis = document.getElementById("film-opis");
let tuzan1 = document.getElementById("film-tuzan-1");
let tuzan2 = document.getElementById("film-tuzan-2");
let komedija1 = document.getElementById("film-komedija-1");
let komedija2 = document.getElementById("film-komedija-2");
let horor1 = document.getElementById("film-horor-1");
let horor2 = document.getElementById("film-horor-2");

tuzan1.addEventListener("click", function () {
    frame.src = "https://www.youtube.com/embed/DMO8evL09Xw";
    zanr.innerHTML = "Kad si tužan";
    naslov.innerHTML = "The Pursuit of Happyness";
    opis.innerHTML = "Emotivna drama o borbi, upornosti i nadi.";
});

tuzan2.addEventListener("click", function () {
    frame.src = "https://www.youtube.com/embed/PaZVj6x8_f0Y5IY";
    zanr.innerHTML = "Kad si tužan";
    naslov.innerHTML = "Good Will Hunting";
    opis.innerHTML = "Priča o prijateljstvu, prošlosti i pronalaženju sebe.";
});

komedija1.addEventListener("click", function () {
    frame.src = "https://www.youtube.com/embed/qFB0cNkJn78";
    zanr.innerHTML = "Komedija";
    naslov.innerHTML = "Game Night";
    opis.innerHTML = "Obično veče društvenih igara brzo kreće naopako.";
});

komedija2.addEventListener("click", function () {
    frame.src = "https://www.youtube.com/embed/4eaZ_48ZYog";
    zanr.innerHTML = "Komedija";
    naslov.innerHTML = "Superbad";
    opis.innerHTML = "Opuštena tinejdžerska komedija za dobar smeh.";
});

horor1.addEventListener("click", function () {
    frame.src = "https://www.youtube.com/embed/YWekMZVssTI";
    zanr.innerHTML = "Horor";
    naslov.innerHTML = "Sunrise (2024)";
    opis.innerHTML = "Mračni triler pun napetosti i neizvesnosti.";
});

horor2.addEventListener("click", function () {
    frame.src = "https://www.youtube.com/embed/WR7cc5t7tv8";
    zanr.innerHTML = "Horor";
    naslov.innerHTML = "A Quiet Place";
    opis.innerHTML = "Svaki šum može biti opasan u ovoj napetoj priči.";
});