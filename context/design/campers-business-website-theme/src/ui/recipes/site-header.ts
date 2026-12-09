import { tv } from '../lib/tv';

/** Kopfzeile mit Skip-Link. Aktuelle Seite: aria-current="page" am Link. */
export const siteHeader = tv({
  slots: {
    skipLink: 'fixed top-[-64px] left-3 z-50 rounded-full bg-card px-4 py-2 text-label text-primary-strong focus:top-3',
    base: 'text-content-primary',
    inner: 'mx-auto flex min-h-20 max-w-content flex-wrap items-center gap-x-7 gap-y-3 px-gutter py-3.5',
    logo: 'flex items-center gap-2.5 font-heading text-[21px] font-extrabold tracking-tight text-content-primary no-underline',
    logoMark: 'grid h-[38px] w-10 place-items-center rounded-blob bg-meadow text-content-inverse',
    nav: 'flex flex-auto flex-wrap justify-end gap-1',
    navLink: 'inline-flex h-11 items-center rounded-full px-3.5 text-body font-semibold text-content-primary no-underline transition-smooth hover:bg-card aria-[current=page]:bg-card',
    actions: 'flex items-center gap-2',
  },
});
