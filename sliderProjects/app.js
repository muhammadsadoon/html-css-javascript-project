const images = document.getElementsByClassName("slider-images");
let currentIndex = 0;
const next = () => {
    if (currentIndex < images.length - 1) {
        currentIndex++;
        for (let i = 0; i < images.length; i++) {
            images[i].style.transform = `translateX(-${currentIndex * 100}%)`;
        }
    } else {
        for (let i = 0; i < images.length; i++) {
            images[i].style.transform = `translateX(0%)`;
        }
        currentIndex = 0
    }
}

const previous = () => {
    if (currentIndex == 0) {
        currentIndex = images.length - 1;
        for (let i = 0; i < images.length; i++) {
            images[i].style.transform = `translateX(-${currentIndex * 100}%)`;
        }
    } else {
        currentIndex--;
        for (let i = 0; i < images.length; i++) {
            images[i].style.transform = `translateX(-${currentIndex * 100}%)`;
        }
    }
}