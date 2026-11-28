// Exploration axes, each written to html[data-<axis>] and to the URL.
// The first option of each axis is the default. Once a choice is made, the
// chosen values become the CSS defaults and this file goes.

export const VARIANT_AXES = {
  type: {
    param: "t",
    label: "Titres",
    options: {
      newsreader: "Newsreader",
      fraunces: "Fraunces",
      bricolage: "Bricolage",
      funnel: "Funnel",
      familjen: "Familjen",
    },
  },
  hero: {
    param: "h",
    label: "Accueil",
    options: { papier: "Papier", echelle: "Échelle" },
  },
  palette: {
    param: "c",
    label: "Palette",
    options: {
      papier: "Papier cobalt",
      wes: "Crème rouge",
      cozy: "Crème marine",
      swan: "Ivoire sarcelle",
      diary: "Gris corail",
    },
  },
  photo: {
    param: "ph",
    label: "Photo",
    options: { color: "Couleur", duo: "Bichromie" },
  },
  sections: {
    param: "s",
    label: "Étapes",
    options: { index: "Index", rail: "Rail", chapters: "Chapitres" },
  },
} as const;

export type Axis = keyof typeof VARIANT_AXES;

export const AXES = Object.keys(VARIANT_AXES) as Axis[];

export function defaultValue(axis: Axis): string {
  return Object.keys(VARIANT_AXES[axis].options)[0];
}

// Inline script run before first paint: reads the URL and sets the
// data attributes, so switching variants never flashes.
export const variantScript = `(function(){try{var a=${JSON.stringify(
  Object.fromEntries(
    AXES.map((axis) => [
      axis,
      [VARIANT_AXES[axis].param, Object.keys(VARIANT_AXES[axis].options)],
    ]),
  ),
)};var q=new URLSearchParams(location.search),d=document.documentElement.dataset;for(var k in a){var v=q.get(a[k][0]);d[k]=a[k][1].indexOf(v)>-1?v:a[k][1][0];}}catch(e){}})();`;
