import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBookById } from '../services/bookService';

export default function BookDetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      try {
        setLoading(true);
        setError('');
        const data = await getBookById(id, controller.signal);
        if (!controller.signal.aborted) {
          setBook(data);
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError.response?.data?.message ||
            'Impossible de charger ce livre.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBook();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p>Chargement du livre...</p>;
  }

  if (error) {
    return (
      <div>
        <p className="error" role="alert">{error}</p>
        <Link to="/books">Retour au catalogue</Link>
      </div>
    );
  }

  return (
    <div className="book-details">
      <h1>{book.title}</h1>
      <p>Identifiant : {book._id}</p>
      <p>Auteur : {book.author}</p>
      <p>Prix : {book.price} DH</p>
      <Link to={`/books/${book._id}/edit`}>Modifier ce livre</Link>
      <br />
      <Link to="/books">Retour au catalogue</Link>
    </div>
  );
}
