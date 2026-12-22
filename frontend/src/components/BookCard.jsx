import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function BookCard({ book, onDelete }) {
    const [error, setError] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    async function handleDelete() {
        if (!window.confirm(`Voulez-vous supprimer ${book.title} ?`)) {
            return;
        }

        try {
            setIsDeleting(true);
            setError('');
            await onDelete(book._id);
        } catch (requestError) {
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : 'Impossible de supprimer le livre.'
            );
        } finally {
            setIsDeleting(false);
        }
    }

    return (
        <div className="book-card">
            <h3>{book.title}</h3>
            <p>Auteur : {book.author}</p>
            <p>Prix : {book.price} DH</p>
            <Link className="details-link" to={`/books/${book._id}`}>
                Voir les détails
            </Link>
            <Link className="details-link" to={`/books/${book._id}/edit`}>
                Modifier
            </Link>
            <button
                className="danger"
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
            >
                {isDeleting ? 'Suppression...' : 'Supprimer'}
            </button>
            {error && <p className="error" role="alert">{error}</p>}
        </div>
    );
}