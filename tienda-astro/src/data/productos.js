// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "perfume",
    categoria: "accesorio",
    precio: 45.0,
    imagen: "/img/magnate.jpg",
    descripcion: "con tonos a maderos",
    destacado: true,
  },
  {
    id: 2,
    nombre: "sombrero",
    categoria: "accesorio",
    precio: 60.5,
    imagen: "/img/sombrero.jpg",
    descripcion: "fabricacion nacinal provincia del azuay",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de diamante",
    categoria: "Joyería",
    precio: 4.500,
    imagen: "/img/aretesd.jpg",
    descripcion: "manofactura por artesanos del ecuador cuenca  ",
    destacado: true,
  },
  {
    id: 4,
    nombre: "colgante",
    categoria: "accesorios",
    precio: 2500.00,
    imagen: "/img/zafiro.jpg",
    descripcion: "safiro encrustado manofactura por artesanos del ecuador cuenca",
    destacado: false,
  },
  {
    id: 5,
    nombre: "reloj",
    categoria: "accesorio",
    precio: 15500.00,
    imagen: "/img/rolex.jpg",
    descripcion: "rolex distribuido por SF importaciones",
    destacado: false,
  },
  {
    id: 6,
    nombre: "botas",
    categoria: "Accesorios",
    precio: 150.0,
    imagen: "/img/botas.jpg",
    descripcion: "botas de cuero ",
    destacado: false,
  },
    {
    id: 7,
    nombre: "chaqueta de cuero hombre",
    categoria: "accesorio",
    precio: 60.00,
    imagen: "/img/casaca.jpg",
    descripcion: "forjado nacional en chordeleg",
    destacado: false,
  },
  {
    id: 8,
    nombre: "vestimenta varios",
    categoria: "accesorios",
    precio: 75.00,
    imagen: "/img/vestimenta.jpg",
    descripcion: "vestimenta en tela jean para hombre y mujer",
    destacado: false,
  },
  {
    id: 9,
    nombre: "chaqueta de cuero para mujer ",
    categoria: "Accesorios",
    precio: 45.00,
    imagen: "/img/chaquetam.jpg",
    descripcion: "diseño nacional durabilidad extrema ",
    destacado: false,
  },
];