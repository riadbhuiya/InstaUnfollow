// const instaunfollow = require("../content_scripts/instaUnfollow.js")

// instaunfollow.alert()

count = document.getElementById("count");
randButton = document.getElementById("rando");

// get random number
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}   

randButton.addEventListener("click", () => {
    count.value = getRandomInt(130, 180);
    console.log(count)
})

