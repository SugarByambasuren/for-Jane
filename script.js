// Edit these to match your girlfriend + you
const CONFIG = {
  fromName: "SugarBoo",
  byName: "SugarBoo"
};

document.getElementById("fromName").textContent = CONFIG.fromName;
document.getElementById("byName").textContent = CONFIG.byName;
document.getElementById("byName2").textContent = CONFIG.byName;
document.getElementById("year").textContent = new Date().getFullYear();

// Letters filter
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
