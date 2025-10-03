// Gallery
const trabajos = [
    {
        titulo: "Memorabilia",
        categoria: "Fanzine experimental",
        imagen: "img/memorabilia.jpg",
        alt: "Memorabilia"
    },
    {
        titulo: "Visualización de datos",
        categoria: "Museo Histórico Nacional",
        imagen: "img/museo.jpg",
        alt: "Museo"
    },
    {
        titulo: "Feiky",
        categoria: "App especulativa",
        imagen: "img/feikyipad.jpg",
        alt: "Feiky"
    },
    {
        titulo: "Prímula",
        categoria: "Sostén deportivo para mujeres mayores",
        imagen: "img/primula.jpg",
        alt: "Prímula"
    },
    {
        titulo: "Shelf Units",
        categoria: "Mobiliario organizador modular",
        imagen: "img/mueble.jpg",
        alt: "Shelf Units"
    },
    {
        titulo: "Marcianos en apuros",
        categoria: "Juego de mesa",
        imagen: "img/marcianos.jpg",
        alt: "Marcianos"
    },
    {
        titulo: "Dispositivo Experimental <br> de Aprendizaje",
        categoria: "Diseño editorial",
        imagen: "img/kaizen.jpg",
        alt: "DEA"
    },
    {
        titulo: "Mundo Tattoo",
        categoria: "Álbum coleccionable",
        imagen: "img/mundotatu.png",
        alt: "Mundo Tattoo"
    },
    {
        titulo: "Frozzies",
        categoria: "Packaging",
        imagen: "img/frozzies.jpg",
        alt: "Frozzies"
    }
];

const galleryGrid = document.querySelector(".gallery-grid");

trabajos.forEach((trabajo) => {
    const item = document.createElement("div");
    item.classList.add("gallery-item");
    
    item.innerHTML = `
        <img src="${trabajo.imagen}" alt="${trabajo.alt}">
        <div class="gallery-overlay">
            <h3>${trabajo.titulo}</h3>
            <p>${trabajo.categoria}</p>
        </div>
    `;
    
    galleryGrid.appendChild(item);
});
