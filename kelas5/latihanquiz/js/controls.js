// Hide Mouse & Splitscreen Keyboard Controller
window.initKeyboardOnly = function(handlers) {
  // Create mouse warning banner
  let warn = document.getElementById("mouseWarn");
  if (!warn) {
    warn = document.createElement("div");
    warn.id = "mouseWarn";
    warn.className = "mouse-warning";
    warn.textContent = "MOUSE DINONAKTIFKAN! Kiri: WASD + Shift Kiri | Kanan: Panah + Shift Kanan";
    document.body.appendChild(warn);
  }
  let warnTimer = null;
  function blockMouse(e) {
    e.preventDefault();
    e.stopPropagation();
    warn.style.display = "block";
    clearTimeout(warnTimer);
    warnTimer = setTimeout(() => { warn.style.display = "none"; }, 1800);
    return false;
  }

  ["mousedown", "mouseup", "click", "dblclick", "contextmenu", "wheel"].forEach(evt => {
    window.addEventListener(evt, blockMouse, { capture: true, passive: false });
  });

  // Keyboard listener using e.code so Left Shift & Right Shift work independently
  window.addEventListener("keydown", function(e) {
    const code = e.code;
    // Prevent page scrolling with arrows or space
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) {
      e.preventDefault();
    }

    // Player 1 (Left): WASD + ShiftLeft
    if (code === "KeyW" && handlers.p1Up) handlers.p1Up();
    else if (code === "KeyS" && handlers.p1Down) handlers.p1Down();
    else if (code === "KeyA" && handlers.p1Left) handlers.p1Left();
    else if (code === "KeyD" && handlers.p1Right) handlers.p1Right();
    else if (code === "ShiftLeft" && handlers.p1Ok) handlers.p1Ok();

    // Player 2 (Right): Arrow Keys + ShiftRight
    else if (code === "ArrowUp" && handlers.p2Up) handlers.p2Up();
    else if (code === "ArrowDown" && handlers.p2Down) handlers.p2Down();
    else if (code === "ArrowLeft" && handlers.p2Left) handlers.p2Left();
    else if (code === "ArrowRight" && handlers.p2Right) handlers.p2Right();
    else if (code === "ShiftRight" && handlers.p2Ok) handlers.p2Ok();

    // Teacher quick skip shortcut (F9) for testing timers
    else if (code === "F9" && handlers.teacherSkip) handlers.teacherSkip();
  });
};
