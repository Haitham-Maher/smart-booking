let darckMood = document.getElementById("darckMood");
let body = document.getElementById("body")

let header = document.getElementById("header");
let logo = document.querySelector(".logo-text");
let searchForm = document.querySelector(".search-form");

let nav = document.getElementById("navSearch");
let nav2 = document.getElementById("navSearch2");
let nav3 = document.getElementById("navSearch3");
let nav4 = document.getElementById("navSearch4");

let needHelp = document.querySelector(".need-help")
let hrefNeed = document.getElementById("hrefNeed")

let subscribe = document.getElementById("subscribe")
let btnSubscribe = document.getElementById("btnSubscribe")


let containerServices = document.querySelector(".containerServices")
let imgServices = document.getElementById("imgServices")

let row = document.getElementById("row")
let row2 = document.getElementById("row2")
let row3 = document.getElementById("row3")

let recommended = document.getElementById("recommended")

let levelSlidersContainer = document.getElementById("level-sliders-container")
let levelSlidersContainer2 = document.getElementById("level-sliders-container2")
let levelSlidersContainer3 = document.getElementById("level-sliders-container3")
let levelSlidersContainer4 = document.getElementById("level-sliders-container4")
let levelSlidersContainer5 = document.getElementById("level-sliders-container5")
let levelSlidersContainer6 = document.getElementById("level-sliders-container6")

let par = document.getElementById("par")
let par2 = document.getElementById("par2")
let par3 = document.getElementById("par3")
let par4 = document.getElementById("par4")
let par5 = document.getElementById("par5")
let par6 = document.getElementById("par6")

let containerSubscribe = document.querySelector(".containerSubscribe")


let width = document.querySelector(".width33")
let startPlaceHeader = document.querySelector(".start-place-header")

let h3 = document.getElementById("h3")
let p = document.getElementById("p")

let placeBody1 = document.getElementById("placeBody1")
let placeBody2 = document.getElementById("placeBody2")
let placeBody3 = document.getElementById("placeBody3")
let placeBody4 = document.getElementById("placeBody4")

let h41 = document.getElementById("h41")
let h42 = document.getElementById("h42")
let h43 = document.getElementById("h43")
let h44 = document.getElementById("h44")

let aSlider1 = document.getElementById("aSlider1")
let aSlider2 = document.getElementById("aSlider2")
let aSlider3 = document.getElementById("aSlider3")
let aSlider4 = document.getElementById("aSlider4")

let levelh3 = document.querySelector(".levelh3")
let levelh2 = document.querySelector(".levelh2")
let contact = document.querySelector(".contact")

let sectionTitle = document.querySelector(".section-title")

let formGroup1 = document.getElementById("form-group1")
let formGroup2 = document.getElementById("form-group2")
let formGroup3 = document.getElementById("form-group3")
let formGroup4 = document.getElementById("form-group4")



// page sliders

// let bodySliders = document.getElementById("bodySliders")
let features = document.querySelector(".features")

