// Insertar proyectos dinámicamente
const container = document.getElementById("projects-container");

projects.forEach(project => {
  const techBadges = project.tech.map(
    tech => `<span class="badge bg-secondary me-1">${tech}</span>`
  ).join("");

  const card = `
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <img src="${project.image}" class="card-img-top" alt="${project.title}">
        <div class="card-body">
          <h5 class="card-title">${project.title}</h5>
          <p class="card-text">${project.description}</p>
          ${techBadges}
        </div>
        <div class="card-footer">
          <a href="${project.github}" target="_blank" class="btn btn-sm btn-dark">Código</a>
          <a href="${project.demo}" target="_blank" class="btn btn-sm btn-outline-dark">Demo</a>
        </div>
      </div>
    </div>
  `;
  container.innerHTML += card;
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Calculo automatico TimeLine
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".timeline-item");

  // Encontrar fechas mínima y máxima
  let minDate = Infinity, maxDate = -Infinity;
  items.forEach(item => {
    const start = new Date(item.dataset.start);
    const endAttr = item.dataset.end;
    const end = endAttr === "actualidad" ? new Date() : new Date(item.dataset.end);

    if (start < minDate) minDate = start;
    if (end > maxDate) maxDate = end;
  });

  const totalDuration = maxDate - minDate;

  // Calcular proporción de cada experiencia
  items.forEach(item => {
    const start = new Date(item.dataset.start);
    const endAttr = item.dataset.end;
    const end = endAttr === "actualidad" ? new Date() : new Date(item.dataset.end);

    const duration = end - start;
    const percent = (duration / totalDuration) * 100;

    item.querySelector(".timeline-bar").style.width = percent + "%";
  });
});