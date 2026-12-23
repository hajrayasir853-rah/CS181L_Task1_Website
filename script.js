// Theme switch
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

// Show or hide the extra study tips
const tipsButton = document.getElementById("tipsButton");
const moreTips = document.getElementById("moreTips");

tipsButton.addEventListener("click", function () {
  moreTips.hidden = !moreTips.hidden;
  tipsButton.textContent = moreTips.hidden ? "Show more tips" : "Hide extra tips";
  tipsButton.setAttribute("aria-expanded", String(!moreTips.hidden));
});

// Study planner
const planResult = document.getElementById("planResult");

document.getElementById("planButton").addEventListener("click", function () {
  const hours = Number(document.getElementById("hours").value);
  const subjects = Number(document.getElementById("subjects").value);

  if (hours <= 0 || hours > 24 || subjects < 1) {
    planResult.textContent = "Enter 1 to 24 hours and at least 1 subject.";
    return;
  }

  const minutes = Math.floor((hours * 60) / subjects);
  planResult.textContent = "Study each subject for " + minutes + " minutes.";
});
