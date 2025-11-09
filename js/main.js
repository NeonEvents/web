const eventos = [
    new EventoPresencial("Expo NeonTech", "2025-11-15", "Lima", "Tecnología", "img/exponeon.webp", 120),
    new EventoVirtual("AI Future Summit", "2026-01-10", "Tecnología", "img/aifuture.webp", "https://aifuture.pe"),
    new EventoPresencial("Tech Hack Perú", "2026-02-22", "Arequipa", "Hackathon", "img/hack.webp", 150),
    new EventoPresencial("GastroShow 2025", "2025-12-01", "Cusco", "Gastronomía", "img/gastroshow.webp", 80),
    new EventoPresencial("Sabores del Sur", "2026-03-18", "Tacna", "Cocina", "img/saboresdelsur.webp", 100),
    new EventoVirtual("Recetas con Estilo", "2026-04-02", "Cocina", "img/recetas.webp", "https://recetasneon.com"),
    new EventoPresencial("Maratón Perú", "2025-12-10", "Trujillo", "Deporte", "img/maraton.webp", 200),
    new EventoVirtual("Yoga Online Challenge", "2026-02-05", "Salud", "img/yogaonline.webp", "https://neonyoga.pe"),
    new EventoPresencial("Festival ElectroLuz", "2026-03-10", "Lima", "Música", "img/festivalelectro.webp", 500),
    new EventoVirtual("NeonBeats Online", "2026-03-20", "Música", "img/neonbeats.webp", "https://neonbeats.live"),
    new EventoPresencial("Cine Retro 80s", "2026-04-15", "Lima", "Cine", "img/retro80s.webp", 200),
    new EventoVirtual("Podcast Gamer Live", "2026-05-02", "Entretenimiento", "img/podcastgamer.webp", "https://podgamer.com"),
    new EventoPresencial("Conferencia Educación Digital", "2026-01-18", "Lima", "Educación", "img/educacion.webp", 90),
    new EventoVirtual("Seminario UX Avanzado", "2026-02-28", "Diseño", "img/seminarioux.webp", "https://uxneon.com"),
    new EventoPresencial("Expo Libros & Café", "2026-04-01", "Huancayo", "Cultura", "img/expocafe.webp", 75),
    new EventoVirtual("Charla Motivacional Online", "2026-04-10", "Desarrollo Personal", "img/charlamotivacional.webp", "https://motivaonline.pe"),
    new EventoPresencial("Campeonato NeonFit", "2026-01-25", "Piura", "Fitness", "img/fitness.webp", 120)
];

const contenedorEventos   = document.getElementById("eventosContainer");
const contenedorInscritos = document.getElementById("inscritosContainer");
const buscador            = document.getElementById("buscador");

function renderEventos(lista) {
    contenedorEventos.innerHTML = "";

    lista.forEach((evento, i) => {
        const card = document.createElement("div");
        card.className = "col-md-6 col-lg-4";

        card.innerHTML = `
            <div class="card text-light animate-fade-in">
                <img src="${evento.imagen}" alt="${evento.nombre}">
                <div class="card-body">
                    <h5 class="neon-text">${evento.nombre}</h5>
                    <p>${evento.descripcion()}</p>
                    <button class="btn ${evento.inscrito ? "btn-danger" : "btn-fuchsia"} w-100"
                        onclick="toggleInscripcion(${i})">
                        ${evento.inscrito ? "Cancelar" : "Inscribirse"}
                    </button>
                </div>
            </div>
        `;

        contenedorEventos.appendChild(card);
    });
}

function renderInscritos() {
    contenedorInscritos.innerHTML = "";

    const inscritos = eventos.filter(e => e.inscrito);

    if (inscritos.length === 0) {
        contenedorInscritos.innerHTML = `
            <p class='text-center text-muted'>
                No estás inscrito en ningún evento.
            </p>
        `;
        return;
    }

    inscritos.forEach(e => {
        const card = document.createElement("div");
        card.className = "col-md-6 col-lg-4";

        card.innerHTML = `
            <div class="card text-light animate-fade-in">
                <img src="${e.imagen}" alt="${e.nombre}">
                <div class="card-body">
                    <h5>${e.nombre}</h5>
                    <p>${e.descripcion()}</p>
                </div>
            </div>
        `;

        contenedorInscritos.appendChild(card);
    });
}

function toggleInscripcion(i) {
    const evento = eventos[i];
    evento.inscrito ? evento.cancelar() : evento.inscribirse();
    renderEventos(eventos);
    renderInscritos();
}

buscador.addEventListener("input", e => {
    const texto = e.target.value.toLowerCase();

    const filtrados = eventos.filter(ev =>
        ev.nombre.toLowerCase().includes(texto) ||
        ev.categoria.toLowerCase().includes(texto)
    );

    renderEventos(filtrados);
});

renderEventos(eventos);
