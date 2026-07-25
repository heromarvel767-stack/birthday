const surpriseBtn = document.getElementById("surpriseBtn");
const giftSection = document.querySelector(".gift-section");
const messageSection = document.querySelector(".message-section");
const cardsSection = document.querySelector(".cards-section");
const bouquetSection = document.querySelector(".bouquet-section");

const hero = document.querySelector(".hero");

const giftBox = document.getElementById("giftBox");

const typingText = document.getElementById("typingText");

const cards = document.querySelectorAll(".card");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentCard = 0;

const message =
`Happy Birthday to the most wonderful sister in the world ❤️

You are my biggest supporter,
my best friend,
and the reason behind so many happy memories.

May this year bring you endless happiness,
good health,
lots of success,
and all the love you truly deserve.

Thank you for always being there for me.

I hope every dream of yours comes true.

Happy Birthday once again!

Love you forever ❤️`;

surpriseBtn.onclick = () => {

    hero.style.display = "none";

    giftSection.classList.remove("hidden");

    boomEffect();

};

giftBox.onclick = () => {

    giftBox.classList.add("open");

    setTimeout(() => {

        giftSection.classList.add("hidden");

        messageSection.classList.remove("hidden");

        typeLetter();

    },1500);

};

function typeLetter(){

    let i = 0;

    typingText.innerHTML="";

    const interval = setInterval(()=>{

        typingText.innerHTML += message.charAt(i);

        i++;

        if(i>=message.length){

            clearInterval(interval);

            setTimeout(()=>{

                messageSection.classList.add("hidden");

                cardsSection.classList.remove("hidden");

            },2500);

        }

    },40);

}

function showCard(index){

    cards.forEach(card=>card.classList.remove("active"));

    cards[index].classList.add("active");

}

nextBtn.onclick=()=>{

    currentCard++;

    if(currentCard>=cards.length){

        currentCard=0;

    }

    showCard(currentCard);

};

prevBtn.onclick=()=>{

    currentCard--;

    if(currentCard<0){

        currentCard=cards.length-1;

    }

    showCard(currentCard);

};

setTimeout(()=>{

    showCard(0);

},100);

setTimeout(()=>{

    if(!cardsSection.classList.contains("hidden")){

        cardsSection.classList.add("hidden");

        bouquetSection.classList.remove("hidden");

    }

},35000);