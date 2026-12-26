"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";
import { isValidPassword } from "@/lib/password";
import { validateEmail, validatePhoto } from "@/lib/validation";
import type { UserRole } from "@/lib/types";

export type AuthFormState = {
  values: {
    role?: UserRole;
    name?: string;
    email?: string;
    bio?: string;
    site?: string;
  };
  errors: {
    name?: string;
    email?: string;
    password?: string;
    photo?: string;
    site?: string;
  };
};

const SITE_PATTERN = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i;

function readField(formData: FormData, field: string) {
  return String(formData.get(field) ?? "");
}

// Autenticação simulada: ainda não há backend, então nenhuma conta é gravada
// nem conferida. Com a API pronta, chame-a antes de createSession() e guarde
// no cookie o token que ela devolver.
function validatePassword(password: string) {
  if (!isValidPassword(password)) {
    return "Use pelo menos 8 caracteres, com uma letra e um número.";
  }
}

async function createSession() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "demo", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function login(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = readField(formData, "email").trim();
  const password = readField(formData, "password");

  const errors = {
    email: validateEmail(email),
    password: password ? undefined : "Informe sua senha.",
  };
  if (errors.email || errors.password) return { values: { email }, errors };

  await createSession();
  redirect("/");
}

export async function register(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const role: UserRole =
    readField(formData, "role") === "developer" ? "developer" : "player";
  const isDeveloper = role === "developer";
  const name = readField(formData, "name").trim();
  const email = readField(formData, "email").trim();
  const password = readField(formData, "password");
  // bio e site só existem no cadastro de desenvolvedor
  const bio = isDeveloper ? readField(formData, "bio").trim() : "";
  const site = isDeveloper ? readField(formData, "site").trim() : "";

  const errors = {
    name: name
      ? undefined
      : isDeveloper
        ? "Informe o nome do estúdio ou o seu."
        : "Informe seu nome.",
    email: validateEmail(email),
    password: validatePassword(password),
    photo: validatePhoto(formData.get("photo")),
    site:
      !site || SITE_PATTERN.test(site)
        ? undefined
        : "Digite um site válido, como seuestudio.com.",
  };
  if (Object.values(errors).some(Boolean)) {
    return { values: { role, name, email, bio, site }, errors };
  }

  await createSession();
  redirect("/");
}



// AINDA A DECIDIR COMO SERA FEITO

export type ForgotPasswordState = {
  email?: string;
  error?: string;
  sentTo?: string;
  resends?: number;
};

// Com a API pronta, peça a ela o e-mail de recuperação aqui. A resposta é a mesma exista a conta ou não, para não revelar quem tem cadastro.
export async function requestPasswordReset(
  state: ForgotPasswordState,
  formData: FormData,
): Promise<ForgotPasswordState> {
  const email = readField(formData, "email").trim();
  const error = validateEmail(email);
  if (error) return { email, error };
  const isResend = readField(formData, "resend") === "1";
  return {
    email,
    sentTo: email,
    resends: isResend ? (state.resends ?? 0) + 1 : 0,
  };
}

export type ResetPasswordState = {
  errors: { password?: string; confirmation?: string };
  done?: boolean;
};

// Com a API pronta, envie a ela o token do link junto com a nova senha; se o token tiver vencido, devolva um erro.
export async function resetPassword(
  _state: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const password = readField(formData, "password");
  const confirmation = readField(formData, "confirmation");
  const errors = {
    password: validatePassword(password),
    confirmation:
      confirmation === password
        ? undefined
        : "As duas senhas precisam ser iguais.",
  };
  if (errors.password || errors.confirmation) return { errors };
  return { errors: {}, done: true };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}
