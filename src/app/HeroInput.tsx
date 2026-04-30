'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowIcon } from '@/components/icons';

export default function HeroInput() {
  const [url, setUrl] = useState('');
  const router = useRouter();

  return (
    <form
      className="url-input-hero"
      onSubmit={(e) => {
        e.preventDefault();
        router.push('/discover');
      }}
    >
      <input
        type="text"
        placeholder="Paste your store URL — e.g. monvignoble.fr"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Find creators<ArrowIcon />
      </button>
    </form>
  );
}
