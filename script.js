const CONFIG = {
  fromName: "SugarBoo",
  byName: "SugarBoo"
};

document.getElementById("fromName").textContent = CONFIG.fromName;
document.getElementById("byName").textContent = CONFIG.byName;
document.getElementById("byNameInline").textContent = CONFIG.byName;
document.getElementById("year").textContent = new Date().getFullYear();

/* Letters filter */
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");

function setActive(btn){
  chips.forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
}

chips.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    setActive(btn);

    cards.forEach(card => {
      const tags = (card.dataset.tags || "").split(" ");
      const show = (filter === "all") || tags.includes(filter);
      card.style.display = show ? "flex" : "none";
    });
  });
});

/* Back to top */
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.style.display = window.scrollY > 500 ? "block" : "none";
});
toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

/* Lightbox for images */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbClose = document.getElementById("lbClose");

document.querySelectorAll(".lightboxable").forEach(img => {
  img.addEventListener("click", () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt || "";
    lightbox.classList.remove("hidden");
  });
});

function closeLB(){
  lightbox.classList.add("hidden");
  lbImg.src = "";
}

lbClose.addEventListener("click", closeLB);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLB();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.classList.contains("hidden")) closeLB();
});
