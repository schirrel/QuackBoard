import { GlobalLoadingDialog } from '#components'

export const useGlobalLoading = () => {
  const overlay = useOverlay()
  const uploadLoadingModal = overlay.create(GlobalLoadingDialog)
  const dialogOpen = ref(false);

  return {
    isVisible: computed(()=> dialogOpen.value),
    open() {
      uploadLoadingModal.open();
    },
    close() {
      uploadLoadingModal.close()
    }
  }
}
