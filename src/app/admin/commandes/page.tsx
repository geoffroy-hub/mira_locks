'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

type Statut = 'en_attente' | 'confirmee' | 'expediee' | 'livree' | 'annulee'

interface Commande {
  id: string
  client_nom: string
  client_email: string
  client_tel?: string
  produits: { nom: string; quantite: number; prix: number }[]
  montant_total: number
  adresse_livraison: string
  notes?: string
  statut: Statut
  created_at: string
}

const statutConfig: Record<Statut, { label: string; color: string; bg: string }> = {
  en_attente: { label: 'En attente',  color: '#92620a', bg: '#fef3c7' },
  confirmee:  { label: 'Confirmée',   color: '#166534', bg: '#dcfce7' },
  expediee:   { label: 'Expédiée',    color: '#1e40af', bg: '#dbeafe' },
  livree:     { label: 'Livrée ✓',   color: '#5b21b6', bg: '#ede9fe' },
  annulee:    { label: 'Annulée',     color: '#991b1b', bg: '#fee2e2' },
}

export default function AdminCommandesPage() {
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<Statut | 'tous'>('tous')
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/commandes')
      .then(r => r.json())
      .then(data => setCommandes(data))
      .finally(() => setLoading(false))
  }, [])

  const updateStatut = async (id: string, statut: Statut) => {
    setUpdating(id)
    try {
      await fetch('/api/commandes', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, statut }),
      })
      setCommandes(prev => prev.map(c => c.id === id ? { ...c, statut } : c))
    } finally {
      setUpdating(null)
    }
  }

  const filtered = filter === 'tous' ? commandes : commandes.filter(c => c.statut === filter)

  const counts = commandes.reduce((acc, c) => {
    acc[c.statut] = (acc[c.statut] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div style={{ padding: '2rem', maxWidth: 1100, marginInline: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <Link href="/admin" style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>← Admin</Link>
          <h1 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', marginTop: '0.25rem' }}>
            Commandes boutique
          </h1>
        </div>
        <div style={{ background: 'var(--primaire)', color: '#fff', padding: '0.5rem 1.25rem', borderRadius: 999, fontWeight: 700, fontSize: '0.9rem' }}>
          {commandes.length} commande{commandes.length > 1 ? 's' : ''}
        </div>
      </div>

      {/* Stats rapides */}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {(['tous', 'en_attente', 'confirmee', 'expediee', 'livree', 'annulee'] as const).map(s => {
          const cfg = s === 'tous' ? null : statutConfig[s]
          const count = s === 'tous' ? commandes.length : (counts[s] || 0)
          return (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '0.4rem 1rem', borderRadius: 999, border: '2px solid',
              borderColor: filter === s ? 'var(--primaire)' : 'rgba(21,23,61,.15)',
              background: filter === s ? 'var(--primaire)' : 'transparent',
              color: filter === s ? '#fff' : 'var(--texte-titre)',
              fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer',
            }}>
              {s === 'tous' ? 'Toutes' : cfg!.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Liste */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gris-fonce)' }}>
          <i className="fas fa-circle-notch fa-spin" style={{ fontSize: '2rem', color: 'var(--accent)' }} />
          <p style={{ marginTop: '1rem' }}>Chargement…</p>
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', color: 'var(--gris-fonce)' }}>
          Aucune commande{filter !== 'tous' ? ` avec le statut "${statutConfig[filter].label}"` : ''}.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filtered.map(cmd => {
            const cfg = statutConfig[cmd.statut]
            return (
              <div key={cmd.id} style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '1.5rem', boxShadow: 'var(--ombre)', borderLeft: `4px solid ${cfg.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--texte-titre)', fontSize: '1rem' }}>{cmd.client_nom}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--gris-fonce)', marginTop: '0.2rem' }}>
                      <a href={`mailto:${cmd.client_email}`} style={{ color: 'var(--primaire-clair)' }}>{cmd.client_email}</a>
                      {cmd.client_tel && <> · <a href={`tel:${cmd.client_tel}`} style={{ color: 'var(--primaire-clair)' }}>{cmd.client_tel}</a></>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <span style={{ background: cfg.bg, color: cfg.color, padding: '0.3rem 0.75rem', borderRadius: 999, fontSize: '0.8rem', fontWeight: 700 }}>
                      {cfg.label}
                    </span>
                    <select
                      value={cmd.statut}
                      disabled={updating === cmd.id}
                      onChange={e => updateStatut(cmd.id, e.target.value as Statut)}
                      style={{ padding: '0.4rem 0.75rem', borderRadius: 8, border: '1px solid rgba(21,23,61,.2)', fontSize: '0.82rem', cursor: 'pointer', background: 'var(--gris)' }}
                    >
                      <option value="en_attente">En attente</option>
                      <option value="confirmee">Confirmée</option>
                      <option value="expediee">Expédiée</option>
                      <option value="livree">Livrée</option>
                      <option value="annulee">Annulée</option>
                    </select>
                  </div>
                </div>

                {/* Produits */}
                <div style={{ background: 'var(--gris)', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '0.75rem' }}>
                  {cmd.produits.map((p, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', padding: '0.2rem 0', color: 'var(--texte-titre)' }}>
                      <span>{p.nom} × {p.quantite}</span>
                      <span style={{ fontWeight: 600 }}>{(p.prix * p.quantite).toLocaleString('fr')} XOF</span>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid rgba(21,23,61,.1)', marginTop: '0.5rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem' }}>
                    <span>Total</span>
                    <span style={{ color: 'var(--primaire-clair)' }}>{cmd.montant_total.toLocaleString('fr')} XOF</span>
                  </div>
                </div>

                <div style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  <span><i className="fas fa-map-marker-alt" style={{ marginRight: '0.3rem' }} />{cmd.adresse_livraison}</span>
                  <span><i className="fas fa-clock" style={{ marginRight: '0.3rem' }} />
                    {new Date(cmd.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                {cmd.notes && (
                  <p style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--gris-fonce)', fontStyle: 'italic' }}>
                    Note : {cmd.notes}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
