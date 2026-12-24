import type { UserRole } from "@/lib/types";

const OPTIONS: { role: UserRole; label: string; description: string }[] = [
  {
    role: "player",
    label: "Jogador",
    description: "Publico ideias, sugestões e reclamações",
  },
  {
    role: "developer",
    label: "Desenvolvedor",
    description: "Cadastro meus jogos e respondo à comunidade",
  },
];

type RolePickerProps = {
  name: string;
  value: UserRole;
  onChange: (role: UserRole) => void;
};

export function RolePicker({ name, value, onChange }: RolePickerProps) {
  return (
    <fieldset>
      <legend className="sr-only">Tipo de conta</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {OPTIONS.map((option) => (
          <label
            key={option.role}
            className="flex cursor-pointer flex-col gap-1 rounded-xl border border-border-strong bg-surface-default px-3 py-3 ring-inset sm:px-3.5 has-checked:border-brand-primary has-checked:bg-brand-soft has-checked:ring-1 has-checked:ring-brand-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary [&:has(:checked)_[data-label]]:text-brand-link"
          >
            <span data-label className="type-label flex items-center gap-2">
              <input
                type="radio"
                name={name}
                value={option.role}
                // defaultChecked, e não checked: quando o React limpa o formulário
                // depois do envio, o rádio volta para a opção escolhida.
                defaultChecked={option.role === value}
                onChange={() => onChange(option.role)}
                className="size-3.5 shrink-0 appearance-none rounded-full border-[1.5px] border-text-tertiary outline-none checked:border-[4.5px] checked:border-current"
              />
              {option.label}
            </span>
            <span className="type-caption text-text-secondary">
              {option.description}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
