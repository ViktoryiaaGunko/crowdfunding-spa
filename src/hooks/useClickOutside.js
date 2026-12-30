import { useEffect } from 'react';

// Закрывает выпадающее меню/панель по клику вне элемента (ref) и по Escape.
export function useClickOutside(ref, onClose, active) {
  useEffect(() => {
    if (!active) return undefined;

    const handleMouseDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [ref, onClose, active]);
}
