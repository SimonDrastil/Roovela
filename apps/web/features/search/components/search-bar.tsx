'use client';

import { useState } from 'react';
import { Input } from '@roovela/ui';
import { useSearchState } from '../state';
import { Button } from '@roovela/ui';
import { useI18n } from '@/i18n';

export function SearchBar() {
  const { query, setQuery } = useSearchState();
  const [draft, setDraft] = useState(query);
  const { t } = useI18n();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setQuery(draft);
      }}
      className="flex w-full items-center gap-3"
    >
      <Input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={t('search.placeholder')}
        className="flex-1"
      />
      <Button type="submit">Search</Button>
    </form>
  );
}
