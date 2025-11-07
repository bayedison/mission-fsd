const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

setInterval(() => {
let date = new Date()
let clock = document.getElementById('clock')
clock.innerHTML =
date.getHours()+":"+
date.getMinutes()+":"+
date.getSeconds()
}, 1000);


function tambahTugas() {
  if (inputBox.value === '') {
    alert("kamu tidak menulis apapun!")
  }
  else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span)
  }
  inputBox.value = "";
  saveData();
}

listContainer.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  }
  else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove()
    saveData();
  }
}, false);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data");
}
showTask();

function hapusSemuaTugas() {
const listContainer = document.getElementById('list-container');

if (listContainer) {
  listContainer.innerHTML = '';
} 
}

