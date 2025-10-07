function onOff() {
    const bulb = document.querySelector(".bulbmain");
    bulb.classList.toggle("on");
    const bg = document.querySelector("body");

    if (bulb.style.backgroundColor === "yellow") {
        bulb.style.backgroundColor = "transparent";
        bg.style.backgroundColor = "black"; 
    } else {
        bulb.style.backgroundColor = "yellow";
        bg.style.backgroundColor = "white"; 
                  
    }
}