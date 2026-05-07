import { useState, type FormEvent } from "react";
import {
  signInWithEmail,
  signUpWithEmail,
} from "../services/auth-service";
import { copy, type Language } from "../i18n";

type AuthMode = "signIn" | "signUp";

interface AuthFormProps {
  language: Language;
  onSuccess: () => void;
}

function getAuthErrorMessage(error: unknown, fallbackError: string) {
  if (error instanceof Error) {
    return error.message;
  }

  return fallbackError;
}

export default function AuthForm({ language, onSuccess }: AuthFormProps) {
  const t = copy[language].auth;
  const [mode, setMode] = useState<AuthMode>("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      if (mode === "signIn") {
        await signInWithEmail(email.trim(), password);
        onSuccess();
        return;
      }

      await signUpWithEmail(email.trim(), password);
      onSuccess();
    } catch (error) {
      setMessage(getAuthErrorMessage(error, t.fallbackError));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="mode-switch" role="group" aria-label={t.modeLabel}>
        <button
          type="button"
          className={mode === "signIn" ? "active" : ""}
          onClick={() => setMode("signIn")}
          disabled={isSubmitting}
        >
          {t.signIn}
        </button>
        <button
          type="button"
          className={mode === "signUp" ? "active" : ""}
          onClick={() => setMode("signUp")}
          disabled={isSubmitting}
        >
          {t.signUp}
        </button>
      </div>

      <label>
        <span>{t.email}</span>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isSubmitting}
          required
        />
      </label>

      <label>
        <span>{t.password}</span>
        <input
          type="password"
          autoComplete={mode === "signIn" ? "current-password" : "new-password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={isSubmitting}
          minLength={6}
          required
        />
      </label>

      {message && <p className="form-message">{message}</p>}

      <button className="primary-action" type="submit" disabled={isSubmitting}>
        {isSubmitting ? t.wait : mode === "signIn" ? t.signIn : t.createAccess}
      </button>
    </form>
  );
}