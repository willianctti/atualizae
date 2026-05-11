import styles from './SkeletonLoader.module.css';

export function HeroSkeleton() {
  return (
    <div className={styles.heroSkeleton}>
      <div className={styles.heroMain}>
        <div className={styles.shimmer} />
      </div>
      <div className={styles.heroSide}>
        <div className={styles.heroSideItem}><div className={styles.shimmer} /></div>
        <div className={styles.heroSideItem}><div className={styles.shimmer} /></div>
        <div className={styles.heroSideItem}><div className={styles.shimmer} /></div>
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className={styles.cardSkeleton}>
      <div className={styles.cardImage}><div className={styles.shimmer} /></div>
      <div className={styles.cardBody}>
        <div className={`${styles.skeletonLine} ${styles.w30}`}><div className={styles.shimmer} /></div>
        <div className={`${styles.skeletonLine} ${styles.w100}`}><div className={styles.shimmer} /></div>
        <div className={`${styles.skeletonLine} ${styles.w80}`}><div className={styles.shimmer} /></div>
        <div className={`${styles.skeletonLine} ${styles.w60}`}><div className={styles.shimmer} /></div>
      </div>
    </div>
  );
}

export function GridSkeleton() {
  return (
    <div className={styles.gridSkeleton}>
      {[...Array(6)].map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
