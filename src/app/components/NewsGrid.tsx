import NewsCard from './NewsCard';
import styles from './NewsGrid.module.css';

interface Noticia {
  id: number;
  titulo: string;
  introducao: string;
  link: string;
  editorias: string;
  data_publicacao: string;
  imageUrl: string | null;
}

interface NewsGridProps {
  noticias: Noticia[];
  onNoticiaClick: (noticia: Noticia) => void;
}

export default function NewsGrid({ noticias, onNoticiaClick }: NewsGridProps) {
  if (noticias.length === 0) return null;

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>
        <span className={styles.titleBar} />
        Últimas Notícias
      </h2>
      <div className={styles.grid}>
        {noticias.map((noticia, i) => (
          <NewsCard
            key={noticia.id}
            noticia={noticia}
            onClick={onNoticiaClick}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
