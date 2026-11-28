// Utilitaires simples de sauvegarde locale (localStorage) avec gestion d'erreur

export function sauvegarder(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur))
  } catch {
    // Ignore les erreurs si le stockage est plein ou indisponible
  }
}

export function charger(cle, valeurParDefaut) {
  try {
    const brut = localStorage.getItem(cle)
    if (brut === null) {
      return valeurParDefaut
    }
    const parsed = JSON.parse(brut)
    return parsed === null || parsed === undefined ? valeurParDefaut : parsed
  } catch {
    return valeurParDefaut
  }
}

export function effacerPrefixe(prefixe) {
  try {
    const clesASupprimer = []
    for (let i = 0; i < localStorage.length; i += 1) {
      const cle = localStorage.key(i)
      if (cle && cle.startsWith(prefixe)) {
        clesASupprimer.push(cle)
      }
    }
    for (const cle of clesASupprimer) {
      localStorage.removeItem(cle)
    }
  } catch {
    // Ignore si localStorage est inaccessible
  }
}
