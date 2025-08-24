
let bigPic = document.getElementById("bigPic");

let allSmall = document.querySelectorAll(".small");


allSmall.forEach(function(img) {
  img.onclick = function() {
    bigPic.src = img.src;
  }
});
