import { useState } from "react";
import { Link } from "react-router-dom";

function LoginPage() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleForm(event) {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userName, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || "Erreur lors de la connexion");
      }

      if (typeof data.token !== "string") {
        throw new Error("Réponse de connexion invalide");
      }

      localStorage.setItem("jwtToken", data.token);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erreur lors de la connexion"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <form onSubmit={handleForm}>
        <label htmlFor="userName">Nom d'utilisateur :</label>
        <input
          id="userName"
          type="text"
          autoComplete="username"
          required
          value={userName}
          onChange={event => setUserName(event.target.value)}
        />
        <br />
        <label htmlFor="password">Mot de passe :</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
        <input type="submit" value="Se connecter" disabled={isSubmitting} />
      </form>
      {error && <p role="alert">{error}</p>}
      <Link to="/">La page d'accueil</Link>
    </>
  );
}

export default LoginPage;