let menubut = document.getElementById("menu");
let side = document.querySelector(".side");
let clear = document.querySelector("#clear");
let tasks = document.querySelector(".tasks");
let check = 0;
menubut.addEventListener("click", () => {
  if (check == 0) {
    side.style.cssText = "transform: translateX(0px);";
    check = 1;
  }
});
clear.addEventListener("click", () => {
  if (check == 1) {
    side.style.cssText = "transform: translateX(-500px);";
    check = 0;
  }
});
function main() {
  let newdiv = "";
  let object = JSON.parse(localStorage.getItem("Todo"));
  if (object) {
    object.forEach((item) => {
      if (item.status == "completed") {
        newdiv += `<div class="item">
              <div class="index" style="background-color:rgb(62, 247, 6); color:white;">${item.index}</div>
              <div class="work" style="background-color:rgb(62, 247, 6); color:white;">${item.task}</div>
              <div class="date" style="background-color:rgb(62, 247, 6); color:white;">${item.date}</div>
            </div>`;
      } else if (item.status == "pending") {
        newdiv += `<div class="item">
            <div class="index" style="background-color:rgb(247, 218, 55); color:white;">${item.index}</div>
            <div class="work" style="background-color:rgb(247, 218, 55); color:white;">${item.task}</div>
            <div class="date" style="background-color:rgb(247, 218, 55); color:white;">${item.date}</div>
          </div>`;
      } else {
        newdiv += `<div class="item">
        <div class="index">${item.index}</div>
        <div class="work">${item.task}</div>
        <div class="date">${item.date}</div>
        </div>`;
      }
    });
  } else {
    newdiv = `<div class="item" style="background: repeating-linear-gradient(to left,rgb(78, 165, 232),rgb(252, 58, 194)); color:white; font-size:1.7rem;
    font-weight:600; padding:2rem;">Enter Some Todo...</div>`;
  }
  tasks.innerHTML = newdiv;
}
main();
let home = document.querySelector("#home");
home.addEventListener("click", () => {
  let newtodo = document.querySelector(".newtodo");
  newtodo.classList.add("none");
  let grid = document.querySelector(".grid");
  grid.classList.remove("none");
});
let newtodobut = document.querySelector("#newusertodo");
newtodobut.addEventListener("click", () => {
  let grid = document.querySelector(".grid");
  grid.classList.add("none");
  let newtodo = document.querySelector(".newtodo");
  newtodo.classList.remove("none");
});

let userid = "";
let todo = "";
let userdate = "";
let indexval = 1;
function userchange(value) {
  userid = value;
}
function workchange(value) {
  todo = value;
}
function datechange(value) {
  userdate = value;
}

let submit = document.querySelector("#submit");
submit.addEventListener("click", newtodo);
function newtodo() {
  document.getElementById("user").value = "";
  document.getElementById("work1").value = "";
  document.getElementById("date").value = "";
  if (userid && todo && userdate) {
    let my = {
      index: `${indexval++}`,
      task: `${todo}`,
      date: `${userdate}`,
      status: "unvisited",
    };
    Todo.push(my);
    localStorage.setItem("Todo", JSON.stringify(Todo));
    let noti = document.querySelector(".notifi");
    noti.style.cssText =
      "visibility:visible; animation-name: slide; animation-duration: 0.5s; animation-timing-function: linear; animation-fill-mode: forwards;";
    setTimeout(() => {
      let noti = document.querySelector(".notifi");
      noti.style.cssText = "visibility:hidden;";
    }, 2000);
  }
  main();
}
function search(value) {
  if (value == "") {
    main();
    return 0;
  }
  let newdiv = "";
  let object = JSON.parse(localStorage.getItem("Todo"));
  object.forEach((item) => {
    let fast = "";
    let new2 = "";
    for (i of item.task) {
      new2 += i;
      if (value == new2) {
        fast = `<div class="item">
                <div class="index">${item.index}</div>
                <div class="work">${item.task}</div>
                <div class="date">${item.date}</div>
              </div>`;
      }
    }
    newdiv += fast;
  });
  tasks.innerHTML = newdiv;
}