darckMood.onclick = function () {
    if (darckMood.innerHTML === "darck mood") {
        body.style.background = "#333"
        // features.style.background = "red"
        // bodySliders.style.background = "#333"

        darckMood.style.background = "inherit"
        darckMood.style.border = "2px solid gray"
        darckMood.innerHTML = "light mood"
        header.style.background = "#333"
        logo.style.color = "#fff"


        nav.style.color = "#111"
        nav2.style.color = "#fff"
        nav3.style.color = "#fff"
        nav4.style.color = "#fff"

        searchForm.style.background = "#333"

        needHelp.style.background = "#333"
        needHelp.style.color = "#fff"

        hrefNeed.style.color = "#ee5057"

        subscribe.style.background = "#333"
        subscribe.style.color = "#fff"

        btnSubscribe.style.color = "#fff"
        btnSubscribe.style.background = "#ee5057"
        btnSubscribe.style.border = "none"

        // containerServices.style.background = "#333"
        containerServices.style.cssText = `
        background : #333;
        margin-top : 80px;
        `
        imgServices.style.display = "none"

        row.style.background = "linear-gradient(#afafaf, #fff)"
        row.style.boxShadow = "none"

        row2.style.background = "linear-gradient(#afafaf, #fff)"
        row2.style.boxShadow = "none"

        row3.style.background = "linear-gradient(#afafaf, #fff)"
        row3.style.boxShadow = "none"

        recommended.style.background = "linear-gradient(to top ,rgb(77 76 76), #333)"


        levelSlidersContainer.style.background = "rgb(0 0 0 / 53%)"
        levelSlidersContainer2.style.background = "rgb(0 0 0 / 53%)"
        levelSlidersContainer3.style.background = "rgb(0 0 0 / 53%)"
        levelSlidersContainer4.style.background = "rgb(0 0 0 / 53%)"
        levelSlidersContainer5.style.background = "rgb(0 0 0 / 53%)"
        levelSlidersContainer6.style.background = "rgb(0 0 0 / 53%)"

        par.style.color = "rgb(255 255 255 / 72%)"
        par2.style.color = "rgb(255 255 255 / 72%)"
        par3.style.color = "rgb(255 255 255 / 72%)"
        par4.style.color = "rgb(255 255 255 / 72%)"
        par5.style.color = "rgb(255 255 255 / 72%)"
        par6.style.color = "rgb(255 255 255 / 72%)"

        startPlaceHeader.style.background = "rgb(51, 51, 51)"
        h3.style.color = "#ee5057"
        p.style.color = "rgb(255 255 255 / 72%)"

        placeBody1.style.background = "#333333eb"
        placeBody2.style.background = "#333333eb"
        placeBody3.style.background = "#333333eb"
        placeBody4.style.background = "#333333eb"

        aSlider1.style.background = "rgb(51, 51, 51)"
        h41.style.color = "#fff"

        aSlider2.style.background = "rgb(51, 51, 51)"
        h42.style.color = "#fff"

        aSlider3.style.background = "rgb(51, 51, 51)"
        h43.style.color = "#fff"

        aSlider4.style.background = "rgb(51, 51, 51)"
        h44.style.color = "#fff"


        levelh2.style.color = "rgb(17 17 17 / 70%)"
        contact.style.background = "rgb(51, 51, 51)"
        sectionTitle.style.color = "#ee5057"

        formGroup1.style.color = "#fff"
        formGroup2.style.color = "#fff"
        formGroup3.style.color = "#fff"
        formGroup4.style.color = "#fff"

    } else if (darckMood.innerHTML === "light mood"){
        body.style.cssText = `background: #fff` 
        header.style.cssText = `
        background: #fff;
        `
        darckMood.style.cssText = `background: gray`
        logo.style.cssText = `color: black`

        nav.style.cssText = `color: #111`
        nav.style.cssText = `bacground: #ee5057`

        nav2.style.cssText = `color: #111`
        nav2.style.cssText = `bacground: #ee5057`

        nav3.style.cssText = `color: #111`
        nav3.style.cssText = `bacground: #ee5057`

        nav4.style.cssText = `color: #111`
        nav4.style.cssText = `bacground: #ee5057`

        searchForm.style.cssText = `bacground: #fff`

        needHelp.style.cssText = `bacground: #fff`
        needHelp.style.cssText = `color:gray`

        hrefNeed.style.cssText = `color: #111`

        searchForm.style.background = "#fff"

        subscribe.style.background = "#ee5057"

        btnSubscribe.style.color = "#fff"
        btnSubscribe.style.background = "#ee5057"

        containerServices.style.background = "#fff"
        imgServices.style.display = "block"


        row.style.cssText = `background: linear-gradient(rgba(128, 128, 128, 0.11), #fff);`
        row2.style.cssText = `background: linear-gradient(rgba(128, 128, 128, 0.11), #fff);`
        row3.style.cssText = `background: linear-gradient(rgba(128, 128, 128, 0.11), #fff);`

        recommended.style.background = "#f4f4f4"

        levelSlidersContainer.style.background = "#fff"
        levelSlidersContainer2.style.background = "#fff"
        levelSlidersContainer3.style.background = "#fff"
        levelSlidersContainer4.style.background = "#fff"
        levelSlidersContainer5.style.background = "#fff"
        levelSlidersContainer6.style.background = "#fff"

        par.style.color = "#898989"
        par2.style.color = "#898989"
        par3.style.color = "#898989"
        par4.style.color = "#898989"
        par5.style.color = "#898989"
        par6.style.color = "#898989"

        startPlaceHeader.style.background = "#ee5057"
        h3.style.color = "#fff"
        p.style.color = "#fff"

        placeBody1.style.background = "#fff"
        aSlider1.style.background = "#f4f4f4"
        h41.style.color = "#111"

        placeBody2.style.background = "#fff"
        aSlider2.style.background = "#f4f4f4"
        h42.style.color = "#111"

        placeBody3.style.background = "#fff"
        aSlider3.style.background = "#f4f4f4"
        h43.style.color = "#111"

        placeBody4.style.background = "#fff"
        aSlider4.style.background = "#f4f4f4"
        h44.style.color = "#111"

        levelh3.style.color = "#ee5057"
        levelh2.style.color = "#ee5057"
        levelh2.style.opacity = "0.2"
        contact.style.background = "#fff"


        subscribe.style.background = "#ee5057"

        btnSubscribe.style.color = "#fff"
        btnSubscribe.style.border = "2px solid #fff"

        containerServices.style.cssText = `
        background : #fff;
        margin-bottom : 80px;
        `
        sectionTitle.style.color = "#fff"

        formGroup1.style.color = "#333"
        formGroup2.style.color = "#333"
        formGroup3.style.color = "#333"
        formGroup4.style.color = "#333"
        



    }
}