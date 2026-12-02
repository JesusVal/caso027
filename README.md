# Caso 027 — Misterios universitarios (`mystery_2`)

Expediente detectivesco interactivo basado en el Sitio A (Google Sites) implementado con el patrón interactivo del Sitio B (`example/`).

## 🗂️ Estructura del proyecto

* **`src/caso.ts`** — Todo el contenido textual e imágenes del Sitio A.
* **`src/pages.tsx`** — Las 4 páginas principales del expediente.
* **`src/ui.tsx`** — Componentes visuales e interactivos: chinchetas, clips, sellos, hilos, tarjetas con giro 3D (`FlipQuestion`) y tablero de relaciones (`PairBoard`).
* **`src/casefile.css`** — Estilos personalizados (texturas de papel, folders, post-its y diseño responsive).

## 🧭 Navegación

Menú de pestañas con rutas por hash:
* `#/inicio`
* `#/agenda`
* `#/evidencias`
* `#/resolucion`

## 🛠️ Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build
```

---

## ©️ Credenciales y Autoría

* **Autor:** Jesus Valadez y Ana Valareia Ponce Soto
* **GitHub:** [JesusVal](https://github.com/JesusVal)
* **Contacto:** kzkz98@outlook.com

---

## ⚖️ Licencia y Términos de Uso

Este proyecto está protegido bajo la licencia **Creative Commons Atribución-NoComercial 4.0 Internacional (CC BY-NC 4.0)**.

### ✅ Permitido:
* **Compartir:** Copiar y redistribuir el material en cualquier medio o formato.
* **Adaptar:** Reutilizar, modificar y construir sobre el proyecto exclusivamente con fines **personales, académicos o educativos**.

### 🚫 Prohibido y Condiciones Obligatorias:
* **Atribución (Mención obligatoria):** Si utilizas o compartes este proyecto (total o parcialmente), debes mencionar al autor original y enlazar a este repositorio.
  * *Formato sugerido:* `"Proyecto basado en 'Caso 027 — Misterios universitarios' por [Tu Nombre] - [Enlace al repositorio]"`
* **Uso No Comercial:** **Queda estrictamente prohibido el uso comercial** de este código, arquitectura, diseño o contenido (venderlo, integrarlo en servicios de pago o monetizarlo directa o indirectamente) sin autorización previa y por escrito del autor.

Para permisos comerciales o consultas, escribe a: **tu-correo@ejemplo.com**.
