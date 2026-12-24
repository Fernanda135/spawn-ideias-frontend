import { useEffect } from "react";
import type { RefObject } from "react";

/** Depois de um envio recusado, leva o foco ao primeiro campo com erro. */
export function useFocusFirstError(
  formRef: RefObject<HTMLFormElement | null>,
  state: unknown,
) {
  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [formRef, state]);
}
