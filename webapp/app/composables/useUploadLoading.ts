import { UploadDialog } from '#components'

export const useUploadLoading = () => {
  const overlay = useOverlay()
  const uploadLoadingModal = overlay.create(UploadDialog)
  const dialogOpen = ref(false);

  return {
    isVisible: computed(()=> dialogOpen),
    open(projectName: string) {
      dialogOpen.value = true;
      uploadLoadingModal.open({
        name: projectName
      });
    },
    close() {
      dialogOpen.value = false;
      uploadLoadingModal.close()
    }
  }
}
