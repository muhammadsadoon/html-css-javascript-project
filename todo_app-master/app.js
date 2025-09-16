var inputBox = document.getElementById("inputBox");

function addItems() {
    if (inputBox.value == "") return;
    var olEl = document.getElementsByTagName("ol")[0];
    var liEl = document.createElement("li");

    var span1El = document.createElement("span");
    var span2El = document.createElement("span");

    var deleteBtn1El = document.createElement("button");
    var deleteBtn1Text = document.createTextNode("insert");
    deleteBtn1El.setAttribute("onclick", "updateItem(this.parentNode.parentNode.childNodes[0].childNodes[0])");
    deleteBtn1El.appendChild(deleteBtn1Text);

    var deleteBtn2El = document.createElement("button");
    var deleteBtn2Text = document.createTextNode("delete");
    deleteBtn2El.setAttribute("onclick", "deleteItem(this.parentNode.parentNode)");
    deleteBtn2El.appendChild(deleteBtn2Text);

    span2El.appendChild(deleteBtn1El);
    span2El.appendChild(deleteBtn2El);

    var inputTextEl = document.createElement("input");
    inputTextEl.setAttribute("type", "text");
    inputTextEl.setAttribute("id", "id" + new Date().getTime().toString());
    inputTextEl.setAttribute("value", inputBox.value);
    inputTextEl.setAttribute("readonly", "readonly");

    span1El.appendChild(inputTextEl);

    liEl.appendChild(span1El);
    liEl.appendChild(span2El);

    olEl.appendChild(liEl);
    inputBox.value = "";
    inputBox.focus();
    handleEmpty();
}
var flage = true;
function updateItem(arg) {
    if (arg.attributes[2] == undefined || arg.attributes[3] == undefined) {
        arg.setAttribute("readonly", "readonly");
    } else {
        arg.removeAttribute("readonly");
        arg.focus();
    }
}
function handleEmpty() {
    var check = document.getElementById("list").getElementsByTagName("li").length;
    if (check == 0) {
        document.getElementById("list").style.background = "url('img/bg.jpg') center 20px / 300px no-repeat";
    } else {
        document.getElementById("list").style.background = "transparent";
    }
}
function deleteItem(arg) {
    arg.parentNode.removeChild(arg)
    handleEmpty()
}
handleEmpty();