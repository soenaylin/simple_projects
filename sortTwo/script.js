/*Sort*/
const containerTag = document.querySelector(".container");
const sortTags = document.querySelectorAll(".dropdown-item");
sortTags.forEach((element) => {
    element.addEventListener("click", (event) => {
        const sortType = event.target.id;
        if (sortType === "ascending") {
            // console.log("ascending");
            const videosSortedByAscendingOrder = videos.sort((a, b) => a.uploadDate.getTime() - b.uploadDate.getTime());
            updateSortUI(videosSortedByAscendingOrder);
            // console.log(videosSortedByAscendingOrder);
        } else if (sortType === "descending") {
            // console.log("descending");
            const videosSortedByDescendingOrder = videos.sort((a, b) => b.uploadDate.getTime() - a.uploadDate.getTime());
            updateSortUI(videosSortedByDescendingOrder);
        } else {
            // console.log("most popular");
            const videosSortedByMostPopularOrder = videos.sort((a, b) => b.viewCount - a.viewCount);
            updateSortUI(videosSortedByMostPopularOrder);
        }
    });
});

const videos = [
    {
        title: "Beach Vlog (Part 1)",
        thumbnail: "img/beach.jpg",
        uploadDate: new Date(2021, 6, 5),
        viewCount: 300,
    },
    {
        title: "Beach Vlog (Part 2)",
        thumbnail: "img/boat.jpg",
        uploadDate: new Date(2021, 6, 8),
        viewCount: 1000,
    },
    {
        title: "Beach Vlog (Part 3)",
        thumbnail: "img/sunset.jpg",
        uploadDate: new Date(2021, 6, 7),
        viewCount: 200,
    },
    {
        title: "Beach Vlog (Part 4)",
        thumbnail: "img/table.jpg",
        uploadDate: new Date(2021, 6, 6),
        viewCount: 500,
    },
]

const updateSortUI = (videos) => {
    containerTag.innerHTML = "";
    videos.forEach((video) => {
        const videoTag = `
        <div class="videoContainer">
            <img src="${video.thumbnail}" class="img"/>
            <h6>${video.title}</h6>
            <p>View: ${video.viewCount}</p>
            <p>${video.uploadDate.toLocaleDateString()}</p>
        </div>
        `;
        containerTag.innerHTML += videoTag;
    });
};

updateSortUI(videos);