localStorage.setItem("Project", "WIP");
let Project = localStorage.getItem("Project")
console.log(Project);

import { saveBoard, loadBoard } from "./local";
import { attachCardEvents, dragState } from "./card";

const lists = document.querySelectorAll('.card-list');

document.addEventListener('card-deleted', () => saveBoard());
document.addEventListener('card-edited', () => saveBoard());

document.querySelectorAll('article').forEach(attachCardEvents);
loadBoard();

lists.forEach(list => {
    const column = list.closest('.kanban-col');

    list.addEventListener('dragover', e => {
        e.preventDefault();
        column?.classList.add('drag-over')
    });

    list.addEventListener('dragleave', () => {
        column?.classList.remove('drag-over');
    });

    list.addEventListener('drop', e => {
        e.preventDefault();
        column?.classList.remove('drag-over');
        if (dragState.draggedCard) {
            list.appendChild(dragState.draggedCard);
            saveBoard();
        }
    })
})

const cardForm = document.querySelector<HTMLFormElement>('.card-form')!;

cardForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(cardForm);
  const title = (formData.get('title') as string)?.trim();
  const description = (formData.get('description') as string)?.trim();

  if (!title) return;

  const card = document.createElement('article');
  card.draggable = true;
  card.dataset.id = `c${Date.now()}`;
  card.textContent = description ? `${title} - ${description}` : title;

  attachCardEvents(card);

  const todoList = document.querySelector('[data-column-id="todo"] .card-list')!;
  todoList.appendChild(card);

  saveBoard();
  cardForm.reset();
})
