import { attachCardEvents } from './card';

type CardData = { id: string; content: string; }
type BoardState = Record<string, CardData[]>;

export function saveBoard(): void {
    const state: BoardState = {};

    document.querySelectorAll('.kanban-col').forEach(col => {
        const columnId = (col as HTMLElement).dataset.columnId!;
        const cardList = col.querySelector('.card-list')!;
      const cards = Array.from(cardList.querySelectorAll('article')).map(card => ({
        id: (card as HTMLElement).dataset.id!,
        content: card.textContent?.trim() ?? '',
      }));
      state[columnId] = cards;
    });

    localStorage.setItem('board', JSON.stringify(state));
}

export function loadBoard(): void {
    const raw = localStorage.getItem('board');
    if (!raw) return;

    let state: BoardState;
    try {
        state = JSON.parse(raw);
    } catch {
        return;
    }

    for (const columnId in state) {
        const col = document.querySelector(`[data-column-id="${columnId}"]`);
        const cardList = col?.querySelector('.card-list');
        if (!cardList) continue;

      cardList.innerHTML = '';

      for (const { id, content } of state[columnId]) {
        const card = document.createElement('article');
        card.draggable = true;
        card.dataset.id = id;
        card.textContent = content;
        attachCardEvents(card);
        cardList.appendChild(card);
        }
    }
}

const filterInput = document.querySelector<HTMLInputElement>('.filter-input')!;

filterInput.addEventListener('input', () => {
  applyFilter(filterInput.value.trim().toLowerCase());
});

function applyFilter(query: string) {
  document.querySelectorAll<HTMLElement>('.card-list article').forEach((card) => {
    const text = card.textContent?.toLowerCase() ?? '';
    const matches = query === '' || text.includes(query);
    card.style.display = matches ? '' : 'none';
  });
}
