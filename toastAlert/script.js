const btnTag = document.querySelector(".btn");
const parentTag = document.querySelector(".parent");

const openToastAlert = () => {
    parentTag.innerHTML = "";
    const toastAlertTag = document.createElement("div");
    toastAlertTag.append("Your video is successfully uploaded!");
    toastAlertTag.classList.add("toastAlert");
    parentTag.append(toastAlertTag);
    // parentTag.style.bottom = `0px`;
    // parentTag.style.height = `${toastAlertTag.offsetHeight}px`;
    // console.log(parentTag.offsetWidth);
    parentTag.style.left = `-${toastAlertTag.offsetWidth}px`;
    setTimeout(() => {
        parentTag.style.left = `0px`;
    }, 500);

    setTimeout(() => {
        parentTag.style.left = `-${toastAlertTag.offsetWidth}px`;
    }, 2000);
    
}

btnTag.addEventListener("click", () => {
    openToastAlert();
})