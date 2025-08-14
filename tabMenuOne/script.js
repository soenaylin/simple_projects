const ulTag = document.querySelector("ul");
const sliderTag = document.querySelector(".slider");

const homePageTag = document.querySelector(".homePage");
const servicesPageTag = document.querySelector(".servicesPage");
const aboutUsPageTag = document.querySelector(".aboutUsPage");
const contactUsPageTag = document.querySelector(".contactUsPage");
const loginPageTag = document.querySelector(".loginPage");

const toHidePageTag = document.querySelector(".selectedToShow");

const tags = ["home", "services", "about us", "contact us", "login"];

let currentPageTagId;
const currentPageToShow = document.getElementById(currentPageTagId);
const showingPage = (key) => {
    toHidePageTag.classList.remove("showPage selectedToShow");
    currentPageTagId = key;
    currentPageToShow.classList.add("showPage");
    currentPageToShow.classList.add("selectedToShow");
}

const toShowPage = (key) => {
    switch (key) {
        case "0":
            showingPage("0");
            break;
        
        case "1":
            showingPage("1");
            break;

        case "2":
            showingPage("2");
            break;

        case "3":
            showingPage("3");
            break;

        case "4":
            showingPage(4);
            break;
    }
}

const handleTagChange = (event) => {
    // console.log(typeof(event.target.id));
    const clickedTagId = event.target.id;
    const clickedTag = document.getElementById(clickedTagId);
    const clickedTagOffsetWidth = clickedTag.offsetWidth;
    const clickedTagOffsetLeft = clickedTag.offsetLeft;
    // console.log(typeof(clickedTagOffsetWidth));
    sliderTag.style.width = clickedTagOffsetWidth + "px";
    sliderTag.style.transform = `translateX(${clickedTagOffsetLeft}px)`;

    toShowPage(clickedTagId);
}

for (let i = 0; i < tags.length; i++) {
    const liTag = document.createElement("li");
    liTag.id = i;
    liTag.append(tags[i].toUpperCase());
    liTag.addEventListener("click", handleTagChange);
    ulTag.append(liTag);
    if (i === 0) {
        sliderTag.style.width = liTag.offsetWidth + "px";
        homePageTag.classList.add("showPage");
        homePageTag.classList.add("selectedToShow");
        console.log("reached");
    }
}