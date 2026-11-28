function openHeart() {
   
    const heartPopup = document.getElementById("heartPopup");

    heartPopup.style.display = "flex";

    void heartPopup.offsetWidth;

    heartPopup.classList.remove("closing");
    heartPopup.classList.add("opening");

    createIndividualBursts();

}

const giftCards = Array.from(
    document.querySelectorAll("#extraGifts .miniGiftBox")
);

let currentGiftIndex = 0;
let giftTransitioning = false;

function showGift(index) {
    giftCards.forEach((card, i) => {
        card.classList.remove("active", "giftSlideIn", "giftSlideOut");

        if (i === index) {
            card.classList.add("active", "giftSlideIn");
        }
    });
}

function startPinkTransformation() {

    const giftMessage = document.getElementById("giftMessage");

    giftMessage.classList.add("pinkFlip");

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");
        particle.className = "pinkParticle";
        particle.textContent = ["✨", "⭐", "🌟"][i % 4];

        particle.style.left = Math.random() * 100 + "vw";
        particle.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 4000);

    }

    setTimeout(() => {

        document.body.classList.add("pinkBirthdayTheme");

    }, 1000);
            
}

function advanceGiftSequence() {
    if (giftTransitioning || currentGiftIndex >= giftCards.length) return;

    const currentCard = giftCards[currentGiftIndex];
    if (!currentCard) return;

    giftTransitioning = true;
    currentCard.classList.remove("giftSlideIn");
    currentCard.classList.add("giftSlideOut");

    setTimeout(() => {
        currentCard.classList.remove("active", "giftSlideOut");

        currentGiftIndex++;

        if (currentGiftIndex < giftCards.length) {
            const nextCard = giftCards[currentGiftIndex];
            nextCard.classList.add("active", "giftSlideIn");

            setTimeout(() => {
                nextCard.classList.remove("giftSlideIn");
            }, 700);

        }

        else {

            startPinkTransformation();

        }

        giftTransitioning = false;
    }, 700);

}

function openGift() {

    const heading = document.getElementById("birthdayHeading");
    const giftMessage = document.getElementById("giftMessage");

    document.getElementById("openGiftButton").style.display = "none";

    if (heading) {
        heading.style.display = "none";
    }

    document.getElementById("recipientText").textContent = " For My Girl 🫶";

    currentGiftIndex = 0;
    giftTransitioning = false;
    showGift(0);

    giftMessage.style.height = "0px";
    giftMessage.style.overflow = "hidden";

    giftMessage.classList.remove("hidden");

    void giftMessage.offsetHeight;

    const fullHeight = giftMessage.scrollHeight + 100;

    requestAnimationFrame(() => {
        giftMessage.style.height = fullHeight + "px";
    });

    giftMessage.addEventListener("transitionend", function finish(event) {

        if (event.propertyName !== "height") return;

        giftMessage.style.height = fullHeight + "px";
        giftMessage.style.overflow = "visible";

        giftMessage.removeEventListener("transitionend", finish);

    });

    confetti();
    burst();

}

function openPhoto(event) {

    event.stopPropagation();

    const photoPopup = document.getElementById("photoPopup");

    photoPopup.querySelectorAll(".photoFrame").forEach(function(photo) {

        photo.classList.remove("revealed");

    });

    photoPopup.style.display = "flex";

}

document.querySelectorAll("#photoPopup .photoFrame").forEach(function(photo) {
    photo.addEventListener("click", function(event) {

        event.stopPropagation();
        photo.classList.toggle("revealed");

    });

});

document.getElementById("photoButton").addEventListener("click", function (event) {

    openPhoto(event);

});

function confetti() {

    for (let i = 0; i < 40; i++) {

        const piece = document.createElement("div");

        piece.textContent = "✨";

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-20px";
        piece.style.fontSize = "20px";
        piece.style.zIndex = "2000";
        piece.style.pointerEvents = "none";

        document.body.appendChild(piece);

        piece.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                {
                    transform:
                        "translateY(100vh) rotate(1deg)",
                    opacity: 0
                }
            ],
            {
                duration: 2000 + Math.random() * 1000,
                easing: "linear"
            }
        );

        setTimeout(function () {
            piece.remove();
        }, 2000);
    }
}


