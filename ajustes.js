// Lo unico que hay que cambiar al publicar una version nueva.
const ARI = {
  version: "11.4",                                                    // la que se descarga
  desarrollo: "",                                                     // la que se esta haciendo; vacio = no se anuncia
  descarga: "https://github.com/ari-tgada/ari-tgada.github.io/releases/download/v11.4/ARI_11.4.exe",    // vacio = "Disponible muy pronto"
  beta: "11.5",                                                       // version de prueba, con aviso; vacio = no se ofrece
  descargaBeta: "https://github.com/ari-tgada/ari-tgada.github.io/releases/download/v11.5/ARI_11.5.exe",
  // Las que se pueden bajar desde la lista de versiones (las que llevan data-descargable en index.html).
  archivos: "https://github.com/ari-tgada/ari-tgada.github.io/releases/download/v{}/ARI_{}.exe",
  nube: "https://ari.ari-tgada.workers.dev",                          // direccion del servidor (nube/servidor.js); vacio = el chat usa el correo
  correo: "ari.tgada@gmail.com",
};
