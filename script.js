/* =========================
ELEMENT
========================= */

const sendMessageBtn =
  document.getElementById(
    "sendMessage"
  );

const messageInput =
  document.getElementById(
    "messageInput"
  );

const musicLink =
  document.getElementById(
    "musicLink"
  );

const chatContainer =
  document.getElementById(
    "chatContainer"
  );

const emojiElements =
  document.querySelectorAll(".emoji");

const floatingEmojiContainer =
  document.getElementById(
    "floatingEmojiContainer"
  );

const moods =
  document.querySelectorAll(".mood");

/* =========================
CURRENT MOOD
========================= */

let currentMood = "lateNight";

/* =========================
EMOJI
========================= */

let selectedEmoji = "🖤";

/* =========================
MOOD CHANGE
========================= */

moods.forEach(mood=>{

  mood.addEventListener("click", ()=>{

    moods.forEach(btn=>{
      btn.classList.remove("active");
    });

    mood.classList.add("active");

    currentMood = mood.dataset.mood;

    updateBackgroundMood();

  });

});

/* =========================
BACKGROUND MOOD
========================= */

function updateBackgroundMood(){

  if(currentMood === "sad"){

    document.body.style.background =
      "linear-gradient(180deg,#090909,#1a1f35)";

  }

  if(currentMood === "happy"){

    document.body.style.background =
      "linear-gradient(180deg,#151515,#35271b)";

  }

  if(currentMood === "romantic"){

    document.body.style.background =
      "linear-gradient(180deg,#120c16,#3b1029)";

  }

  if(currentMood === "mysterious"){

    document.body.style.background =
      "linear-gradient(180deg,#060606,#161616)";

  }

  if(currentMood === "lateNight"){

    document.body.style.background =
      "linear-gradient(180deg,#050510,#0f1727)";

  }

}

/* =========================
EMOJI SELECT
========================= */

emojiElements.forEach(emoji=>{

  emoji.addEventListener("click", ()=>{

    selectedEmoji =
      emoji.innerText;

    spawnFloatingEmoji(
      selectedEmoji
    );

  });

});

/* =========================
SEND MESSAGE
========================= */

sendMessageBtn.addEventListener("click", ()=>{

  const message =
    messageInput.value;

  if(message.trim() === "") return;

  createMessageBubble(
    message,
    selectedEmoji,
    musicLink.value
  );

  typingEffect();

  spawnFloatingEmoji(
    selectedEmoji
  );

  animateHeart();

  messageInput.value = "";

});

/* =========================
CREATE MESSAGE
========================= */

function createMessageBubble(
  message,
  emoji,
  music
){

  const bubble =
    document.createElement("div");

  bubble.className =
    "messageBubble";

  bubble.innerHTML = `

    <h4>
      anonymous sender
    </h4>

    <p>
      ${emoji} ${message}
    </p>

    ${
      music
      ?
      `
      <div
        style="
          margin-top:16px;
          padding:14px;
          border-radius:22px;
          background:rgba(255,255,255,0.05);
        "
      >

        🎵 ${music}

      </div>
      `
      :
      ""
    }

  `;

  chatContainer.prepend(bubble);

}

/* =========================
FLOATING EMOJI
========================= */

function spawnFloatingEmoji(
  emoji
){

  const el =
    document.createElement("div");

  el.className =
    "floatingEmoji";

  el.innerText =
    emoji;

  el.style.left =
    Math.random()
    *
    window.innerWidth
    + "px";

  floatingEmojiContainer
    .appendChild(el);

  setTimeout(()=>{

    el.remove();

  },3000);

}

/* =========================
HEART
========================= */

function animateHeart(){

  const heart =
    document.createElement("div");

  heart.className =
    "floatingEmoji";

  heart.innerText =
    "💖";

  heart.style.left =
    "50%";

  floatingEmojiContainer
    .appendChild(heart);

  setTimeout(()=>{

    heart.remove();

  },3000);

}

/* =========================
TYPING EFFECT
========================= */

function typingEffect(){

  sendMessageBtn.innerText =
    "sending vibe...";

  setTimeout(()=>{

    sendMessageBtn.innerText =
      "send anonymous vibe";

  },1200);

}

/* =========================
START
========================= */

updateBackgroundMood();