import { useStorage } from "@vueuse/core";
import { ref, watch, readonly } from "vue";
// QuackBoardUser
const STORAGE_KEY = "qbu";

function readFromStorage() {
  if (typeof window === "undefined" || !window.localStorage) {
    return null;
  }
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeToStorage(value: string | null) {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    if (value === null || value === undefined || value === "") {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    }
  } catch {
    // Ignora erros de quota ou modo privado restrito
  }
}
// Estado compartilhado fora da função para manter sincronia entre componentes
const userId = ref(readFromStorage());
watch(userId, (newValue) => {
  writeToStorage(newValue);
});
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      userId.value = event.newValue;
    }
  });
}

function initialize() {
  const alreadyInitialized = readFromStorage();
  if (alreadyInitialized) {
    return;
  }
  const uuid = crypto.randomUUID();
  userId.value = uuid;
}

export function useUser() {
  function clearUserId() {
    userId.value = null;
  }
  return {
    userId: readonly(userId),
    clearUserId,
    initialize,
  };
}
