# EventiX - Sistema de Gestión de Boletería y Ventas

**Integrante:** Nicolas Cordoba Ramirez

## 📄 Descripción del Dominio
EventiX es un sistema transaccional diseñado para centralizar y automatizar el proceso de comercialización de boletería para eventos masivos. La plataforma gestiona la infraestructura de recintos, la programación de eventos y las boleterías físicas o virtuales asociadas a cada función. Además, permite procesar órdenes de compra en tiempo real vinculando tipos de boletos con sus correspondientes transacciones monetarias. El sistema garantiza la consistencia e integridad de las ventas mediante un control estricto de disponibilidad, autenticación basada en JWT y separación de roles (`CLIENTE` y `ADMIN`).

---

🔗 Enlace de descarga en Google Drive: [https://drive.google.com/drive/u/2/folders/136rBDuzHf2VGWu_R15OyBzd5P59l610i]

Para ejecutar el proyecto descargado: Extrae el archivo .zip.

---

## 🏗️ Arquitectura y Servicios

El ecosistema se ejecuta de forma contenida mediante **Docker Compose**, separando responsabilidades en capas bien definidas:

| Servicio / Componente | Puerto | Descripción |
| :--- | :--- | :--- |

| **API Gateway + Frontend** | `4000` | Punto único de entrada HTTP/WebSocket. Sirve las vistas web (`cliente.html`, `admin.html`), gestiona la comunicación en tiempo real con **Socket.IO** y enruta peticiones hacia el servicio Core. |

| **Servicio Core** | Interno | Lógica de negocio principal, autenticación y generación/validación de JWT, validación de boleterías/tipos de boleto, cálculo transaccional de ventas y persistencia con **Prisma ORM**. |

| **Notificaciones** | Interno | Microservicio encargado de procesar y notificar eventos asociados a las transacciones de venta. |

| **Base de Datos (PostgreSQL)** | `5432` | Almacenamiento relacional persistente para usuarios, eventos, boleterías, tipos de boleto, ventas y pagos. |

| **Adminer** | `8080` | Interfaz web ligera para inspección y auditoría de la base de datos PostgreSQL. |

---

## 📌 Artefactos y Diagramas del Proyecto
Los diagramas del modelado arquitectónico se encuentran organizados dentro de la carpeta `/docs`:

### 1. Diagrama de Arquitectura
![Diagrama de Arquitectura](./docs/Punto%203%20(Diagrama%20de%20Arquitectura).jpeg)

### 2. Modelo Relacional
![Modelo Relacional](./docs/Punto%204%20(Modelo%20Relacional).jpeg)

### 3. Diagrama de Secuencia
![Diagrama de Secuencia](./docs/Punto%205%20(Diagrama%20de%20Secuencia).jpeg)

### 4. Diagrama BPMN
![Diagrama BPMN](./docs/Punto%206%20(Diagrama%20BPMN).jpeg)

---

## 🎟️ Catálogo Base del Dominio (Seed)

Al inicializar la base de datos se cargan las credenciales de prueba y los catálogos activos del sistema:

### Usuarios y Roles (RBAC)
* **Cliente (`CLIENTE`):** `cliente@eventix.co` / `Cliente123!` — Habilitado para conectarse al canal en tiempo real y registrar compras de boletos.
* **Administrador (`ADMIN`):** `admin@eventix.co` / `Admin123!` — Habilitado para supervisar eventos en vivo y depurar el historial de pedidos registrados.

### Tipos de Boleto Activos
| ID (`idtipo_boleto`) | Categoría | Precio Unitario |
| :---: | :--- | :---: |

| `1` | General | `$50` |
| `2` | VIP | `$120` |
| `3` | Platino | `$200` |

### Boleterías Habilitadas
* Plataformas habilitadas vinculadas a **`idboleteria: 1`** (`www.ticketmaster.com`, `www.eventbrite.com`, `www.tickethoy.com`, `www.ticketexpress.com`, `www.entradas.com`).

---

## 🚀 Guía de Ejecución desde Cero (Docker Compose)

### Requisitos previos
* **Docker** y **Docker Compose** instalados y en ejecución.
* **Git** y un cliente HTTP como **Postman** (opcional, para pruebas de API).

### Paso 1: Clonar el repositorio y configurar entorno
```bash
git clone <[https://github.com/Nicolas8112/eventix-backend.git](https://github.com/Nicolas8112/eventix-backend.git)>
cd eventix
