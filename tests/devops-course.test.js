const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('devops curriculum covers every source topic in its chapter', () => {
  const courseSwitch = {href: 'index.html?course=backend'};
  const elements = {
    '.brand': {setAttribute(){}},
    '.brand > span:last-child': {innerHTML: ''},
    '.top-center': {textContent: ''},
    '.workspace': {setAttribute(){}},
    '.course-switch': courseSwitch
  };
  const context = vm.createContext({
    URLSearchParams,
    location: {search: '?course=devops', pathname: '/'},
    document: {querySelector: selector => elements[selector]}
  });
  vm.runInContext('const curriculum = []; const sceneProfiles = {}; const sceneFailureTargets = {}; const componentDescriptions = {};', context);
  vm.runInContext(fs.readFileSync('src/course/devops-data.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('src/course/devops-scenes.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('src/course/devops-course.js', 'utf8'), context);

  assert.equal(vm.runInContext('curriculum.length', context), 8);
  assert.equal(vm.runInContext('curriculum.flatMap(x => x.lessons).length', context), 32);
  assert.equal(vm.runInContext('curriculum.flatMap(x => x.lessons).length === devopsKnowledge.topics.length', context), true);
  assert.equal(vm.runInContext('curriculum.every(c => c.lessons.every(l => l.devopsTopic && sceneProfiles[l.title] && componentDescriptions[l.title] && Number.isInteger(sceneFailureTargets[l.title])))', context), true);
  assert.equal(courseSwitch.href, 'index.html?course=devops');
  assert.equal(elements['.top-center'].textContent, 'DEVOPS ENGINEERING FIELD GUIDE');
  assert.match(elements['.brand > span:last-child'].innerHTML, /devops/);
});

test('every devops lesson has its own explained five-part scene', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync('src/course/devops-data.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('src/course/devops-scenes.js', 'utf8'), context);
  const result = vm.runInContext(`devopsKnowledge.topics.map(t => {
    const scene = devopsScenes[t.topic_id];
    return {id: t.topic_id, nodes: scene && scene.nodes, failure: scene && scene.failure};
  })`, context);

  for (const scene of result) {
    assert.ok(scene.nodes, scene.id);
    assert.equal(scene.nodes.length, 5, scene.id);
    assert.ok(scene.nodes.every(node => node.label && node.shape && node.description), scene.id);
    assert.ok(scene.failure, scene.id);
  }
  assert.equal(new Set(result.map(s => s.nodes.map(n => n.label).join('|'))).size, result.length);
});

test('devops refers to platform instead of duplicating key topics', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync('src/course/devops-data.js', 'utf8'), context);
  const titles = vm.runInContext('devopsKnowledge.topics.map(t => t.title)', context);
  assert.ok(titles.some(title => /Platform/i.test(title)));
  assert.equal(titles.filter(title => title === 'Pod, Deployment, Service mental model').length, 0);
  assert.equal(titles.filter(title => /GitOps model endpoint/i.test(title)).length, 0);
  assert.equal(titles.filter(title => /Docker Compose FastAPI/i.test(title)).length, 0);
});

test('catalog renders devops alongside the other field guides', () => {
  const root = {innerHTML: ''};
  const context = vm.createContext({
    URLSearchParams,
    location: {search: ''},
    localStorage: {getItem: () => null, setItem(){}},
    document: {
      body: {classList: {add(){}, toggle(){}, contains: () => false}},
      getElementById: id => id === 'catalog' ? root : {addEventListener(){}}
    }
  });
  vm.runInContext('const curriculum = [{name: "Foundations", lessons: [{title: "API Call"}]}];', context);
  vm.runInContext(fs.readFileSync('src/course/devops-data.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('src/course/platform-data.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('src/course/frontend-data.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('src/course/gpu-data.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('src/ui/catalog.js', 'utf8'), context);

  assert.match(root.innerHTML, /05 FIELD GUIDES/);
  assert.match(root.innerHTML, /\?course=devops/);
  assert.match(root.innerHTML, /DevOps Engineering/);
  assert.match(root.innerHTML, /8 CHAPTERS · 32 LESSONS/);
});