function burst() {

    const burst = document.createElement("div");

    burst.textContent = "✨💖✨💖";

    burst.style.position = "fixed";
    burst.style.left = "50%";
    burst.style.top = "50%";
    burst.style.transform = "translate(-50%, -50%) scale(0)";
    burst.style.fontSize = "45px";
    burst.style.zIndex = "2000";
    burst.style.pointerEvents = "none";

    document.body.appendChild(burst);

    burst.animate(
        [
            {
                transform: "translate(-50%, -50%) scale(0)",
                opacity: 0
            },
            {
                transform: "translate(-50%, -50%) scale(1.5)",
                opacity: 1
            },
            {
                transform: "translate(-50%, -50%) scale(2)",
                opacity: 0
            }
        ],
        {
            duration: 1200,
            easing: "ease-out"
        }
    );

    setTimeout(function () {
        burst.remove();
    }, 1300);
}

function createIndividualBursts() {

    const hearts = document.querySelectorAll(".heartShape");

    hearts.forEach(function(heart) {

        // Remove old particles from this heart
        heart.querySelectorAll(".miniBurstParticles").forEach(function(particle) {
            particle.remove();
        });

        for (let i = 0; i < 8; i++) {

            const particle = document.createElement("span");

            particle.className = "miniBurstParticles";
            particle.textContent = "❤️";

            const angle = (360 / 8) * i;
            const distance = 140;

            const x = Math.cos(angle * Math.PI / 180) * distance;
            const y = Math.sin(angle * Math.PI / 180) * distance;

            particle.style.position = "absolute";
            particle.style.left = "50%";
            particle.style.top = "50%";
            particle.style.fontSize = "20px";
            particle.style.pointerEvents = "none";

            heart.appendChild(particle);

            particle.animate(
                [
                    {
                        transform: "translate(-50%, -50%) scale(0)",
                        opacity: 0
                    },
                    {
                        transform: "translate(-50%, -50%) scale(1)",
                        opacity: 1
                    },
                    {
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0)`,
                        opacity: 0
                    }
                ],
                {
                    duration: 2300,
                    delay: i * 60,
                    easing: "ease-out",
                    iterations: Infinity
                }
            );
        }
    });
}

const closePhotoButton = document.getElementById("closePhotoButton");
const photoPopup = document.getElementById("photoPopup");

if (closePhotoButton && photoPopup) {

    closePhotoButton.addEventListener("click", function (event) {

        event.stopPropagation();

        photoPopup.classList.add("closing");

        setTimeout(function () {

            photoPopup.style.display = "none";
            photoPopup.classList.remove("closing");

        }, 500);

    });
    
}


function createBackgroundParticle() {

    const particle = document.createElement("span");

    particle.classList.add("backgroundParticle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";

    particle.style.animationDuration = Math.random() * 4 + 4 + "s";
    particle.style.animationDelay = Math.random() * 6 + "s";

    const size = Math.random() * 5 + 2;
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.opacity = Math.random() * 0.5 + 0.5;
    particle.style.filter = "brightness(1.2)";

    const colors = ["red", "blue", "white", "yellow", "orange"];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];

    particle.style.boxShadow = `0 0 10px ${particle.style.background}`;

    document.getElementById("particleBackground").appendChild(particle);
    
}

console.log("Background particles setup is running! ");

for (let i = 0; i < 50; i++) {

    createBackgroundParticle();

}

document.querySelectorAll(".balloon").forEach(function(balloon) {

    balloon.addEventListener("click", function(event) {

        event.stopPropagation();

        if (balloon.classList.contains("popped")) {
            return;

        }

        const balloonRect = balloon.getBoundingClientRect();

        balloon.classList.add("popped");

        for (let i = 0; i < 12; i++) {

            const particle = document.createElement("span");

            particle.classList.add("popParticle");
            particle.textContent = "★";

            particle.style.position = "fixed";
            particle.style.fontSize = "18px";
            particle.style.color = "white";
            particle.style.zIndex = "2000";

            const particleColors = [

                "#fcd00f"

            ];

            const particleColor = 
                
                particleColors[Math.floor(Math.random() * particleColors.length)];
              
            particle.style.color = particleColor;    

            particle.style.left =
                balloonRect.left + balloonRect.width / 2 + "px";
             
            particle.style.top =
                balloonRect.top + balloonRect.height / 2 + "px";

            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 100;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            particle.animate(
                [
                    {

                        transform: "translate(-50%, -50%) scale(0)",
                        opacity: 0

                    },
                    {

                        transform: "translate(-50%, -50%) scale(1.4)",
                        opacity: 1

                    },
                    {

                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0)`,
                        opacity: 0
                    }
                ],
                {

                    duration: 1000,
                    easing: "ease-out"

                }

            );

            setTimeout(function () {

                particle.remove();

            }, 700);

        }

        const messagePositions = [

            { top: "60%", left: "3%" },
            { top: "60%", left: "80%" },
            { top: "60%", left: "20%" },
            { top: "60%", left: "60%" },
            { top: "60%", left: "40%" }

        ];
      
        const messageBox = document.createElement("div");

        messageBox.classList.add("balloonMessage");

        
        const position = 
            messagePositions[document.querySelectorAll(".balloonMessage").length];

        messageBox.textContent = balloon.dataset.message;

        document.getElementById("balloonPopup").appendChild(messageBox);

        messageBox.style.top = position.top;
        messageBox.style.left = position.left;

        messageBox.textContent = balloon.dataset.message;
    
        setTimeout(function() {

            messageBox.classList.add("show");

            messageBox.style.opacity = "1";
            messageBox.style.transform = "translateY(0) scale(1)";

            setTimeout(function() {

                messageBox.classList.add("floating");

            }, 550);

        },40);

    });

});

