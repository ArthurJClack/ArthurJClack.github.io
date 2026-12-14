/* Landing menu: original 3D ringworld (three.js) behind a glowing, centred menu.
   Menu picks jump to the matching section of the page; Projects shows cards in the menu itself. */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- content ---------- */
    // Each entry: [label, line 1, line 2, children?, url?]. 'target' jumps to a page section.
    var TREE = [
        { label: 'Projects', cards: true, target: '#projects' },
        { label: 'Experience', target: '#experience', l1: 'Where I have worked.', l2: 'UW, Blue Origin, King County.', kids: [
            ['UW', 'Software Developer Intern, July 2025 to now.', 'Go, TypeScript, PostgreSQL and AWS. Requirements to release on a web app for UW staff.'],
            ['Blue Origin', 'Security and Onsite IT Support, Sep 2024 to Jan 2025.', 'Built an internal web app tied to access-control systems, used by 25,000+ employees.'],
            ['King County', 'Contract Specialist Intern II, Mar to Dec 2023.', '600+ contracts with zero compliance issues. Led 4 interns on a compliance database.']
        ] },
        { label: 'Skills', target: '#skills', l1: 'What I work with.', l2: 'Languages, engines, ML, crypto.', kids: [
            ['Languages', 'C++, C#, Python, Go, TypeScript, JavaScript, Java, GDScript, SQL.', ''],
            ['Engines', 'Unreal Engine 4/5, Godot 4, Jolt Physics, Steamworks.', 'Leaflet and Node.js too.'],
            ['Tools', 'Git, AWS, PostgreSQL, Jira, Blender, CAD and 3D printing, Linux.', ''],
            ['Practices', 'Agile, networking and replication, physics simulation.', 'Procedural generation, shaders, requirements gathering.'],
            ['Machine learning', 'Teaching cars to drive, weight-space programming, tuning neural nets.', 'Shitbox Rally AI Lab is where it lives; ApplyBot uses language models too.'],
            ['Cryptography', 'Hashing, encryption, signatures and keeping secrets safe in code.', 'Studying how it works and how to use it without getting it wrong.']
        ] },
        { label: 'About', target: '#about', l1: 'Who I am.', l2: 'Student, builder.', kids: [
            ['Bio', 'Computer Science and Systems at the University of Washington, class of 2027.', 'Heading toward embedded and safety-critical software.'],
            ['Education', 'B.S. Computer Science and Systems, UW, expected spring 2027.', 'A.A. Computer Science, Tacoma Community College, GPA 3.9.', null, '#education'],
            ['Hobbies', 'Muay Thai, working on cars, guitar.', '']
        ] },
        { label: 'Contact', target: '#contact', l1: 'Get in touch.', l2: 'Open to software and embedded roles.', kids: [
            ['Email', 'arthurjamesclack@gmail.com', 'Seattle or remote.', 'mailto:arthurjamesclack@gmail.com'],
            ['GitHub', 'github.com/ArthurJClack', 'Opens in a new tab.', 'https://github.com/ArthurJClack'],
            ['LinkedIn', 'linkedin.com/in/arthurclack333', 'Opens in a new tab.', 'https://www.linkedin.com/in/arthurclack333/']
        ] },
        { label: 'Resume', target: '#resume', l1: 'The one-pager.', l2: 'View it or download the PDF.' }
    ];

    // The five artifacts come first, in order. Everything else follows.
    var PROJECTS = [
        { a: 1, n: 'This Portfolio', st: 'Live', d: 'The site you are on. Hand-written HTML, CSS and vanilla JavaScript with no framework or build step, on GitHub Pages.', t: ['HTML', 'CSS', 'JavaScript'], l: [['Code', 'https://github.com/ArthurJClack/ArthurJClack.github.io']] },
        { a: 2, n: 'ApplyBot', st: 'In progress', d: 'A job application assistant with a desktop app. It finds postings from sources like Greenhouse, Lever and Ashby, scores the fit, tailors a resume and cover letter from one plain-text profile file (a code-level guard rejects invented facts), and fills in the application form in a real browser. Live mode works through a queue of jobs from a Firefox extension and picks up where it left off after a restart. You review before anything is sent. Works with OpenAI, Anthropic, Gemini or local Ollama models, or with no AI at all.', t: ['Python', 'Playwright', 'LLM APIs', 'MCP'], l: [['Code', 'https://github.com/ArthurJClack/applybot']] },
        { a: 3, n: 'wetwaresuite', st: 'v0.2.2 released', d: 'An all-in-one, lightweight software suite: CAD and blueprints, 3D printing, photo and paint, 3D modeling and sculpting, audio, video, game assets, office, circuits, maps and a universal file toolkit. 13 small standalone apps on one shared core that hand work to each other. Offline, no account, installers for Windows, macOS and Linux, and Claude can drive every app over MCP. GPL-3.0.', t: ['C++20', 'Rust', 'MCP'], l: [['Download', 'https://github.com/ArthurJClack/wetwaresuite/releases/latest'], ['Code', 'https://github.com/ArthurJClack/wetwaresuite']] },
        { a: 4, n: 'Articulate', st: 'Team of 2', d: 'A pronunciation practice app built for a friend who grew up speaking Ukrainian and wants a closer American accent. Practice by reading, listening or speaking, and a speech model in the browser colors each sound green to red. Recordings never leave the phone. I built the practice side: Speak, Listen and Read.', t: ['JavaScript', 'ONNX Runtime Web', 'Speech scoring'], l: [['Code', 'https://github.com/iiSurf/articulate']] },
        { a: 5, n: 'SECRET (working title)', st: 'In development', d: 'A Pacific Northwest cyberpunk CRPG in the spirit of Baldur\'s Gate 3, in Godot 4 with a PS1-era look. So far: real Seattle and Tacoma streets from OpenStreetMap full of people living daily routines and walk-in shops, a Cyberpunk RED-style character creator, turn-based fights on foot and in cars, real ballistics, multi-floor stealth levels in the style of Metal Gear Solid, and the first two missions.', t: ['Godot 4', 'OpenStreetMap', 'Turn-based'], l: [] },
        { n: 'Shitbox Rally', st: 'v0.7.7.21 released', d: 'A rally game about tired old cars on endless procedurally generated stages with pace notes and a PS1/PS2-era look. Built from the physics up in Godot 4 with Jolt: 14 road surfaces, real roads from California, Colorado, the Alps and Washington, parts that wear out and damage that sticks, night driving and weather. Steam and LAN multiplayer, split-screen, CB-radio voice chat, a car radio for your friends, and force feedback for MOZA, Fanatec, Logitech, Thrustmaster and Simagic wheels. 179 cars, a race track with laps, a garage computer with an ECU tuning app, a repair guide and an AI Lab where driving brains learn to drive. Lately: a realism pass (real tire data, turbo maps and gear sets) and dozens of optimization passes, each proven to change nothing but speed, plus an in-game benchmark that reports to a stats server.', t: ['Godot 4', 'Jolt', 'Steamworks', 'Shaders'], l: [['Download', 'https://github.com/ArthurJClack/shitboxrally-releases/releases/latest'], ['Releases', 'https://github.com/ArthurJClack/shitboxrally-releases']] },
        { n: 'Gunfighter', st: 'Playable build', d: 'A game for Windows with a ready-to-run build: download the zip, unzip it anywhere and run it. It updates itself from the menu.', t: [], l: [['Download', 'https://github.com/ArthurJClack/gunfighterpublic/releases/latest']] },
        { n: 'FOR/AGAINST', st: 'Playable builds', d: 'Squad-based real-time tactics with a PS2 look: house clearing, drones, long-range fights and realistic ballistics, with smart AI and no tile grid.', t: ['Godot 4', 'Real-time tactics', 'AI'], l: [['Releases', 'https://github.com/ArthurJClack/mars/releases']] },
        { n: 'SHELLS', st: 'Gunplay demo', d: 'A survival horror shooter on a dead colony ship. The first slice is a firing range built to get the guns right: simulated rounds with drop and drag, ammo types loaded by magazine, and fully procedural gun handling.', t: ['Godot 4', 'Jolt', 'Ballistics'], l: [['Releases', 'https://github.com/ArthurJClack/shells-release']] },
        { n: 'Cat Game', st: 'Prototype', d: 'A first-person cat puzzle game where everything is procedural: the cat model, its animation and the levels. The cat has weight and momentum, with hops, aimed leaps and pounces.', t: ['Godot 4', 'Procedural animation'], l: [['Code', 'https://github.com/ArthurJClack/catgame']] },
        { n: 'HQ', st: 'Released', d: 'The team app for Fish Market Studios, the small studio these games are made under. One Go program that opens in your browser with no server to run: a dashboard for every game, one-click update, push and publish, a project board, a change feed and team chat.', t: ['Go', 'GitHub API', 'Git'], l: [['Code', 'https://github.com/ArthurJClack/devsuite']] },
        { n: 'Rich Tuned Motorsports', st: 'Client website', d: 'A website for Rich Tuned Motorsports, a car tuning shop in Lakewood, WA.', t: [], l: [] },
        { n: 'Cleaning company software', st: 'In progress', d: 'Software for running a cleaning company. The foundation is built: staff sign-in with two-factor authentication, team roles, an audit log, notifications and settings.', t: ['Next.js', 'TypeScript', 'Prisma'], l: [] },
        { n: 'BinaryIDE', st: 'Released', d: 'An editor for writing LC-3 programs in straight machine code. Every line is decoded as you type, split into its fields and labeled with its memory address.', t: ['JavaScript', 'Desktop app', 'LC-3'], l: [['Download', 'https://github.com/ArthurJClack/binaryide/releases/latest'], ['Code', 'https://github.com/ArthurJClack/binaryide']] },
        { n: 'WA Commute Crash Risk', st: 'Live', d: 'Maps every fatal traffic crash in Washington from 2010 to 2024 using NHTSA data and estimates your odds of a crash on your own commute. Map it as points or a heat map, filter by cause, and compare alternate routes.', t: ['JavaScript', 'Leaflet', 'Open data'], l: [['Live app', 'https://arthurjclack.github.io/wa-commute-crash-risk/'], ['Code', 'https://github.com/ArthurJClack/wa-commute-crash-risk']] },
        { n: 'AUTO3D', st: 'In progress', d: 'A website for sharing 3D models of car parts, built for 3D printing and fabrication.', t: ['Web', 'CAD', '3D printing'], l: [['Code', 'https://github.com/ArthurJClack/AUTO3D']] },
        { n: 'ML and cryptography', st: 'Hands-on', d: 'I teach cars to drive with machine learning: small neural nets that learn from the road, tuned until they hold a line. I also work in weight space, shaping a network by programming its weights directly instead of only training them. Cryptography is the other thing I am studying, learning how hashing, encryption and signatures work and how to use them safely in real software.', t: ['Neural networks', 'Weight-space programming', 'Cryptography'], l: [] }
    ];

    /* ---------- DOM ---------- */
    function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; }

    var root = el('header', 'rm rm-overlay');
    root.innerHTML =
        '<canvas class="rm-gl" aria-hidden="true"></canvas><div class="rm-shade"></div>' +
        '<div class="rm-ui"><h1>ARTHUR<br> CLACK</h1><div class="rm-sub">SOFTWARE DEVELOPER</div>' +
        '<nav class="rm-menu" id="rmMenu" aria-label="Main menu"></nav><div class="rm-panel" id="rmPanel" aria-live="polite"></div><div class="rm-cards" id="rmCards"></div></div>' +
        '<nav class="rm-quick" aria-label="Quick links"><a href="resume.pdf" target="_blank" rel="noopener">Resume</a><a href="mailto:arthurjamesclack@gmail.com">Email</a><a href="https://www.linkedin.com/in/arthurclack333/" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/ArthurJClack" target="_blank" rel="noopener">GitHub</a></nav>' +
        '<button type="button" class="rm-gate" id="rmGate" aria-label="Arthur Clack, software developer. Open the menu."><b>ARTHUR CLACK</b><span>TAP TO START</span></button>';
    document.body.appendChild(root);

    var menu = root.querySelector('#rmMenu'), panel = root.querySelector('#rmPanel'), cardsEl = root.querySelector('#rmCards');
    var gate = root.querySelector('#rmGate'), sub = root.querySelector('.rm-sub');
    var stack = [], current = TREE, inCards = false, lastFocus = null;

    function cardHTML(p) {
        return '<div class="rm-card' + (p.a ? ' art' : '') + '">' + (p.a ? '<div class="no">Artifact ' + p.a + '</div>' : '') + '<h3>' + p.n + '</h3>' + (p.st ? '<div class="st">' + p.st + '</div>' : '') +
            '<p>' + p.d + '</p>' + (p.t.length ? '<div class="tg">' + p.t.map(function (x) { return '<i>' + x + '</i>'; }).join('') + '</div>' : '') +
            (p.l.length ? '<div class="ln">' + p.l.map(function (k) { return '<a href="' + k[1] + '" target="_blank" rel="noopener">' + k[0] + '</a>'; }).join('') + '</div>' : '') + '</div>';
    }
    var arts = PROJECTS.filter(function (p) { return p.a; }), rest = PROJECTS.filter(function (p) { return !p.a; });
    cardsEl.innerHTML =
        '<div class="rm-cardbar"><button type="button" class="rm-back" id="rmBack">\u25c4 Back</button><h2>Projects</h2><button type="button" class="rm-back" id="rmMore">Full details</button></div>' +
        '<div class="rm-grid rm-arts">' + arts.map(cardHTML).join('') + '</div>' +
        '<h2 class="rm-more">More projects</h2>' +
        '<div class="rm-grid">' + rest.map(cardHTML).join('') + '</div>';

    /* ---------- menu logic ---------- */
    function itemLines(it) {
        if (it.kids && it.target && !it.l1) return ['', ''];
        return [it.l1 || it[1] || '', it.l2 || it[2] || ''];
    }
    function show(label, a, b, withCopy) {
        panel.innerHTML = '<h2></h2><p></p><p></p>';
        panel.querySelector('h2').textContent = label;
        var ps = panel.querySelectorAll('p');
        ps[0].textContent = a || ''; ps[1].textContent = b || '';
        if (withCopy) {
            var c = el('button', 'rm-copy', 'Copy address');
            c.type = 'button';
            c.onclick = function (e) {
                e.stopPropagation();
                var done = function () { c.textContent = 'Copied'; };
                try { navigator.clipboard.writeText(withCopy).then(done, function () { c.textContent = withCopy; }); } catch (x) { c.textContent = withCopy; }
            };
            panel.appendChild(c);
        }
    }
    function mark(node) { menu.querySelectorAll('button, a').forEach(function (x) { x.classList.toggle('on', x === node); }); }

    /* ---------- pages: the site's sections open as panels over the ring ---------- */
    var pages = document.getElementById('pages');
    var pageOpen = false, baseTitle = document.title;
    var bar = el('div', 'rm-pagebar');
    var pbBack = el('button', '', '\u25c4 Menu');
    pbBack.type = 'button';
    bar.appendChild(pbBack);
    // links to every page, so you can move between them without going back to the menu
    var pbNav = el('nav');
    pbNav.setAttribute('aria-label', 'Pages');
    [['#about', 'About'], ['#experience', 'Experience'], ['#projects', 'Projects'], ['#skills', 'Skills'], ['#education', 'Education'], ['#resume', 'Resume'], ['#contact', 'Contact']].forEach(function (p) {
        var a = el('a', '', p[1]);
        a.href = p[0];
        a.addEventListener('click', function (e) { e.preventDefault(); goTo(p[0], true); });
        pbNav.appendChild(a);
    });
    bar.appendChild(pbNav);
    if (pages) pages.insertBefore(bar, pages.firstChild);

    var pushed = false;
    function openPage(node) {
        Array.prototype.forEach.call(pages.querySelectorAll('section'), function (s) { s.classList.toggle('on', s === node); });
        pages.classList.add('on');
        pages.scrollTop = 0;
        Array.prototype.forEach.call(pbNav.children, function (a) {
            var cur = a.getAttribute('href') === '#' + node.id;
            if (cur) { a.setAttribute('aria-current', 'page'); if (a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'center' }); }
            else a.removeAttribute('aria-current');
        });
        if (!pageOpen) pbBack.focus();
        pageOpen = true;
        pauseRing();
        root.classList.add('rm-paged');
        root.querySelector('.rm-ui').setAttribute('inert', '');
        root.querySelector('.rm-quick').setAttribute('inert', '');
        var h = node.querySelector('h2');
        document.title = (h ? h.textContent + ' | ' : '') + 'Arthur Clack';
    }
    function hidePage() {
        pageOpen = false;
        resumeRing();
        root.classList.remove('rm-paged');
        pages.classList.remove('on');
        root.querySelector('.rm-ui').removeAttribute('inert');
        root.querySelector('.rm-quick').removeAttribute('inert');
        document.title = baseTitle;
        if (menu.firstChild) menu.firstChild.focus();
    }
    function goTo(target, swap) {
        var node = pages && pages.querySelector(target);
        if (!node) return;
        // moving between pages replaces the entry, so Menu (and the browser's back) is always one step
        if (location.hash !== target) { try { if (swap && pageOpen) history.replaceState(null, '', target); else { history.pushState(null, '', target); pushed = true; } } catch (e) {} }
        openPage(node);
    }
    function closePage() {
        if (location.hash && pushed) { history.back(); return; }
        if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
        hidePage();
    }
    // deep links (#projects, #resume ...) and the browser back button
    function fromHash(fresh) {
        var node = null;
        try { node = pages && location.hash.length > 1 && pages.querySelector(location.hash); } catch (e) {}
        if (node && node.tagName === 'SECTION') { if (fresh) startGate(); openPage(node); }
        else if (pageOpen) hidePage();
    }
    window.addEventListener('popstate', function () { fromHash(false); });
    pbBack.addEventListener('click', closePage);

    function render(list, isSub) {
        menu.innerHTML = '';
        list.forEach(function (it) {
            var isArr = Array.isArray(it);
            var url = isArr ? it[3] : it.url;
            var label = isArr ? it[0] : it.label;
            var node = document.createElement(url ? 'a' : 'button');
            node.textContent = label;
            if (url) { node.href = url; if (url.indexOf('http') === 0) { node.target = '_blank'; node.rel = 'noopener'; } } else { node.type = 'button'; }
            var lines = isArr ? [it[1], it[2]] : itemLines(it);
            var preview = function () { mark(node); show(label, lines[0], lines[1], label === 'Email' ? 'arthurjamesclack@gmail.com' : null); };
            node.onmouseenter = node.onfocus = preview;
            if (!url) {
                node.onclick = function () {
                    preview();
                    if (isArr) { if (it[4]) goTo(it[4]); return; }
                    if (it.cards) { openCards(); return; }
                    if (it.kids) { stack.push(current); current = it.kids.concat([{ label: 'Open page', target: it.target, l1: 'Jump to this section of the site.', l2: '' }]); render(current, true); menu.firstChild.focus(); }
                    else if (it.target) { goTo(it.target); }
                };
            }
            // sub-menu entries that have a target (the "Open page" item) jump on click
            if (!isArr && it.target && !it.kids && !it.cards && !it.action) node.onclick = function () { goTo(it.target); };
            menu.appendChild(node);
        });
        if (isSub) {
            var bk = el('button', '', 'Back');
            bk.type = 'button';
            bk.onclick = back;
            bk.onmouseenter = bk.onfocus = function () { mark(bk); show('Back', 'Return to the main menu.', ''); };
            menu.appendChild(bk);
        }
        var first = menu.firstChild;
        mark(first);
        var l = Array.isArray(list[0]) ? [list[0][1], list[0][2]] : itemLines(list[0]);
        show(Array.isArray(list[0]) ? list[0][0] : list[0].label, l[0], l[1]);
    }

    function back() {
        if (inCards) { closeCards(); return; }
        if (!stack.length) return;
        current = stack.pop();
        render(current, stack.length > 0);
        if (menu.firstChild) menu.firstChild.focus();
    }
    function openCards() {
        inCards = true;
        root.classList.add('rm-incards');
        cardsEl.classList.add('on');
        root.querySelector('.rm-ui').scrollTop = 0;
        root.querySelector('#rmBack').focus();
    }
    function closeCards() {
        inCards = false;
        root.classList.remove('rm-incards');
        cardsEl.classList.remove('on');
        if (menu.firstChild) menu.firstChild.focus();
    }
    root.querySelector('#rmBack').onclick = closeCards;

    var started = false;
    function startGate() {
        if (started) return;
        started = true;
        gate.classList.add('off');
        gate.setAttribute('tabindex', '-1');
        gate.setAttribute('aria-hidden', 'true');
        root.classList.add('rm-started');
        zoom = 1;
        try { sessionStorage.setItem('rmStarted', '1'); } catch (e) {}
        if (!pageOpen && menu.firstChild) menu.firstChild.focus();
    }
    gate.addEventListener('click', startGate);
    root.querySelector('#rmMore').onclick = function () { goTo('#projects'); };
    document.addEventListener('keydown', function (e) {
        // any key opens the menu from the title screen
        if (!started && e.key !== 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); startGate(); return; }
        if (e.key === 'Escape') { if (pageOpen) closePage(); else if (inCards || stack.length) back(); return; }
        if (e.key === 'Tab') {
            var f = Array.prototype.filter.call((pageOpen ? pages : root).querySelectorAll('button, a[href], input, textarea, summary, video[tabindex], [tabindex="0"]'), function (n) { return n.offsetParent !== null && n.tabIndex >= 0 && !n.closest('[inert]') && getComputedStyle(n).visibility !== 'hidden'; });
            if (!f.length) return;
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    /* ---------- 3D ring ---------- */
    var renderer, scene, cam, ring, planet, rafId = 0, t0 = 0, px = 0, py = 0, tx = 0, ty = 0, zoom = 0, ready = false;

    function buildScene() {
        if (ready) return;
        if (!window.THREE) { noGL(); return; }
        var THREE = window.THREE, cv = root.querySelector('.rm-gl');
        try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { noGL(); return; }
        // phones have dense screens and small GPUs: 1.5x is plenty behind a menu
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 2));
        scene = new THREE.Scene(); scene.background = new THREE.Color(0x02060a);
        cam = new THREE.PerspectiveCamera(48, 1, .1, 400);

        // stars
        var sp = [], i;
        for (i = 0; i < 1600; i++) {
            var u = Math.random() * 2 - 1, t = Math.random() * 6.283, s = Math.sqrt(1 - u * u), R = 120 + Math.random() * 60;
            sp.push(R * s * Math.cos(t), R * u, R * s * Math.sin(t));
        }
        var sg = new THREE.BufferGeometry();
        sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
        scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfe8ff, size: .7, sizeAttenuation: false })));

        // painted ring surface
        var tc = document.createElement('canvas'); tc.width = 2048; tc.height = 128;
        var x = tc.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
        g.addColorStop(0, '#1d4a3a'); g.addColorStop(.5, '#2f6b4a'); g.addColorStop(1, '#1b3f5a');
        x.fillStyle = g; x.fillRect(0, 0, 2048, 128);
        for (i = 0; i < 500; i++) {
            var cx = Math.random() * 2048, cy = Math.random() * 128, rr = 4 + Math.random() * 28, c = Math.random();
            x.fillStyle = c < .35 ? 'rgba(180,210,170,.18)' : c < .7 ? 'rgba(20,70,110,.35)' : 'rgba(255,255,255,.12)';
            x.beginPath(); x.ellipse(cx, cy, rr * 2.2, rr * .6, 0, 0, 6.283); x.fill();
        }
        for (i = 0; i < 6; i++) { x.fillStyle = 'rgba(8,20,30,.55)'; x.fillRect(0, i * 22 + 4, 2048, 2); }
        var tex = new THREE.CanvasTexture(tc); tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(3, 1); tex.anisotropy = 4;

        ring = new THREE.Group();
        var RR = 8, H = 1.5;
        var inner = new THREE.Mesh(new THREE.CylinderGeometry(RR, RR, H, 200, 1, true), new THREE.MeshStandardMaterial({ map: tex, side: THREE.BackSide, roughness: .85, emissive: 0x0c2a3c, emissiveMap: tex, emissiveIntensity: .6 }));
        var outer = new THREE.Mesh(new THREE.CylinderGeometry(RR + .35, RR + .35, H, 200, 1, true), new THREE.MeshStandardMaterial({ color: 0x5a6c78, metalness: .8, roughness: .35, side: THREE.FrontSide }));
        ring.add(inner, outer);
        [H / 2, -H / 2].forEach(function (y) {
            var cap = new THREE.Mesh(new THREE.RingGeometry(RR, RR + .35, 200, 1), new THREE.MeshStandardMaterial({ color: 0x8aa2b2, metalness: .85, roughness: .3, side: THREE.DoubleSide }));
            cap.rotation.x = -Math.PI / 2; cap.position.y = y; ring.add(cap);
            var lip = new THREE.Mesh(new THREE.TorusGeometry(RR + .17, .05, 8, 240), new THREE.MeshBasicMaterial({ color: 0x9fe4ff }));
            lip.rotation.x = Math.PI / 2; lip.position.y = y; ring.add(lip);
        });
        ring.rotation.x = 1.18; ring.rotation.z = -.22; ring.position.set(0, .4, -2);
        scene.add(ring);

        // gas giant with glow
        planet = new THREE.Mesh(new THREE.SphereGeometry(3.2, 48, 32), new THREE.MeshStandardMaterial({ color: 0xd7a063, roughness: 1, emissive: 0x2a1608, emissiveIntensity: .8 }));
        planet.position.set(-14, 7, -40); scene.add(planet);
        var gc = document.createElement('canvas'); gc.width = gc.height = 128;
        var gx = gc.getContext('2d'), gr = gx.createRadialGradient(64, 64, 4, 64, 64, 64);
        gr.addColorStop(0, 'rgba(255,200,130,.55)'); gr.addColorStop(1, 'rgba(255,200,130,0)');
        gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
        var glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), blending: THREE.AdditiveBlending, depthWrite: false }));
        glow.scale.set(15, 15, 1); glow.position.copy(planet.position); scene.add(glow);
        scene.add(new THREE.AmbientLight(0x4a6a80, .9));
        var sun = new THREE.DirectionalLight(0xfff0d8, 1.6); sun.position.set(8, 6, 10); scene.add(sun);
        ready = true;
        resize();
    }
    function baseZ() { return (window.innerWidth / window.innerHeight < .8 ? 26 : 20) - zoom * 5; }
    function resize() {
        if (!ready) return;
        var w = window.innerWidth, h = window.innerHeight;
        renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); cam.position.z = baseZ();
        if (!rafId) renderer.render(scene, cam);
    }
    function frame() {
        rafId = requestAnimationFrame(frame);
        var t = (performance.now() - t0) / 1000;
        px += (tx - px) * .04; py += (ty - py) * .04;
        ring.rotation.y = reduceMotion ? 0 : t * .1;
        cam.position.z += (baseZ() - cam.position.z) * .03;
        cam.position.x = px * 2.2 + (reduceMotion ? 0 : Math.sin(t * .07) * .8);
        cam.position.y = -py * 1.4 + (reduceMotion ? 0 : Math.cos(t * .05) * .4);
        cam.lookAt(0, 0, -2);
        planet.rotation.y = t * .02;
        renderer.render(scene, cam);
    }
    // no WebGL (or three.js failed to load): the menu still works over a plain starfield gradient
    function noGL() { root.classList.add('rm-nogl'); }
    var hiddenAt = 0;
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) { hiddenAt = performance.now(); stopRender(); }
        else if (ready && !pageOpen) { t0 += performance.now() - hiddenAt; if (!rafId) frame(); }
    });
    function startRender() { buildScene(); if (ready && !rafId && !pageOpen && !document.hidden) { if (!t0) t0 = performance.now(); frame(); } else if (ready && !rafId) { cam.lookAt(0, 0, -2); renderer.render(scene, cam); } }
    function stopRender() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
    // The ring freezes while a page covers it, so reading a page costs no GPU time.
    var pausedAt = 0;
    function pauseRing() { if (rafId) { pausedAt = performance.now(); stopRender(); } }
    function resumeRing() { if (ready && !rafId && !document.hidden) { if (pausedAt) t0 += performance.now() - pausedAt; pausedAt = 0; frame(); } }
    // three.js is big, so it loads after the menu is already up and usable.
    function loadThree() {
        var s = document.createElement('script');
        s.src = 'vendor/three.min.js';
        s.async = true;
        s.onload = startRender;
        s.onerror = noGL;
        document.head.appendChild(s);
    }
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', function (e) { tx = e.clientX / window.innerWidth * 2 - 1; ty = e.clientY / window.innerHeight * 2 - 1; });

    /* ---------- boot ---------- */
    render(TREE, false);
    fromHash(true);
    // coming back in the same visit skips the title screen
    try { if (sessionStorage.getItem('rmStarted')) startGate(); } catch (e) {}
    if (window.THREE) startRender(); else loadThree();
}());
