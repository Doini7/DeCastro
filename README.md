# DeCastro SPORTS

Sitio web de una asociación deportiva (DeCastro SPORTS) con una pequeña tienda
y varias utilidades. Está hecho con **HTML, CSS y JavaScript**

## ¿De qué va el proyecto?

El sitio tiene cuatro secciones:

- **Inicio** (`index.html`): presentación de la asociación, próximos eventos y
  la fecha del día en la cabecera.
- **Catálogo** (`pages/catalogo.html`): mini-tienda con productos, carrito,
  stock, IVA, rebajas y validación de datos.
- **Utilidades** (`pages/funciones.html`): calculadoras de IMC, frecuencia
  cardíaca máxima (FCM), categorías por edad y horario de la asociación.
- **Contacto** (`pages/contacto.html`) y **Aviso legal** (`pages/aviso.html`).

## Estructura del proyecto

```
.
├── index.html            # Página de inicio
├── pages/                # Resto de páginas HTML
│   ├── catalogo.html
│   ├── funciones.html
│   ├── contacto.html
│   └── aviso.html
├── css/
│   └── css.css           # Estilos de todo el sitio
├── js/
│   ├── main.js           # Punto de entrada (raíz de composición)
│   ├── demo.js           # Demostración/ejemplos al arrancar
│   ├── pruebas.js        # Pruebas automáticas del modelo
│   ├── models/           # Capa de MODELO
│   ├── service/          # Construcción del catálogo desde datos "API"
│   ├── views/            # Capa de VISTA
│   ├── controllers/      # Capa de CONTROLADOR
│   └── utils/            # Utilidades compartidas
├── package.json
└── README.md
```

## Las capas


### 1. `utils` — Utilidades

Funciones genéricas y sin dependencias de las demás capas:

- `validations.js`: validaciones y errores de negocio (`ErrorValidacion`).
- `numeros.js`: redondeo, formateo de números.
- `fecha.js`: fecha de la cabecera.
- `dom.js`: atajos para crear/consultar elementos.
- `popup.js`: ventanas emergentes.
- `consola.js`: salida por consola.

### 2. `models` — Modelo

Contiene los datos y **las reglas de negocio**. No sabe nada del HTML.

- `producto.js`: producto con SKU, precio, stock, IVA y reposición.
- `productoRebajado.js`: producto con descuento.
- `carrito.js`: líneas del carrito, agregar/quitar/vaciar y confirmar compra.
- `salud.js`: cálculos de IMC, FCM y categorías por edad.
- `horario.js`: generación de franjas horarias.

El modelo solo depende de `utils`.

### 3. `service` — Servicio

- `catalogo.js`: transforma los datos "de la API" (`models/datos.js`) en
  objetos `Producto`, separando los válidos de los rechazados.

### 4. `views` — Vista

Se encarga **solo de la interfaz**: pinta en el DOM y escucha los eventos

- `vista.js`: pinta catálogo, carrito y mensajes de estado.
- `vistaFunciones.js`, `vistaHorario.js`, `vistaContacto.js`: controlan las
  páginas de utilidades y contacto.

La vista **lee** el modelo, pero **nunca lo modifica**.

### 5. `controllers` — Controlador

Orquesta todo: escucha los eventos de la vista, ejecuta operaciones sobre el
modelo y pide a la vista que se repinte. No toca el DOM ni contiene reglas de
negocio.

- `controlador.js`: gestiona la mini-tienda.

### 6. `main.js` — Punto de entrada

Es el único archivo que conoce **todas** las capas. Crea las piezas, las conecta
(inyección de dependencias) y arranca la aplicación.

## Cómo ejecutarlo

```bash
npx run dev
```

Después abre en el navegador la URL que indique 

## Pruebas

Las pruebas automáticas del modelo usan `node:test` (Node 18 o superior):

```bash
npm test
```
