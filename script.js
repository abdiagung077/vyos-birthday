const audio = ['backsound.mp3']; //Just change this source to change the song
const audioNames = [audioEnchanted = new Audio(),];
for (let i = 0; i < audio.length; i++) {
    audioNames[i].src = audio[i];
}
function audioPlay(name) { // play audio
    if (name === 'Enchanted') {
        audioNames[0].play();
    }
}
function play() {
    audioPlay('Enchanted');
}

const isMobile = {
    Android: function() {
        return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function() {
        return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function() {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function() {
        return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function() {
        return navigator.userAgent.match(/IEMobile/i);
    },
    any: function() {
        return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
    }
};

if (isMobile.any()) {
    alert('Hii Yoll, make sure you already turn up the volume');
}

let daynight = document.getElementById('daynight');
let sun = document.querySelector('#sun');
let moon = document.querySelector('#moon');
let bg = document.getElementById('bg');
var rotation = 0;
let day = 'day';

sun.addEventListener('click', rotate);
moon.addEventListener('click', rotate);

function rotate() {
    if (text.innerHTML == "Yoll please click the sun, I guarantee you'll be amazed" || scene >= 45) {
        rotation = rotation + 0.5;
        daynight.style.transform = 'rotate(' + rotation + 'turn)';
        document.body.classList.toggle('dark-theme');
    }
    if (rotation % 1 == 0) day = 'day';
    else day = 'night';
}

function stars() {
    let count = 300;
    let scene = document.querySelector('.content');
    let i = 0;
    while (i < count) {
        let star = document.createElement('star');
        let x = Math.floor(Math.random() * window.innerWidth);
        let y = Math.floor(Math.random() * window.innerHeight);
        let duration = Math.random() * 10;
        let size = Math.random() * 1;

        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.width = 1 + size + 'px';
        star.style.height = 1 + size + 'px';
        star.style.animationDuration = 15 + duration + 's';
        star.style.animationDelay = duration + 's';

        scene.appendChild(star);
        i++;
    }
}

function firefliesF() {
    let scene = document.querySelector('#fireflies');
    let count = 300;
    let i = 0;
    while (i < count) {
        let fireflies = document.createElement('fireflies');
        let x = Math.floor(Math.random() * window.innerWidth);
        let y = Math.floor(Math.random() * window.innerHeight);
        let duration = Math.random() * 10;
        let size = Math.random() * 1;

        fireflies.style.left = x + 'px';
        fireflies.style.top = y + 'px';
        fireflies.style.width = 1 + size + 'px';
        fireflies.style.height = 1 + size + 'px';
        fireflies.style.animationDuration = 15 + duration + 's';
        fireflies.style.animationDelay = duration + 's';

        scene.appendChild(fireflies);
        i++;
    }
}

let content = document.getElementById('content');
let text = document.getElementById('text');
let magic = document.getElementById('magic');
let shoots = document.getElementById('shootingStar');
let btn = document.getElementById('btnWrap');
let cover = document.getElementById('cover');
let yes = document.getElementById('yes');
let no = document.getElementById('no');
let scene = -1;
let count = 0;
// let g1 = document.getElementById('g1');
content.addEventListener('click', function() {
    scene++;
    if (scene == 0) {
        cover.style.animation = 'fadeout 1s alternate forwards';
        play();
        console.log('Created by abdi special for piyoww');
    } else if (scene == 1) {
        text.innerHTML = 'look at the tree yoll, its so beautiful right??';
        cover.style.zIndex = '-98';
        play();
    } else if (scene == 2) {
        text.innerHTML = 'colorful... just like u';
        play();
    } else if (scene == 3) {
        text.innerHTML = 'i know this tree is not real, but i just want to show u how beautiful this tree is';
        play();
    } else if (scene == 4) {
        text.innerHTML = 'when i daydreaming, i saw the tree';
        play();
    } else if (scene == 5) {
        text.innerHTML = 'its not 100% same, but i tried to make it as close as possible';
        play();
    } else if (scene == 6) {
        text.innerHTML = 'absctract, but beautiful';
        play();
    } else if (scene == 7) {
        text.innerHTML = 'please take the time to look at the tree';
        play();
    } else if (scene == 8) {
        text.innerHTML = 'did u like it yoll??';
        play();
    } else if (scene == 9) {
        text.innerHTML = 'but this tree will be more beautiful if it is night';
        play();
    } else if (scene == 10) {
        text.innerHTML = 'so wait til night ok';
        play();
    } else if (scene == 11) {
        text.innerHTML = 'just kidding yoll lol, let turn the sun into night, and u will see how beautiful it is';
        play();
    } else if (scene == 12) {
        text.innerHTML = "so i'll give u a magic power to control the time";
        play();
    } else if (scene == 13) {
        text.innerHTML = "Yoll please click the sun, I guarantee you'll be amazed";
        play();
    } else if (scene == 14 && day == 'night') {
        play();
        bg.style.background = '#000';
        let count = 0;
        text.innerHTML = '';
        const actionInterval = setInterval(function() {
            if (count == 3) {
                clearInterval(actionInterval);
                text.innerHTML = 'did u like it yoll??';
            }
            count++;
        }, 500);
    } else if (scene >= 14 && scene <= 43 && day != 'night') {
        scene = 13;
        text.innerHTML = "Yoll please click the sun, I guarantee you'll be amazed";
        play();
    } else if (scene == 15) {
        text.innerHTML = 'this is a glowing tree too';
        text.style.transitionDelay = '0s';
        play();
    } else if (scene == 16) {
        text.innerHTML = 'the tree will shine at night';
        play();
    } else if (scene == 17) {
        text.innerHTML = 'but it seem still common right?';
        play();
    } else if (scene == 18) {
        text.innerHTML = 'the sky is empty just like my heart lol';
        play();
    } else if (scene == 19) {
        text.innerHTML = 'Yoll, do u wanna see a magic?';
        play();
    } else if (scene == 20) {
        text.innerHTML = 'so... let me show you how magical this night would be?';
        play();
    } else if (scene == 21) {
        text.innerHTML = 'u ready?';
        play();
    } else if (scene == 22) {
        play();
        $('.fireworks').fireworks({
            sound: false,
            opacity: 1,
            width: '100%',
            height: '100%',
        });
        count = 3;
        const actionInterval = setInterval(function() {
            text.style.fontSize = '30px';
            if (count > 0) text.innerHTML = count;
            else if (count == 0) {
                text.innerHTML = '';
                text.style.fontSize = '18px';
                scene = 22;
                stars();
            } else if (count == -3) {
                $('.fireworks').remove();
                bg.style.background = 'var(--background-color)';
                bg.style.animation = 'bgcolor 1.5s linear';
                document.body.classList.add('star');
                text.style.top = '20%';
                scene = 22;
            } else if (count == -4) {
                text.style.animation = 'fade 2s linear';
                text.style.fontSize = '30px';
                text.innerHTML = 'Happy Birthday Vyolaa';
                clearInterval(actionInterval);
                scene = 22;
            }
            count--;
            scene = 22;
        }, 1000);
        scene = 22;
    } else if (scene == 23 && count == -5) {
        text.style.fontSize = '18px';
        text.style.top = '23%';
        text.innerHTML = 'for Vyola Carolina, the most gorgeous girl that i ever meet, Happy Birthday Yollll';
        play();
    } else if (scene == 24 && count == -5) {
        text.style.fontSize = '18px';
        text.style.top = '23%';
        text.innerHTML = 'sorry for disturbing u again, but i just dont want miss this moment, so i made this website for u, and i hope u like it';
        play();
    } else if (scene == 25 && count == -5) {
        text.style.fontSize = '18px';
        text.style.top = '23%';
        text.innerHTML = 'as an apologize, i will give u 300 stars';
        // firefliesF();
        // play();
    } else if (scene == 26 && count == -5) {
        text.style.fontSize = '18px';
        text.style.top = '23%';
        text.innerHTML = 'its really 300 stars, u can count it by urself if u dont believe me';
        play();
    } else if (scene == 27 && count == -5) {
        text.style.fontSize = '18px';
        text.style.top = '23%';
        text.innerHTML = 'and for the wish u can make it by urself';
        play();
    } else if (scene == 28 && count == -5) {
        text.style.fontSize = '18px';
        text.style.top = '23%';
        text.innerHTML = 'thats the soothing star';
        shoots.style.display = 'block';
        shoots.innerHTML = '<span></span>';
        shoots.classList = 'shootingStar one';
        play();
    } else if (scene == 29 && count == -5) {
        text.innerHTML = 'is it too fast?';
        shoots.classList = 'shootingStar none';
        play();
    } else if (scene == 30) {
        text.innerHTML = 'dont worry i will give another shooting star, so u can make a wish as many as u want';
        play();
    } else if (scene == 31) {
        text.innerHTML = 'thats it, make a wish quickly yoll';
        shoots.classList = 'shootingStar one';
        play();
    } else if (scene == 32) {
        text.innerHTML = 'what u wish for yoll?? or maybe u didnt even have time?? ';
        btn.style.display = 'flex';
        play();
    } else if (scene == 33) {
        text.innerHTML = 'i told u to make it quickly lol ';
        btn.style.display = 'none';
        play();
    } else if (scene == 34) {
        text.innerHTML = 'did u want another shooting star yoll??';
        yes.innerHTML = 'sure';
        no.innerHTML = 'ofc';
        btn.style.display = 'flex';
        play();
    } else if (scene == 35) {
        text.innerHTML = 'that is unlimited shooting stars especially for u yoll';
        btn.style.display = 'none';
        shoots.classList = 'shootingStar';
        shoots.innerHTML = '<span></span><span></span><span></span><span></span><span></span>';
        play();
    } else if (scene == 36) {
        text.innerHTML = 'so u can make a wish as many as u want';
        play();
    } else if (scene == 37) {
        text.innerHTML = 'and u can see the beautiful shooting stars';
        play();
    } else if (scene == 38) {
        text.innerHTML = 'at least... i wanna say';
        play();
    } else if (scene == 39) {
        text.innerHTML = "Happy Birthday Yoll, im happy for u, and i hope u will be happy forever";
        play();
    } else if (scene == 40) {
        text.innerHTML = "im sorry if this make u feel uncomfortable";
        play();
    } else if (scene == 41) {
        text.innerHTML = "but i just wanna celebrate ur birthday";
        play();
    } else if (scene == 42) {
        text.innerHTML = "hope u like this yoll";
        play();
    } else if (scene == 43) {
        text.innerHTML = "if u like it please unblock my number lol";
        play();
    } else if (scene == 44) {
        text.innerHTML = "i hope u also like the bracelet that i gave u yoll";
        play();
    } else if (scene == 45) {
        text.innerHTML = "i will very  happy if u use it";
        play();
    } else if (scene == 46) {
        text.innerHTML = "u know, i still love u yoll, event though we dont talk or chat for a long time ";
        play();
    } else if (scene == 47) {
        text.innerHTML = "im very happy that i ever meet u yoll ";
        play();
    } else if (scene == 48) {
        text.innerHTML = "u know, akbar told me about the things that u didnt like form me, when i ask about ur friends long time ago";
        play();
    } else if (scene == 49) {
        text.innerHTML = "that was just a small talk so i could chat with u, but seems u were misunderstood about it";
        play();
    } else if (scene == 50) {
        text.innerHTML = "or maybe u have another reason to dislike me, but i just want to say sorry for everything that i ever did to u yoll";
        play();
    } else if (scene == 51) {
        text.innerHTML = "i didnt ask u too like me too, but i hope u give me a chance to prove that im worth for u";
        play();
    } else if (scene == 52) {
        text.innerHTML = "but thats not the point, i just want to say Happy Birthday yoll...";
        play();
    } else if (scene == 53) {
        text.innerHTML = 'last... with these 300 stars,...';
        play();
    } else if (scene == 54) {
        text.innerHTML = 'I wish you...';
        firefliesF();
    } else if (scene == 55) {
        document.body.classList.add('fireflies');
        magic.style.display = 'block';
        magic.style.animation = 'fade 2s linear';
        document.querySelector('#fireflies').style.animation = 'fade 1s alternate forwards';
        text.style.animation = 'fade 1s linear';
        setTimeout(function() {
            text.innerHTML = 'and here are the fireflies';
        }, 5000)
        play();
    } else if (scene >= 56) {
        text.innerHTML = '';
        magic.style.display = 'none';
        play();

    }
});
