# Tarea 3: Desarrollo de Servicios Web con Node.js

## Datos académicos

| Campo | Detalle |
|---|---|
| **Universidad** | Universidad Autónoma de Chihuahua |
| **Facultad** | Facultad de Ingeniería |
| **Carrera** | [Ingeniería en Computación] |
| **Materia** | [Desarrollo de Aplicaciones Web] |
| **Docente** | [Luis Antonio Ramirez Martinez] |
| **Actividad** | [Tarea 3: Desarrollo de Servicios Web con Node.js] |
| **Alumno** | [Jose Fernando Martinez Pacheco] |
| **Matrícula** | [385795] |
| **Fecha de entrega** | [30/08/2026] |

## Descripción

Aplicación web básica de gestión de tareas (TODO List) desarrollada con Node.js y Express. La aplicación permite administrar tareas almacenadas en memoria y proporciona dos interfaces para acceder a la misma lógica de negocio: una API REST y un servicio SOAP.

Además, el proyecto integra herramientas para registro de eventos, refresco automático durante el desarrollo, análisis estático del código y pruebas unitarias.

## Objetivo

Desarrollar una aplicación web básica utilizando Node.js y NPM, aplicando la administración de dependencias e integrando herramientas de desarrollo, calidad y pruebas, así como servicios REST y SOAP para la comunicación con la aplicación.

## Tecnologías utilizadas

- Node.js
- NPM
- JavaScript
- Express
- SOAP (`soap`)
- Log4js
- Supervisor
- ESLint
- `@eslint/js`
- Jest
- Postman
- Git
- GitHub

## Requisitos previos
Para ejecutar el proyecto se requiere tener instalado:

- Node.js
- NPM
- Git
- Postman para realizar las pruebas de los servicios REST y SOAP

No es necesario utilizar una base de datos, ya que las tareas se almacenan en memoria durante la ejecución de la aplicación.

## Instalación

Clonar el repositorio y acceder a la carpeta del proyecto:

```bash
git clone https://github.com/joseMartinez2006/tarea-3-nodejs.git
cd tarea-3-nodejs
```

Instalar las dependencias del proyecto:

```bash
npm install
```

## Ejecución

Para ejecutar la aplicación normalmente:

```bash
npm start
```

La aplicación se ejecuta en el puerto `3000`.

La API REST se encuentra disponible en:

http://localhost:3000/api/tasks

El servicio SOAP se encuentra disponible en:

http://localhost:3000/soap

También se puede acceder a la ruta principal mediante:

http://localhost:3000/

## Scripts / comandos disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia la aplicación Node.js normalmente. |
| `npm run dev` | Inicia la aplicación utilizando Supervisor para detectar cambios y reiniciar automáticamente el proceso. |
| `npm test` | Ejecuta las pruebas unitarias mediante Jest. |
| `npm run lint` | Ejecuta ESLint para analizar estáticamente el código JavaScript. |

## Funcionalidades / uso

La aplicación permite administrar una colección de tareas almacenadas en memoria.

Cada tarea contiene:

- Identificador.
- Título o descripción.
- Estado de la tarea (`completed`).

### API REST

