import React, { useState, useRef, useEffect } from 'react';

const ModalApp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Відкрити вікно</button>

      {isOpen && (
        <div>
          <div ref={modalRef}>
            <h3>Це модальне вікно</h3>
            <p>Клікніть за межами цієї рамки, щоб закрити мене.</p>
            <button onClick={() => setIsOpen(false)}>Закрити кнопкою</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModalApp;