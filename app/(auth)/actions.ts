"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";

export type AuthFormState = {
  values: { name?: string; email?: string };
  errors: { name?: string; email?: string; password?: string };
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function readField(formData: FormData, field: string) {
  return String(formData.get(field) ?? "");
}

function validateEmail(email: string) {
  if (!email) return "Informe seu e-mail.";
  if (!EMAIL_PATTERN.test(email)) {
    return "Digite um e-mail válido, como nome@exemplo.com.";
  }
}

// Autenticação simulada: ainda não há backend, então nenhuma conta é gravada
// nem conferida. Com a API pronta, chame-a antes de createSession() e guarde
// no cookie o token que ela devolver.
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
  const name = readField(formData, "name").trim();
  const email = readField(formData, "email").trim();
  const password = readField(formData, "password");

  const errors = {
    name: name ? undefined : "Informe seu nome.",
    email: validateEmail(email),
    password:
      password.length >= MIN_PASSWORD_LENGTH
        ? undefined
        : `Use pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`,
  };
  if (errors.name || errors.email || errors.password) {
    return { values: { name, email }, errors };
  }

  await createSession();
  redirect("/");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}
