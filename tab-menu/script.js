const ulTag = document.querySelector("ul");
const sliderTag = document.querySelector(".slider");
const homePageTag = document.querySelector(".homePage");

const tabs = ["home", "services", "about us", "contact us", "login"];

const handleTagChange = (event) => {
    const clickedTagId = event.target.id;
    // console.log(clickedTagId);
    const clickedLiTag = document.getElementById(clickedTagId);
    const clickedLiTagWidth = clickedLiTag.offsetWidth;
    const clickedLiTagOffsetLeft = clickedLiTag.offsetLeft;
    // console.log(clickedLiTagOffsetLeft);
    sliderTag.style.width = clickedLiTagWidth + "px";
    sliderTag.style.transform = `translateX(${clickedLiTagOffsetLeft}px)`;

    
    if(clickedTagId === "0") {
        // homePageTag.style.display = "block";
        homePageTag.classList.add("showHomePage");
    } else {
        // homePageTag.style.display = "none";
        homePageTag.classList.remove("showHomePage");
    }
    // homePageTag.style.display = "block";
}

for (let i = 0; i < tabs.length; i++) {
    const liTag = document.createElement("li");
    liTag.append(tabs[i].toUpperCase());
    liTag.id = i;
    liTag.addEventListener("click", handleTagChange)
    ulTag.append(liTag);
    if (i === 0) {
        sliderTag.style.width = liTag.offsetWidth + "px";
        // console.log(typeof(liTag.offsetWidth));
        homePageTag.classList.add("showHomePage");
    }
}

