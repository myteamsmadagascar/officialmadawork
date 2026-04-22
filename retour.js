// retour.js — Bouton Retour flottant universel Madawork/MyTeams

(function () {
  "use strict";

  // ✅ CSS du bouton
  const css = `
    .float-back{
      position:fixed;
      right:16px;
      bottom:16px;
      z-index:99999;
      padding:12px 14px;
      border-radius:999px;
      font-weight:1200;
      font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial;
      background:#0b1220;
      color:#fff;
      border:2px solid rgba(255,255,255,.18);
      box-shadow:0 14px 30px rgba(0,0,0,.25);
      display:flex;
      align-items:center;
      justify-content:center;
      gap:10px;
      text-decoration:none;
      transition:.15s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .float-back:hover{ transform:translateY(-1px); }
    .float-back:active{ transform:scale(.99); }
    @media(max-width:520px){
      .float-back{ right:12px; bottom:12px; }
    }
  `;

  // ✅ Inject CSS
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // ✅ Create button
  const btn = document.createElement("a");
  btn.className = "float-back";
  btn.href = "javascript:void(0)";
  btn.innerHTML = "⬅ Retour";
  btn.setAttribute("aria-label", "Retour");

  btn.addEventListener("click", function (e) {
    e.preventDefault();

    // ✅ si l’utilisateur vient d’une autre page => retour normal
    if (window.history.length > 1) window.history.back();
    // ✅ sinon retour vers accueil
    else window.location.href = "index.html";
  });

  document.body.appendChild(btn);
})();