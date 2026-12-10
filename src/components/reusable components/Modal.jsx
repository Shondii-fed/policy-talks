import { useEffect, useRef } from 'react'
import styles from './Modal.module.css'

const Modal = ({ isOpen, onClose, title, children }) => {
    const dialogRef = useRef(null)
    
    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return

        if (isOpen && !dialog.open) {
            dialog.showModal()
        } else if (!isOpen && dialog.open) {
            dialog.close()
        }
    }, [isOpen])

    const handleBackdropClick = (e) => {
        if (e.target === dialogRef.current) {
            onClose()
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className={styles.modal}
            onClose={onClose}
            onClick={handleBackdropClick}
        >
            <aside className={styles.modalContent}>
                <header className={styles.modalHeader}>
                    {title && <h3>{title}</h3>}
                    <button
                        type='button'
                        className={styles.closeBtn}
                        onClick={onClose}
                        aria-label='Close modal'
                    >
                        ✕
                    </button>
                </header>

                <body className={styles.modalBody}>{children}</body>

                <footer className={styles.modalFooter}>
                    <button type='button' onClick={onClose}>
                        Got It
                    </button>
                </footer>
            </aside>
        </dialog>
  )
}

export default Modal
