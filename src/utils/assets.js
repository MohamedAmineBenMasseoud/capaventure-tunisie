// Construit le chemin d'une image du dossier public/ en tenant compte du base path (local ou GitHub Pages)
export function cheminAsset(chemin) {
  return import.meta.env.BASE_URL + chemin.replace(/^\//, '')
}
