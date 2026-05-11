'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { SearchCheck, Check } from 'lucide-react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import NewsGrid from './components/NewsGrid';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { HeroSkeleton, GridSkeleton } from './components/SkeletonLoader';
import Modal from './Modal';
import styles from './page.module.css';

const IBGE_BASE = 'https://servicodados.ibge.gov.br';
const IBGE_IMG_BASE = 'https://agenciadenoticias.ibge.gov.br';

interface NoticiaRaw {
  id: number;
  titulo: string;
  introducao: string;
  link: string;
  editorias: string;
  data_publicacao: string;
  imagens: string;
}

interface Noticia {
  id: number;
  titulo: string;
  introducao: string;
  link: string;
  editorias: string;
  data_publicacao: string;
  imageUrl: string | null;
}

function parseImageUrl(imagens: string): string | null {
  try {
    const parsed = JSON.parse(imagens);
    const path = parsed.image_intro || parsed.image_fulltext || '';
    if (!path) return null;
    return `${IBGE_IMG_BASE}/${path}`;
  } catch {
    return null;
  }
}

function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  // IBGE format: "11/05/2026 10:00:00"
  const parts = dateStr.split(' ');
  if (parts.length < 1) return dateStr;
  const dateParts = parts[0].split('/');
  if (dateParts.length !== 3) return dateStr;
  const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const day = dateParts[0];
  const monthIndex = parseInt(dateParts[1], 10) - 1;
  const year = dateParts[2];
  const month = months[monthIndex] || dateParts[1];
  const time = parts[1] ? parts[1].substring(0, 5) : '';
  return `${day} ${month} ${year}${time ? ` • ${time}` : ''}`;
}

function parseNoticia(raw: NoticiaRaw): Noticia {
  return {
    id: raw.id,
    titulo: raw.titulo,
    introducao: raw.introducao,
    link: raw.link,
    editorias: raw.editorias || '',
    data_publicacao: formatDate(raw.data_publicacao),
    imageUrl: parseImageUrl(raw.imagens || '{}'),
  };
}

function extractEditorias(noticias: Noticia[]): string[] {
  const set = new Set<string>();
  noticias.forEach((n) => {
    if (n.editorias) {
      n.editorias.split(';').forEach((e) => {
        const clean = e.replace(/^#+\s*/, '').trim();
        if (clean) set.add(clean);
      });
    }
  });
  return Array.from(set).sort();
}

async function fetchNoticias(page: number, qtd: number = 20): Promise<NoticiaRaw[]> {
  const res = await fetch(
    `${IBGE_BASE}/api/v3/noticias/?page=${page}&qtd=${qtd}`
  );
  if (!res.ok) throw new Error('Falha ao buscar notícias');
  const data = await res.json();
  return data.items || [];
}

export default function Home() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [editoriaAtiva, setEditoriaAtiva] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedNoticia, setSelectedNoticia] = useState<Noticia | null>(null);

  // Initial load
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const raw = await fetchNoticias(1, 25);
        setNoticias(raw.map(parseNoticia));
        if (raw.length < 25) setHasMore(false);
      } catch (err) {
        console.error('Erro ao carregar notícias:', err);
      }
      setLoading(false);
    };
    load();
  }, []);

  // Load more
  useEffect(() => {
    if (page === 1) return;
    const loadMore = async () => {
      setLoadingMore(true);
      try {
        const raw = await fetchNoticias(page, 20);
        const parsed = raw.map(parseNoticia);
        setNoticias((prev) => {
          const existingIds = new Set(prev.map((n) => n.id));
          const unique = parsed.filter((n) => !existingIds.has(n.id));
          return [...prev, ...unique];
        });
        if (raw.length < 20) setHasMore(false);
      } catch (err) {
        console.error('Erro ao carregar mais notícias:', err);
      }
      setLoadingMore(false);
    };
    loadMore();
  }, [page]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 600 &&
        hasMore &&
        !loadingMore &&
        !loading
      ) {
        setPage((p) => p + 1);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasMore, loadingMore, loading]);

  // Derived data
  const editorias = useMemo(() => extractEditorias(noticias), [noticias]);

  const filteredNoticias = useMemo(() => {
    let result = noticias;
    if (editoriaAtiva) {
      result = result.filter((n) =>
        n.editorias.toLowerCase().includes(editoriaAtiva.toLowerCase())
      );
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (n) =>
          n.titulo.toLowerCase().includes(q) ||
          n.introducao.toLowerCase().includes(q)
      );
    }
    return result;
  }, [noticias, editoriaAtiva, searchQuery]);

  const heroNoticias = filteredNoticias.slice(0, 4);
  const gridNoticias = filteredNoticias.slice(4);
  const maisLidas = noticias.slice(0, 5);

  const openModal = useCallback((noticia: Noticia) => {
    setSelectedNoticia(noticia);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setSelectedNoticia(null);
  }, []);

  return (
    <div className={styles.page}>
      <Header
        editorias={editorias}
        editoriaAtiva={editoriaAtiva}
        onEditoriaChange={setEditoriaAtiva}
        onSearch={setSearchQuery}
      />

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          {loading ? (
            <HeroSkeleton />
          ) : heroNoticias.length > 0 ? (
            <HeroSection noticias={heroNoticias} onNoticiaClick={openModal} />
          ) : null}
        </section>

        {/* Content Area */}
        <div className={styles.contentArea}>
          <div className={styles.contentMain}>
            {loading ? (
              <GridSkeleton />
            ) : gridNoticias.length > 0 ? (
              <NewsGrid noticias={gridNoticias} onNoticiaClick={openModal} />
            ) : (
              !loading && filteredNoticias.length === 0 && (
                <div className={styles.empty}>
                  <SearchCheck size={48} className={styles.emptyIcon} />
                  <h3>Nenhuma notícia encontrada</h3>
                  <p>Tente alterar o filtro ou a busca.</p>
                </div>
              )
            )}

            {loadingMore && (
              <div className={styles.loadingMore}>
                <div className={styles.spinner} />
                <span>Carregando mais notícias...</span>
              </div>
            )}

            {!hasMore && noticias.length > 0 && (
              <p className={styles.endMessage}>
                Você viu todas as notícias disponíveis <Check size={14} data-lucide-inline />
              </p>
            )}
          </div>

          <Sidebar
            maisLidas={maisLidas}
            editorias={editorias}
            editoriaAtiva={editoriaAtiva}
            onEditoriaChange={setEditoriaAtiva}
            onNoticiaClick={openModal}
          />
        </div>
      </main>

      <Footer />

      {selectedNoticia && (
        <Modal isOpen={modalOpen} onClose={closeModal} noticia={selectedNoticia} />
      )}
    </div>
  );
}