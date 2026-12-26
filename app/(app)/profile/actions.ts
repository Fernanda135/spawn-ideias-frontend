"use server";

import { redirect } from "next/navigation";
import { flashToast } from "@/lib/flash-toast";
import { ROUTES } from "@/lib/routes";
import { validateEmail, validatePhoto } from "@/lib/validation";

export type ProfileFormState = {
  errors: { name?: string; email?: string; photo?: string };
};

function readField(formData: FormData, field: string) {
  return String(formData.get(field) ?? "").trim();
}

// Ainda não há backend: nada é gravado. Com a API pronta, envie nome, e-mail,
// a foto nova (ou removePhoto) antes do redirect.
export async function updateProfile(
  _state: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const errors = {
    name: readField(formData, "name") ? undefined : "Informe seu nome.",
    email: validateEmail(readField(formData, "email")),
    photo: validatePhoto(formData.get("photo")),
  };
  if (Object.values(errors).some(Boolean)) return { errors };
  await flashToast("profileUpdated");
  redirect(ROUTES.profile);
}
