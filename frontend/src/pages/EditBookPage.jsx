import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBookById } from '../services/bookService';

export default function EditBookPage({ onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
          setTitle(data.title);
          setAuthor(data.author);
          setPrice(String(data.price));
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

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await onUpdate(id, {
        title: title.trim(),
        author: author.trim(),
        price: Number(price),
      });
      navigate(`/books/${id}`);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Impossible de modifier le livre.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loading) {
    return <p>Chargement du livre...</p>;
  }

  if (error && !book) {
    return (
      <div>
        <p className="error" role="alert">{error}</p>
        <Link to="/books">Retour au catalogue</Link>
      </div>
    );
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h1>Modifier {book.title}</h1>
      <label htmlFor="book-title">Titre</label>
      <input
        id="book-title"
        required
        value={title}
        onChange={event => setTitle(event.target.value)}
      />
      <label htmlFor="book-author">Auteur</label>
      <input
        id="book-author"
        required
        value={author}
        onChange={event => setAuthor(event.target.value)}
      />
      <label htmlFor="book-price">Prix</label>
      <input
        id="book-price"
        type="number"
        min="0.01"
        step="0.01"
        required
        value={price}
        onChange={event => setPrice(event.target.value)}
      />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Modification...' : 'Enregistrer'}
      </button>
      <Link to={`/books/${id}`}>Annuler</Link>
    </form>
  );
}
