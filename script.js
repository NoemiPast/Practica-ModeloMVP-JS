// ====== MODELO ====== //
const Model = {
  amigurumis: [
    {
      id: 1,
      nombre: "Conejito Luna",
      imagen: "https://i.etsystatic.com/36857050/r/il/263179/4371739650/il_fullxfull.4371739650_ed90.jpg",
      descripcion: "Suaves orejitas y una ternura infinita 🐰"
    },
    {
      id: 2,
      nombre: "Osito Miel",
      imagen: "https://i.pinimg.com/474x/30/24/69/302469610a6868abacbc782650c7099d.jpg",
      descripcion: "Un abrazo tejido que nunca se acaba 🧸"
    },
    {
      id: 3,
      nombre: "Pulpo Arcoíris",
      imagen: "https://i.etsystatic.com/15756723/r/il/4581e3/4637315730/il_fullxfull.4637315730_kg52.jpg",
      descripcion: "Colores que alegran cualquier día 🌈"
    }
  ],

  obtenerAmigurumis() {// ====== MODELO ====== //
const Model = {
  amigurumis: [
    {
      id: 1,
      nombre: "Conejito Luna",
      imagen: "https://i.imgur.com/f2uX4Ei.jpg",
      descripcion: "Suaves orejitas y una ternura infinita 🐰"
    },
    {
      id: 2,
      nombre: "Osito Miel",
      imagen: "https://i.imgur.com/NgZB6Qi.jpg",
      descripcion: "Un abrazo tejido que nunca se acaba 🧸"
    },
    {
      id: 3,
      nombre: "Pulpo Arcoíris",
      imagen: "https://i.imgur.com/1lw7S2A.jpg",
      descripcion: "Colores que alegran cualquier día 🌈"
    }
  ],

  obtenerAmigurumis() {
    return this.amigurumis;
  }
};

// ====== VISTA ====== //
const View = {
  lista: document.getElementById("amigurumi-list"),

  mostrarAmigurumis(amigurumis) {
    this.lista.innerHTML = "";
    amigurumis.forEach(ami => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${ami.imagen}" alt="${ami.nombre}">
        <div class="card-info">
          <h2>${ami.nombre}</h2>
          <p>${ami.descripcion}</p>
        </div>
      `;
      this.lista.appendChild(card);
    });
  }
};

// ====== PRESENTADOR ====== //
const Presenter = {
  inicializar() {
    const amigurumis = Model.obtenerAmigurumis();
    View.mostrarAmigurumis(amigurumis);
  }
};

// Inicializar aplicación
document.addEventListener("DOMContentLoaded", () => {
  Presenter.inicializar();
});

    return this.amigurumis;
  }
};

// ====== VISTA ====== //
const View = {
  lista: document.getElementById("amigurumi-list"),

  mostrarAmigurumis(amigurumis) {
    this.lista.innerHTML = "";
    amigurumis.forEach(ami => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${ami.imagen}" alt="${ami.nombre}">
        <div class="card-info">
          <h2>${ami.nombre}</h2>
          <p>${ami.descripcion}</p>
        </div>
      `;
      this.lista.appendChild(card);
    });
  }
};

// ====== PRESENTADOR ====== //
const Presenter = {
  inicializar() {
    const amigurumis = Model.obtenerAmigurumis();
    View.mostrarAmigurumis(amigurumis);
  }
};

// Inicializar aplicación
document.addEventListener("DOMContentLoaded", () => {
  Presenter.inicializar();
});
