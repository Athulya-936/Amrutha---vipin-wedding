/* =====================================
   WELCOME SCREEN
   ===================================== */

const welcome = document.getElementById("welcome");
const invitation = document.getElementById("invitation");
const enterButton = document.getElementById("enterButton");

let invitationOpened = false;

function openInvitation() {

  if (invitationOpened) return;

  invitationOpened = true;

  // Stop creating new petals
  clearInterval(petalInterval);

  welcome.classList.add("fade-out");

  setTimeout(() => {

    welcome.style.display = "none";

    invitation.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 1200);
}


// Open when button is clicked
enterButton.addEventListener("click", openInvitation);



/* =====================================
   FALLING ROSE PETALS
   ===================================== */

const petalsContainer = document.getElementById("petals");

function createPetal() {

  if (invitationOpened) return;

  const petal = document.createElement("span");

  petal.className = "petal";

  petal.style.left = Math.random() * 100 + "%";

  petal.style.animationDuration =
    (5 + Math.random() * 5) + "s";

  petal.style.setProperty(
    "--drift",
    (Math.random() * 180 - 90) + "px"
  );

  petal.style.opacity =
    0.5 + Math.random() * 0.5;

  petal.style.transform =
    `scale(${0.6 + Math.random() * 0.8})`;

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 10500);
}


// Create petals at regular intervals
const petalInterval = setInterval(() => {

  if (invitationOpened) {
    clearInterval(petalInterval);
    return;
  }

  createPetal();

}, 230);


/* =====================================
   WEDDING COUNTDOWN
   ===================================== */

// February 3, 2027 at 9:15 AM
// Indian Standard Time: UTC +05:30

const weddingDate = new Date(
  "2027-02-03T09:15:00+05:30"
).getTime();


function updateCountdown() {

  const now = Date.now();

  const distance = weddingDate - now;

  const daysElement =
    document.getElementById("days");

  const hoursElement =
    document.getElementById("hours");

  const minutesElement =
    document.getElementById("minutes");

  const secondsElement =
    document.getElementById("seconds");

  const messageElement =
    document.getElementById("countdownMessage");


  // Wedding time has arrived
  if (distance <= 0) {

    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    messageElement.textContent =
      "Today is the beginning of forever! ❤️";

    clearInterval(countdownInterval);

    return;
  }


  // Calculate remaining time
  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );


  // Display countdown
  daysElement.textContent =
    String(days).padStart(2, "0");

  hoursElement.textContent =
    String(hours).padStart(2, "0");

  minutesElement.textContent =
    String(minutes).padStart(2, "0");

  secondsElement.textContent =
    String(seconds).padStart(2, "0");

}


updateCountdown();

const countdownInterval = setInterval(
  updateCountdown,
  1000
);


/* =====================================
   MAP BUTTONS
   ===================================== */

// Guruvayur wedding location
const weddingMapLink =
  "https://www.google.com/maps/search/?api=1&query=Guruvayur+Sri+Krishna+Temple%2C+Guruvayur%2C+Kerala";




function setMapButton(buttonId, mapLink) {

  const button = document.getElementById(buttonId);

  if (!button) {
    console.error("Map button not found:", buttonId);
    return;
  }

  button.addEventListener("click", function(event) {
    event.preventDefault();

    if (!mapLink) {
      alert("Location directions will be added soon.");
      return;
    }

    window.open(mapLink, "_blank");
  });
}

setMapButton("weddingMap", weddingMapLink);
