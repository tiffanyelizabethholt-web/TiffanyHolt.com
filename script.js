const cigs = document.querySelectorAll(".cig");
const box = document.getElementById("box");
const sectionView = document.getElementById("section-view");
const sectionContent = document.getElementById("section-content");
const backBtn = document.getElementById("backBtn");

cigs.forEach(cig => {
    cig.addEventListener("click", () => {

        cig.style.background = "linear-gradient(to bottom, #fff 70%, #ff4500 70%)";
        cig.style.boxShadow = "0 0 20px rgba(255,80,0,0.8)";

        const section = cig.getAttribute("data-section");

        setTimeout(() => {
            box.style.display = "none";
            sectionView.style.display = "block";

            if(section === "music") {
                sectionContent.innerHTML = `
                <h1>MUSIC</h1>
                <p>Grunge. Miami nights. Cigarette smoke & distorted synths.</p>
                `;
                sectionView.style.background = "#111";
            }

            if(section === "modeling") {
                sectionContent.innerHTML = `
                <h1>MODELING</h1>
                <p>Glossy. Barbie pink. Editorial doll energy.</p>
                `;
                sectionView.style.background = "#ff69b4";
            }

            if(section === "acting") {
                sectionContent.innerHTML = `
                <h1>ACTING</h1>
                <p>Cinematic. Black & white. Soft spotlight tension.</p>
                `;
                sectionView.style.background = "#222";
            }

            if(section === "press") {
                sectionContent.innerHTML = `
                <h1>PRESS</h1>
                <p>Interviews, features, and cultural impact.</p>
                `;
                sectionView.style.background = "#333";
            }

            if(section === "contact") {
                sectionContent.innerHTML = `
                <h1>CONTACT</h1>
                <p>Booking & collaborations.</p>
                `;
                sectionView.style.background = "#000";
            }

        }, 400);
    });
});

backBtn.addEventListener("click", () => {
    sectionView.style.display = "none";
    box.style.display = "block";
});
document.querySelectorAll('.cigarette').forEach(cig => {
  cig.addEventListener('click', function() {
    this.classList.toggle('active');
  });
});

