# PowerSport

## Descripción
He realizado una página web para un club deportivo ficticio situado en Alcoi, utilizando Angular y Bootstrap 5. El objetivo es mostrar las actividades deportivas, los horarios, el equipo de monitores y la información de contacto del club.

## Tecnologías
- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap 5

## Componentes
El proyecto está estructurado en varios componentes:

- Navbar
- Hero
- Actividades
- TarjetaActividad
- Horarios
- Monitores
- Footer

Las actividades se muestran haciendo uso de un array y la directiva `@for`. Además, se utiliza el paso de datos mediante `@Input()` para mostrar la información de cada actividad en el componente `TarjetaActividad`. También se utiliza `@if` para mostrar contenido de forma condicional.

## Diseño responsive
La web se adapta a móviles, tablets y ordenadores mediante el sistema de rejilla de Bootstrap, utilizando contenedores, filas y columnas con diferentes puntos de ruptura.

Las tarjetas de actividades y monitores muestran una columna en móviles, dos en tablets y tres en ordenadores.

## Funcionalidades
- Barra de navegación fija con el nombre del club y enlaces a las diferentes secciones.
- Menú desplegable de actividades.
- Sección principal con imagen de fondo y botón para descubrir las actividades.
- Tarjetas de actividades generadas dinámicamente.
- Badges para destacar las características de cada actividad.
- Tabla con los horarios semanales del club.
- Sección de monitores con fotografías, nombres y especialidades.
- Footer con ubicación, teléfono y correo electrónico.
- Diseño adaptable a móviles, tablets y ordenadores.

## Instalación
Antes de clonar y ejecutar el proyecto es necesario tener Git y Node.js instalados en el equipo.

Para ejecutar el proyecto hay que realizar estos pasos en una terminal:

```bash
git clone https://github.com/AxelTheFox/bs-a1-alvaromartinez.git
cd bs-a1-alvaromartinez
npm install
npm start
```
Una vez iniciado el servidor, abrir `http://localhost:4200/` en el navegador.