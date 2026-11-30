# ohm. Tienda de tecnología en React

Tienda demo de tecnología hecha con **React + Vite**: catálogo por categorías, ficha de producto, carrito persistente y checkout con validaciones. Empezó como la entrega «Crea tu landing» del curso de React y creció hasta ser un e-commerce completo.

**[Ver demo en vivo →](https://perm17-webdesing.github.io/ecommerce-react/)**

![Inicio de la tienda](docs/captura-inicio.jpg)

> Productos, marcas y precios son ficticios. No se procesa ningún pago.

## Funcionalidades

- **Catálogo con 16 productos en 6 categorías** (celulares, computación, audio, gaming, relojes y accesorios), cargados desde una API simulada con promesas y estado de carga.
- **Ficha de producto** con descripción y tabla de especificaciones.
- **Contador de unidades (`ItemCount`)** que respeta el stock disponible y lo que ya está en el carrito.
- **Carrito con Context API**: suma cantidades, permite editarlas o quitar productos, y se guarda en `localStorage`.
- **Checkout** con validación de nombre, email (con confirmación) y teléfono, elección de entrega y código de pedido.
- **Estados vacíos y 404** para categorías o productos que no existen, productos sin stock y últimas unidades.
- **Responsive y accesible**: navegación por categorías deslizable en móvil, foco visible, enlace para saltar al contenido y respeto de `prefers-reduced-motion`.

| Ficha de producto | Categoría |
| --- | --- |
| ![Ficha de producto](docs/captura-producto.jpg) | ![Categoría Gaming](docs/captura-categoria.jpg) |

![Carrito, checkout y confirmación en móvil](docs/captura-movil.jpg)

## Diseño

Cada producto se dibuja con una **ilustración SVG propia** (`ProductArt`) sobre el color de su categoría; los colores se inspiran en las bandas del código de resistencias. Tipografía única: Bricolage Grotesque (variable, servida con Fontsource).

## Tecnologías

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?logo=reactrouter&logoColor=white)

## Estructura

```
src/
├── components/
│   ├── NavBar.jsx · CartWidget.jsx · Footer.jsx
│   ├── ItemListContainer.jsx · ItemList.jsx · Item.jsx
│   ├── ItemDetailContainer.jsx · ItemDetail.jsx · ItemCount.jsx
│   ├── Cart.jsx · Checkout.jsx · NotFound.jsx
│   ├── Hero.jsx · CategoryGrid.jsx · ProductArt.jsx
├── context/CartContext.jsx   # estado global del carrito
├── data/                     # productos y categorías
├── services/api.js           # API simulada (promesas con demora)
├── utils/format.js           # precios en pesos argentinos
└── css/estilos.css
```

Las rutas usan `HashRouter` (`/#/producto/nova-8`) porque GitHub Pages no reescribe URLs.

## Cómo correrlo en local

Requiere Node.js 18 o superior.

```bash
git clone https://github.com/perm17-webdesing/ecommerce-react.git
cd ecommerce-react
npm install
npm run dev
```

Abre `http://localhost:5173/ecommerce-react/`.

| Comando           | Qué hace                                            |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente      |
| `npm run build`   | Genera la versión de producción en `dist/`          |
| `npm run preview` | Sirve el build de producción en local               |
| `npm run lint`    | Revisa el código con ESLint                         |
| `npm run deploy`  | Compila y publica en GitHub Pages (rama `gh-pages`) |

## Autor

**Pedro Rivero**: [pedrorivero.online](https://pedrorivero.online/) · [LinkedIn](https://www.linkedin.com/in/pedro-rivero-webmaster/)
