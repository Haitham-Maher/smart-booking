// $(function () {
//     $("#inputCheckIn").datepicker();
//     $("#inputCheckOut").datepicker();
// })

// let row1 = document.querySelector("row1")
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let p1 = document.getElementById("p1");
let p2 = document.getElementById("p2");
let p3 = document.getElementById("p3");
let span1 = document.getElementById("span1");
let revers1 = document.getElementById("revers1");
let span2 = document.getElementById("span2");
let revers2 = document.getElementById("revers2");
let span3 = document.getElementById("span3");
let revers3 = document.getElementById("revers3");

let btnLevel1 = document.getElementById("1");
let btnLevel2 = document.getElementById("2");
let btnLevel3 = document.getElementById("3");
let btnLevel4 = document.getElementById("4");
let btnLevel5 = document.getElementById("5");
let btnLevel6 = document.getElementById("6");

let levelSliders1 = document.getElementById("level-sliders-1");
let levelSliders2 = document.getElementById("level-sliders-2");
let levelSliders3 = document.getElementById("level-sliders-3");
let levelSliders4 = document.getElementById("level-sliders-4");
let levelSliders5 = document.getElementById("level-sliders-5");
let levelSliders6 = document.getElementById("level-sliders-6");
let btnLevel = document.querySelector(".btnLevel")

let inputCheckOut = document.getElementById("inputCheckOut")
let inputCheckOut2 = document.getElementById("inputCheckOut-2")

let inputCheckIn = document.getElementById("inputCheckIn")
let inputCheckIn2 = document.getElementById("inputCheckIn-2")

let scroll2 = document.querySelector(".scroll")

let formgroup = document.querySelector(".form-group")
let btnSubmit = document.querySelector(".btn-submit")

inputCheckOut.onclick = function () {
    inputCheckOut.style.display = "none"
    inputCheckOut2.style.display = "block"
}

inputCheckIn.onclick = function () {
    inputCheckIn.style.display = "none"
    inputCheckIn2.style.display = "block"
}


btn1.onclick = function () {
    p1.style.display = "block";
    span1.style.display = "none";
    revers1.style.display = "block"
    btn1.style.display = "none"
}

revers1.onclick = function () {
    revers1.style.display = "none"
    btn1.style.display = "inline"
    span1.style.display = "inline-block";
    p1.style.display = "none";
}


btn2.onclick = function () {
    p2.style.display = "block";
    span2.style.display = "none";
    revers2.style.display = "block"
    btn2.style.display = "none"
}

revers2.onclick = function () {
    revers2.style.display = "none"
    btn2.style.display = "inline"
    span2.style.display = "inline-block";
    p2.style.display = "none";
}


btn3.onclick = function () {
    p3.style.display = "block";
    span3.style.display = "none";
    revers3.style.display = "block"
    btn3.style.display = "none"
}

revers3.onclick = function () {
    revers3.style.display = "none"
    btn3.style.display = "inline"
    span3.style.display = "inline-block";
    p3.style.display = "none";
}



btnLevel1.onclick = function () {

    btnLevel1.style.background = "#ee5057"
    btnLevel1.style.color = "#fff"

    btnLevel2.style.background = "#fff"
    btnLevel2.style.color = "#ee5057"

    btnLevel3.style.background = "#fff"
    btnLevel3.style.color = "#ee5057"

    btnLevel4.style.background = "#fff"
    btnLevel4.style.color = "#ee5057"

    btnLevel5.style.background = "#fff"
    btnLevel5.style.color = "#ee5057"

    btnLevel6.style.background = "#fff"
    btnLevel6.style.color = "#ee5057"



    levelSliders1.style.display = "block"
    levelSliders2.style.display = "none"
    levelSliders3.style.display = "none"
    levelSliders4.style.display = "none"
    levelSliders5.style.display = "none"
    levelSliders6.style.display = "none"
}

btnLevel2.onclick = function () {


    btnLevel2.style.background = "#ee5057"
    btnLevel2.style.color = "#fff"

    btnLevel1.style.background = "#fff"
    btnLevel1.style.color = "#ee5057"

    btnLevel3.style.background = "#fff"
    btnLevel3.style.color = "#ee5057"

    btnLevel4.style.background = "#fff"
    btnLevel4.style.color = "#ee5057"

    btnLevel5.style.background = "#fff"
    btnLevel5.style.color = "#ee5057"

    btnLevel6.style.background = "#fff"
    btnLevel6.style.color = "#ee5057"


    levelSliders2.style.display = "block"
    levelSliders1.style.display = "none"
    levelSliders3.style.display = "none"
    levelSliders4.style.display = "none"
    levelSliders5.style.display = "none"
    levelSliders6.style.display = "none"
}

