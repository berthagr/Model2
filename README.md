# Programming Runner Game 🏃‍♂️💻

Un emocionante juego web donde corres como programador, recoges lenguajes de programación y eliminas errores de código saltando sobre ellos.

## 🎮 Características del Juego

### Mecánicas Principales
- **Movimiento automático**: Tu personaje corre automáticamente hacia adelante
- **Salto con ESPACIO**: Presiona la barra espaciadora para saltar
- **Velocidad con FLECHA DERECHA**: Mantén presionada para correr más rápido ⚡
- **Tiempo límite**: 1 minuto para conseguir la máxima puntuación
- **Sistema de puntuación dual**: Puntos dorados y verdes
- **Espaciado de obstáculos**: Los errores aparecen con mayor separación para mejor jugabilidad

### Sistema de Puntuación

#### 🥇 Puntos Dorados (Lenguajes de Programación)
Recoge estos iconos para ganar puntos dorados:
- **JavaScript (JS)**: 10 puntos
- **Python (PY)**: 15 puntos  
- **Java (JAVA)**: 20 puntos
- **C++ (C++)**: 25 puntos

#### 💚 Puntos Verdes (Eliminación de Errores)
Salta sobre los errores para eliminarlos y ganar puntos verdes:
- **ERROR**: 5 puntos
- **BUG**: 8 puntos
- **404**: 6 puntos
- **NULL**: 7 puntos
- **CRASH**: 10 puntos

### ⚠️ Reglas Importantes
- **Saltar sobre errores**: Los elimina y da puntos verdes
- **Tocar errores en el suelo**: Pierdes una vida
- **Vidas**: Empiezas con 3 vidas
- **Objetivo**: Maximizar tu puntuación total en 60 segundos

## 🚀 Cómo Ejecutar

### Opción 1: Servidor Local Simple
```bash
# Navega al directorio del proyecto
cd /ruta/al/proyecto

# Inicia un servidor HTTP local
python3 -m http.server 8000

# Abre tu navegador en:
http://localhost:8000
```

### Opción 2: Live Server (VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Abre el archivo `index.html`
3. Haz clic derecho y selecciona "Open with Live Server"

## 🎯 Controles

| Tecla | Acción |
|-------|---------|
| `ESPACIO` | Saltar |
| `FLECHA DERECHA` | Correr más rápido ⚡ |

## 🏗️ Estructura del Proyecto

```
Programming-Runner/
├── index.html          # Página principal del juego
├── styles.css          # Estilos y diseño
├── game.js            # Lógica del juego
├── README.md          # Este archivo
└── .github/
    └── copilot-instructions.md
```

## 🎨 Características Técnicas

- **HTML5 Canvas**: Para renderizado del juego
- **JavaScript Vanilla**: Sin dependencias externas
- **CSS3**: Diseño responsivo y animaciones
- **60 FPS**: Animaciones fluidas
- **Sistema de partículas**: Efectos visuales al recoger objetos

## 🎪 Consejos para Jugar

1. **Planifica tus saltos**: Los errores pueden dar buenos puntos si los eliminas
2. **Prioriza objetivos**: Los lenguajes de programación más avanzados dan más puntos
3. **Gestiona el tiempo**: Solo tienes 60 segundos
4. **Mantén tus vidas**: No toques errores en el suelo
5. **Usa la velocidad estratégicamente**: Correr rápido con FLECHA DERECHA te ayuda a recoger más objetos, pero hace el juego más desafiante
6. **Espaciado mejorado**: Los errores ahora aparecen más espaciados, dándote más tiempo para reaccionar
7. **Observa el indicador**: Cuando corres rápido aparece "⚡ RÁPIDO" sobre tu personaje

## 🔧 Personalización

Puedes modificar fácilmente:

### Puntuaciones
Edita el array `languages` y `errorTypes` en `game.js`:
```javascript
this.languages = [
    { name: 'JS', color: '#f7df1e', points: 10 },
    // Añade más lenguajes...
];
```

### Tiempo de Juego
Cambia la variable `gameTime` en el constructor:
```javascript
this.gameTime = 60; // segundos
```

### Velocidad del Juego
Modifica `gameSpeed` para cambiar la dificultad inicial:
```javascript
this.gameSpeed = 2; // velocidad inicial
```

## 🐛 Resolución de Problemas

### El juego no carga
- Verifica que todos los archivos estén en el mismo directorio
- Asegúrate de usar un servidor HTTP (no abrir directamente el archivo HTML)
- Revisa la consola del navegador para errores

### Controles no responden
- Asegúrate de hacer clic en el área del juego primero
- Usa solo la barra espaciadora, no otras teclas

## 🤝 Contribuir

¿Quieres mejorar el juego? Ideas para nuevas características:
- Nuevos lenguajes de programación
- Tipos de errores más específicos
- Power-ups especiales
- Múltiples niveles
- Sistema de logros
- Tabla de puntuaciones máximas

## 📝 Licencia

Este proyecto es open source y está disponible bajo la licencia MIT.

---

¡Diviértete programando y corriendo! 🎉