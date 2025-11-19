let audioImage = document.querySelector('#audio_image');
let mainBgImage = document.querySelector("#mainBgImage");
let songsArr = document.querySelectorAll('.play-btn');
let playBtn = document.querySelector('.playbtn');
let iplayBtn = document.querySelector('.ri-play-circle-fill');
let dropDownBtn = document.querySelector('.drop-down-button');
let songsData = document.querySelector('.song-list');
let closeBtn = document.querySelector('.close-btn');
let songPlayBtn = document.querySelectorAll('.ri-play-fill');
let previousSongBtn = document.querySelector('.previousSongBtn');
let nextSongBtn = document.querySelector('.nextSongBtn');
let audioProgressBar = document.getElementById('audioProgress');
let _songTitle = document.querySelector('.songTitle');
let _songDiscription = document.querySelector('.songDescription');
let volumeButton = document.querySelector('#volumeButton');
let volumIcon = document.querySelector('.ri-volume-up-line');
let volumnProgress = document.querySelector('#audioVolumeProgress');

const songList = {
    audio1: {
        audioName: { songTitle: 'Ishq Mera', songDes: 'Ishq Mera (Feat. Esha Gupta) by Jubin Nautiyal' },
        audiopath: "./audio/1.mp3",
        audioImagePath: "./images/song_image.jpg"
    },
    audio2: {
        audioName: { songTitle: 'Tum Se Hi', songDes: 'Tum Se Hi (Jab We Met) by Pritam' },
        audiopath: "./audio/2.mp3",
        audioImagePath: "./images/song_image_1.jpg"
    },
    audio3: {
        audioName: { songTitle: 'Qaafirana', songDes: 'Qaafirana (Kedarnath) by Arijit Singh' },
        audiopath: "./audio/3.mp3",
        audioImagePath: "./images/song_image_2.jpg"
    },
    audio4: {
        audioName: { songTitle: 'Ajab Si', songDes: 'Ajab Si (Om Shanti Om) by Vishal' },
        audiopath: "./audio/4.mp3",
        audioImagePath: "./images/song_image_3.jpg"
    },
    audio5: {
        audioName: { songTitle: 'Dil Chahta Hai', songDes: 'Dil Chahta Hai (Dil Chahta Hai) by Shankar Mahadevan' },
        audiopath: "./audio/5.mp3",
        audioImagePath: "./images/song_image_4.jpg"
    },
    audio6: {
        audioName: { songTitle: 'Jaane Kyun', songDes: 'Jaane Kyun (Dostana) by Vishal & Shekhar' },
        audiopath: "./audio/6.mp3",
        audioImagePath: "./images/song_image_5.jpg"
    },
    audio7: {
        audioName: { songTitle: 'Tere Bin', songDes: 'Tere Bin (Guru) by A.R. Rahman' },
        audiopath: "./audio/7.mp3",
        audioImagePath: "./images/song_image_6.jpg"
    },
    audio8: {
        audioName: { songTitle: 'Chaudhary', songDes: 'Chaudhary by Mame Khan' },
        audiopath: "./audio/8.mp3",
        audioImagePath: "./images/song_image_7.jpg"
    },
    audio9: {
        audioName: { songTitle: 'Pal Pal Dil Ke Paas', songDes: 'Pal Pal Dil Ke Paas (From "Blackmail")' },
        audiopath: "./audio/9.mp3",
        audioImagePath: "./images/song_image_8.jpg"
    }
}

let currentSong = new Audio(songList.audio1.audiopath);
let imageRotation = null;
let rotateDeg = 0;
let isPlaying = false;
let currentSongPlaying = 1;
let audioProgressValue = 100;

function rotateImage() {
    if (imageRotation) return;
    imageRotation = setInterval(function () {
        audioImage.style.transform = `rotate(${rotateDeg++}deg)`
    }, 20)
}

function stopRotation() {
    clearInterval(imageRotation);
    imageRotation = null;
    rotateDeg = 0;
    audioImage.style.transform = `rotate(${0}deg)`
}