document.getElementById("balloonButton").addEventListener("click", function(event) {

    const balloonPopup = document.getElementById("balloonPopup");
    const particleBackground = document.getElementById("particleBackground");

    balloonPopup.style.display = "flex";
    particleBackground.style.display = "none";
    particleBackground.innerHTML = "";

});

document.querySelectorAll(".miniGiftButton").forEach(function(button) {

    button.addEventListener("click", function() {

        const gift = button.parentElement.querySelector(".miniGift")

        gift.classList.remove("popOpen");

        void gift.offsetWidth;

        gift.classList.add("popOpen");

    });

});

function connectCloseButton(buttonId, popupId) {

    const closeButton = document.getElementById(buttonId);
    const popup = document.getElementById(popupId);

    if (closeButton && popup) {

        closeButton.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            popup.style.display = "none";
            advanceGiftSequence();
            popup.classList.remove(

                "opening",
                "rolled",
                "unrolling",
                "unrolled"

            );

        });

    }

}

connectCloseButton("closeHeartButton", "heartPopup");
connectCloseButton("closePhotoButton", "photoPopup");
connectCloseButton("closeLetterButton", "fourthLetter");
connectCloseButton("closeBalloonButton", "balloonPopup");

document.addEventListener("DOMContentLoaded", function () {

    const fourthGiftButton = document.getElementById("fourthGiftButton");
    const fourthLetter = document.getElementById("fourthLetter");
    const letterBackdrop = document.getElementById("letterBackdrop");
    const closeLetterButton = document.getElementById("closeLetterButton");
    const paperReveal = document.getElementById("paperReveal");
    const unrollingLetterButton = document.getElementById("unrollingLetterButton");

    const letterLines = [
        document.getElementById("letterLine1"),
        document.getElementById("letterLine2"),
        document.getElementById("letterLine3"),

    ];

    if (
        !fourthGiftButton ||
        !fourthLetter ||
        !letterBackdrop ||
        !closeLetterButton ||
        !paperReveal ||
        letterLines.some(line => !line)
    ) {
        console.error("Fourth gift: a letter element is missing.");
        return;
    }

    if (unrollingLetterButton) {
        unrollingLetterButton.style.display = "none";
    }

    let typingTimers = [];
    let letterOpen = false;

    function stopTyping() {
        typingTimers.forEach(timer => clearTimeout(timer));
        typingTimers = [];
    }

    function closeLetter() {
        stopTyping();

        letterOpen = false;

        fourthLetter.classList.remove("open");
        paperReveal.classList.remove("visible");
        letterBackdrop.classList.remove("opening");
        closeLetterButton.classList.remove("visible");

        letterLines.forEach(line => {
            line.textContent = "";
        });
    }

    function typeLetter() {
        stopTyping();

        const messages = [
            "Dear Blueberry ...💙",
            "Hieeee!💕 SweetHeart Firstly wishing you a very HAPPY BIRTHDAY !!! ✨. The most awaited & Special day of my life has arrived! On this special day I'll pray for your success and for your wishes to get fulfilled , also you get all the Happiness & Love that you Deserve . You are my most Cutestttt , Beautifull & Caring person 🫂, You've made my life sooo much better and beautifull just like you . You've understood me & loved me in the way I never Imagined that anybody could do . You are the Reason of Smile on my face , Seeing you everytime means Falling in Love again & again with you >3 🫶🎀. You are the Best & only one in my life whom I can never stop Loving 💝. I'll always with you & by your side only...🎀. I'm always the one who celebrates every little win of yours and always be there to console you whenevr you need me.... dear loved one 🌹",
            "~ Your Golden Boy✨"
        ];

        letterLines.forEach((line, index) => {
            line.textContent = "";
        });

        let lineIndex = 0;

        function typeNextLine() {
            if (!letterOpen || lineIndex >= letterLines.length) {
                return;
            }

            const line = letterLines[lineIndex];
            const message = messages[lineIndex];
            let charIndex = 0;

            function typeCharacter() {
                if (!letterOpen) return;

                line.textContent = message.slice(0, charIndex + 1);
                charIndex++;

                if (charIndex < message.length) {
                    typingTimers.push(setTimeout(typeCharacter, 35));
                } else {
                    lineIndex++;
                    typingTimers.push(setTimeout(typeNextLine, 350));
                }
            }

            typeCharacter();
        }

        typingTimers.push(setTimeout(typeNextLine, 1150));
    }

    function openLetter() {
        if (letterOpen) return;

        letterOpen = true;

        letterBackdrop.classList.add("opening");
        fourthLetter.classList.add("open");
        closeLetterButton.classList.add("visible");

        paperReveal.classList.add("visible");
        typeLetter();
    }

    fourthGiftButton.addEventListener("click", function (event) {
        event.stopPropagation();
        openLetter();
    });

    closeLetterButton.addEventListener("click", function (event) {
        event.stopPropagation();
        closeLetter();
    });

    letterBackdrop.addEventListener("click", function () {

        closeLetter();
        advanceGiftSequence();

    });

});

