<p align="center"><img src="img/logo.png" alt="Logo de VoltFix" width="360"></p>

<h1 align="center">VoltFix · Taller de patinetes eléctricos</h1>

<p align="center">Web de un solo archivo HTML para un taller de patinetes eléctricos en València, con un patinete 3D que se despieza al hacer scroll.</p>

![Portada de la web](docs/portada.jpg)

## Qué incluye

| Sección | Contenido |
|---|---|
| Pantalla de carga | Un patinete que se dibuja mientras avanza el porcentaje |
| Portada | Nombre a todo el ancho, patinete 3D en líneas, botones de llamada y WhatsApp |
| Despiece | El patinete se separa en piezas, cada una con su etiqueta |
| Rápido | Primer plano del modelo: «lo dejas a las 16:00, a las 18:00 listo» |
| Modelos | Urbano, Plegable, Todoterreno, Gran autonomía y Doble motor |
| Especificaciones | Baterías, motores, ruedas, frenos, electrónica y estructura |
| Servicios | Puesta a punto básica, avanzada y completa |
| El taller | Fotografías del trabajo en el taller |
| Reseñas | Opiniones de ejemplo |
| Preguntas frecuentes | Dudas habituales antes de llevar el patinete |
| Contacto y pie | Teléfono, pasos, mapa, horario y enlaces |

## Funcionalidades

- **Modelo 3D** hecho por código con Three.js. Se puede girar arrastrando.
- **Animación con el scroll:** el modelo y los colores cambian según la sección.
- **Selector de modelos** que actualiza el patinete y su ficha.
- **Traductor** a 37 idiomas mediante el widget de Google Translate.
- **Diseño adaptable** a móvil y escritorio (las etiquetas 3D solo se ven en pantallas anchas).

## Capturas

### Despiece
![Despiece del patinete](docs/despiece.jpg)

### Modelos
![Selector de modelos](docs/modelos.jpg)

### El taller
![Sección del taller](docs/taller.jpg)

### Selector de idiomas
![Pantalla de idiomas](docs/idiomas.jpg)

### Pie de página
![Pie de página](docs/pie.jpg)

## Tecnologías

HTML5, CSS3, JavaScript, [Three.js r128](https://threejs.org/), Google Fonts (Archivo), Google Translate y Google Maps.

## Estructura

```
├── index.html
├── css/estilos.css
├── js/main.js       # carga, modelo 3D y scroll
├── js/idiomas.js    # selector de idiomas
├── img/             # logo y fotos
└── docs/            # capturas de este README
```

## Cómo ejecutarlo

No hay que instalar dependencias, pero sí se necesita internet.

```bash
git clone https://github.com/IvanRequenaPuig/VoltFix.git
cd VoltFix
```

Abre la carpeta en VS Code y lanza `index.html` con la extensión **Live Server**.

## Antes de publicar

El teléfono `600 00 00 00`, la dirección «Calle Ejemplo, 23», las reseñas y las cifras técnicas son de ejemplo. Hay que sustituirlos por los datos reales.

## Créditos

Desarrollado por [IvanRequenaPuig](https://github.com/IvanRequenaPuig). Estructura y estilo inspirados en [bici23.es](https://bici23.es/).
