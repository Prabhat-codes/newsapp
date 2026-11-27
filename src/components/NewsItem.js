const site = (url) => new URL(url).hostname.replace(/^www\./, '');

const NewsItem = ({ title, url, author, points, comments, date }) => (
  <article className="card h-100">
    <div className="card-body d-flex flex-column">
      <h2 className="card-title h5">{title}</h2>
      <p className="card-text text-body-secondary small">
        {site(url)} &middot; {new Date(date).toLocaleDateString()} &middot; by {author}
        <br />
        {points} points &middot; {comments} comments
      </p>
      <a href={url} className="btn btn-primary mt-auto align-self-start" target="_blank" rel="noopener noreferrer">
        Read story
      </a>
    </div>
  </article>
);

export default NewsItem;
