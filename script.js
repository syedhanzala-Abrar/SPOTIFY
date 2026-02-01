console.log("Welcome to Spotify")


// Initialize the variable
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let maserPlay = document.getElementById('masterPlay')
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from (document.getElementById('songItem'));




let songs = [
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},
    {SongName: "Salam-e-Ishq", filepath: "song/1.mp3", coverPath: "covers/1.jpg"},

]

songItems.forEach((element)=>{
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName
})
// audioElement.play();


// Handle play/pause Click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.pause || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;

    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
})
// Listen to Events
audioElement.addEventListener('timeupdate', ()=>{
    // Update Seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    myProgressBar.value = progress;
    
})


myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar * audioElement.duration/100;
})


const makeAllPlays = ()=>{
    e.target.classList.add('fa-pause-circle');
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{

    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = 'songs/${songIndex+1}.mp3';
        masterSongName.innerText = songs[songsIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        maserPlay.classList.remove('fa-play-circle');
        maserPlay.classList.add('fa-pause-circle');
  })

})

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex>=9){
        songIndex = 0
    }

    else{
        songIndex  += 1;
    }

    audioElement.src = 'songs/${songIndex+1}.mp3';
    masterSongName.innerText = songs[songsIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    maserPlay.classList.remove('fa-play-circle');
    maserPlay.classList.add('fa-pause-circle');
})


document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0
    }

    else{
        songIndex  -= 1;
    }

    audioElement.src = 'songs/${songIndex+1}.mp3';
    masterSongName.innerText = songs[songsIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    maserPlay.classList.remove('fa-play-circle');
    maserPlay.classList.add('fa-pause-circle');
})