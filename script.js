// =====================================================
// 🎂 BIRTHDAY DATE & TIME
// =====================================================

const targetDate =
    new Date("2026-12-05T23:59:30").getTime();


// =====================================================
// GET ELEMENTS
// =====================================================

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const waitingText = document.getElementById("waiting");
const openBirthdayBtn = document.getElementById("openBirthdayBtn");

const birthdaySong = document.getElementById("birthdaySong");


// =====================================================
// COUNTDOWN TIMER VARIABLE
// =====================================================

let countdownTimer;


// =====================================================
// CHECK BIRTHDAY
// =====================================================

function checkBirthday() {

    const now = new Date().getTime();

    const difference = targetDate - now;


    // ================================================
    // 🎉 BIRTHDAY HAS ARRIVED
    // ================================================

    if (difference <= 0) {

        clearInterval(countdownTimer);

        // Keep Page 1 visible
        page1.classList.add("active");
        page2.classList.remove("active");


        // Hide countdown
        document.querySelector(".countdown").style.display =
            "none";


        // Change waiting message
        waitingText.textContent =
            "It's your special day! 🎉";


        // Show button
        openBirthdayBtn.style.display =
            "inline-flex";


        return;
    }


    // ================================================
    // ⏳ CALCULATE TIME
    // ================================================

    const days =
        Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (difference % (1000 * 60 * 60 * 24))
            / (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (difference % (1000 * 60 * 60))
            / (1000 * 60)
        );

    const seconds =
        Math.floor(
            (difference % (1000 * 60))
            / 1000
        );


    // ================================================
    // SHOW COUNTDOWN
    // ================================================

    daysElement.textContent =
        formatTime(days);

    hoursElement.textContent =
        formatTime(hours);

    minutesElement.textContent =
        formatTime(minutes);

    secondsElement.textContent =
        formatTime(seconds);


    // Hide birthday button before birthday
    openBirthdayBtn.style.display =
        "none";

}


// =====================================================
// FORMAT TIME
// =====================================================

function formatTime(number) {

    return String(number).padStart(2, "0");

}


// =====================================================
// 🎁 OPEN BIRTHDAY WISH
// =====================================================

openBirthdayBtn.addEventListener(
    "click",
    function () {

        // =============================================
        // PAGE CHANGE
        // =============================================

        page1.classList.remove("active");

        page2.classList.add("active");


        // =============================================
        // 🎈 BALLOONS
        // =============================================

        // Balloons will continuously fly upward
        // using CSS animation.


        // =============================================
        // 🎵 PLAY BIRTHDAY SONG
        // =============================================

        birthdaySong.volume = 0.7;

        birthdaySong.currentTime = 0;

        birthdaySong.play()
            .catch(function (error) {

                console.log(
                    "Song could not play:",
                    error
                );

            });

    }
);


// =====================================================
// 🚀 START COUNTDOWN
// =====================================================

checkBirthday();

countdownTimer =
    setInterval(
        checkBirthday,
        1000
    );