const starCeiling = document.getElementById("starCeiling");
const starCanvas = document.getElementById("starCanvas");

const starfield = window.StarryHome.createStarfield(starCanvas, starCeiling);

window.addEventListener("beforeunload", () => {
  starfield.destroy();
});
