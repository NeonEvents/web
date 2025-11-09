class Evento {
    constructor(nombre, fecha, ubicacion, categoria, imagen) {
        this.nombre = nombre;
        this.fecha = fecha;
        this.ubicacion = ubicacion;
        this.categoria = categoria;
        this.imagen = imagen;
        this.inscrito = false;
    }

    descripcion() {
        return `${this.nombre} - ${this.categoria} en ${this.ubicacion}`;
    }

    inscribirse() {
        this.inscrito = true;
    }

    cancelar() {
        this.inscrito = false;
    }
}

class EventoPresencial extends Evento {
    constructor(nombre, fecha, ubicacion, categoria, imagen, capacidad) {
        super(nombre, fecha, ubicacion, categoria, imagen);
        this.capacidad = capacidad;
    }

    descripcion() {
        return `${this.nombre} (${this.categoria}) - Presencial en ${this.ubicacion} | Capacidad: ${this.capacidad} personas`;
    }
}

class EventoVirtual extends Evento {
    constructor(nombre, fecha, categoria, imagen, link) {
        super(nombre, fecha, "Online", categoria, imagen);
        this.link = link;
    }

    descripcion() {
        return `${this.nombre} (${this.categoria}) - Evento virtual: ${this.link}`;
    }
}

window.EventoPresencial = EventoPresencial;
window.EventoVirtual = EventoVirtual;
