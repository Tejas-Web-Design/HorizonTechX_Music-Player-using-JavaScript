/*==================================================
                SONGS DATA
==================================================*/

const songs = [

{

    title: "Wonder of Earth",

    artist: "Alex Carter",

    src: "assets/songs/song1.mp3",

    image: "assets/images/cover-page-1.png"

},

{

    title: "Night Drive",

    artist: "Luna Sky",

    src: "assets/songs/song2.mp3",

    image: "assets/images/cover-page-2.png"

},

{

    title: "Ocean Waves",

    artist: "Emily Stone",

    src: "assets/songs/song3.mp3",

    image: "assets/images/cover-page-3.png"

},

{

    title: "City Lights",

    artist: "Michael Ross",

    src: "assets/songs/song4.mp3",

    image: "assets/images/cover-page-4.png"

},

{

    title: "Dream Escape",

    artist: "Sophia Lee",

    src: "assets/songs/song5.mp3",

    image: "assets/images/cover-page-5.png"

}

];

/*==================================================
                DOM ELEMENTS
==================================================*/

const audio = document.getElementById("audio");

const cover = document.getElementById("cover");

const title = document.getElementById("title");

const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");

const prevBtn = document.getElementById("prev");

const nextBtn = document.getElementById("next");

const shuffleBtn = document.getElementById("shuffle");

const repeatBtn = document.getElementById("repeat");

const favoriteBtn = document.getElementById("favorite");

const progress = document.getElementById("progress");

const current = document.getElementById("current");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");

const visualizerBars = document.querySelectorAll(".visualizer span");

/*==================================================
                VARIABLES
==================================================*/

let currentSong = 0;

let isPlaying = false;

let isShuffle = false;

let isRepeat = false;

let favorites = JSON.parse(

localStorage.getItem("favorites")

) || [];

/*==================================================
                FORMAT TIME
==================================================*/

