'use strict';
function check(step, topic, alias) {
  if (step === 0 && !['Основы рисунка','Бумажная архитектура'].includes(topic)) return 'Выберите занятие.';
  if (step === 1 && (alias.trim().length < 2 || alias.trim().length > 40)) return 'Введите псевдоним длиной от 2 до 40 символов.';
  return '';
}
if (typeof module === 'object' && module.exports) module.exports = {check};
if (typeof document !== 'undefined') {
  const $ = (s) => document.querySelector(s);
  const form = $('form'), panels = [...form.querySelectorAll('section')];
  const topic = $('#topic'), alias = $('#alias'), error = $('#error');
  const next = $('#next'), prev = $('#prev'), done = $('#done');
  let step = 0;
  function draw() {
    error.textContent = '';
    for (const field of [topic,alias]) {field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby');}
    panels.forEach((panel,i) => {panel.hidden = i !== step;});
    prev.hidden = step === 0;
    next.textContent = step === 2 ? 'Подтвердить' : 'Далее';
    $('#review').textContent = topic.value + ' · ' + alias.value.trim();
    panels[step].querySelector('h2').focus();
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const message = check(step,topic.value,alias.value);
    if (message) {
      const field = step === 0 ? topic : alias;
      error.textContent = message; field.setAttribute('aria-invalid','true');
      field.setAttribute('aria-describedby','error');field.focus();return;
    }
    if (step < 2) { step += 1; draw(); return; }
    form.hidden = true; done.hidden = false;
    $('#receipt').textContent = 'Демо-запись: ' + topic.value + ', участник: ' + alias.value.trim() + '.';
    done.querySelector('h2').focus();
  });
  prev.addEventListener('click', () => { if (step > 0) {step -= 1;draw();} });
  $('#again').addEventListener('click', () => {form.reset();done.hidden=true;form.hidden=false;step=0;draw();});
}
