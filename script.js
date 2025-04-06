// Listen for tab item click

const doc = document;
// const hamburgerMenu = doc.querySelector(".hamburger");
const mainNavMenu = doc.querySelector(".main-nav");

// hamburgerMenu.addEventListener("click", () => {
//   mainNavMenu.classList.toggle("main-nav--active");
//   hamburgerMenu.classList.toggle("hamburger--active");
// });


// 09/12/2024 New JS



const video = document.querySelector("video");
const pause = document.querySelector("#pause");
const mute = document.querySelector("#mute");







// Mute, Unmute

let ismuted = true;

const Vunmute = () => {
  video.muted = false;
  ismuted = false;

};

const Vmute = () => {

  video.muted = true;
  ismuted = true;

};
mute.addEventListener("click", () => {
  if (ismuted == true) {
    Vunmute();


  }
  else {
    Vmute();

  }
  mute.classList.toggle("active");
});

let isplaying = true;


const Vpause = () => {
  video.pause();
  // pause.innerHTML = "Play";
  isplaying = false;
};

const Vplay = () => {
  video.play();
  // pause.innerHTML = "Pause";
  isplaying = true;
};


pause.addEventListener("click", () => {
  if (isplaying == true) {
    Vpause();
  }
  else {

    Vplay();
  }
  pause.classList.toggle("active");

});






















// slider

const sliderContainer = document.querySelector(".slider-container");
const slideRight = document.querySelector(".right-slide");
const slideLeft = document.querySelector(".left-slide");
const upButton = document.querySelector(".up-button");
const downButton = document.querySelector(".down-button");
const slidesLength = slideRight.querySelectorAll("div").length;

let activeSlideIndex = 0;

slideLeft.style.top = `-${(slidesLength - 1) * 100}vh`;

upButton.addEventListener("click", () => changeSlide("up"));
downButton.addEventListener("click", () => changeSlide("down"));

const changeSlide = (direction) => {
  const sliderHeight = sliderContainer.clientHeight;
  if (direction === "up") {
    activeSlideIndex++;
    if (activeSlideIndex > slidesLength - 1) {
      activeSlideIndex = 0;
    }
  } else if (direction === "down") {
    activeSlideIndex--;
    if (activeSlideIndex < 0) {
      activeSlideIndex = slidesLength - 1;
    }
  }

  slideRight.style.transform = `translateY(-${activeSlideIndex * sliderHeight
    }px)`;
  slideLeft.style.transform = `translateY(${activeSlideIndex * sliderHeight
    }px)`;
};


















// // playing video on click
// const music = document.getElementById("video");
// const v_c_btn = document.getElementById("video_controls_btn");

// let isplaying = false;

//  const vidplay = () =>{
//    music.play();
//    isplaying = true;
//    play_pause_btn();
//    if (vidplay) {
//     video_content.style.display = "none";
//     }
//  };
//  const vidpause = () =>{
//    music.pause();
//    isplaying = false;
//    pause_play_btn();
//    if (vidpause) {
//     video_content.style.display = "grid";
//     }
//  };
//  v_c_btn.addEventListener("click", () =>{
//    isplaying ? vidpause() : vidplay();
//  });

//  const play_pause_btn = () =>{
//   play_btn.style.display = "none";
//   pause_btn.style.display = "inline-flex";

// };

//  const pause_play_btn = () =>{
//    pause_btn.style.display = "none";
//    play_btn.style.display = "inline-flex";
//  };

// // working on vid_content_play

// const v_c_play = document.getElementById("vid_content_play");
// v_c_play.addEventListener("click", () => {
//   vidplay();
//   v_c_play.style.display = "none";
//    v_c_btn.style.display = "flex";
// });
// // playing video automatically on scroll
// //  let Option = {
// //    root: null,
// //    rootMargin:'0px',
// //    threshold: 0.2
// //  };
// //  let callback = (entries)=>{
// //       entries.forEach(() => {
// //         vidpause();
// //           });
// //         }
// //     let observer = new IntersectionObserver(callback, Option)
// //     observer.observe(document.querySelector('video'));

// // if mucic ended next song function

// const vid_end_func = () => {
//   vidpause();
// };
// music.addEventListener("ended", () =>{
//   vid_end_func();
// });
//  let callback = (entries)=>{
//    entries.forEach(entry => {
//       if(entry.target.id == 'video')
//       {
//        if(entry.isIntersecting){
//          music.play();
//          play_pause_btn();
//        }
//        else{
//          music.pause();
//          pause_play_btn();
//        }
//       }
//    });
//  }
//  let observer = new IntersectionObserver(callback, Option)
//  observer.observe(document.querySelector('video'));
























// // // changing song on click
// // const loadsongs = (songs) => {
// //   music.src = "file:///E:/songs/01%20Aashiq%20Banaya%20Aapne%20-%20Hate%20Story%204%20-%20190Kbps.mp3"+songs.name+ ".mp3";
// //   img.src = "https://i.ibb.co/4pjVv69/jubine-new.jpg"+songs.name+ ".jpg";
// // };

// // songindex = 0;
// // // loadsongs(songs[1]);

// // const nextsong = () => {
// //   songindex = (songindex + 1) % songs.length;
// //   loadsongs(songs[songindex]);
// //   playmusic();
// // };

// // const prevsong = () => {
// //   songindex = (songindex - 1 + songs.length) % songs.length;
// //   loadsongs(songs[songindex]);
// //   playmusic();
// // };
// // next.addEventListener("click", nextsong);
// // prev.addEventListener("click", prevsong);


