const fifthGiftButton = document.getElementById("fifthGiftButton");
const openDiaryButton = document.getElementById("openDiaryButton");

const diaryBackdrop = document.getElementById("diaryBackdrop");
const diaryPopup = document.getElementById("diaryPopup");
const diaryBook = diaryPopup?.querySelector(".diaryBook");
const closeDiaryButton = document.getElementById("closeDiaryButton");



if (fifthGiftButton && diaryBackdrop && openDiaryButton && diaryPopup) {

    fifthGiftButton.addEventListener("click", function (event) {

        event.stopPropagation();

        diaryBackdrop.classList.remove("diaryVisible");
        diaryBackdrop.style.display = "flex";

        openDiaryButton.hidden = true;

        currentDiaryPage = 0;
        diaryCoverOpened = false;
        updateDiaryArrows();

        diaryPages.forEach(page => {

            page.classList.remove("flipped");

        });

        fifthGiftButton.style.display = "none";

        if (diaryPopup.dropAnimation) {

            diaryPopup.dropAnimation.cancel();

        }

        if (diaryBook) {

            diaryBook.classList.remove("diaryDropping");

            void diaryBook.offsetWidth;

            diaryBook.classList.add("diaryDropping");

        }

        diaryPopup.dropAnimation = diaryPopup.animate(

            [
                
                {

                    transform: "translateY(-110vh) rotate(-4deg)",
                    opacity: 0,
                    offset: 0

                },
                {

                    transform: "translateY(-45vh) rotate(2deg)",
                    opacity: 1,
                    offset: 0.45

                },
                {

                    transform: "translateY(18px) rotate(-1deg) scale(1.04, 0.94)",
                    opacity: 1,
                    offset: 0.78

                },
                {

                    transform: "translateY(-9px) rotate(0deg) scale(1)",
                    opacity: 1,
                    offset: 0.90
                    
                },
                {

                    transform: "translateY(0) rotate(0deg) scale(1)",
                    opacity: 1,
                    offset: 1
                    
                }

            ],
            {

                duration: 1600,
                easing: "cubic-bezier(0.22, 0.75, 0.35, 1)",
                fill: "both"

            }

        );

        diaryPopup.dropAnimation.onfinish = function () {

            if (diaryBackdrop.style.display === "flex") {

                openDiaryButton.hidden = false;
                
            }

            if (diaryBook) {

                diaryBook.classList.remove("diaryDropping");

            }

        };

    });

}

