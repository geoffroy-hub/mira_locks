/**
 * Fonctions de validation pour les données entrantes via les APIs
 */

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

/** Valide une adresse email */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(email)
}

/** Valide un numéro de téléphone togolais ou international */
export function isValidPhone(phone: string): boolean {
  const clean = phone.replace(/[\s\-().+]/g, '')
  return /^\d{8,15}$/.test(clean)
}

/** Valide une date au format YYYY-MM-DD et vérifie qu'elle est dans le futur */
export function isValidFutureDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date >= today
}

/** Valide un créneau horaire au format HH:MM */
export function isValidTime(time: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(time)) return false
  const [h, m] = time.split(':').map(Number)
  return h >= 0 && h <= 23 && m >= 0 && m <= 59
}

/** Valide un texte simple (pas vide, longueur max) */
export function isValidText(text: string, min = 1, max = 500): boolean {
  const t = text?.trim()
  return typeof t === 'string' && t.length >= min && t.length <= max
}

/** Valide les données d'un rendez-vous */
export function validateRdv(body: any): ValidationResult {
  const errors: string[] = []

  if (!isValidText(body.client_nom, 2, 100)) errors.push('Nom invalide (2–100 caractères).')
  if (!body.client_email || !isValidEmail(body.client_email)) errors.push('Email invalide.')
  if (body.client_tel && !isValidPhone(body.client_tel)) errors.push('Numéro de téléphone invalide.')
  if (!isValidFutureDate(body.date_rdv)) errors.push('Date invalide ou passée.')
  if (!isValidTime(body.heure)) errors.push('Heure invalide (format HH:MM).')
  if (body.message && !isValidText(body.message, 0, 1000)) errors.push('Message trop long (max 1000 caractères).')

  return { valid: errors.length === 0, errors }
}

/** Valide les données d'un avis */
export function validateAvis(body: any): ValidationResult {
  const errors: string[] = []

  if (!isValidText(body.nom, 2, 100)) errors.push('Nom invalide (2–100 caractères).')
  if (!isValidText(body.commentaire, 10, 1000)) errors.push('Commentaire invalide (10–1000 caractères).')
  if (!body.note || !Number.isInteger(body.note) || body.note < 1 || body.note > 5) {
    errors.push('Note invalide (1 à 5).')
  }
  if (body.service && !isValidText(body.service, 0, 100)) errors.push('Service invalide.')

  return { valid: errors.length === 0, errors }
}

/** Valide les données d'une commande boutique */
export function validateCommande(body: any): ValidationResult {
  const errors: string[] = []

  if (!isValidText(body.client_nom, 2, 100)) errors.push('Nom invalide.')
  if (!body.client_email || !isValidEmail(body.client_email)) errors.push('Email invalide.')
  if (body.client_tel && !isValidPhone(body.client_tel)) errors.push('Téléphone invalide.')
  if (!body.produits || !Array.isArray(body.produits) || body.produits.length === 0) {
    errors.push('La commande doit contenir au moins un produit.')
  }
  if (!isValidText(body.adresse_livraison, 5, 300)) errors.push('Adresse de livraison invalide.')

  return { valid: errors.length === 0, errors }
}
