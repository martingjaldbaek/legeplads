/* Madder 🥪: Gregor Weichbrodt's Stullensimulator (stulle.app), used with his permission for this personal app.
 *
 * It is his built site mirrored unchanged into `stulle/` and shown in a full-screen iframe. The only changes are
 * the ones needed to run it here (see README.md): relative paths, no analytics, and the photo/sharing, gallery and
 * about links hidden. It keeps its own sound, saved sandwich (localStorage `stullen.*`) and bread picker.
 */
const CSS = `
.stulle-frame { position:absolute; left:0; right:0; top:env(safe-area-inset-top); bottom:0; width:100%;
  height:calc(100% - env(safe-area-inset-top)); border:0; display:block; background:#1f150d; }
`;

export default {
  id: 'stulle',
  title: 'Madder',
  icon: '🥪',
  color: '#a0522d',
  edge: '#1f150d',

  start(root, kit) {
    root.style.background = '#1f150d';
    kit.injectCSS(root, CSS);
    const f = document.createElement('iframe');
    f.className = 'stulle-frame';
    f.src = 'stulle/index.html';
    f.setAttribute('allow', 'autoplay');
    root.appendChild(f);
    // the page lives in its own document, so give it the focus for keyboard/wheel and audio unlock
    f.addEventListener('load', () => { try { f.contentWindow.focus(); } catch (e) {} });
    return () => { f.src = 'about:blank'; f.remove(); };
  },
};
