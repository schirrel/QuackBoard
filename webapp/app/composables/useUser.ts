import { ref, watch, readonly, type Ref } from "vue";
// QuackBoardUser
const STORAGE_KEY = "session";
// useCookie exige contexto de setup do Nuxt; é atribuído dentro de useUser()
let quackBoardUserCookie: Ref<string | null> | null = null;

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
      if (quackBoardUserCookie) quackBoardUserCookie.value = null;
    } else {
      window.localStorage.setItem(STORAGE_KEY, String(value));
      if (quackBoardUserCookie) quackBoardUserCookie.value = value;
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
  quackBoardUserCookie = useCookie<string | null>(STORAGE_KEY);
  function clearUserId() {
    userId.value = null;
  }
  return {
    userId: readonly(userId),
    clearUserId,
    initialize,
  };
}
