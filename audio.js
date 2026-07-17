var data = {
    title: [
        "Billie Eilish - WILDFLOWER",
        "JAY Z - Bonnie and Clyde",
        "Gala - Freed From Desire",
        "Adele - Lovesong",
        "Jenifer Lopez - On The Floor",
        "Dave & Tems - Raindance",
        "Shakira, Burna Boy - Dai Dai",
        "Manu Chao - Me Gustas Tu",
        "Shakira Shakira - Time For Africa",
        "Jiandro - Where is my husband! Raye"
    ],


    song: [
        "music/ Billie Eilish - WILDFLOWER.mp3",
        "music/JAY Z - Bonnie and Clyde.mp3",
        "music/Gala - Freed From Desire.mp3",
        "music/Adele - Lovesong.mp3",
        "music/Jenifer Lopez - On The Floor.mp3",
        "music/Dave & Tems - Raindance.mp3",
        "music/Shakira, Burna Boy - Dai Dai.mp3",
        "music/Manu Chao - Me Gustas Tu.mp3",
        "music/Shakira - Time For Africa.mp3",
        "music/Jiandro - Where is my husband! Raye.mp3"
    ] ,
    
    
    poster: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyS0jKhQUI6j_eUfOSkJPU1KTBTxJKN4vPgcXvBKES5w&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROYayT4kkzuXbT6IGuTK6AzCmAxLzf6DaDKr1V4JCnLA&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-05caYCIKUHmPZubhEGeTi3986cVXUGkdbmlQ_PL2yw&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXGIVS7UmhbEd5T_qBidZq1CIfkkn77xaN5Dr4ScqCuw&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_0aMgBfCWTVBMWNs7fmJifL0rmW2-hreLowMu7Q8v7A&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLEjHm6UBrhZKvGusi1fN515dq2QchbKTf5JxWP-J_qg&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQknDgSqABM_O3slEZM8ms5DOjoWaoo1DGqshjWtu7uiw&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq06S1JPkl77zCb08r-cIz7GPvXMtcD55YvUS6wZmcwg&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRJp7VM1AysmNz1a5NbpVDfQYvvCWN_dxdJ0O7GyZHuA&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiQI6EE6_L9Z2JP3dR7jBBwKVGc_j7GOEuD0dmEA841Q&s"
    ]

    
}




let song = new Audio()
let currentSong = 0
window.onload = function(){
    playSong()
}



function playSong() {
    song.src = data.song[currentSong]
    let songTitle = document.getElementById("songTitle")
    
    songTitle.textContent = data.title[currentSong]
    
    let img = document.getElementsByClassName("row1")
    img[0].style.backgroundImage = "url(" + data.poster[currentSong] + ")";
    
    let main = document.getElementsByClassName("main")
    main[0].style.backgroundImage = "url(" + data.poster[currentSong] + ")";

    
    }


function playOrPauseSong(){
    let play = document.getElementById("play")

    if (song.paused){
        song.play()
        play.src = "images/pause.png"
    }else{
        song.pause()
        play.src = "images/play-button-arrowhead.png"
       
    }
}


song.addEventListener("timeupdate", function(){
    let fill = document.getElementById("fill")
    let position = song.currentTime / song.duration
    fill.style.width = position  * 100 + "%"
    convertTime(song.currentTime)
    if(song.ended){
        next()
    }
})


function convertTime(seconds){
    let currentTime = document.getElementById("currentTime")
    let min = Math.floor(seconds/60)
    let sec = Math.floor(seconds%60)
    min = (min < 10) ? "0" + min : min
    sec = (sec < 10) ? "0" + sec : sec
    currentTime.textContent = min + ":" + sec
    totalTime(Math.round(song.duration))
}



function totalTime(seconds){
    let min = Math.floor(seconds/60)
    let sec = Math.floor(seconds%60)
    min = (min < 10) ? "0" + min : min
    sec = (sec < 10) ? "0" + sec : sec
    currentTime.textContent += " / " + min + ":"+ sec

}

function next(){
    currentSong++
    if(currentSong >= data.song.length){
        currentSong = 0
    }
    playSong()

    play.src = "images/pause.png"
}

function pre(){
    currentSong--
    if(currentSong <= 0){
        currentSong = data.song.length - 1
    }
    playSong()
    play.src = "images/pause.png"
}

function muted(){
    let mute = document.getElementById("mute")
    if(song.muted){
        song.muted = false
        mute.src = "images/volume.png"
    }else{
        song.muted = true
        mute.src = "images/volume-mute.png"
    }
}