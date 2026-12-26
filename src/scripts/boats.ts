import { list, most } from '../data/boats';

const $ = <T extends HTMLElement>(id: string) =>
  document.getElementById(id) as T;
const text = JSON.parse($('text').textContent!);
const less = $<HTMLButtonElement>('less');
const more = $<HTMLButtonElement>('more');
const months = [...$('months').querySelectorAll('button')];
let people = Number($('people').textContent);
let month = months.findIndex((button) => button.ariaPressed === 'true');

function show() {
  $('people').textContent = String(people);
  less.disabled = people === 1;
  more.disabled = people === most;
  months.forEach((button, i) => (button.ariaPressed = String(i === month)));
  $('list').innerHTML = list(text.boats, people, month);
}

less.addEventListener('click', () => {
  people--;
  show();
});
more.addEventListener('click', () => {
  people++;
  show();
});
months.forEach((button, i) =>
  button.addEventListener('click', () => {
    month = i;
    show();
  }),
);
