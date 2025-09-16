let listEl = document.getElementsByTagName("ul")[0];
function getIcon(domain) {
    return `https://${domain}/favicon.ico`;
};
function getImage(arg) {
    if (arg !== "") {
        if (!localStorage.getItem("url")) {
            let arr = [];
            let objSt = {
                id: new Date().getTime(),
                url: arg
            };
            let liEl = document.createElement("li");
            let spanEl1 = document.createElement("span");
            let spanEl2 = document.createElement("span");
            let ancharEl = document.createElement("a");
            let logoImage = document.createElement("img");
            
            logoImage.src = getIcon(arg);
            logoImage.onerror = function (e) {
                e.target.src = "./assets/img/default.png";
                e.onerror = null;
            }
            spanEl1.setAttribute("class", "logo");
            spanEl2.setAttribute("class", "url");
            ancharEl.setAttribute("href", `https://${arg}`);
            ancharEl.setAttribute("target", `_blank`);
            spanEl1.appendChild(logoImage);
            ancharEl.appendChild(document.createTextNode(arg));
            
            spanEl2.appendChild(ancharEl);
            liEl.appendChild(spanEl1);
            liEl.appendChild(spanEl2);
            console.log(logoImage.src);
            listEl.appendChild(liEl);
            
            objSt.url = arg;
            arr.push(objSt);
            localStorage.setItem("url", JSON.stringify(arr));
            document.getElementById("userInput").value = ""
        } else {
            let urls = localStorage.getItem("url");
            let parseData = JSON.parse(urls);
            let isDataExists = false;
            for (let j = 0; j < parseData.length; j++) {
                if(parseData[j].url == arg){
                    isDataExists = true;
                    break;
                }
            }
            if(isDataExists){
                document.getElementById("errorPara").innerHTML = "Your link is already exists";
                setTimeout(() => {
                    document.getElementById("errorPara").innerHTML = "";
                }, 2000);
            }else{
                parseData.push({
                    id:new Date().getTime(),
                    url:document.getElementById("userInput").value
                });
                localStorage.setItem("url",JSON.stringify(parseData));
            }
            handleLocalSData();
            document.getElementById("userInput").value = ""
        }
    } else {
        document.getElementById("errorPara").innerHTML = "Enter the value";
        setTimeout(() => {
            document.getElementById("errorPara").innerHTML = "";
        }, 2000);
        document.getElementById("userInput").value = ""
    }
};
function handleLocalSData() {
    listEl.innerHTML = ""
    let urls = localStorage.getItem("url");
    let parseData = JSON.parse(urls);
    for (let i = 0; i < parseData.length; i++) {
        let liEl = document.createElement("li");
        let spanEl1 = document.createElement("span");
        let spanEl2 = document.createElement("span");
        let ancharEl = document.createElement("a");
        let logoImage = document.createElement("img");
        
        logoImage.src = getIcon(parseData[i].url);
        logoImage.onerror = function (e) {
            e.target.src = "./assets/img/default.png";
            e.onerror = null;
        }
        spanEl1.setAttribute("class", "logo");
        spanEl2.setAttribute("class", "url");
        ancharEl.setAttribute("href", `https://${parseData[i].url}`);
        ancharEl.setAttribute("target", `_blank`);
        spanEl1.appendChild(logoImage);
        ancharEl.appendChild(document.createTextNode(parseData[i].url));
        
        spanEl2.appendChild(ancharEl);
        liEl.appendChild(spanEl1);
        liEl.appendChild(spanEl2);
        listEl.appendChild(liEl);
        document.getElementById("userInput").value = ""
    }
}
handleLocalSData();
function clearData(){
    localStorage.clear();
    listEl.innerHTML = "";
}