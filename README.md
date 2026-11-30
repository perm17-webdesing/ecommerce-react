# Ecommerce React

Landing de una tienda online hecha con **React + Vite** y **Bootstrap 5**, como primera entrega («Crea tu landing») del curso de React.

**[Ver demo en vivo →](https://perm17-webdesing.github.io/ecommerce-react/)**

![Captura de escritorio](docs/captura-escritorio.jpg)

<p align="center">
  <img src="docs/captura-movil.png" alt="Captura en móvil" width="300">
</p>

## Qué incluye

- **NavBar** con logo, enlaces de navegación, adaptable a móvil.
- **CartWidget**: botón del carrito con contador de productos.
- **ItemListContainer**: hero que recibe el mensaje de bienvenida por `props`.

> Estado: primera entrega. El catálogo de productos y la lógica del carrito todavía no están implementados.

## Tecnologías

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?logo=bootstrap&logoColor=white)

## Estructura

```
src/
├── components/
│   ├── NavBar.jsx
│   ├── CartWidget.jsx
│   └── ItemListContainer.jsx
├── assets/img/          # logo y fondo del hero
├── css/estilos.css      # estilos propios
├── App.jsx
└── main.jsx
```

## Cómo correrlo en local

Requiere Node.js 18 o superior.

```bash
git clone https://github.com/perm17-webdesing/ecommerce-react.git
cd ecommerce-react
npm install
npm run dev
```

Abre `http://localhost:5173/ecommerce-react/`.

| Comando           | Qué hace                                        |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente  |
| `npm run build`   | Genera la versión de producción en `dist/`      |
| `npm run preview` | Sirve el build de producción en local           |
| `npm run lint`    | Revisa el código con ESLint                     |
| `npm run deploy`  | Compila y publica en GitHub Pages (rama `gh-pages`) |

## Autor

**Pedro Rivero**: [LinkedIn](https://www.linkedin.com/in/pedro-rivero-webmaster/)
