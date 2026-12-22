import api from './api';

// Récupérer tous les livres
export async function getBooks(signal) {
    const response = await api.get('/books', { signal });
    return response.data;
}

// Ajouter un livre
export async function createBook(book) {
    const response = await api.post('/books', book);
    return response.data;
}

// Supprimer un livre
export async function deleteBookById(id) {
    await api.delete(`/books/${id}`);
}

// Récupérer un livre par ID
export async function getBookById(id, signal) {
    const response = await api.get(`/books/${id}`, { signal });
    return response.data;
}

// Modifier un livre
export async function updateBook(id, book) {
    const response = await api.put(`/books/${id}`, book);
    return response.data;
}