# Ecommerce Frontend - Boutique

Frontend profesional para ecommerce de ropa construido con React + Vite, TypeScript y Tailwind CSS.

## 🎨 Características

- ✨ Diseño moderno con colores pasteles
- 🛒 Carrito de compras funcional
- 🔐 Sistema de autenticación (Login/Register)
- 👤 Gestión de usuarios
- 📱 Totalmente responsive
- 🎯 Filtros por categoría
- ❤️ Sistema de favoritos
- 🔍 Búsqueda de productos
- 📦 Gestión de tallas
- 🎭 Animaciones suaves

## 🚀 Instalación

\`\`\`bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
\`\`\`

## 🔌 Conexión con Backend

### Configurar URLs del Backend

Actualiza las URLs en los siguientes archivos:

**1. Autenticación** (`src/context/AuthContext.tsx`):
\`\`\`typescript
// Login
const response = await fetch("http://localhost:3000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password })
})

// Register
const response = await fetch("http://localhost:3000/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, password })
})
\`\`\`

**2. Productos** (`src/components/ProductGrid.tsx`):
\`\`\`typescript
const response = await fetch('http://localhost:3000/api/products')
\`\`\`

### Estructura esperada de la API:

**POST /api/auth/register**
\`\`\`json
// Request
{
  "name": "string",
  "email": "string",
  "password": "string"
}

// Response
{
  "user": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "token": "string"
}
\`\`\`

**POST /api/auth/login**
\`\`\`json
// Request
{
  "email": "string",
  "password": "string"
}

// Response
{
  "user": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "token": "string"
}
\`\`\`

**GET /api/products**
\`\`\`json
[
  {
    "_id": "string",
    "name": "string",
    "price": number,
    "description": "string",
    "image": "string",
    "category": "string",
    "stock": number,
    "sizes": ["S", "M", "L", "XL"]
  }
]
\`\`\`

## 📁 Estructura del Proyecto

\`\`\`
src/
├── components/
│   ├── Header.tsx       # Navegación, usuario y carrito
│   ├── Hero.tsx         # Banner principal
│   ├── ProductGrid.tsx  # Grid de productos
│   ├── ProductCard.tsx  # Tarjeta individual
│   ├── Cart.tsx         # Panel del carrito
│   ├── AuthModal.tsx    # Modal de login/register
│   └── Footer.tsx       # Pie de página
├── context/
│   ├── CartContext.tsx  # Estado global del carrito
│   └── AuthContext.tsx  # Estado global de autenticación
├── types/
│   └── index.ts         # Tipos TypeScript
├── App.tsx              # Componente principal
├── main.tsx             # Punto de entrada
└── index.css            # Estilos globales
\`\`\`

## 🎨 Paleta de Colores Pasteles

- **Primary**: #e8b4b8 (Rosa pastel)
- **Secondary**: #f5e6d3 (Beige claro)
- **Accent**: #d4e4d8 (Verde menta)
- **Background**: #faf9f7 (Crema)

## 🔐 Sistema de Autenticación

El frontend incluye un sistema completo de autenticación:

- **Login**: Modal con formulario de inicio de sesión
- **Register**: Formulario de registro con validación
- **Persistencia**: Los datos del usuario se guardan en localStorage
- **Protección**: El token se envía en las peticiones autenticadas
- **Logout**: Cierre de sesión con limpieza de datos

### Uso del token en peticiones autenticadas:

\`\`\`typescript
const { user } = useAuth()

const response = await fetch('http://localhost:3000/api/protected-route', {
  headers: {
    'Authorization': `Bearer ${user?.token}`
  }
})
\`\`\`

## 📝 Notas Importantes

- **CORS**: Configura CORS en tu backend para permitir peticiones desde `http://localhost:5173`
- **Datos de ejemplo**: El proyecto incluye productos de ejemplo para desarrollo
- **Imágenes**: Las imágenes usan placeholders, reemplázalas con URLs reales de tu backend
- **Token**: El token JWT se guarda en localStorage y se envía en el header Authorization
- **Validación**: Los formularios incluyen validación básica (email válido, contraseña mínimo 6 caracteres)

## 🛠️ Tecnologías

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide Icons
- Context API para estado global