function toggleAudioAnimation(flag) {
    var player = document.getElementById("music");
    if (!flag) {
        player.classList.remove('playing');
        player.classList.add('paused');
    }
    else {
        player.classList.remove('paused');
        player.classList.add('playing');
    }
}

function playSong() {
    console.log('function invoked');
    if (!isPlaying) {
        currentSong.play()
            .then((data) => console.log('Audio start playing.'))
            .catch(error => console.log(error));
        isPlaying = true;
        rotateImage();

        iplayBtn.classList.remove('ri-play-circle-fill');
        iplayBtn.classList.add('ri-pause-circle-fill');

        songPlayBtn[currentSongPlaying - 1].classList.remove('ri-play-fill');
        songPlayBtn[currentSongPlaying - 1].classList.add('ri-pause-fill');

        Object.values(songPlayBtn).filter(function (item) {
            return item !== songPlayBtn[currentSongPlaying - 1];
        }).forEach(function (element) {
            element.classList.remove('ri-pause-fill');
            element.classList.add('ri-play-fill');
        });

        toggleAudioAnimation(isPlaying);
    }
    else {
        currentSong.pause();
        stopRotation();
        isPlaying = false;

        iplayBtn.classList.remove('ri-pause-circle-fill');
        iplayBtn.classList.add('ri-play-circle-fill');
        songPlayBtn[currentSongPlaying - 1].classList.remove('ri-pause-fill');
        songPlayBtn[currentSongPlaying - 1].classList.add('ri-play-fill');

        toggleAudioAnimation(isPlaying);
    }
}

playBtn.addEventListener('click', playSong);


function updateSong(id) {
    currentSong = new Audio(songList[`audio${id}`].audiopath);
    audioImage.src = songList[`audio${id}`].audioImagePath;
    mainBgImage.style.backgroundImage = `url("${songList[`audio${id}`].audioImagePath}")`;
    _songTitle.textContent = songList[`audio${id}`].audioName.songTitle;
    _songDiscription.textContent = songList[`audio${id}`].audioName.songDes;
    currentSong.currentTime = 0;
    updateProgressBar(currentSong);
    updateAudioTime(currentSong);
    volumneControler(audioProgressValue);
}

function songPlaying(item) {
    songsData.style.top = '-700px';
    dropDownBtn.style.transform = 'rotate(0deg)';

    let songID = item.id.split('').pop();
    currentSongPlaying = songID;

    if (songPlayBtn[currentSongPlaying - 1].className == 'ri-pause-fill') {
        songPlayBtn[currentSongPlaying - 1].classList.remove('ri-pause-fill');
        songPlayBtn[currentSongPlaying - 1].classList.add('ri-play-fill');
        isPlaying = true;
        playSong();
        return;
    }

    isPlaying = true;
    playSong();

    updateSong(songID);

    isPlaying = false;
    playSong();

    //Navigation button enable/disable on songs
    let length = Object.keys(songList).length;
    if (currentSongPlaying > 1 && currentSongPlaying < length) {
        navigationBtnState.call(nextSongBtn, 'enable');
        navigationBtnState.call(previousSongBtn, 'enable');
    }
    else if (currentSongPlaying == 1) {
        navigationBtnState.call(previousSongBtn, 'disabled');
        navigationBtnState.call(nextSongBtn, 'enable');
    }
    else {
        navigationBtnState.call(nextSongBtn, 'disabled');
        navigationBtnState.call(previousSongBtn, 'enable');
    }
}

songsArr.forEach(function (item) {
    item.addEventListener('click', function (e) {
        songPlaying(item);
    });
});

//Next/Previous Button functionality
function navigationBtnState(state) {
    if (state == 'disabled') {
        this.disabled = true;
        this.style.color = '#cfcfcf38';
    }
    else {
        this.disabled = false;
        this.style.color = '#cfcfcf';
    }
}

