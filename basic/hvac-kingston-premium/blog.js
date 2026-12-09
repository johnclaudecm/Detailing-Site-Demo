// Blog posts (demo copy). blog.html lists them; post.html?p=<slug> shows one.
const POSTS = [
  {
    slug: 'furnace-before-first-freeze',
    title: '5 furnace checks to do before Kingston\'s first freeze',
    tag: 'Heating', date: '2026-11-18', mins: 4, img: 'images/job-basement-furnace.jpg',
    excerpt: 'Most no-heat calls we get in December could have been caught in October. Here is what to look at in ten minutes.',
    body: [
      'Every year the first real cold snap brings the same calls: a furnace that ran fine in October goes quiet the night it drops to minus 15. Most of those calls trace back to a handful of things you can check yourself.',
      '## 1. Change the filter',
      'A clogged filter is the number one cause of a furnace shutting itself off. If you can\'t see light through it, swap it. Most homes need a new one every one to three months in winter.',
      '## 2. Clear the outside vents',
      'High-efficiency furnaces vent through two white pipes on the side of the house. Snow drifts and leaves can block them. Keep a metre clear around both.',
      '## 3. Test the thermostat',
      'Turn the heat up three degrees. You should hear the furnace start within a couple of minutes. If it doesn\'t, check the batteries before you call anyone.',
      '## 4. Listen for new noises',
      'Squeals, bangs or a burning smell that lasts more than the first run of the season are worth a look. Catching a worn motor now costs far less than an emergency call in January.',
      '## 5. Book a tune-up',
      'A yearly tune-up checks the burners, the heat exchanger and carbon monoxide levels. It\'s the cheapest way to avoid that midnight call.',
    ],
  },
  {
    slug: 'heat-pumps-kingston-winters',
    title: 'Do heat pumps actually work in a Kingston winter?',
    tag: 'Heat pumps', date: '2026-10-30', mins: 5, img: 'images/job-heat-pump-wall.jpg',
    excerpt: 'Short answer: the new cold-climate ones do. Here is what changed, what it costs to run, and when we\'d still keep a furnace as backup.',
    body: [
      'Ten years ago we told most customers a heat pump was a shoulder-season helper. That has changed. Today\'s cold-climate units keep heating well below minus 25.',
      '## What changed',
      'Variable-speed compressors and better refrigerants let modern units pull heat out of very cold air. They slow down instead of shutting off, which is also why they run so quietly.',
      '## What it costs to run',
      'For most Kingston homes on natural gas, a heat pump with the furnace as backup lands close to what you pay now, with central air included for summer. Homes on oil or electric baseboard usually save the most.',
      '## When to keep the furnace',
      'Older stone homes with little insulation, or houses on the far side of Wolfe Island, often do best with a dual-fuel setup: the heat pump handles most of the year and the furnace takes over on the coldest nights.',
      '## Rebates',
      'There are rebates for qualifying installs. We check what you\'re eligible for and file the paperwork for you.',
    ],
  },
  {
    slug: 'old-radiators-stone-homes',
    title: 'Keeping old radiators happy in Kingston\'s stone homes',
    tag: 'Boilers', date: '2026-10-08', mins: 3, img: 'images/job-boiler-manifold.jpg',
    excerpt: 'Cold rooms, clanking pipes and a boiler that never seems to stop. Most of it comes down to air, balance and one valve.',
    body: [
      'Downtown Kingston and Sydenham Ward are full of century homes heated by hot-water radiators. They\'re some of the most comfortable systems ever built, when they\'re set up right.',
      '## Bleed the air out',
      'If the top of a radiator is cold and the bottom is warm, there\'s air trapped inside. A radiator key and a cloth fixes it in a minute.',
      '## Balance the house',
      'Rooms near the boiler get hot first. Partly closing the valves on those radiators sends more heat to the far rooms. We do this with a thermometer in every room.',
      '## Watch the pressure',
      'Most home boilers like 12 to 15 PSI when cold. If yours keeps dropping, there\'s a leak somewhere worth finding before it becomes a ceiling stain.',
      '## Know when to upgrade',
      'A modern high-efficiency boiler can cut fuel use a lot while keeping every original radiator. We\'ll tell you honestly if yours has years left in it.',
    ],
  },
];
const fmtDate = (d) => new Date(d + 'T12:00').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric' });
const card = (p) => `<a class="post-card" href="post.html?p=${p.slug}"><span class="post-img"><img src="${p.img}" alt="" loading="lazy"></span><span class="post-meta">${p.tag} · ${p.mins} min read</span><h3>${p.title}</h3><p>${p.excerpt}</p><span class="post-more">Read article</span></a>`;

const list = document.querySelector('[data-posts]');
if (list) list.innerHTML = POSTS.slice(0, +list.dataset.posts || POSTS.length).map(card).join('');

const art = document.querySelector('[data-post]');
if (art) {
  const p = POSTS.find((x) => x.slug === new URLSearchParams(location.search).get('p')) || POSTS[0];
  document.title = `${p.title} | Brightwell Heating & Air`;
  document.querySelector('[data-post-title]').textContent = p.title;
  document.querySelector('[data-post-meta]').textContent = `${p.tag} · ${fmtDate(p.date)} · ${p.mins} min read`;
  document.querySelector('[data-post-img]').src = p.img;
  art.innerHTML = p.body.map((b) => (b.startsWith('## ') ? `<h2>${b.slice(3)}</h2>` : `<p>${b}</p>`)).join('');
  document.querySelector('[data-more]').innerHTML = POSTS.filter((x) => x !== p).map(card).join('');
}
