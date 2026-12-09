/* "Watch how": each move on film. The video plays in YouTube (on the phone, the YouTube app); the thumbnail comes
   lazily from YouTube, and offline the card stays whole without it and says it needs internet. Swaps with no chosen
   video get a YouTube search instead. Every ID is written in exercises.js or program.js, never made up here. */
import { h, t, exName, ALTS } from './core.js';

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.8v12.4L18.6 12z"/></svg>';
const FIND = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.6"/><path d="M14.8 14.8l4.6 4.6"/></svg>';
const OUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6.5h8v8M17.5 6.5L6.5 17.5"/></svg>';
/* Moves offered as swaps: the ones without a video of their own get the search */
const SWAPS = new Set([].concat(...Object.values(ALTS)));
export const NOTE = "Follow the app's cues if the video differs: ribs down, no arching.";

/* The whole document knows when the phone is offline, so every card drops its thumbnail at once */
function net() {
  const off = navigator.onLine === false;
  document.documentElement.classList.toggle('offline', off);
  if (!off) document.querySelectorAll('.wthumb img.fail').forEach(i => { const s = i.src; i.classList.remove('fail'); i.src = ''; i.src = s; });
}
addEventListener('online', net); addEventListener('offline', net); net();

const watchUrl = (id) => 'https://www.youtube.com/watch?v=' + id;
const findUrl = (e) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to ' + e.name.toLowerCase()).replace(/%20/g, '+');

/* The films for a move: its own, or one search when it is a swap without one; none for Programme 1's retired moves */
export function filmsOf(e) {
  if (!e) return [];
  if (e.video) return [].concat(e.video);
  return SWAPS.has(e.id) ? [{ find: true }] : [];
}
function thumb(v) {
  const img = v.find ? null : h('img', { src: 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg', alt: '', loading: 'lazy', decoding: 'async', onerror: (ev) => ev.currentTarget.classList.add('fail') });
  return h('span.wthumb' + (v.find ? '.find' : ''), null, img, h('span.wplay', { html: v.find ? FIND : PLAY }));
}
/* A link out: a new tab, which the phone hands to the YouTube app */
function out(v, e, name) {
  return {
    href: v.find ? findUrl(e) : watchUrl(v.id), target: '_blank', rel: 'noopener noreferrer',
    'aria-label': v.find ? t('Find a video: {n}', { n: name }) : t('Watch how: {n}, {by}', { n: v.part ? t(v.part) : name, by: v.by })
  };
}

/* The card in the exercise sheet, after the cues: thumbnail, "Watch how" and the channel, then the line about the cues */
export function watchBlock(e) {
  const vs = filmsOf(e); if (!vs.length) return null;
  const name = exName(e);
  return h('section.watch', null,
    ...vs.map(v => h('a.wcard' + (v.find ? '.find' : ''), out(v, e, name),
      thumb(v),
      h('span.wtxt', null,
        h('b', { text: v.find ? t('Find a video') : t('Watch how') }),
        v.part ? h('span.wpart', { text: t(v.part) }) : null,
        h('span.lab.wby', { text: v.find ? t('YouTube search') : v.by }),
        h('span.lab.woff', { text: t('Needs internet') })),
      h('span.wgo', { html: OUT }))),
    ...vs.filter(v => v.note).map(v => h('p.wnote.own', { text: t(v.note) })),
    h('p.wnote', { text: t(NOTE) }));
}

/* Live session mode: a chip in the top bar beside End, so the drawing keeps its room. Two films, two thumbnails. */
export function watchChip(e) {
  const vs = filmsOf(e); if (!vs.length) return null;
  const name = exName(e), v = vs[0];
  const txt = h('span.wtxt', null,
    h('b', { text: v.find ? t('Find a video') : t('Watch how') }),
    h('span.lab.wby', { text: v.find ? t('YouTube search') : vs.length > 1 ? t('{n} videos', { n: vs.length }) : v.by }),
    h('span.lab.woff', { text: t('Needs internet') }));
  if (vs.length === 1) return h('a.lvwatch' + (v.find ? '.find' : ''), out(v, e, name), txt, thumb(v));
  return h('span.lvwatch.multi', null, txt, ...vs.map(x => h('a.wmini', out(x, e, name), thumb(x))));
}

/* A warm-up line: the thumbnail, named in full for the screen reader, and any words that belong in the link */
export function watchMini(v, name, ...kids) {
  return h('a.wmini', out(v, null, name), thumb(v), ...kids);
}
