import { useState } from 'react';
import { Search } from 'lucide-react';
import ExperienceCard from '@/components/experiences/ExperienceCard';
import { EXPERIENCES } from '@/lib/data';
import styles from '@/pages/EventsPage.module.css';

const ALL_TAGS = ['All', ...Array.from(new Set(EXPERIENCES.flatMap((e) => e.tags)))] as string[];

export default function ExperiencesPage() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');

  const filtered = EXPERIENCES.filter((exp) => {
    const matchSearch =
      exp.title.toLowerCase().includes(search.toLowerCase()) ||
      exp.shortDescription.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === 'All' || exp.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1>Curated Experiences</h1>
        <p>Hand-picked activities and date ideas from local vendors</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchWrap}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search experiences..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.tags}>
          {ALL_TAGS.map((tag: string) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`${styles.tagBtn} ${activeTag === tag ? styles.tagBtnActive : ''}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map((exp) => (
          <ExperienceCard key={exp.id} experience={exp} />
        ))}
      </div>
    </div>
  );
}
