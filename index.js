const now_playing=document.querySelector(".now_playing");
const track_name=document.querySelector(".track_name");
const track_art=document.querySelector(".track_art");
const track_artist=document.querySelector(".track_artist");
const random_track=document.querySelector(".random_track");
const prev_track=document.querySelector(".prev_track");
const next_track=document.querySelector(".next_track");
const play_button=document.querySelector(".play_button");
const seek_slider=document.querySelector(".seek_slider");
const volume_slider=document.querySelector(".volume_slider");
const current_time=document.querySelector(".current_time");
const total_duration=document.querySelector(".total_duration");
const randomIcon=document.querySelector(".fa-random");
const wave=document.getElementById("wave");
let curr_track=document.createElement("audio");
let track_index=0;
let is_playing=false;
let is_random=false;
let updateTimer;
const music_list=[
    {   
        img:"images/faded.png",
        name:"Faded",
        artist:"Alan Walker",
        music:"music/Faded.mp3"
    },
    {
        img:"images/fallingdown.jpg",
        name:"Falling Down",
        artist:"Alan Walker",
        music:"music/fallingdown.mp3"
    },
    {
        img:"images/ratherbe.jpg",
        name:"Rather Be",
        artist:"Clean Bandit",
        music:"music/Rather Be.mp3"
    },
    {
        img:"images/stay.png",
        name:"Stay",
        artist:"The Kid LAROI , Justin Bieber",
        music:"music/stay.mp3"
    }

]
loadTrack(track_index);
function loadTrack(track_index)
{
    clearInterval(updateTimer);
    reset();
    console.log(curr_track.src);
    console.log(track_art.style.backgroundImage);
    curr_track.src=music_list[track_index].music;
    curr_track.load();
    track_name.textContent=music_list[track_index].name;
    track_artist.textContent=music_list[track_index].artist;
    track_art.style.backgroundImage=`url(${music_list[track_index].img})`;
    now_playing.textContent="Playing music " + (track_index+1) + " of " + music_list.length;
    curr_track.addEventListener('ended',nextTrack);
    updateTimer=setInterval(setUpdate,500);
}
function reset(){
    current_time.textContent="00:00";
    total_duration.textContent="00:00";
    seek_slider.value=0;
}
function randomTrack(){
   if(is_random){
    pauseRandom();
   }
   else{
    playRandom();
   }
}
function playRandom(){
    is_random=true;
    randomIcon.classList.add("randomActive");

}
function pauseRandom(){
    is_random=false;
    randomIcon.classList.remove("randomActive")
}
function replay(){
    let current_index=track_index;
    loadTrack(current_index);
    playTrack();
}
function playTrack(){
    curr_track.play();
    is_playing=true;
    track_art.classList.add("rotate");
    wave.classList.add("loader");
    play_button.innerHTML='<i class="fa-solid fa-pause-circle fa-5x"></i>'
}

function playPause(){
    if(is_playing)
    {
        pauseMusic();
    }
    else{
        playMusic();
    }
}
function pauseMusic(){
    is_playing=false;
    curr_track.pause();
    track_art.classList.remove("rotate");
    wave.classList.remove("loader");
    play_button.innerHTML='<i class="fa-solid fa-play-circle fa-5x"></i>'
}
function playMusic(){
    is_playing=true;
    curr_track.play();
    track_art.classList.add("rotate");
    wave.classList.add("loader");
    play_button.innerHTML='<i class="fa-solid fa-pause-circle fa-5x"></i>'
}
function prevTrack(){
    if(track_index>0)
    {
        track_index--;
    }
    else{
        track_index=music_list.length-1;
    }
    loadTrack(track_index);
    playTrack();
}
function nextTrack() {

    if (!is_random) {

        if (track_index < music_list.length - 1) {
            track_index++;
        } else {
            track_index = 0;
        }

    } else {

        track_index = Math.floor(Math.random() * music_list.length);

    }

    loadTrack(track_index);
    playTrack();
}
function setUpdate()
{
    let seekPosition=0;
    if(!isNaN(curr_track.duration))
    {
        seekPosition=(curr_track.currentTime/curr_track.duration)*100;
        seek_slider.value=seekPosition;
        let currentMinutes=Math.floor(curr_track.currentTime/60);
        let currentSeconds=Math.floor((curr_track.currentTime)-(currentMinutes*60));
        let durationMinutes=Math.floor(curr_track.duration/60);
        let durationSeconds=Math.floor((curr_track.duration)-(durationMinutes*60));
        if(currentMinutes<10)
        {
            currentMinutes="0"+currentMinutes;
        }
        if(currentSeconds<10)
        {
            currentSeconds="0"+currentSeconds;
        }
        if(durationMinutes<10)
        {
            durationMinutes="0"+durationMinutes;
        }
        if(durationSeconds<10)
        {
            durationSeconds="0"+durationSeconds;
        }
        current_time.textContent=currentMinutes+":"+currentSeconds;
        total_duration.textContent=durationMinutes+":"+durationSeconds;
    }


}
function seekTo(){
    let seekto=curr_track.duration*(seek_slider.value/100);
    curr_track.currentTime=seekto;

}
function setVolume()
{
    curr_track.volume=volume_slider.value/100;
}
    