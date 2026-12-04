export const dragState: { draggedCard: HTMLElement | null } = { draggedCard: null };

export function attachCardEvents(card: HTMLElement): void {
  card.addEventListener('dragstart', () => {
        dragState.draggedCard = card;
        setTimeout(() => card.classList.add('dragging'), 0);
    });

    card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        dragState.draggedCard = null;
    });

  card.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    showContextMenu(event.pageX, event.pageY, card);
    })
}

export function createCard(id: string, content: string): HTMLElement {
  const card = document.createElement('article');
  card.draggable = true;
  card.dataset.id = id;
  card.textContent = content;

  attachCardEvents(card);
  return card;
}

function editCard(card: HTMLElement): void {
  card.draggable = false;
  card.contentEditable = 'true';
  card.classList.add('editing');
  card.focus();

  const range = document.createRange();
  range.selectNodeContents(card);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);

  function finishEditing() {
    card.contentEditable = 'false';
    card.draggable = true;
    card.classList.remove('editing');
    card.textContent = card.textContent?.trim() ?? '';
    card.removeEventListener('blur', finishEditing);
    card.removeEventListener('keydown', handleKeydown);
    document.dispatchEvent(new CustomEvent('card-edited'));
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
      card.blur();
    }
  }

  card.addEventListener('blur', finishEditing);
  card.addEventListener('keydown', handleKeydown);
}

function showContextMenu(x: number, y: number, card: HTMLElement): void {
  closeContextMenu();

  const menu = document.createElement('div');
  menu.className = 'context-menu';
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;

  const editOption = document.createElement('button');
  editOption.type = 'button';
  editOption.className = 'context-menu-item';
  editOption.textContent = 'Edit';

  editOption.addEventListener('click', () => {
    closeContextMenu();
    editCard(card);
  })

  const deleteOption = document.createElement('button');
  deleteOption.type = 'button';
  deleteOption.className = 'context-menu-item';
  deleteOption.textContent = 'Delete';

  deleteOption.addEventListener('click', () => {
    card.remove();
    document.dispatchEvent(new CustomEvent('card-deleted'));
    closeContextMenu();
  });

  menu.appendChild(editOption);
  menu.appendChild(deleteOption);
  document.body.appendChild(menu);

  setTimeout(() => {
    document.addEventListener('click', closeContextMenu, { once: true });
  }, 0);
}

function closeContextMenu(): void {
  document.querySelector('.context-menu')?.remove();
}
