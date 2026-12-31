function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function showClickTarget(container, x, y) {
  for (let i = 0; i < 3; i += 1) {
    const dot = document.createElement("span");
    dot.className = "target-dot";
    dot.style.left = `${x + (Math.random() * 18 - 9)}px`;
    dot.style.top = `${y + (Math.random() * 18 - 9)}px`;
    container.appendChild(dot);
    window.setTimeout(() => dot.remove(), 900);
  }
}

function createCharacterController(options) {
  const {
    room,
    floorOverlay,
    charactersLayer,
    noteTargets,
  } = options;

  const characters = [...charactersLayer.querySelectorAll(".character")];
  let activeId = "boy";

  function setActive(id) {
    activeId = id;
    characters.forEach((character) => {
      character.classList.toggle("active", character.dataset.character === id);
    });
  }

  function moveCharacter(character, clientX, clientY) {
    const roomRect = room.getBoundingClientRect();
    const minX = roomRect.width * 0.16;
    const maxX = roomRect.width * 0.83;
    const minY = roomRect.height * 0.64;
    const maxY = roomRect.height * 0.91;

    const x = clamp(clientX - roomRect.left, minX, maxX);
    const y = clamp(clientY - roomRect.top, minY, maxY);

    character.classList.add("walking");
    character.style.left = `${(x / roomRect.width) * 100}%`;
    character.style.top = `${(y / roomRect.height) * 100}%`;

    showClickTarget(noteTargets, x - 7, y - 7);

    window.setTimeout(() => {
      character.classList.remove("walking");
    }, 1300);
  }

  characters.forEach((character) => {
    character.addEventListener("click", () => setActive(character.dataset.character));
  });

  floorOverlay.addEventListener("click", (event) => {
    const character = characters.find((item) => item.dataset.character === activeId);
    if (!character) {
      return;
    }

    moveCharacter(character, event.clientX, event.clientY);
  });

  return {
    destroy() {},
  };
}

window.StarryHome = window.StarryHome || {};
window.StarryHome.createCharacterController = createCharacterController;
