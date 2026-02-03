

console.log("Welcome to Spotify");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');

let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let mastersongName = document.getElementById('mastersongName');

let songItems = Array.from(document.getElementsByClassName("songItem"));

let songs = [
    { songName: "Salaam-e-Ishq", filePath: "songs/1.mp3", coverPath: "Cover1.jpg" },
    { songName: "Sayyara", filePath: "songs/2.mp3", coverPath: "Cover1.jpg" },
    { songName: "Khuda Jaane", filePath: "songs/1.mp3", coverPath: "Cover1.jpg" },
    { songName: "Tum Se Hi", filePath: "songs/2.mp3", coverPath: "Cover1.jpg" },
    { songName: "Tera Chord Doon", filePath: "songs/1.mp3", coverPath: "Cover1.jpg" }
];

console.log(songItems)

// Set song details in each song item
songItems.forEach((element, i) => {
    if (i < songs.length) {
        // Update image if present (skip for SVG)
        let imgElement = element.querySelector("img");
        if (imgElement) {
            imgElement.src = songs[i].coverPath;
        }
        // Update song name
        let nameElement = element.querySelector("span.songsName");
        if (nameElement) {
            nameElement.innerText = songs[i].songName;
        }
    }
})

// Handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");
        gif.style.opacity = 0;
    }
});

// Listen to timeupdate event
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    console.log(progress);
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value* audioElement.duration/100;
})
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

// Click handler for individual song play buttons
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent event bubbling
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = songs[songIndex].filePath;
        mastersongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");
        gif.style.opacity = 1;
    })
})

// Click handler for entire song items (clicking on title)
songItems.forEach((element, i) => {
    element.addEventListener('click', (e) => {
        // Don't trigger if clicking on the play button (it has its own handler)
        if (e.target.classList.contains('songItemPlay')) {
            return;
        }
        
        makeAllPlays();
        songIndex = i;
        
        // Update the play icon for this song
        let playIcon = element.querySelector('.songItemPlay');
        if (playIcon) {
            playIcon.classList.remove('fa-play-circle');
            playIcon.classList.add('fa-pause-circle');
        }
        
        audioElement.src = songs[songIndex].filePath;
        mastersongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");
        gif.style.opacity = 1;
    });
})
document.getElementById('next').addEventListener('click', () => {
    if (songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex += 1;
    }
    makeAllPlays();
    
    // Update the current song's play icon
    let currentPlayIcon = document.getElementById(songIndex.toString());
    if (currentPlayIcon) {
        currentPlayIcon.classList.remove('fa-play-circle');
        currentPlayIcon.classList.add('fa-pause-circle');
    }
    
    audioElement.src = songs[songIndex].filePath;
    mastersongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
    gif.style.opacity = 1;
})

document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = songs.length - 1;
    } else {
        songIndex -= 1;
    }
    makeAllPlays();
    
    // Update the current song's play icon
    let currentPlayIcon = document.getElementById(songIndex.toString());
    if (currentPlayIcon) {
        currentPlayIcon.classList.remove('fa-play-circle');
        currentPlayIcon.classList.add('fa-pause-circle');
    }
    
    audioElement.src = songs[songIndex].filePath;
    mastersongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
    gif.style.opacity = 1;
});
