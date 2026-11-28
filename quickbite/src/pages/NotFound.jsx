import { Link } from "react-router-dom";

import BackButton from "../components/BackButton";

export default function NotFound() {
  return (
    <section className="page-empty">
      <BackButton label="Back" />
      <h2>404</h2>
      <p>Page not found.</p>
      <Link to="/" className="primary-btn">
        Back Home
      </Link>
    </section>
  );
}
