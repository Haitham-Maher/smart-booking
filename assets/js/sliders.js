let darckMood = document.getElementById("darckMood");
let bodys = document.getElementById("bodys");





darckMood.onclick = function () {
    if (darckMood.innerHTML === "darck mood") {
        bodys.style.background = "#333"


    } else if (darckMood.innerHTML === "light mood") {
        bodys.style.background = "#333"
    }
}