# Prueba Técnica - Pokédex & Trainer App

Aplicación móvil desarrollada con **Expo** y **React Native** que permite explorar un catálogo de Pokémon y crear perfiles de entrenadores.

## 📋 Requisitos Previos

- **Node.js** (v18 o superior)
- **npm** o **pnpm** (recomendado)
- **Expo CLI** (se instala automáticamente)
- **iOS**: Xcode (para simulador iOS)
- **Android**: Android Studio (para emulador Android)

## 🚀 Instalación

### 1. Clonar o descargar el proyecto

```bash
cd prueba_tecnica
```

### 2. Instalar dependencias

Si usas **pnpm** (recomendado):
```bash
pnpm install
```

O con **npm**:
```bash
npm install
```

## 🎯 Levantar el Proyecto

### Opción 1: Modo desarrollo (Recomendado)
```bash
pnpm start
# o
npm start
```

Se abrirá un menú interactivo donde podrás elegir la plataforma.

### Opción 2: iOS (Simulador)
```bash
pnpm ios
# o
npm run ios
```

### Opción 3: Android (Emulador)
```bash
pnpm android
# o
npm run android
```


## 📱 Características

### Pokédex
- 📚 Explorar catálogo completo de Pokémon
- 📄 Ver detalles detallados de cada Pokémon
- 📡 Datos obtenidos de API externa

### Trainer Wizard
- 👤 Formulario para crear perfil de entrenador
- 📝 Recopilar datos personales

## 🛠️ Stack Tecnológico

- **Framework**: Expo ~57.0.2
- **React**: 19.2.3
- **React Native**: 0.86.0
- **TypeScript**: ~6.0.3
- **Navegación**: React Navigation 7.x
- **Estado Global**: Zustand 5.x
- **Datos**: React Query 5.x + Axios
- **Formularios**: React Hook Form 7.x + Yup
- **UI**: Componentes custom + Expo Vector Icons

## 📂 Estructura del Proyecto

```
src/
├── features/
│   ├── pokedex/           # Módulo Pokédex
│   │   ├── api/           # Llamadas a API
│   │   ├── components/    # Componentes específicos
│   │   ├── hooks/         # Hooks personalizados
│   │   ├── screens/       # Pantallas
│   │   └── types/         # Types de TypeScript
│   └── trainer/           # Módulo Trainer
│       ├── components/    # Componentes específicos
│       ├── hooks/         # Hooks personalizados
│       ├── schemas/       # Esquemas de validación
│       ├── screens/       # Pantallas
│       ├── store/         # Estado con Zustand
│       └── types/         # Types de TypeScript
├── navigation/            # Configuración de navegación
├── providers/             # Context providers
├── shared/                # Código compartido
│   ├── components/        # Componentes reutilizables
│   ├── constants/         # Constantes globales
│   ├── services/          # Servicios (HTTP client, etc)
│   ├── types/             # Types globales
│   └── utils/             # Funciones utilitarias
└── assets/                # Imágenes y recursos
```

## 🔧 Scripts Disponibles

```bash
# Iniciar desarrollo interactivo
pnpm start

# Ejecutar en iOS
pnpm ios

# Ejecutar en Android
pnpm android


## 📡 Variables de Entorno (si es necesario)

Crea un archivo `.env` en la raíz del proyecto:

```env
EXPO_PUBLIC_API_URL="https://pokeapi.co/api/v2"
```
