'use client';

import { useState } from 'react';
import { ArrowIcon, BookmarkIcon, BookmarkedIcon } from '@/components/icons';

export default function CreatorProfileActions({ name }: { name: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <button className="btn btn-primary" onClick={() => alert(`Drafting outreach to ${name}...`)}>
        Draft outreach<ArrowIcon />
      </button>
      <button className="btn btn-ghost" onClick={() => setSaved(!saved)}>
        {saved ? <><BookmarkedIcon />Saved</> : <><BookmarkIcon />Save to shortlist</>}
      </button>
    </div>
  );
}
