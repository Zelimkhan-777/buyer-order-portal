import { useEffect, useRef } from 'react'

interface DeleteOrderDialogProps {
  orderId: string
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteOrderDialog({ orderId, onCancel, onConfirm }: DeleteOrderDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="delete-dialog"
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
      onCancel={onCancel}
    >
      <h2 id="delete-dialog-title">Удалить заявку № {orderId}?</h2>
      <p id="delete-dialog-description">
        Заявка будет удалена из этого браузера. Вернуть её после удаления не получится.
      </p>
      <div className="delete-dialog-actions">
        <button className="button button-outline" type="button" onClick={onCancel}>
          Отмена
        </button>
        <button className="button button-danger" type="button" onClick={onConfirm}>
          Удалить заявку
        </button>
      </div>
    </dialog>
  )
}
