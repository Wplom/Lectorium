import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './Modal.css'

export default function Modal({ title, onClose, wide = false, children }) {
    const ref = useRef(null)

    useLayoutEffect(() => {
        const dialog = ref.current
        dialog.showModal()
        return () => dialog.close()
    }, [])

    function handleCancel(event) {
        event.stopPropagation()
        event.preventDefault()
        onClose()
    }

    return createPortal(
        <dialog
            ref={ref}
            aria-label={title}
            className={wide ? 'modal modal-wide' : 'modal'}
            onCancel={handleCancel}
            onClick={event => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <div className="modal-body">
                <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
                    ×
                </button>
                {children}
            </div>
        </dialog>,
        document.getElementById('modal-root')
    )
}
