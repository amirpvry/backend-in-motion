'use strict';

const advancedSteps = (() => {
  const request = [0, 'The LMS submits an exercise', 'The incoming POST describes the work. If the HTTP response times out, the LMS cannot infer whether a later commit happened.', ['Not saved', 'Not published', 'Not graded', 'Not delivered']];
  const commit = [1, 'The submission is durable', 'Django commits the submission. A later exception cannot roll this committed row back. An on_commit callback runs after the transaction, not inside it.', ['Saved', 'Not published', 'Not graded', 'Not delivered']];
  const publish = [2, 'The broker accepts the job', 'Django publishes a grading message. Broker acceptance is not the same as a saved grade.', ['Saved', 'Accepted', 'Not graded', 'Not delivered']];
  const grade = [3, 'The worker saves the grade', 'The worker processes the submission and commits the grade before attempting the result callback.', ['Saved', 'Processed', 'Saved', 'Not delivered']];
  const deliver = [4, 'The LMS receives the grade', 'The LMS accepts the callback. A stable result ID lets the LMS recognize a retry if the sender never sees the response.', ['Saved', 'Processed', 'Saved', 'Delivered']];
  const crash = [2, 'Crash: no job was published', 'The process stops before publication. The committed submission remains, but there is no broker message and no durable record to drive a retry in this version.', ['Saved', 'Not published', 'Not graded', 'Not delivered'], true];
  return {
    happy: [request, commit, publish, grade, deliver],
    lost: [request, commit, crash],
    callback: [request, commit, publish, grade,
      [4, 'The LMS rejects the callback', 'In this example the LMS returns a known failure before recording the result. Retry delivery of the saved result, not grading. After a timeout, the delivery outcome could be unknown instead.', ['Saved', 'Processed', 'Saved', 'Failed'], true]],
    outbox: [request,
      [1, 'One transaction saves both rows', 'Insert the submission and a pending outbox event in the same PostgreSQL transaction. If the transaction rolls back, neither row remains.', ['Saved', 'Not published', 'Not graded', 'Not delivered'], false, 'Pending'],
      [2, 'Crash: the pending event survives', 'The broker never received the job, but the committed outbox row still records what must be published.', ['Saved', 'Not published', 'Not graded', 'Not delivered'], true, 'Pending'],
      [2, 'The relay publishes after recovery', 'A relay finds the pending event, publishes it, then marks it sent after broker acknowledgment. A crash between those actions can cause duplicate delivery.', ['Saved', 'Accepted', 'Not graded', 'Not delivered'], false, 'Sent'],
      [3, 'The worker writes one logical result', 'Use a stable event ID or submission key and a database uniqueness guarantee. A retry or duplicate delivery must not record a second final grade.', grade[3], false, 'Sent'],
      [4, deliver[1], deliver[2], deliver[3], false, 'Sent']]
  };
})();
if (typeof module !== 'undefined') module.exports = {advancedSteps};

if (typeof document !== 'undefined') {
  const byId = id => document.getElementById(id);
  const scenario = byId('scenario');
  const stages = [...byId('flow').children];
  const previous = byId('previous');
  const next = byId('next');
  const complete = byId('complete');
  const storage = 'backend-advanced-completed-v1';
  const completionId = 'backend-advanced-0-0';
  let index = 0;

  function render() {
    const steps = advancedSteps[scenario.value];
    const [stage, title, copy, values, failure, outbox] = steps[index];
    const labels = ['Submission row', 'Grading job', 'Grade row', 'LMS callback'];
    const display = values.slice();
    if (outbox) { labels.push('Outbox event'); display.push(outbox); }
    stages.forEach((element, i) => {
      element.classList.toggle('seen', i < stage);
      element.classList.toggle('current', i === stage);
      element.classList.toggle('failure', i === stage && Boolean(failure));
      if (i === stage) element.setAttribute('aria-current', 'step');
      else element.removeAttribute('aria-current');
    });
    byId('step-index').textContent = `STEP ${index + 1} / ${steps.length}${failure ? ' · FAILURE' : ''}`;
    byId('step-title').textContent = title;
    byId('step-description').textContent = copy;
    byId('step-state').replaceChildren(...labels.map((label, i) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const value = document.createElement('dd');
      term.textContent = label;
      value.textContent = display[i];
      row.append(term, value);
      return row;
    }));
    previous.disabled = index === 0;
    next.disabled = index === steps.length - 1;
  }
  function start() { index = 0; render(); }
  scenario.addEventListener('change', start);
  byId('replay').addEventListener('click', start);
  previous.addEventListener('click', () => { if (index > 0) index--; render(); });
  next.addEventListener('click', () => { if (index < advancedSteps[scenario.value].length - 1) index++; render(); });
  complete.checked = localStorage.getItem(storage) === JSON.stringify([completionId]);
  complete.addEventListener('change', () => localStorage.setItem(storage, JSON.stringify(complete.checked ? [completionId] : [])));
  if (localStorage.getItem('backend-theme') === 'dark') document.body.classList.add('dark');
  byId('theme').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('backend-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  });
  render();
}
