import React from "react";

function Footer({ onSecretClick }) {
  return (
    <footer className="text-center py-4 text-muted mt-5">
      <p>
        © 2025 Gustav Keller •{" "}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onSecretClick();
          }}
          className="text-muted text-decoration-none"
          title="Klicka inte här..."
        >
          Hemlig knapp ✨
        </a>
      </p>
    </footer>
  );
}

export default Footer;
