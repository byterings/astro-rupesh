'use client';

import { useEffect, useRef, useState } from 'react';

export function SiteHeader() {
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = useRef(null);

  useEffect(() => setReady(true), []);

  function closeWithEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menu.current.focus();
    }
  }

  return (
    <header className="site-header">
      <nav className="wrap navigation" aria-label="Main navigation" onKeyDown={closeWithEscape}>
        <a className="brand" href="#home"><img src="/assets/logo.png" width="1376" height="227" alt="Astro Rupesh" /></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="links" hidden={!ready} ref={menu} onClick={() => setMenuOpen(open => !open)}>Menu</button>
        <div className="nav-links" id="links" onClick={event => {
          if (event.target.closest('a')) setMenuOpen(false);
        }}>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#faq">FAQs</a>
          <a className="button button-nav" href="#consultation">Make an enquiry <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  );
}

export function HeroMotion() {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => setReady(true), []);

  return (
    <button className="motion-toggle" type="button" hidden={!ready} data-paused={paused} onClick={() => setPaused(current => !current)}>
      {paused ? 'Resume animation' : 'Pause animation'}
    </button>
  );
}

export function ScrollMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const elements = [...document.querySelectorAll('[data-reveal]')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target.classList.replace('reveal-pending', 'is-revealed')) {
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.1 });

    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add('reveal-pending');
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      elements.forEach(element => element.classList.remove('reveal-pending', 'is-revealed'));
    };
  }, []);

  return null;
}

export function LegalButton({ dialogId, children }) {
  return (
    <button className="text-button" type="button" aria-haspopup="dialog" onClick={event => {
      event.currentTarget.focus({ preventScroll: true });
      document.getElementById(dialogId).showModal();
    }}>
      {children}
    </button>
  );
}

export function LegalDialog({ id, title, children }) {
  const dialog = useRef(null);
  const startedOnBackdrop = useRef(false);
  const titleId = id + '-title';

  return (
    <dialog
      className="legal-dialog"
      id={id}
      aria-labelledby={titleId}
      ref={dialog}
      onPointerDown={event => { startedOnBackdrop.current = event.target === event.currentTarget; }}
      onClick={event => {
        if (startedOnBackdrop.current && event.target === event.currentTarget) dialog.current.close();
        startedOnBackdrop.current = false;
      }}
    >
      <div className="legal-dialog-content">
        <h2 id={titleId}>{title}</h2>
        {children}
        <button className="button button-dark" type="button" data-dialog-close onClick={() => dialog.current.close()}>Close</button>
      </div>
    </dialog>
  );
}
