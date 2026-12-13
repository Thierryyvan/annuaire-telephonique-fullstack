
import React, { useEffect, useState } from 'react'
import { getContacts, createContact, deleteContact, searchContacts, updateContact } from './api/contactsApi.js'

import ContactForm from './components/ContactForm'
import ContactRow from './components/ContactRow'

export default function App() {
    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [query, setQuery] = useState('')

    // Charger les contacts
    async function load() {
        try {
            setLoading(true)
            setError('')

            const data = query
                ? await searchContacts(query)
                : await getContacts()

            setContacts(data)
        } catch (e) {
            setError("Impossible de charger les contacts")
        } finally {
            setLoading(false)
        }
    }

    // Charger à chaque changement de recherche
    useEffect(() => {
        load()
    }, [query])

    // Créer un contact
    async function handleCreate(dto) {
        try {
            if (!dto.utilisateurId) {
                dto.utilisateurId = 1
            }

            const created = await createContact(dto)
            setContacts((prev) => [created, ...prev])
        } catch (e) {
            setError("Impossible de créer le contact")
        }
    }

    // Supprimer un contact
    async function handleDelete(id) {
        try {
            await deleteContact(id)
            setContacts((prev) => prev.filter(c => c.id !== id))
        } catch (e) {
            setError("Impossible de supprimer le contact")
        }
    }

    // Modifier un contact
    async function handleUpdate(id, dto) {
        try {
            const updated = await updateContact(id, dto)

            setContacts((prev) =>
                prev.map(c => c.id === id ? updated : c)
            )
        } catch (e) {
            setError("Impossible de modifier le contact")
        }
    }

    return (
        <div style={{
            maxWidth: 900,
            margin: '40px auto',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1>Annuaire - Gestion des contacts</h1>

            <div style={{ margin: '12px 0' }}>
                <input
                    placeholder="Rechercher par nom..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{ padding: 8, width: 300 }}
                />
            </div>

            <ContactForm onCreate={handleCreate} />

            {loading && <p>Chargement...</p>}

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {!loading && contacts.length === 0 && (
                <p>Aucun contact</p>
            )}

            <div>
                {contacts.map(c => (
                    <ContactRow
                        key={c.id}
                        contact={c}
                        onDelete={handleDelete}
                        onUpdate={handleUpdate}
                    />
                ))}
            </div>
        </div>
    )
}
