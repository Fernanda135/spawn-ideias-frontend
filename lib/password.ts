/** Regras de senha, usadas na validação do servidor e na lista que marca enquanto se digita. */
export const PASSWORD_RULES = [
  {
    label: "8 caracteres ou mais",
    test: (password: string) => password.length >= 8,
  },
  {
    label: "Uma letra e um número",
    test: (password: string) => /[a-z]/i.test(password) && /\d/.test(password),
  },
];

export const PASSWORD_HINT =
  "Pelo menos 8 caracteres, com uma letra e um número";

export function isValidPassword(password: string) {
  return PASSWORD_RULES.every((rule) => rule.test(password));
}
