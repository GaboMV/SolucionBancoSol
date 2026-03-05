# Automatización de Pruebas: MaterialLoginExample

Este proyecto contiene la automatización de pruebas E2E para flujos de Login y Registro de la aplicación **MaterialLoginExample.apk**, utilizando **WebdriverIO**, **Appium**, y **Cucumber** con el patrón **Page Object Model (POM)**.

## Requisitos previos
- Node.js versión 16+
- Appium versión 2.0+ (y el driver `uiautomator2` instalado en Appium)
- Emulador de Android o dispositivo físico conectado por USB con el modo de depuración USB habilitado.
- La aplicación `MaterialLoginExample.apk` ubicada en la carpeta superior (`../`).

## Instalación
1. Clona este repositorio o úsalo en tu máquina local.
2. Abre la terminal en el directorio `automation_project`.
3. Ejecuta el comando para instalar dependencias:
   ```bash
   npm install
   ```

## Configuración Appium (Si no está instalado globalmente)
Asegúrese de tener appium y uiautomator2 instalados.
```bash
npm i -g appium
appium driver install uiautomator2
```

## Ejecución
Asegúrate de tener tu emulador Android abierto (puedes verificarlo con `adb devices`).
WebdriverIO está configurado con `appium:app` apuntando a `../MaterialLoginExample.apk`. Si cambias la APK de lugar, ajusta el archivo `wdio.conf.js`.

Para correr los tests, ejecuta:
```bash
npm run wdio
```
(O directamente `npx wdio run wdio.conf.js`)

## Estructura del proyecto
- `features/`: Archivos Gherkin (`.feature`) para los escenarios de Log-In y Register.
- `features/pageobjects/`: Clases POM organizadas (Page base, LoginPage, RegisterPage).
- `features/step-definitions/`: Archivo con los pasos requeridos asíncronos mapéados a los test de Cucumber.

## Aserciones (Test Requirements)
Se incluyen las aserciones estipuladas como requerimiento en los **Step Definitions**:
- Verificando inicialización validando elementos como `expect(LoginPage.inputUsername).toBeTruthy()` al arrancar.
- Verificando finalización asíncrona de WebdriverIO: `expect(HomePage.welcomeMessage).toBeExisting()`.
