/**
 * Masonry layout for any `.masonry` grid (services archive, blog archive).
 *
 * The grid uses tiny rows (grid-auto-rows in CSS). Each card is placed in the
 * currently shortest column and spans as many rows as its height needs, so
 * cards keep their natural height and the order still reads left to right.
 * Without JavaScript the cards show as a tidy regular grid.
 *
 * Re-runs on every page, including pages reached through client-side navigation.
 */
let observers: ResizeObserver[] = [];

function layout(grid: HTMLElement) {
  const styles = getComputedStyle(grid);
  const rowHeight = parseFloat(styles.gridAutoRows);
  const gap = parseFloat(styles.rowGap);
  const columns = styles.gridTemplateColumns.split(' ').length;
  if (!rowHeight) return;

  const columnRows = new Array(columns).fill(1);
  for (const card of grid.children as HTMLCollectionOf<HTMLElement>) {
    const inner = (card.firstElementChild as HTMLElement) ?? card;
    const span = Math.ceil((inner.getBoundingClientRect().height + gap) / (rowHeight + gap));
    const column = columnRows.indexOf(Math.min(...columnRows));
    card.style.gridColumn = `${column + 1}`;
    card.style.gridRow = `${columnRows[column]} / span ${span}`;
    columnRows[column] += span;
  }
}

function initMasonry() {
  observers.forEach((observer) => observer.disconnect());
  observers = [];

  document.querySelectorAll<HTMLElement>('.masonry').forEach((grid) => {
    grid.classList.add('is-masonry');
    const run = () => layout(grid);
    run();

    // Re-run when the grid width changes (not its height, which the layout itself changes).
    let lastWidth = grid.clientWidth;
    const observer = new ResizeObserver(() => {
      if (grid.clientWidth !== lastWidth) {
        lastWidth = grid.clientWidth;
        run();
      }
    });
    observer.observe(grid);
    observers.push(observer);

    grid.querySelectorAll('img').forEach((img) => img.addEventListener('load', run));
    document.fonts?.ready.then(run);
  });
}

document.addEventListener('astro:page-load', initMasonry);
