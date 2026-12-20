import { useEffect, useRef } from 'react'
import './DeleteOrderDialog.css'

interface DeleteOrderDialogProps {
  orderId: string
  deleting: boolean
  error: string | null
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteOrderDialog({
  orderId,
  deleting,
  error,
  onCancel,
  onConfirm,
}: DeleteOrderDialogProps) {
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
      onCancel={(event) => {
        if (deleting) event.preventDefault()
        else onCancel()
      }}
    >
      <h2 id="delete-dialog-title">Удалить заявку № {orderId}?</h2>
      <p id="delete-dialog-description">
        Заявка будет удалена из демо-кабинета. Вернуть её после удаления не получится.
      </p>
      {error && (
        <p className="action-error" role="alert">
          {error}
        </p>
      )}
      <div className="delete-dialog-actions">
        <button
          className="button button-outline"
          type="button"
          onClick={onCancel}
          disabled={deleting}
        >
          Отмена
        </button>
        <button
          className="button button-danger"
          type="button"
          onClick={onConfirm}
          disabled={deleting}
        >
          {deleting ? 'Удаляем…' : 'Удалить заявку'}
        </button>
      </div>
    </dialog>
  )
}