function formatTime(seconds){

    if(isNaN(seconds)) return "00:00";

    const min = Math.floor(seconds / 60);

    const sec = Math.floor(seconds % 60);

    return `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

}

/*==================================================
                LOAD SONG
==================================================*/

function loadSong(index){

    const song = songs[index];

    audio.src = song.src;

    cover.src = song.image;

    title.textContent = song.title;

    artist.textContent = song.artist;

    progress.value = 0;

    current.textContent = "00:00";

    duration.textContent = "00:00";

    updateActiveCard();

}

/*==================================================
            UPDATE ACTIVE CARD
==================================================*/

function updateActiveCard(){

    document

    .querySelectorAll(".song-card")

    .forEach((card,i)=>{

        card.classList.toggle(

            "active",

            i===currentSong

        );

    });

}

/*==================================================
            CREATE PLAYLIST
==================================================*/

function createPlaylist(){

    playlist.innerHTML = "";

    songs.forEach((song,index)=>{

        const card = document.createElement("div");

        card.className = "song-card";

        card.innerHTML = `

        <div class="song-image">

            <img src="${song.image}" alt="${song.title}">

            <div class="music-icon">

                <i class="fa-solid fa-music"></i>

            </div>

            <button class="card-play">

                <i class="fa-solid fa-play"></i>

            </button>

        </div>

        <div class="song-body">

            <h3>${song.title}</h3>

            <p>${song.artist}</p>

            <div class="song-footer">

                <span class="duration"

                id="duration-${index}">

                    --:--

                </span>

            </div>

        </div>

        `;

        card.addEventListener("click",()=>{

            currentSong = index;

            loadSong(currentSong);

            playSong();

        });

        playlist.appendChild(card);

        /* Load Duration */

        const tempAudio = new Audio(song.src);

        tempAudio.addEventListener(

            "loadedmetadata",

            ()=>{

                const badge = document.getElementById(

                    `duration-${index}`

                );

                if(badge){

                    badge.textContent = formatTime(

                        tempAudio.duration

                    );

                }

            }

        );

    });

}
/*==================================================
                PLAY SONG
==================================================*/

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

    cover.classList.add("playing");

    visualizerBars.forEach(bar=>{

        bar.style.animationPlayState="running";

    });

}

/*==================================================
                PAUSE SONG
==================================================*/

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

    cover.classList.remove("playing");

    visualizerBars.forEach(bar=>{

        bar.style.animationPlayState="paused";

    });

}

/*==================================================
            PLAY / PAUSE BUTTON
==================================================*/

playBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }

    else{

        playSong();

    }

});

/*==================================================
                PREVIOUS SONG
==================================================*/

prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong<0){

        currentSong=songs.length-1;

    }

    loadSong(currentSong);

    playSong();

});

/*==================================================
                NEXT SONG
==================================================*/

nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong>=songs.length){

        currentSong=0;

    }

    loadSong(currentSong);

    playSong();

});

/*==================================================
            UPDATE PROGRESS
==================================================*/

audio.addEventListener("timeupdate",()=>{

    if(audio.duration){

        progress.value=

        (audio.currentTime/audio.duration)*100;

        current.textContent=

        formatTime(audio.currentTime);

        duration.textContent=

        formatTime(audio.duration);

    }

});

/*==================================================
            SEEK SONG
==================================================*/

progress.addEventListener("input",()=>{

    if(audio.duration){

        audio.currentTime=

        (progress.value/100)

        *audio.duration;

    }

});

/*==================================================
            VOLUME CONTROL
==================================================*/

volume.addEventListener("input",()=>{

    audio.volume=

    volume.value/100;

});

/*==================================================
            LOAD METADATA
==================================================*/

audio.addEventListener(

    "loadedmetadata",

    ()=>{

        duration.textContent=

        formatTime(audio.duration);

    }

);

/*==================================================
            AUDIO ERROR
==================================================*/

audio.addEventListener(

    "error",

    ()=>{

        console.log(

            "Audio file not found:",

            audio.src

        );

    }

);

/*==================================================
        DOUBLE CLICK PLAYLIST
==================================================*/

playlist.addEventListener(

    "dblclick",

    ()=>{

        if(!isPlaying){

            playSong();

        }

    }

);

/*==================================================
        KEYBOARD SHORTCUT
==================================================*/

document.addEventListener(

    "keydown",

    (e)=>{

        if(e.code==="Space"){

            e.preventDefault();

            isPlaying

            ? pauseSong()

            : playSong();

        }

    }

);
/*==================================================
                SHUFFLE
==================================================*/

shuffleBtn.addEventListener("click",()=>{

    isShuffle = !isShuffle;

    shuffleBtn.classList.toggle("active");

});

/*==================================================
                REPEAT
==================================================*/

repeatBtn.addEventListener("click",()=>{

    isRepeat = !isRepeat;

    repeatBtn.classList.toggle("active");

});

/*==================================================
                FAVORITES
==================================================*/

function updateFavoriteButton(){

    if(favorites.includes(currentSong)){

        favoriteBtn.innerHTML=

        '<i class="fa-solid fa-heart"></i>';

        favoriteBtn.classList.add("liked");

    }

    else{

        favoriteBtn.innerHTML=

        '<i class="fa-regular fa-heart"></i>';

        favoriteBtn.classList.remove("liked");

    }

}

favoriteBtn.addEventListener("click",()=>{

    if(favorites.includes(currentSong)){

        favorites = favorites.filter(

            index=>index!==currentSong

        );

    }

    else{

        favorites.push(currentSong);

    }

    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );

    updateFavoriteButton();

});

/*==================================================
            AUTOPLAY
==================================================*/

audio.addEventListener("ended",()=>{

    if(isRepeat){

        audio.currentTime = 0;

        playSong();

        return;

    }

    if(isShuffle){

        let next;

        do{

            next = Math.floor(

                Math.random()*songs.length

            );

        }

        while(next===currentSong);

        currentSong = next;

    }

    else{

        currentSong++;

        if(currentSong>=songs.length){

            currentSong = 0;

        }

    }

    loadSong(currentSong);

    playSong();

});

/*==================================================
        ACTIVE PLAYLIST CARD
==================================================*/

function updateActiveCard(){

    document

    .querySelectorAll(".song-card")

    .forEach((card,index)=>{

        card.classList.toggle(

            "active",

            index===currentSong

        );

    });

}

/*==================================================
            INITIAL VOLUME
==================================================*/

audio.volume = volume.value/100;

/*==================================================
        LOAD FIRST SONG
==================================================*/

createPlaylist();

loadSong(currentSong);

updateFavoriteButton();

/*==================================================
        PLAY BUTTONS ON CARDS
==================================================*/

document.addEventListener("click",(e)=>{

    const button = e.target.closest(".card-play");

    if(!button) return;

    e.stopPropagation();

    const cards = [...document.querySelectorAll(".card-play")];

    const index = cards.indexOf(button);

    if(index===-1) return;

    currentSong = index;

    loadSong(currentSong);

    playSong();

});

/*==================================================
        PLAYLIST CLICK
==================================================*/

playlist.addEventListener("click",(e)=>{

    const card = e.target.closest(".song-card");

    if(!card) return;

    const cards = [...document.querySelectorAll(".song-card")];

    currentSong = cards.indexOf(card);

    loadSong(currentSong);

    playSong();

});

/*==================================================
            PAGE LOADED
==================================================*/

window.addEventListener("load",()=>{

    loadSong(currentSong);

    updateFavoriteButton();

});

/*==================================================
                END
==================================================*/