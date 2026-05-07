import type { Language } from "../i18n";
import { languageLabels } from "../i18n";

interface LanguageToggleProps {
  language: Language;
  onChange: (language: Language) => void;
  label: string;
}

const languages: Language[] = ["pt-BR", "en"];

export default function LanguageToggle({
  language,
  onChange,
  label,
}: LanguageToggleProps) {
  return (
    <div className="language-toggle" role="group" aria-label={label}>
      {languages.map((nextLanguage) => (
        <button
          key={nextLanguage}
          type="button"
          className={nextLanguage === language ? "active" : ""}
          onClick={() => onChange(nextLanguage)}
          aria-pressed={nextLanguage === language}
        >
          {languageLabels[nextLanguage]}
        </button>
      ))}
    </div>
  );
}