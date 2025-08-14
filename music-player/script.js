const playlistContainerTag = document.getElementsByClassName("playlistContainer")[0];

const currentAndTotleTimeTag = document.getElementsByClassName("currentAndTotleTime")[0];

const currentProgressTag = document.getElementById("currentProgress");
const audioTag = document.getElementsByClassName("audioTag")[0];
const playButtonTag = document.getElementsByClassName("playButton")[0];
const pauseButtonTag = document.getElementsByClassName("pauseButton")[0];
const previousButtonTag = document.getElementsByClassName("previousButton")[0];
const nextButtonTag = document.getElementsByClassName("nextButton")[0];

const tracks = [
    { trackId: "music/track1.mp3", title: "Alone - Alan Walker, Ava Max" },
    { trackId: "music/track2.mp3", title: "I Ain't Worried - OneRepublic"},
    { trackId: "music/track3.mp3", title: "Strongest - Alan Walker  Ina Wroldsen"},
    { trackId: "music/track4.mp3", title: "ရွှေပင်လယ် - David Lai"},
    { trackId: "music/track5.mp3", title: "အတောင်ပံပါရင်မင်းဆီကို - David Lai"},
];

for ( let i = 0; i < tracks.length; i++ ) {
    const trackTag = document.createElement("div");
    // console.log("running...1");
    trackTag.addEventListener("click", () => {
        currentPlayingIndex = i;
        playSong();
        // trackTag.classList.add("doneTrackItem");
        // console.log("running...2");
        // console.log("current playing index : ", currentPlayingIndex);
    });
    trackTag.classList.add("trackItem");
    const title = (i + 1).toString() + ". " + tracks[i].title;
    trackTag.textContent = title;
    playlistContainerTag.append(trackTag);
    // console.log("running...3");
}

console.log("running...4");
let duration = 0;
let durationText = "00:00";
audioTag.addEventListener("loadeddata", () => {
    duration = Math.floor(audioTag.duration); //147.424325
    durationText = createMinuteAndSecondText(duration);
    // console.log("running...5");
});

audioTag.addEventListener("timeupdate", () => {
    const currentTime = Math.floor(audioTag.currentTime); //147.3949
    const currentTimeText = createMinuteAndSecondText(currentTime);
    const currentTimeTextAndDurationText = currentTimeText + " / " + durationText;
    currentAndTotleTimeTag.textContent = currentTimeTextAndDurationText;
    updateCurrentProgress(currentTime);
    if ( currentTime === duration )  {
        trackTag.classList.add("trackItem");
    }
    // console.log("running...6");
});

const updateCurrentProgress = (currentTime) => {
    const currentProgressWidth = (500/duration) * currentTime;
    currentProgressTag.style.width = currentProgressWidth.toString() + "px";
}

const createMinuteAndSecondText = (totalSecond) => {
    const minutes = Math.floor(totalSecond / 60);
    const seconds = totalSecond % 60;

    const minuteText = minutes < 10 ? "0" + minutes.toString() : minutes;
    const secondText = seconds < 10 ? "0" + seconds.toString() : seconds;
    return minuteText + ":" + secondText;
};

let currentPlayingIndex = 0;
let isPlaying = false;
playButtonTag.addEventListener("click", () => {
    const currentTime = Math.floor(audioTag.currentTime);
    isPlaying = true;
    if ( currentTime === 0 ) {
        playSong();
    } else {
        audioTag.play();
        updatePlayAndPauseButton();
    }
});

pauseButtonTag.addEventListener("click", () => {
    isPlaying = false;
    audioTag.pause();
    updatePlayAndPauseButton();
});

previousButtonTag.addEventListener("click", () => {
    if ( currentPlayingIndex === 0 ) {
        return;
    }
    currentPlayingIndex -= 1;
    playSong();
});

nextButtonTag.addEventListener("click", () => {
    if ( currentPlayingIndex === tracks.length - 1 ) {
        return;
    }
    currentPlayingIndex += 1;
    playSong();
});

const playSong = () => {
    const songIdToPlay = tracks[currentPlayingIndex].trackId;
    audioTag.src = songIdToPlay;
    audioTag.play();
    isPlaying = true;
    updatePlayAndPauseButton();
    // trackTag.classList.add("doneTrackItem");
}

const updatePlayAndPauseButton = () => {
    if ( isPlaying ) {
        playButtonTag.style.display = "none";
        pauseButtonTag.style.display = "inline";
    } else {
        playButtonTag.style.display = "inline";
        pauseButtonTag.style.display = "none";
    }
}