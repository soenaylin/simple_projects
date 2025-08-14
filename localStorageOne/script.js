const parentTag = document.querySelector(".parent");
const textInputContainerTag = document.querySelector(".textInputContainer");
const inputTag = document.querySelector(".inputTag");
const buttonTag = document.querySelector(".buttonTag");
const commentParentContainerTag = document.querySelector(".commentParentContainer");
const commentListTag = document.querySelector("#commentList");


const openTastAlert = () => {
    //create toastAlertContainerTag
    parentTag.innerHTML = "";
    const toastAlertContainerTag = document.createElement("div");
    toastAlertContainerTag.classList.add("toastAlertContainer");

    //create toastAlertTextTag
    const toastAlertTextTag = document.createElement("div");
    toastAlertTextTag.append("We use cookies. Your continued use of our site implies you agree to this.See details.");
    toastAlertTextTag.classList.add("toastAlertText");

    //create closeButtonTag
    const closeButtonTag = document.createElement("div");
    closeButtonTag.append("Close");
    closeButtonTag.classList.add("btn", "btn-light")

    //append toastAlertTextTag and closeButtonTag
    toastAlertContainerTag.append(toastAlertTextTag, closeButtonTag);
    parentTag.append(toastAlertContainerTag);

    //hide to bottom parentTag
    parentTag.style.bottom = `-${parentTag.offsetHeight}px`;

    setTimeout(() => {
        parentTag.style.bottom = `0px`;
    }, 100);

    closeButtonTag.addEventListener("click", () => {
        localStorage.setItem("accepted", "1");
        parentTag.style.bottom = `-${parentTag.offsetHeight}px`;
    });

    // setTimeout(() => {
    //     parentTag.style.bottom = `-${parentTag.offsetHeight}px`;
    // }, 2000);
};

window.addEventListener("load", () => {
    const accepted = localStorage.getItem("accepted");
    if(accepted !== "1") {
        openTastAlert();
    }
});

const getData = () => {
    return JSON.parse(localStorage.getItem("commentData")) || [];
};

const saveData = (data) => {
    localStorage.setItem("commentData", JSON.stringify(data));
};

const updateCount = () => {
    let total = getData().length;
    let count = `${total}`;
    return count;
};

const createComment = (comment) => {
    // console.log(comment);
    let li = document.createElement("li");
    li.classList.add("list-group-item", "mb-2");

    let spanContainer = document.createElement("div");
    spanContainer.classList.add("me-4");

    let span = document.createElement("span");
    span.textContent = comment;

    spanContainer.appendChild(span);
    li.appendChild(spanContainer);

    let del = document.createElement("a");
    del.setAttribute('href', '#');
    del.classList.add("fas", "fa-trash", "text-danger", "float-end");
    del.addEventListener("click", () => {
        del.parentElement.remove();

        let data = getData();
        let result = data.filter(item => item.comment !== comment);
        saveData(result);
    })
    li.appendChild(del);

    commentListTag.appendChild(li);
};

const init = () => {
    let data = getData();

    data
        .map(item => createComment(item.comment));

};

init();

const onkeydownFun = () => {
    let comment = inputTag.value;
    createComment(comment);

    inputTag.value = "";
    inputTag.focus();

    let data = getData();
    data.unshift({comment});
    saveData(data);
};

buttonTag.addEventListener("click", () => {
    onkeydownFun();
});


inputTag.onkeydown = (e) => {
    if(e.which === 13) {
        onkeydownFun();
    }
};

console.log(updateCount());

