let horloge = document.getElementsByClassName("timeLocal")[0];
let datte = document.getElementsByClassName("datelocal")[0];
let container = document.querySelector(".container");
let img = document.querySelector("img");
let sun = document.querySelector(".sun");
let btn = document.querySelector("label");
let body = document.body;
function time() {
  let data_heur = new Date().getHours();
  let data_minute = new Date().getMinutes();
  if (data_heur >= 7 && data_heur < 20) {
    container.style.backgroundImage =
      "linear-gradient(to left, #fffacd, #fcd34d, #fbbf24, #f59e0b)";
    img.style.display = "none";
    sun.style.display = "block";
  } else {
    container.style.backgroundImage =
      "linear-gradient(to right, black, darkblue)";
    img.style.display = "block";
    sun.style.display = "none";
  }

  if (data_minute < 10) {
    horloge.innerHTML = `<h1>${data_heur}:0${data_minute}</h1>`;
  } else {
    horloge.innerHTML = `<h1>${data_heur}:${data_minute}</h1>`;
  }
}
setInterval(time, 1000);
function date() {
  let ls = new Date();
  let day = ls.getDay();
  let dey = new Date().getDate();
  let year = ls.getFullYear();
  let month = ls.toLocaleString("en-US", { month: "long" });
  let weekdey = ls.toLocaleString("en-US", { weekday: "long" });
  var sefix;

  switch (dey % 10) {
    case 1: {
      sefix = "st";
      break;
    }
    case 2: {
      sefix = "nd";
      break;
    }
    case 3: {
      sefix = "rd";
      break;
    }
    default: {
      sefix = "th";
      break;
    }
  }
  datte.innerHTML = `${weekdey}${year} ,${month} ${dey}${sefix}`;
}
setInterval(date, 1000);
btn.addEventListener('click', () => {
//   body.style.backgroundColor === "bisque"
//     ? (body.style.backgroundColor = "black")
//     : (body.style.backgroundColor = "bisque");  
if (body.style.backgroundColor === "bisque" || body.style.backgroundColor === "") {
    body.style.backgroundColor = "black";
  } else {
    body.style.backgroundColor = "bisque";
}
});
