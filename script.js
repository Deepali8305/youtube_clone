// script.js (module)

const videoList = Array.from({length: 8}).map((_, i) => ({
  id: i+1,
  title: `Sample Video Title ${i+1} to test clamp and long text layout`,
  channel: `Channel ${i+1}`,
  channelAvatar: `https://i.pravatar.cc/100?img=${i+20}`,
  thumb: `https://picsum.photos/seed/v${i+1}/640/360`,
  duration: `${Math.floor(Math.random()*10)+1}:${(Math.floor(Math.random()*59)).toString().padStart(2, '0')}`,
  views: `${(Math.floor(Math.random()*9000)+1000).toLocaleString()} views`,
  date: `${(Math.floor(Math.random()*30)+1)} days ago`,
  src: `https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4`
}));

// Create Video card for home grid
function createCard(v) {
  const card = document.createElement('div');
  card.className = 'video-card';
  card.innerHTML = `
    <div class="thumb">
      <img src="${v.thumb}" alt="${v.title}">
      <div class="duration">${v.duration}</div>
    </div>
    <div class="info">
      <div class="channel"><img src="${v.channelAvatar}" alt="${v.channel}"/>${v.channel}</div>
      <div class="title">${v.title}</div>
    </div>
  `;
  card.addEventListener('click', () => openWatch(v));
  return card;
}

// Populate home video grid
function populateHome() {
  const grid = document.getElementById('videosGrid');
  grid.innerHTML = '';
  videoList.forEach(v => {
    const c = createCard(v);
    grid.appendChild(c);
  });
}

// Setup home tabs
function setupTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      // Could filter by category based on tab, here just refresh
      populateHome();
    });
  });
}

// Show watch view with video details
function openWatch(v) {
  // switch view
  document.getElementById('homeView').classList.add('hidden');
  const watch = document.getElementById('watchView');
  watch.classList.remove('hidden');

  // fill data
  document.getElementById('player').src = v.src;
  document.getElementById('videoTitle').textContent = v.title;
  document.getElementById('channelAvatar').src = v.channelAvatar;
  document.getElementById('channelName').textContent = v.channel;
  document.getElementById('videoStats').textContent = `${v.views} • ${v.date}`;
  document.getElementById('videoDescription').textContent = `This is a mock description for ${v.title}. It shows sample text.`;

  // fill comments
  const comments = document.getElementById('commentsList');
  comments.innerHTML = '';
  for (let i=0; i<5; i++) {
    const cm = document.createElement('div');
    cm.className = 'comment';
    cm.innerHTML = `
      <img class="avatar" src="https://i.pravatar.cc/60?img=${i+30}" alt="User"/>
      <div class="c-body">
        <div class="c-author">User ${i+1}</div>
        <div class="c-text muted">Great video! Learned a lot. 👍</div>
      </div>
    `;
    comments.appendChild(cm);
  }

  // related videos
  const related = document.getElementById('relatedList');
  related.innerHTML = '';
  videoList.filter(x=>x.id !== v.id).forEach(rv => {
    const rc = document.createElement('div');
    rc.className = 'related-card';
    rc.innerHTML = `
      <img src="${rv.thumb}" alt="${rv.title}">
      <div class="related-info">
        <div class="title">${rv.title}</div>
        <div class="meta muted">${rv.channel} • ${rv.views}</div>
      </div>
    `;
    rc.addEventListener('click', () => openWatch(rv));
    related.appendChild(rc);
  });
}

// Back to home when needed (optional)
function setupBackFromWatch() {
  // maybe implement a back button if needed
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  populateHome();
  setupTabs();
});
