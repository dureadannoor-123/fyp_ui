'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Redirect to the landing page (static HTML)
    window.location.href = '/index.html';
  }, []);

  return null;
}

