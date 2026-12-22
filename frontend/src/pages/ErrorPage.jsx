import { Link } from 'react-router-dom'

export default function ErrorPage() {
  return (
    <div>
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  )
}