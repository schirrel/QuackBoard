import { DeleteDialog } from '#components'

export interface DeleteDialogOptions {
  title: string
  description?: string
  callout?: string
}

export function useDeleteDialog() {
  const overlay = useOverlay()

  return (options: DeleteDialogOptions): Promise<boolean> => {
    const modal = overlay.create(DeleteDialog, {
      destroyOnClose: true,
      props: options
    })

    return modal.open()
  }
}
