const output = document.getElementById('output');
const combineStr = document.getElementById('combineStr');
const sortingInput = (arg) => {
    try {
        let text = arg;
        const arr = [];
        const mapping = new Map();
        text = text.trim();
        if (text == "") {
            throw "Please enter the input Field";
        };
        text.split('').map(e => {
            if (!mapping.has(e)) {
                mapping.set(e, 1);
            } else {
                mapping.set(e, mapping.get(e) + 1);
            }
        })
        for (let prop of mapping) {
            arr.push(prop);
        }
        // create Element for output 
        let tableEl = document.createElement("table");
        let trElS = document.createElement("tr");
        let tdKeyElS = document.createElement("th");
        let tdValueElS = document.createElement("th");
        tdKeyElS.appendChild(document.createTextNode("Characters"));
        tdValueElS.appendChild(document.createTextNode("iterators"));
        trElS.appendChild(tdKeyElS);
        trElS.appendChild(tdValueElS);
        tableEl.appendChild(trElS);
        tableEl.setAttribute("border", "2px");
        tableEl.setAttribute("id","customers")
        for (let i = 0; i < arr.length; i++) {
            let trEl = document.createElement("tr");
            let tdKeyEl = document.createElement("td");
            let tdValueEl = document.createElement("td");
            output.innerHTML = "";
            tdKeyEl.appendChild(document.createTextNode(arr[i][0]));
            tdValueEl.appendChild(document.createTextNode(arr[i][1]));
            trEl.appendChild(tdKeyEl);
            trEl.appendChild(tdValueEl);
            tableEl.appendChild(trEl);
            output.appendChild(tableEl);
        };

        combineStr.innerHTML = arr.map(e => {
            return e[0] + e[1];
        }).join("");
    } catch (err) {
        output.innerHTML = "Err: " + err;
        output.style.color = "red";
        combineStr.innerHTML = "Err: " + err;
        combineStr.style.color = "red";
        combineStr.style.fontSize = "16px";
        setTimeout(() => {
            combineStr.style.fontSize = "25px";
            output.style.color = "black";
            output.innerHTML = "";
            combineStr.style.color = "black";
            combineStr.innerHTML = "";
        }, 2000)
    };
};