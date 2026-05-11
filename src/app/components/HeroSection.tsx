import { Zap, Newspaper } from 'lucide-react';
import styles from './HeroSection.module.css';

interface Noticia {
  id: number;
  titulo: string;
  introducao: string;
  link: string;
  editorias: string;
  data_publicacao: string;
  imageUrl: string | null;
}

interface HeroSectionProps {
  noticias: Noticia[];
  onNoticiaClick: (noticia: Noticia) => void;
}

export default function HeroSection({ noticias, onNoticiaClick }: HeroSectionProps) {
  if (noticias.length === 0) return null;

  const principal = noticias[0];
  const destaques = noticias.slice(1, 4);

  const formatEditoria = (ed: string) => {
    if (!ed) return '';
    return ed.split(';')[0].replace(/^#+\s*/, '').trim();
  };

  return (
    <section className={styles.hero}>
      {/* Main spotlight */}
      <article
        className={styles.mainCard}
        onClick={() => onNoticiaClick(principal)}
      >
        <div className={styles.mainImageWrapper}>
          {principal.imageUrl ? (
            <img
              src={principal.imageUrl}
              alt={principal.titulo}
              className={styles.mainImage}
              loading="eager"
            />
          ) : (
            <div className={styles.mainImagePlaceholder}>
              <Zap size={48} />
            </div>
          )}
          <div className={styles.mainOverlay} />
        </div>
        <div className={styles.mainContent}>
          {formatEditoria(principal.editorias) && (
            <span className={styles.badge}>
              {formatEditoria(principal.editorias)}
            </span>
          )}
          <h2 className={styles.mainTitle}>{principal.titulo}</h2>
          <p className={styles.mainIntro}>
            {principal.introducao.slice(0, 180)}
            {principal.introducao.length > 180 ? '...' : ''}
          </p>
          <span className={styles.mainDate}>{principal.data_publicacao}</span>
        </div>
      </article>

      {/* Side highlights */}
      <div className={styles.sideCards}>
        {destaques.map((noticia, i) => (
          <article
            key={noticia.id}
            className={styles.sideCard}
            onClick={() => onNoticiaClick(noticia)}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className={styles.sideImageWrapper}>
              {noticia.imageUrl ? (
                <img
                  src={noticia.imageUrl}
                  alt={noticia.titulo}
                  className={styles.sideImage}
                  loading="eager"
                />
              ) : (
                <div className={styles.sideImagePlaceholder}>
                  <Newspaper size={28} />
                </div>
              )}
              <div className={styles.sideOverlay} />
            </div>
            <div className={styles.sideContent}>
              {formatEditoria(noticia.editorias) && (
                <span className={styles.badgeSmall}>
                  {formatEditoria(noticia.editorias)}
                </span>
              )}
              <h3 className={styles.sideTitle}>{noticia.titulo}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
