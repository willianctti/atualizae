'use client';

import React, { useEffect } from 'react';
import styles from './Modal.module.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  noticia: {
    titulo: string;
    introducao: string;
    link: string;
    editorias?: string;
    data_publicacao?: string;
    imageUrl?: string | null;
  };
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, noticia }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !noticia) return null;

  const formatEditoria = (ed?: string) => {
    if (!ed) return '';
    return ed.split(';')[0].replace(/^#+\s*/, '').trim();
  };

  const editoria = formatEditoria(noticia.editorias);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose} aria-label="Fechar">
          ✕
        </button>

        {noticia.imageUrl && (
          <div className={styles.imageWrapper}>
            <img src={noticia.imageUrl} alt={noticia.titulo} className={styles.image} />
          </div>
        )}

        <div className={styles.body}>
          <div className={styles.meta}>
            {editoria && <span className={styles.badge}>{editoria}</span>}
            {noticia.data_publicacao && (
              <span className={styles.date}>{noticia.data_publicacao}</span>
            )}
          </div>

          <h2 className={styles.title}>{noticia.titulo}</h2>
          <p className={styles.content}>{noticia.introducao}</p>

          <div className={styles.actions}>
            <a
              href={noticia.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.readButton}
            >
              Ler notícia completa →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;