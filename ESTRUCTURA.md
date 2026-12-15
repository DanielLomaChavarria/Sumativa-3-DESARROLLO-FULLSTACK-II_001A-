# Arquitectura de Pandiwi 3D · Sumativa 2

```text
Pandiwi3D-Angular-S6/
├── angular.json, package.json, tsconfig*.json
├── public/img/                 (SVG heredados de Sumativa 1)
└── src/
    ├── index.html              (Bootstrap CDN y elemento app-root)
    ├── main.ts                 (inicio Angular y registro locale es-CL)
    ├── styles.css              (estilos del diseño original)
    └── app/
        ├── app.component.*      (navegación compartida)
        ├── app.routes.ts        (rutas de páginas)
        ├── components/          (tarjeta de producto reutilizable)
        ├── guards/              (control por rol de demostración)
        ├── models/              (interfaces TypeScript)
        ├── pages/               (8 páginas Angular)
        ├── services/            (datos compartidos y persistencia local)
        └── utils/               (validadores y pruebas Jasmine)
```

El proyecto sigue siendo un **FrontEnd local**, no una plataforma real de comercio. Los roles no aportan seguridad de backend.

La Sumativa 1 tenía HTML independientes. La Sumativa 2 contiene **una sola aplicación Angular con rutas y componentes**, no se debe abrir `src/index.html` directamente ni con Python.
