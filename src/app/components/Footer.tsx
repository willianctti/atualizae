import { Zap, Heart } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <h2 className={styles.logo}><Zap size={20} className={styles.logoIcon} /> Atualizaê</h2>
          <p className={styles.tagline}>
            Seu portal de notícias em tempo real.
            <br />
            Informação rápida, confiável e acessível.
          </p>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>Navegação</h4>
            <span className={styles.linkItem}>Início</span>
            <span className={styles.linkItem}>Últimas Notícias</span>
            <span className={styles.linkItem}>Categorias</span>
          </div>
          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>Fonte de Dados</h4>
            <a href="https://servicodados.ibge.gov.br" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
              API IBGE
            </a>
            <a href="https://agenciadenoticias.ibge.gov.br" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
              Agência IBGE
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Atualizaê. Feito com <Heart size={14} className={styles.heartIcon} /> no Brasil.</p>
        <p className={styles.disclaimer}>
          Notícias fornecidas pela API pública do IBGE.
        </p>
      </div>
    </footer>
  );
}
