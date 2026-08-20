# Giovanni Rojas — Portfolio Landing Page

Sitio web personal y portafolio de presentación para **Giovanni Rojas**, estudiante de décimo ciclo de Ingeniería Informática en la Pontificia Universidad Católica del Perú (PUCP).

Construido siguiendo una metodología **Spec-Driven Development (SDD)** con una estética visual **3D isométrica, geométrica y tipo bloques de construcción (toy-like tech)**.

---

## 🎨 Identidad Visual & Paleta

- **Fondo:** `#F5F4F2`
- **Azul Primario:** `#1E5FC4`
- **Rojo Primario:** `#E23B2E`
- **Naranja Primario:** `#F2941E`
- **Amarillo Primario:** `#F5B92E`

---

## 🛠️ Stack Tecnológico

- **HTML5:** Estructura semántica accesible (`header`, `nav`, `main`, `section`, `footer`).
- **CSS3:** Variables CSS (`:root`), Flexbox, CSS Grid, tipografía 3D con extrusión y sombras múltiples, adaptaciones responsivas con `clamp()`, micro-animaciones y soporte para `@media (prefers-reduced-motion: reduce)`.
- **JavaScript ES6+:** 100% Vanilla JS modular, sin librerías externas ni frameworks.

---

## 📁 Estructura del Proyecto

```
/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── styles.css
│   ├── components.css
│   └── responsive.css
├── js/
│   └── main.js
├── assets/
│   ├── icons/
│   │   ├── university.svg
│   │   ├── code.svg
│   │   ├── cycle.svg
│   │   ├── mail.svg
│   │   ├── phone.svg
│   │   ├── linkedin.svg
│   │   ├── arrow-up-right.svg
│   │   ├── copy.svg
│   │   └── check.svg
│   └── shapes/
│       └── isometric-scene.svg
└── README.md
```

---

## 🚀 Cómo Ejecutar

No requiere paso de compilación (`build`) ni instalación de dependencias (`npm install`).

1. Abre directamente el archivo `index.html` en cualquier navegador web moderno (Chrome, Edge, Firefox, Safari).
2. O inicia un servidor estático ligero local:
   ```bash
   # Con Python 3
   python -m http.server 8080

   # O con Node.js
   npx serve .
   ```
