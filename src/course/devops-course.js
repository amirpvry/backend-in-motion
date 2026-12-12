const isDevopsCourse = new URLSearchParams(location.search).get('course') === 'devops';
if (isDevopsCourse) {
  const colors = ['#c9a56b', '#4fa46c', '#528dc0', '#df8c4e', '#8c69c0', '#35a59a', '#c96288', '#85964e'];
  curriculum.splice(0, curriculum.length, ...devopsKnowledge.chapters.map((chapter, index) => ({
    name: chapter,
    color: colors[index % colors.length],
    lessons: devopsKnowledge.topics.filter(topic => topic.chapter === chapter).map(topic => ({
      title: topic.title,
      summary: topic.summary,
      points: topic.points,
      example: topic.example,
      failure: devopsScenes[topic.topic_id].failure,
      decision: topic.next_step_action,
      level: topic.level,
      devopsTopic: topic
    }))
  })));
  let sceneIndex = 0;
  curriculum.forEach(chapter => chapter.lessons.forEach(lesson => {
    const scene = devopsScenes[lesson.devopsTopic.topic_id];
    sceneProfiles[lesson.title] = [scene.pattern, ...scene.nodes.map(node => `${node.label}:${node.shape}`)];
    sceneFailureTargets[lesson.title] = (sceneIndex++ % 4) + 1;
    componentDescriptions[lesson.title] = Object.fromEntries(scene.nodes.map(node => [
      node.label.toLowerCase().replace(/[^a-z0-9]+/g, '-'), node.description
    ]));
  }));
  document.title = 'DevOps Engineering, In Motion';
  document.querySelector('.brand').setAttribute('aria-label', 'DevOps Engineering, In Motion home');
  document.querySelector('.brand > span:last-child').innerHTML = 'devops<span class="brand-accent">.inMotion</span>';
  document.querySelector('.top-center').textContent = 'DEVOPS ENGINEERING FIELD GUIDE';
  document.querySelector('.workspace').setAttribute('aria-label', 'Illustrative DevOps engineering diagram');
  const existingSwitch = document.querySelector('.course-switch');
  if (existingSwitch) existingSwitch.href = 'index.html?course=devops';
}
