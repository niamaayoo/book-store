import { useState } from 'react';

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (
      title.trim() === '' ||
      author.trim() === '' ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      setError('Informations invalides.');
      return;
    }

    setIsSubmitting(true);

    try {
      await onAdd({
        title: title.trim(),
        author: author.trim(),
        price: Number(price),
      });

      setTitle('');
      setAuthor('');
      setPrice('');
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Impossible d’ajouter le livre.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>Ajouter un livre</h2>

      <input
        aria-label="Titre"
        placeholder="Titre"
        required
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        aria-label="Auteur"
        placeholder="Auteur"
        required
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />

      <input
        type="number"
        aria-label="Prix"
        placeholder="Prix"
        min="0.01"
        step="0.01"
        required
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Ajout en cours...' : 'Ajouter'}
      </button>
    </form>
  );
}