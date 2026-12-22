export const THEME_STORAGE_KEY = "spawn-theme";

/** Roda antes da primeira pintura, para o tema escuro não piscar em claro. */
export const THEME_INIT_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;
