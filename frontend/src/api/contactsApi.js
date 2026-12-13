import { http } from '../http'

// Lister
export async function getContacts() {
    const { data } = await http.get('/contacts')
    return data
}

// Chercher par nom
export async function searchContacts(q) {
    const { data } = await http.get('/contacts/search', { params: { q } })
    return data
}

// Créer
export async function createContact(dto) {
    const { data } = await http.post('/contacts', dto)
    return data
}

// Mettre à jour
export async function updateContact(id, dto) {
    const { data } = await http.put(`/contacts/${id}`, dto)
    return data
}

// Supprimer
export async function deleteContact(id) {
    await http.delete(`/contacts/${id}`)
}