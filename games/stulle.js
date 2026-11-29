/* Madder 🥪: Gregor Weichbrodt's Stullensimulator (stulle.app), used with his permission for this personal app.
 *
 * It is his built site mirrored into `stulle/` (see README.md for the few changes). The tile navigates the whole app
 * to `stulle/index.html` instead of using an iframe: inside an iframe, iOS sized his viewport units against the
 * screen and cut off the top of the bread. As a top-level page it lays out exactly like stulle.app. A 🏠 link added
 * to that page (`#legeplads-home`) leads back here. It keeps its own sound and saved sandwich (localStorage `stullen.*`).
 */
export default {
  id: 'stulle',
  title: 'Madder',
  icon: '🥪',
  color: '#a0522d',
  edge: '#140d07',

  start(root) {
    root.style.background = '#140d07';
    // index.html explicitly: the offline cache holds "stulle/index.html", not the bare folder URL
    location.assign('stulle/index.html');
    return () => {};
  },
};
