const tableBox = document.querySelector("#editor");
const toolBar = document.querySelector(".toolbar");
const toUppercaseText = ()=>{
    tableBox.innerHTML = tableBox.innerText.toUpperCase();
}
const toLowercaseText = ()=>{
    tableBox.innerHTML = tableBox.textContent.toLowerCase();
}
const toCapitallizedText = ()=>{
    let capiText = tableBox.textContent.trim().split(" ");
    let modifyText = capiText.map((e)=>{
        return e[0].toUpperCase() + e.slice(1,e.length)
    })
    tableBox.innerHTML = modifyText.join(" ");
}
const toUnderLineText = ()=>{
    tableBox.style.textDecoration = tableBox.style.textDecoration == "" ? "underline" : "";
}
const toItalicText = ()=>{
    tableBox.style.fontStyle = tableBox.style.fontStyle == "" ? "italic" : "";
}
const toBoldText = ()=>{
    tableBox.style.fontWeight = tableBox.style.fontWeight == "400" ? "900" : "400";
}
const toRightAlign = ()=>{
    tableBox.style.textAlign = "right";
}
const toCenterAlign = ()=>{
    tableBox.style.textAlign = "center";
}
const toLeftAlign = ()=>{
    tableBox.style.textAlign = "left";
}
const toTextColor = (color)=>{
    tableBox.style.color = color;
}
const toBgColor = (color)=>{
    tableBox.style.backgroundColor = color;
}
const toToggleHomeBTN = () =>{
    toolBar.style.height = toolBar.style.height == "max-content" ? "0px": "max-content";
    toolBar.style.padding = toolBar.style.padding == "20px" ? "0px": "20px";
}