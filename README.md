# srn-spaceships

Entrega de la **Prueba Técnica de Desarrollador React Native**. El proyecto incluye:

- **Backend**: API REST en Node.js (Express) que sirve un catálogo estático de naves.
- **Mobile**: App React Native (Expo + TypeScript) que consume la API, permite filtrar por facción y navegar a un detalle.
- **Testing**: Test unitario con Jest + React Native Testing Library.
- **Docker**: `docker-compose.yml` para levantar el backend con un solo comando.

---

## 1) Requisitos

- Docker + Docker Compose
- Node.js 20 LTS recomendado (probado)
- Expo Go (opcional, si usas dispositivo físico) -> De esta manerea es como levante y probé app (video)

---

## 2) Levantar Backend con Docker

Desde la raíz del repo:

```bash
docker-compose up --build
```

La API quedará disponible en:

- http://localhost:4000

Endpoint:

- `GET /spaceships`

---

## 3) Ejecutar la App en Expo

```bash
cd mobile
npm install
npm run start
```

### Conectividad local (IMPORTANTE)

Por defecto la app usa una URL que funciona para:

- **Android Emulator**: `http://10.0.2.2:4000`
- **iOS Simulator**: `http://localhost:4000`

Si estás usando **dispositivo físico**, debes apuntar a la IP LAN de tu PC. Puedes sobreescribir con:

```bash
# Windows PowerShell
$env:EXPO_PUBLIC_API_URL="http://TU_IP_LAN:4000"; npx expo start

# macOS/Linux
EXPO_PUBLIC_API_URL="http://TU_IP_LAN:4000" npx expo start
```

---

## 4) Tests

```bash
cd mobile
npm run test
```

---

## 5) Video demo

- Demo: https://youtube.com/shorts/Vpq-uD_OzMs

## 6) Respuestas técnicas

### 6.1 EAS Build (APK / IPA de producción)

Pasos recomendados:

1. Instalar EAS CLI:
   ```bash
   npm i -g eas-cli
   ```
2. Iniciar sesión:
   ```bash
   eas login
   ```
3. Configurar proyecto (si no existe):
   ```bash
   cd mobile
   eas build:configure
   ```
4. Verificar `eas.json` (este repo incluye un ejemplo con profiles `development`, `preview`, `production`).
5. Build Android (producción):
   ```bash
   eas build -p android --profile production
   ```
6. Build iOS (producción, requiere Apple Developer Program):
   ```bash
   eas build -p ios --profile production
   ```

**Notas clave:**
- Para Android se recomienda generar **AAB** (Google Play) en producción.
- Para iOS, EAS gestiona certificados y provisioning profiles (o puedes usar credenciales existentes).
- La configuración típica en `eas.json` incluye:
  - `buildType` (apk/aab en Android)
  - `distribution` (internal/store)
  - variables de entorno por profile (por ejemplo `EXPO_PUBLIC_API_URL` para apuntar a un backend productivo)

---

### 6.2 Offline First

Estrategia propuesta:

- **SQLite** (con `expo-sqlite`) como almacenamiento persistente local para el catálogo.
- Flujo:
  1. En primer arranque (o cuando haya red), descargar `/spaceships`.
  2. Guardar en SQLite (tabla `spaceships`).
  3. Renderizar siempre desde SQLite.
  4. Sincronización periódica (o manual pull-to-refresh) con invalidación por timestamp/versionado.

¿Por qué SQLite?
- Es estable, ampliamente conocido, fácil de consultar con índices, y suficiente para datasets tipo catálogo.
- Evita límites/latencias de AsyncStorage en volúmenes mayores.
- Permite queries (filtrado/orden) localmente y mantiene performance.

---

### 6.3 Apple Guideline 4.2 (Minimum Functionality)

Si Apple rechazara la app por funcionalidad mínima, propuesta técnica/producto:

- Agregar features que transformen el catálogo en una utilidad real:
  - **Favoritos** persistentes (local DB) y listas personalizadas.
  - **Búsqueda** por nombre y filtros combinados.
  - **Modo offline** (persistencia local + sincronización), claramente comunicado.
  - **Contenido enriquecido**: imágenes, especificaciones técnicas, historial/curiosidades, o recomendaciones.
  - **Acciones**: compartir ficha, exportar, comparar naves.

Desde lo técnico, estas mejoras son pequeñas pero muestran “product value” y un caso de uso más robusto que un simple listado/detalle.

---

## 7) Estructura del repositorio

- `backend/`: API Express + Dockerfile
- `mobile/`: Expo app (TypeScript), navegación, filtro, tests

## 8) Observación 
Si tu iPhone y PC están en la misma red WiFi:

$env:EXPO_PUBLIC_API_URL="http://TU_IP_LAN:4000"
npx expo start --lan --clear
S
“Expo Go requiere Metro corriendo; si detienes el servidor, Expo Go no podrá abrir la app.”
Y, opcional, “Para ejecutarlo sin PC, usar EAS build”.