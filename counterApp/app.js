const h1 = document.querySelector(".display h1");
let value = 0;
const inc = () => {
    value = value + 1;
    h1.innerHTML = value < 10 ? "0" + value : value;
    if (value == 0) {
        document.getElementsByClassName("dec")[0].disabled = true;
    } else {
        document.getElementsByClassName("dec")[0].disabled = false;
    }
}
const dec = () => {
    value = value - 1;
    h1.innerHTML = value < 10 ? "0" + value : value;
    if (value == 0) {
        document.getElementsByClassName("dec")[0].disabled = true;
    } else {
        document.getElementsByClassName("dec")[0].disabled = false;
    }
}
const reset = () => {
    value = 0;
    h1.innerHTML = value < 10 ? "0" + value : value;
    if (value == 0) {
        document.getElementsByClassName("dec")[0].disabled = true;
    } else {
        document.getElementsByClassName("dec")[0].disabled = false;
    }
}