La API REST proporciona las siguientes operaciones:

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/tasks` | Consulta todas las tareas. |
| `POST` | `/api/tasks` | Crea una nueva tarea. |
| `PUT` | `/api/tasks/:id` | Modifica una tarea existente. |
| `DELETE` | `/api/tasks/:id` | Elimina una tarea existente. |

Para crear una tarea mediante `POST` se puede enviar un cuerpo JSON como:

```json
{
  "title": "Estudiar Node.js"
}
```

Para modificar una tarea mediante `PUT` se puede enviar:

```json
{
  "title": "Estudiar Node.js y SOAP",
  "completed": true
}
```

Las operaciones REST fueron probadas utilizando Postman.

### Servicio SOAP

El proyecto incorpora un servicio SOAP utilizando el paquete `soap`.

Las operaciones disponibles son:

- `GetTasks`
- `AddTask`

El servicio SOAP utiliza el mismo servicio de tareas empleado por la API REST, evitando duplicar la lógica de administración.

Las operaciones SOAP fueron probadas mediante solicitudes XML utilizando Postman.

### Registro de eventos

Se utiliza Log4js para registrar eventos importantes durante la ejecución de la aplicación.

Entre los eventos registrados se encuentran:

- Inicio de la aplicación.
- Creación de tareas.
- Modificación de tareas.
- Eliminación de tareas.
- Errores durante la ejecución.

Los registros se almacenan en la carpeta `logs/`.

### Refresco automático

Durante el desarrollo se utiliza Supervisor para detectar modificaciones en los archivos del proyecto y reiniciar automáticamente la aplicación.

Se puede iniciar mediante:

```bash
npm run dev
```

### Calidad del código

ESLint se utiliza para realizar un análisis estático del código JavaScript.

Para ejecutarlo:

```bash
npm run lint
```

El proyecto debe finalizar el análisis sin errores.

## Pruebas

Las pruebas unitarias se implementaron utilizando Jest y se encuentran en:

```text
tests/tasks.test.js
```

Las pruebas cubren las principales operaciones de la lógica de administración de tareas:

- Crear una tarea.
- Consultar las tareas.
- Modificar una tarea.
- Eliminar una tarea.

Para ejecutar las pruebas:

```bash
npm test
```

## Análisis de calidad de código

El análisis estático se realiza mediante ESLint.

Para ejecutarlo:

```bash
npm run lint
```

El análisis permite detectar problemas relacionados con la calidad y las reglas definidas para el código JavaScript.

## Estructura general del proyecto

tarea-3-nodejs/
|-- src/
|   |-- app.js
|   |-- logger.js
|   |-- routes/
|   |   `-- tasks.js
|   |-- services/
|   |   `-- taskService.js
|   `-- soap/
|       |-- task.wsdl
|       `-- taskSoap.js
|-- tests/
|   `-- tasks.test.js
|-- logs/
|-- .gitignore
|-- eslint.config.js
|-- package.json
|-- package-lock.json
`-- README.md
```

### Descripción de la estructura

- `src/app.js`: configura Express, la API REST, el servicio SOAP y el servidor HTTP.
- `src/services/taskService.js`: contiene la lógica principal para administrar las tareas.
- `src/routes/tasks.js`: define los endpoints de la API REST.
- `src/soap/taskSoap.js`: conecta la lógica de tareas con las operaciones SOAP.
- `src/soap/task.wsdl`: define el contrato del servicio SOAP.
- `src/logger.js`: configura el registro de eventos mediante Log4js.
- `tests/tasks.test.js`: contiene las pruebas unitarias de la lógica de tareas.
- `logs/`: contiene los archivos generados por el sistema de registro.
- `eslint.config.js`: contiene la configuración de ESLint.
- `.gitignore`: especifica los archivos y carpetas que no deben incluirse en Git.
- `package.json`: contiene la información del proyecto, dependencias y scripts de NPM.
- `package-lock.json`: registra las versiones exactas de las dependencias instaladas.

## Dependencias

Las dependencias necesarias para la ejecución de la aplicación se encuentran en `dependencies`:

- Express
- Log4js
- `soap`

Las herramientas utilizadas durante el desarrollo se encuentran en `devDependencies`:

- ESLint
- `@eslint/js`
- Jest
- Supervisor

La carpeta `node_modules/` no forma parte del repositorio y puede reconstruirse mediante:

```bash
npm install
```

## Declaración de uso de IA

OpenAI. (2026). ChatGPT (GPT-5.6 Luna) [Modelo de lenguaje grande], utilizado como herramienta de apoyo para la generación y revisión de código, depuración de errores, configuración de herramientas de desarrollo, elaboración de pruebas unitarias y apoyo en la documentación del proyecto.

## Autor

[Jose Fernando Martinez Pacheco] — [385795]

