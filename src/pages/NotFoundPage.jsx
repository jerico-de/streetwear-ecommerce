import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="not-found-page__inner">
        <span className="not-found-page__code">404</span>
        <h1 className="not-found-page__title">Lost in the Dark</h1>
        <p className="not-found-page__sub">This page doesn't exist — or it's been dropped.</p>
        <Link to="/" className="not-found-page__btn">Back to Home</Link>
      </div>
    </main>
  );
}