if (openDiaryButton && diaryBackdrop) {

    openDiaryButton.addEventListener("click", function (event) {

        event.stopPropagation();
        
        openDiaryButton.hidden = true;

        diaryBook.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(180px)" }

            ],
            {

                duration: 800,
                easing: "ease-in-out",
                fill: "forwards"

            }

        ).onfinish = function () {

            diaryBackdrop.classList.add("diaryVisible");

        };

        openDiaryButton.hidden = true;

    });

}

if (closeDiaryButton && diaryBackdrop) {

    closeDiaryButton.addEventListener("click", function (event) {

        event.stopPropagation();

        diaryBackdrop.classList.remove("diaryVisible");
        diaryBackdrop.style.display = "none";
        openDiaryButton.hidden = true;
        fifthGiftButton.style.display = "block";
        advanceGiftSequence();

    });

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            diaryBackdrop.classList.contains("diaryVisible")
        ) {

            diaryBackdrop.classList.remove("diaryVisible");
            diaryBackdrop.style.display = "none";

        }

    });

}


const diaryPages = [
    document.querySelector(".diaryPage1"),
    document.querySelector(".diaryPage2"),
    document.querySelector(".diaryPage3"),
    document.querySelector(".diaryPage4"),
    document.querySelector(".diaryPage5"),
    document.querySelector(".diaryPage6"),
].filter(Boolean);

let currentDiaryPage = 0;

let diaryCoverOpened = false;

const diaryNextButton = document.getElementById("diaryNextButton");
const diaryPrevButton = document.getElementById("diaryPrevButton");

const diaryFrontCover = document.querySelector(".diaryFrontCover");

function updateDiaryArrows() {

    if (!diaryNextButton || !diaryPrevButton) return;

    const flipLimit = diaryPages.length;

    diaryNextButton.style.display = 
        diaryCoverOpened && currentDiaryPage < flipLimit ? "block" : "none";

    diaryPrevButton.style.display =
        diaryCoverOpened && currentDiaryPage > 0 ? "block" : "none";

}

if (diaryNextButton) {

    diaryNextButton.addEventListener("click", function(event) {

        event.stopPropagation();

        if (currentDiaryPage >= diaryPages.length) return;

        diaryPages[currentDiaryPage].classList.add("flipped");

        currentDiaryPage++;

        updateDiaryArrows();

    });

}

if (diaryPrevButton) {

    diaryPrevButton.addEventListener("click", function(event) {

        event.stopPropagation();

        if (currentDiaryPage <= 0) return;

        currentDiaryPage--;

        diaryPages[currentDiaryPage].classList.remove("flipped");

        updateDiaryArrows();

    });

}

updateDiaryArrows();

if (diaryFrontCover) {

    diaryFrontCover.addEventListener("click", function() {
        diaryFrontCover.classList.add("open");
    });

    function revealDiaryArrows(event) {

        if (event.target !== diaryFrontCover) return;

        if (event.type === "transitionend" &&
            event.propertyName !== "transform") return;

        diaryCoverOpened = true;
        updateDiaryArrows();

        requestAnimationFrame(() => {
            diaryNextButton?.classList.add("arrowReady");
            diaryPrevButton?.classList.add("arrowReady");
        });
    }

    diaryFrontCover.addEventListener("transitionend", revealDiaryArrows);
    diaryFrontCover.addEventListener("animationend", revealDiaryArrows);
}

