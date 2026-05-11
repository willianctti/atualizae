import { Flame, FolderOpen, Zap } from 'lucide-react';
import NewsCard from './NewsCard';
import styles from './Sidebar.module.css';

interface Noticia {
  id: number;
  titulo: string;
  introducao: string;
  link: string;
  editorias: string;
  data_publicacao: string;
  imageUrl: string | null;
}

interface SidebarProps {
  maisLidas: Noticia[];
  editorias: string[];
  editoriaAtiva: string;
  onEditoriaChange: (editoria: string) => void;
  onNoticiaClick: (noticia: Noticia) => void;
}

export default function Sidebar({ maisLidas, editorias, editoriaAtiva, onEditoriaChange, onNoticiaClick }: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      {/* Mais Lidas */}
      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>
          <Flame size={18} className={styles.titleIcon} />
          Mais Lidas
        </h3>
        <div className={styles.maisLidasList}>
          {maisLidas.slice(0, 5).map((noticia, i) => (
            <div
              key={noticia.id}
              className={styles.maisLidaItem}
              onClick={() => onNoticiaClick(noticia)}
            >
              <span className={styles.maisLidaNumber}>{i + 1}</span>
              <div className={styles.maisLidaContent}>
                <h4 className={styles.maisLidaTitle}>{noticia.titulo}</h4>
                <span className={styles.maisLidaDate}>{noticia.data_publicacao}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categorias */}
      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>
          <FolderOpen size={18} className={styles.titleIcon} />
          Categorias
        </h3>
        <div className={styles.categoryList}>
          {editorias.map((ed) => (
            <button
              key={ed}
              className={`${styles.categoryBtn} ${editoriaAtiva === ed ? styles.categoryActive : ''}`}
              onClick={() => onEditoriaChange(editoriaAtiva === ed ? '' : ed)}
            >
              {ed}
            </button>
          ))}
        </div>
      </div>

      {/* Sobre */}
      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>
          <Zap size={18} className={styles.titleIcon} />
          Sobre o Atualizaê
        </h3>
        <p className={styles.aboutText}>
          O Atualizaê é o seu portal de notícias em tempo real, trazendo as
          últimas atualizações e informações do Brasil direto do IBGE. Fique
          por dentro de tudo que acontece!
        </p>
      </div>
    </aside>
  );
}
