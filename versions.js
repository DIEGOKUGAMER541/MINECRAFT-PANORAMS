// Lista de versiones del visor de panoramas.
//
// Cada entrada tiene:
//   id    -> nombre EXACTO de la carpeta que tiene los panorama_0.png ... panorama_5.png
//   name  -> texto que se muestra en el botón del panel VERSIONS
//   group -> grupo donde aparece (tiene que existir en GROUPS)
//
// El orden de este arreglo es el orden en que salen los botones dentro de su grupo.
// Las versiones nuevas de un mismo grupo van al final del grupo, así la más
// reciente queda a la derecha igual que ahora.

export const GROUPS = [
  "Beta y Preview",
  "Oficiales",
  "Vibrant Visuals",
  "Fechas especiales",
];

// Id de la versión que se abre cuando entras sin ?v= en la URL.
export const LATEST = "26.50";

export const VERSIONS = [
  { id: "beta", name: "MOVIL", group: "Beta y Preview" },
  { id: "preview", name: "PC", group: "Beta y Preview" },

  { id: "1.2", name: "1.2", group: "Oficiales" },
  { id: "1.8", name: "1.8", group: "Oficiales" },
  { id: "1.11", name: "1.11", group: "Oficiales" },
  { id: "1.12", name: "1.12", group: "Oficiales" },
  { id: "1.14", name: "1.14", group: "Oficiales" },
  { id: "1.16", name: "1.16", group: "Oficiales" },
  { id: "1.17", name: "1.17", group: "Oficiales" },
  { id: "1.18", name: "1.18", group: "Oficiales" },
  { id: "1.19", name: "1.19", group: "Oficiales" },
  { id: "1.20", name: "1.20", group: "Oficiales" },
  { id: "1.21", name: "1.21", group: "Oficiales" },
  { id: "1.21.50", name: "1.21.50", group: "Oficiales" },
  { id: "1.21.70", name: "1.21.70", group: "Oficiales" },
  { id: "1.21.90", name: "1.21.90", group: "Oficiales" },
  { id: "1.21.111", name: "1.21.111", group: "Oficiales" },
  { id: "1.21.130", name: "1.21.130", group: "Oficiales" },
  { id: "26.1", name: "26.1", group: "Oficiales" },
  { id: "26.30", name: "26.30", group: "Oficiales" },
  { id: "26.50 ALT", name: "26.50 Alternativo", group: "Oficiales" },
  { id: "26.50", name: "26.50", group: "Oficiales" },

  { id: "1.21.90 VV", name: "1.21.90", group: "Vibrant Visuals" },
  { id: "1.21.111 VV", name: "1.21.111", group: "Vibrant Visuals" },
  { id: "1.21.130 VV", name: "1.21.130", group: "Vibrant Visuals" },
  { id: "26.1 VV", name: "26.1", group: "Vibrant Visuals" },
  { id: "26.30 VV", name: "26.30", group: "Vibrant Visuals" },
  { id: "26.50 VV", name: "26.50", group: "Vibrant Visuals" },

  { id: "navidad", name: "Navidad", group: "Fechas especiales" },
  { id: "hallowen21", name: "Hallowen 2021", group: "Fechas especiales" },
  { id: "hallowen22", name: "Hallowen 2022", group: "Fechas especiales" },
];
