const formCube = document.getElementById('formCube');
const filmyTitle = document.getElementById('filmy-title');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');

let isSignupMode = false;

// 1. DYNAMIC LETTER EXTRACTION FOR FLY-IN EFFECT
const titleText = filmyTitle.innerText;
filmyTitle.innerHTML = '';
titleText.split('').forEach((letter, index) => {
    const span = document.createElement('span');
    span.innerHTML = letter === ' ' ? '&nbsp;' : letter;
    // Staggered incremental delays for sequential letter animation flow
    span.style.animationDelay = `${index * 0.05}s`;
    filmyTitle.appendChild(span);
});

// 2. INTERACTIVE ROTATION
function rotateToSignup() {
    formCube.style.transform = "rotateY(180deg)";
    isSignupMode = true;
}

function rotateToLogin() {
    formCube.style.transform = "rotateY(0deg)";
    isSignupMode = false;
}

// 3. FUNNY NAKHRE SUBMIT TRIGGER
function triggerNakhre() {
    const currentRot = isSignupMode ? '180deg' : '0deg';
    formCube.style.setProperty('--current-rot', currentRot);
    
    formCube.classList.add('nakhre-active');
    
    setTimeout(() => {
        formCube.classList.remove('nakhre-active');
    }, 600);
}

loginBtn.addEventListener('click', triggerNakhre);
signupBtn.addEventListener('click', triggerNakhre);

// Mouse parallax smooth tilt effect
document.addEventListener('mousemove', (e) => {
    if (formCube.classList.contains('nakhre-active')) return;
    
    let xAxis = (window.innerWidth / 2 - e.pageX) / 35;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 35;
    
    if(!isSignupMode) {
        formCube.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    } else {
        formCube.style.transform = `rotateY(${180 + xAxis}deg) rotateX(${yAxis}deg)`;
    }
});