function  CursorTail(){
  const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll(".circle");

circles.forEach(function (circle, index) {
  circle.x = 0;
  circle.y = 0;
//   circle.style.backgroundColor = colors[index % colors.length];
});

window.addEventListener("mousemove", function(e){
  coords.x = e.clientX;
  coords.y = e.clientY;
  
});

function animateCircles() {
  
  let x = coords.x;
  let y = coords.y;
  
  circles.forEach(function (circle, index) {
    circle.style.left = x - 14 + "px";
    circle.style.top = y - 14 + "px";
    
    circle.style.scale = (circles.length - index) / circles.length;
    
    circle.x = x;
    circle.y = y;

    const nextCircle = circles[index + 1] || circles[0];
    x += (nextCircle.x - x) * 0.35;
    y += (nextCircle.y - y) * 0.35;
  });
 
  requestAnimationFrame(animateCircles);
}

animateCircles();
    
}
CursorTail();


function piano() {
    const sound = {
        "a": "./sound/Fs5.mp3",
        "w": "sound/C7.mp3",
        "s": "sound/Ab2.mp3",
        "e": "sound/Ab1.mp3",
        "d": "sound/A2.mp3",
        "t": "sound/Ds1.mp3",
        "f": "sound/A3.mp3",
        "y": "sound/A1.mp3",
        "g": "sound/A4.mp3",
        "u": "sound/Fs7.mp3",
        "h": "sound/A5.mp3",
        "o": "sound/C1.mp3",
        "j": "sound/A6.mp3",
        "p": "sound/C3.mp3",
        "k": "sound/A7.mp3",
        "[": "sound/C5.mp3",
        "l": "sound/A0.mp3",
        "]": "sound/C8.mp3",
    };

    const display = document.querySelector(".p-display h1");

    function playKey(key) {
        if(!sound[key]) return;

        display.textContent = key.toUpperCase();
        new Audio(sound[key]).play();

        const el = document.querySelector(`[data-key="${key}"]`);
        if(!el) return;

        el.classList.add("active");
        setTimeout(() => el.classList.remove("active"), 150);
    }

    document.querySelectorAll(".key, .black-key").forEach(el => {
        el.addEventListener("click", () => playKey(el.dataset.key));
    });

    window.addEventListener("keydown", e => {
        playKey(e.key.toLowerCase());
    });
}

piano();
