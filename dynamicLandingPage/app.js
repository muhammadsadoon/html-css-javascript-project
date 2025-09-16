const [slider, sliderImg, loadAnimation] = [document.querySelectorAll(".slider .content"), document.querySelectorAll(".sliderImg img"), document.querySelector(".loader")];
const [sliderBar, sliderImgBar, dote] = [document.querySelectorAll(".sliderContentBar .content2")[0], document.querySelectorAll(".sliderBar img"), document.getElementsByClassName("dote")];
let [currentIndex, currentIndexBar] = [0, 0];
console.log(dote.length)
const loader = () => {
    loadAnimation.style.animation = "moveDown ease 1s";
    setTimeout(() => {
        loadAnimation.style.display = "none";
    }, 1000)
    slide();
}
window.onload = loader;
const slide = () => {
    if (currentIndex <= slider.length - 2) {
        currentIndex++;
        for (let i = 0; i < slider.length; i++) {
            slider[i].style.transform = `translate(-${currentIndex * 100}%)`;
        }
        for (let j = 0; j < sliderImg.length; j++) {
            sliderImg[j].style.display = `none`;
        }
        sliderImg[currentIndex].style.display = "block";
        sliderImg[currentIndex].style.animation = "none";
        sliderImg[currentIndex].offsetHeight;
        sliderImg[currentIndex].style.animation = "moveUp ease 1s";
    } else {
        currentIndex = 0;
        for (let i = 0; i < slider.length; i++) {
            slider[i].style.transform = `translate(-${currentIndex * 100}%)`;
        }
        for (let j = 0; j < sliderImg.length; j++) {
            sliderImg[j].style.display = `none`;
        }
        sliderImg[currentIndex].style.display = "block";
        sliderImg[currentIndex].style.animation = "none";
        sliderImg[currentIndex].offsetHeight;
        sliderImg[currentIndex].style.animation = "moveUp ease 1s";
    }
}

const slideBar = (arg) => {
    const doteArg = arg;
    if (currentIndexBar <= sliderImgBar.length - 2) {
        currentIndexBar++;

        for (let j = 0; j < sliderImgBar.length; j++) {
            sliderImgBar[j].style.display = `none`;
        }
        sliderImgBar[currentIndexBar].style.display = `block`;
        sliderBar.style.animation = "none";
        sliderBar.offsetHeight;
        sliderBar.style.animation = "moveLeft ease 1s";
        for (let k = 0; k < dote.length; k++) {
            dote[k].style.width = "10px";
        }
        dote[currentIndexBar].style.width = "20px";
    } else {
        currentIndexBar = 0;
        
        for (let j = 0; j < sliderImgBar.length; j++) {
            sliderImgBar[j].style.display = `none`;
        }
        sliderImgBar[currentIndexBar].style.display = `block`;
        sliderBar.style.animation = "none";
        sliderBar.offsetHeight;
        sliderBar.style.animation = "moveLeft ease 1s";
        for (let k = 0; k < dote.length; k++) {
            dote[k].style.width = "10px";
        }
        dote[currentIndexBar].style.width = "20px";
        
    }
    if (doteArg) {
        currentIndexBar = doteArg;
        
        for (let j = 0; j < sliderImgBar.length; j++) {
            sliderImgBar[j].style.display = `none`;
        }
        sliderImgBar[currentIndexBar].style.display = `block`;
        sliderBar.style.animation = "none";
        sliderBar.offsetHeight;
        sliderBar.style.animation = "moveLeft ease 1s";
        for (let k = 0; k < dote.length; k++) {
            dote[k].style.width = "10px";
        }
        dote[currentIndexBar].style.width = "20px";
        
    }
}
slideBar()