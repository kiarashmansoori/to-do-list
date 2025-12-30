window.addEventListener("load", show);
let inpt = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let Myarrey;
if (!localStorage.getItem("tudo")) {
  Myarrey = [];
} else {
  Myarrey = get();
}

function save(text) {
  Myarrey.push(text);
  localStorage.setItem("tudo", Myarrey);
}

function get() {
  return localStorage.getItem("tudo").split(",");
}

function show() {
  for (let taskText of get()) {
    let task = creat(taskText);
    task.innerHTML += '<span> <i class="fa-solid fa-trash-can"></i></span>';
    ul.appendChild(task);
  }
}

btn.addEventListener("click", () => {
  if (!(inpt.value == "")) {
    let text = inpt.value;
    let task = creat(text);
    task.innerHTML += '<span> <i class="fa-solid fa-trash-can"></i></span>';
    ul.appendChild(task);
    save(text);
    inpt.value = "";
  }
});
ul.addEventListener("click", (e) => {
  if (e.target.nodeName === "I") {
    let target = e.target.parentElement.parentElement;
    target.style = "display : none";
    Myarrey.splice(Myarrey.indexOf(target.textContent), 1);
    localStorage.setItem("tudo", Myarrey);
  }
  if (e.target.nodeName === "LI") {
    e.target.classList.toggle("done");
  }
});

function creat(text) {
  let li = document.createElement("li");
  li.textContent = text;
  return li;
}

