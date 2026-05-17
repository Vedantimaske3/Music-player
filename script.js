const songs = [
    {
        title: "Song 1",
        file: "song1.mp3"
    },
    {
        title: "Song 2",
        file: "song2.mp3"
    }
];

let songIndex = 0;

const audio = document.getElementById("audio");
const songTitle = document.getElementById("song-title");

function loadSong() {
    audio.src = songs[songIndex].file;
    songTitle.innerText = songs[songIndex].title;
}

function playPause() {

    if(audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

function nextSong() {

    songIndex++;

    if(songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong();
    audio.play();
}

function prevSong() {

    songIndex--;

    if(songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong();
    audio.play();
}

loadSong();