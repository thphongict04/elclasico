function upDate(team){
    console.log("FC Barcelona is a club from Catalonia, Spain. This club has 29 La Liga, 5 UCL, 32 Copa Del Rey");
    console.log("Real Madrid is a club From Madrid, Spain. This club have 36 La Liga, 15 UCL, 20 Copa Del Rey");
    console.log("FC Barcelona and Real Madrid logo: ", elclasico.src);
    console.log("FC Barcelona and Real Madrid alt: ", elclasico.alt);
    const displayDiv = document.getElementById("content");
    displayDiv.innerHTML = elclasico.alt;
    displayDiv.style.backgroundImage = "url('" + elclasico.src + "')";
}
function undo() {
    const displayDiv = document.getElementById("content");
    displayDiv.style.backgroundImage = "url('')";
    displayDiv.innerHTML = "Choose FC Barcelona or Real Madrid?";
}