btnLevel3.onclick = function () {


    btnLevel3.style.background = "#ee5057"
    btnLevel3.style.color = "#fff"

    btnLevel1.style.background = "#fff"
    btnLevel1.style.color = "#ee5057"

    btnLevel2.style.background = "#fff"
    btnLevel2.style.color = "#ee5057"

    btnLevel4.style.background = "#fff"
    btnLevel4.style.color = "#ee5057"

    btnLevel5.style.background = "#fff"
    btnLevel5.style.color = "#ee5057"

    btnLevel6.style.background = "#fff"
    btnLevel6.style.color = "#ee5057"


    levelSliders3.style.display = "block"
    levelSliders1.style.display = "none"
    levelSliders2.style.display = "none"
    levelSliders4.style.display = "none"
    levelSliders5.style.display = "none"
    levelSliders6.style.display = "none"
}

btnLevel4.onclick = function () {


    btnLevel4.style.background = "#ee5057"
    btnLevel4.style.color = "#fff"

    btnLevel1.style.background = "#fff"
    btnLevel1.style.color = "#ee5057"

    btnLevel3.style.background = "#fff"
    btnLevel3.style.color = "#ee5057"

    btnLevel2.style.background = "#fff"
    btnLevel2.style.color = "#ee5057"

    btnLevel5.style.background = "#fff"
    btnLevel5.style.color = "#ee5057"

    btnLevel6.style.background = "#fff"
    btnLevel6.style.color = "#ee5057"


    levelSliders4.style.display = "block"
    levelSliders2.style.display = "none"
    levelSliders3.style.display = "none"
    levelSliders1.style.display = "none"
    levelSliders5.style.display = "none"
    levelSliders6.style.display = "none"
}


btnLevel5.onclick = function () {



    btnLevel5.style.background = "#ee5057"
    btnLevel5.style.color = "#fff"

    btnLevel1.style.background = "#fff"
    btnLevel1.style.color = "#ee5057"

    btnLevel3.style.background = "#fff"
    btnLevel3.style.color = "#ee5057"

    btnLevel4.style.background = "#fff"
    btnLevel4.style.color = "#ee5057"

    btnLevel2.style.background = "#fff"
    btnLevel2.style.color = "#ee5057"

    btnLevel6.style.background = "#fff"
    btnLevel6.style.color = "#ee5057"


    levelSliders5.style.display = "block"
    levelSliders2.style.display = "none"
    levelSliders3.style.display = "none"
    levelSliders4.style.display = "none"
    levelSliders1.style.display = "none"
    levelSliders6.style.display = "none"
}

btnLevel6.onclick = function () {


    btnLevel6.style.background = "#ee5057"
    btnLevel6.style.color = "#fff"

    btnLevel1.style.background = "#fff"
    btnLevel1.style.color = "#ee5057"

    btnLevel3.style.background = "#fff"
    btnLevel3.style.color = "#ee5057"

    btnLevel4.style.background = "#fff"
    btnLevel4.style.color = "#ee5057"

    btnLevel2.style.background = "#fff"
    btnLevel2.style.color = "#ee5057"

    btnLevel5.style.background = "#fff"
    btnLevel5.style.color = "#ee5057"


    levelSliders6.style.display = "block"
    levelSliders2.style.display = "none"
    levelSliders3.style.display = "none"
    levelSliders4.style.display = "none"
    levelSliders5.style.display = "none"
    levelSliders1.style.display = "none"
}




// level - sliders
onscroll = function () {
    if (scrollY >= 350) {
        scroll2.style.display = "block"
    } else {
        scroll2.style.display = "none"
    }
}


scroll2.onclick = function () {
    scroll({
        left: 0,
        top: 0,
    })
}

btnSubmit.onclick = function () {
    if (formgroup.innerHTML != "") {
        alert("Thanks for idea")

        scroll({
            left: 0,
            top: 50000,
        })
    }
}