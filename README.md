# A.R.I. — Artificial Robot Intelligence

A.R.I. sigue tu brazo con una cámara web y lo reproduce en un brazo digital. Es un proyecto personal en desarrollo: el objetivo es un brazo robótico que imite al humano.

**[Ver la página de A.R.I.](https://ari-tgada.github.io/)**

**[Descargar A.R.I. 11.4 para Windows](https://github.com/ari-tgada/ari-tgada.github.io/releases/download/v11.4/ARI_11.4.exe)** (unos 140 MB)

[Descargar la 11.5 beta](https://github.com/ari-tgada/ari-tgada.github.io/releases/download/v11.5/ARI_11.5.exe): versión de prueba, **puede fallar**.

Qué cambió en cada versión, desde la primera: [notas de versiones](https://ari-tgada.github.io/#notas).

## Qué necesitas

- Windows de 64 bits (probada en Windows 11)
- Una cámara web y buena luz

## Cómo abrirla

1. Guarda el archivo en una carpeta normal. Tus ajustes y grabaciones se guardan a su lado.
2. Ábrelo. Tarda unos segundos en aparecer.
3. Sigue la calibración guiada.

Windows puede avisar de que no conoce el programa, porque no está firmado. Para comprobar que tu copia es la original, abre PowerShell en su carpeta y ejecuta `Get-FileHash ARI_11.4.exe` (o `ARI_11.5.exe`). Tiene que salir:

```
11.4       9DDEA9B150E0377972AC896F5FF19CA443E2FA1EA8327A58ED31E667FCA95A24
11.5 beta  21484D627578E4996E6B87BBE7A49EC2FE2CF4E75B44A98339F9FF464A8626F7
```

## Privacidad

A.R.I. procesa la imagen en tu computadora y no la envía a nadie. Solo si tú lo aceptas en Ajustes > Compartir, envía los puntos de tus brazos y manos para mejorar la predicción; puedes apagarlo y borrarlo cuando quieras. [Privacidad y términos](https://ari-tgada.github.io/privacidad.html). Solo graba cuando tú lo pides, y las grabaciones se quedan en tu carpeta.

## Condiciones

Gratis para uso personal y sin garantías. No la vendas ni la publiques como tuya. No es un dispositivo médico ni de seguridad. Si eres menor de edad, pide permiso a tu padre, madre o tutor.

Incluye programas de otros autores, con sus propias licencias: [LICENCIAS.txt](LICENCIAS.txt).

Contacto: ari.tgada@gmail.com
