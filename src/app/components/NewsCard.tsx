import { Newspaper } from 'lucide-react';
import styles from './NewsCard.module.css';

interface Noticia {
  id: number;
  titulo: string;
  introducao: string;
  link: string;
  editorias: string;
  data_publicacao: string;
  imageUrl: string | null;
}

interface NewsCardProps {
  noticia: Noticia;
  variant?: 'standard' | 'compact';
  onClick: (noticia: Noticia) => void;
  index?: number;
}

export default function NewsCard({ noticia, variant = 'standard', onClick, index = 0 }: NewsCardProps) {
  const formatEditoria = (ed: string) => {
    if (!ed) return '';
    return ed.split(';')[0].replace(/^#+\s*/, '').trim();
  };

  if (variant === 'compact') {
    return (
      <article
        className={styles.compact}
        onClick={() => onClick(noticia)}
        style={{ animationDelay: `${index * 60}ms` }}
      >
        <div className={styles.compactImage}>
          {noticia.imageUrl ? (
            <img src={noticia.imageUrl} alt={noticia.titulo} loading="lazy" />
          ) : (
            <div className={styles.compactPlaceholder}><Newspaper size={18} /></div>
          )}
        </div>
        <div className={styles.compactBody}>
          {formatEditoria(noticia.editorias) && (
            <span className={styles.compactBadge}>
              {formatEditoria(noticia.editorias)}
            </span>
          )}
          <h3 className={styles.compactTitle}>{noticia.titulo}</h3>
          <span className={styles.compactDate}>{noticia.data_publicacao}</span>
        </div>
      </article>
    );
  }

  return (
    <article
      className={styles.card}
      onClick={() => onClick(noticia)}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className={styles.imageWrapper}>
        {noticia.imageUrl ? (
          <img
            src={noticia.imageUrl}
            alt={noticia.titulo}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <Newspaper size={32} />
          </div>
        )}
      </div>
      <div className={styles.body}>
        {formatEditoria(noticia.editorias) && (
          <span className={styles.badge}>
            {formatEditoria(noticia.editorias)}
          </span>
        )}
        <h3 className={styles.title}>{noticia.titulo}</h3>
        <p className={styles.intro}>
          {noticia.introducao.slice(0, 140)}
          {noticia.introducao.length > 140 ? '...' : ''}
        </p>
        <div className={styles.footer}>
          <span className={styles.date}>{noticia.data_publicacao}</span>
          <span className={styles.readMore}>Ler mais →</span>
        </div>
      </div>
    </article>
  );
}