function playNextSong() {
    if (isPlaying) {
        isPlaying = true;
        playSong();
    }
    ++currentSongPlaying;
    let songListLength = Object.keys(songList).length;
    if (currentSongPlaying <= songListLength) {
        updateSong(currentSongPlaying);
        isPlaying = false;
        playSong();
        if (currentSongPlaying == songListLength) {
            navigationBtnState.call(nextSongBtn, 'disabled');
        }
    }
    navigationBtnState.call(previousSongBtn, 'enable');
}

function playPreviousSong() {
    if (isPlaying) {
        isPlaying = true;
        playSong();
    }
    --currentSongPlaying;
    // let songListLength = Object.keys(songList).length;
    if (currentSongPlaying >= 0) {
        updateSong(currentSongPlaying);
        isPlaying = false;
        playSong();
        if (currentSongPlaying == 1) {
            navigationBtnState.call(previousSongBtn, 'disabled');
        }
    }
    navigationBtnState.call(nextSongBtn, 'enable');
}

nextSongBtn.addEventListener('click', playNextSong);
previousSongBtn.addEventListener('click', playPreviousSong);

//Song list button dropdown logic
dropDownBtn.addEventListener('click', function (e) {
    songsData.style.top = '0px'
});

closeBtn.addEventListener('click', function (e) {
    songsData.style.top = '-700px';
    dropDownBtn.style.transform = 'rotate(0deg)';
});


//Song Progress bar logc
let progress = 0;
function updateProgressBar(audio) {
    audio.addEventListener('timeupdate', () => {
        progress = Math.floor((audio.currentTime / audio.duration) * 100);
        console.log(progress);
        if (!isNaN(progress)) {
            audioProgressBar.value = progress;
            if (audio.currentTime >= audio.duration) {
                isPlaying = true;
                playSong();
                setTimeout(() => {
                    playNextSong();
                }, 2000);
            }
        }
    });
}

updateProgressBar(currentSong);

audioProgressBar.addEventListener('input', () => {
    currentSong.currentTime = (audioProgressBar.value / 100) * currentSong.duration;
});


let currentAudioTime = document.querySelector('.currentAudioTime');
let totalAudioTime = document.querySelector('.totalAudioTime');

function formatTime(time) {
    const minut = Math.floor(time / 60);
    const second = Math.floor(time % 60);
    const minutFormated = minut < 10 ? `0` + minut : minut;
    const secondFormated = second < 10 ? '0' + second : second;;
    return `${minutFormated}:${secondFormated}`
}

function updateAudioTime(audio) {
    audio.addEventListener('loadedmetadata', () => {
        totalAudioTime.textContent = formatTime(currentSong.duration);
    });

    audio.addEventListener('timeupdate', () => {
        currentAudioTime.textContent = formatTime(currentSong.currentTime);
    });
}

updateAudioTime(currentSong);

volumeButton.addEventListener('mouseover', function () {
    document.querySelector('#audioVolumeProgress').style.display = 'block';
});

volumeButton.addEventListener('mouseout', function () {
    document.querySelector('#audioVolumeProgress').style.display = 'none';
})

volumnProgress.addEventListener('mouseover', function () {
    document.querySelector('#audioVolumeProgress').style.display = 'block';
})

volumnProgress.addEventListener('mouseout', function () {
    document.querySelector('#audioVolumeProgress').style.display = 'none';
});

//Volume progress logc
function volumneControler(volumeValue) {
    currentSong.volume = volumeValue / 100;
}

volumneControler(audioProgressValue);

volumnProgress.addEventListener('input', function () {
    if (volumnProgress.value <= 5) {
        volumIcon.classList.remove('ri-volume-up-line');
        volumIcon.classList.add('ri-volume-mute-line');
        audioProgressValue = 0;
        volumneControler(audioProgressValue);
    }
    else {
        volumIcon.classList.remove('ri-volume-mute-line');
        volumIcon.classList.add('ri-volume-up-line');
        audioProgressValue = volumnProgress.value;
        volumneControler(audioProgressValue);
    }

});