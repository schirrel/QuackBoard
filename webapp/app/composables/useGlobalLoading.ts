import { GlobalLoadingDialog } from '#components'

export function useGlobalLoading() {
  const overlay = useOverlay()
  const uploadLoadingModal = overlay.create(GlobalLoadingDialog)
  const dialogOpen = ref(false);

  return {
    isVisible: computed(()=> dialogOpen.value),
    open() {
      uploadLoadingModal.open();
      dialogOpen.value = true;
    },
    close() {
      uploadLoadingModal.close()
      dialogOpen.value = false;
    }
  }
}
