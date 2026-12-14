import { UploadDialog } from '#components'

export function useUploadLoading() {
  const overlay = useOverlay()
  const uploadLoadingModal = overlay.create(UploadDialog)
  const dialogOpen = ref(false);

  return {
    isVisible: computed(()=> dialogOpen.value),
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
