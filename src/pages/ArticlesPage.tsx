import '../styles/articles.css';

interface ArticleItem {
  id: string;
  title: string;
  category: string;
  date: string;
  publication: string;
  image: string;
  href?: string;
  imagePosition?: string;
}

const ARTICLES: ArticleItem[] = [
  {
    id: 'your-name-4k',
    title: 'Review Your Name Remastered 4K: Kisah Cinta Lintas Waktu yang Masih Bikin Merinding',
    category: 'Movie Review',
    date: '4 Dec 2026',
    publication: 'PlayStopRewatch',
    image: '/assets/article-your-name.png',
    href: 'https://playstoprewatch.com/review/review-your-name-remastered-4k-salin/',
  },
  {
    id: 'blue-lock',
    title: 'Review Blue Lock Live Action: Setia dengan Anime, tapi Kurang Menggigit',
    category: 'Movie Review',
    date: '17 Nov 2026',
    publication: 'PlayStopRewatch',
    image: '/assets/article-blue-lock.png',
    href: 'https://playstoprewatch.com/review/review-blue-lock-live-action-salin/',
  },
  {
    id: '5-centimeters-per-second',
    title: 'Review Film 5 Centimeters Per Second Live Action: Refleksi Cinta, Waktu, dan Masa Lalu',
    category: 'Movie Review',
    date: '23 Jan 2026',
    publication: 'PlayStopRewatch',
    image: '/assets/article-5cm.png',
    href: 'https://playstoprewatch.com/review/5-centimeters-per-second-live-action-review/',
  },
  {
    id: 'transjakarta-pids',
    title: 'Utilizing Transjakarta (Indonesia) Passenger Information Displays System',
    category: 'Case Study',
    date: '8 Nov 2025',
    publication: 'Medium',
    image: '/assets/article-transjakarta.png',
    href: 'https://medium.com/@nearfrhn/utilizing-transjakarta-indonesia-passenger-information-displays-system-d2b9c5e46358',
  },
  {
    id: 'case-study-spacing',
    title: 'Case Study: Spacing',
    category: 'Case Study',
    date: '14 Dec 2021',
    publication: 'Medium',
    image: '/assets/article-spacing.png',
    href: 'https://medium.com/@nearfrhn/case-study-spacing-a831129ccf50',
    imagePosition: '35% 50%',
  },
];

export function ArticlesPage() {
  return (
    <div className="articles-page">
      <h1 className="sr-only">Articles — Nugi Farhan</h1>

      <div className="articles-container">
        <p className="articles-intro">
          In my free time, I enjoy writing as a form of expression and entertainment. For anime
          reviews, I write for PlayStopRewatch.
        </p>

        <ul className="articles-list">
          {ARTICLES.map((article, index) => {
            const cardContent = (
              <>
                <div className="article-thumb">
                  <img
                    src={article.image}
                    alt=""
                    width={136}
                    height={136}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    loading={index >= 3 ? 'lazy' : undefined}
                    style={
                      article.imagePosition
                        ? { objectPosition: article.imagePosition }
                        : undefined
                    }
                  />
                </div>

                <div className="article-body">
                  <h2 className="article-title">{article.title}</h2>

                  <ul className="article-tags" aria-label="Article metadata">
                    <li className="article-tag">{article.category}</li>
                    <li className="article-tag">{article.date}</li>
                    <li className="article-tag">{article.publication}</li>
                  </ul>
                </div>
              </>
            );

            return (
              <li key={article.id} className="article-card-slot">
                {article.href ? (
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="article-card article-card--link"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <article className="article-card">{cardContent}</article>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
