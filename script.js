/* ============================= SCROLL REVEAL ============================= */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); } });
},{threshold:.16});
document.querySelectorAll('.reveal,.reveal-scale').forEach(el=>io.observe(el));

const ioStep = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); } });
},{threshold:.3});

/* ============================= HERO PARTICLE NETWORK ============================= */
(function(){
  const canvas = document.getElementById('net-canvas');
  const ctx = canvas.getContext('2d');
  let w,h,points=[];
  function resize(){
    w = canvas.width = canvas.offsetWidth = document.getElementById('hero').offsetWidth;
    h = canvas.height = canvas.offsetHeight = document.getElementById('hero').offsetHeight;
    const count = Math.min(70, Math.floor(w/24));
    points = Array.from({length:count},()=>({
      x:Math.random()*w, y:Math.random()*h,
      vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35
    }));
  }
  function tick(){
    ctx.clearRect(0,0,w,h);
    points.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>w) p.vx*=-1;
      if(p.y<0||p.y>h) p.vy*=-1;
    });
    for(let i=0;i<points.length;i++){
      for(let j=i+1;j<points.length;j++){
        const a=points[i], b=points[j];
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if(d<140){
          ctx.strokeStyle = `rgba(61,255,164,${(1-d/140)*.22})`;
          ctx.lineWidth=1;
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }
    points.forEach(p=>{
      ctx.fillStyle='rgba(95,214,255,.55)';
      ctx.beginPath(); ctx.arc(p.x,p.y,1.6,0,Math.PI*2); ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  window.addEventListener('resize', resize);
  resize(); tick();
})();

const certs = [
  ["Prompt Engineering","Professional Certificate","certs/prompt eng.jpeg"],
  ["AI Tools Workshop","Workshop","certs/AI Tools.jpeg"],
  ["Agile Methodology","Certification","certs/agile.jpeg"],
  ["Scrum Fundamentals","Certification","certs/scrum.jpeg"],
  ["SDLC Fundamentals","Certification","certs/sdlc.jpeg"],
  ["Communication Foundations","Certification","certs/communication.jpeg"],
  ["Time Management","Certification","certs/time management.jpeg"],
  ["Python using AI Workshop","Workshop","certs/python.jpeg"],
  ["Front-End Development","Certification","certs/front end.jpeg"],

];
document.querySelector('.cert-grid').innerHTML = certs.map(([name,org,img],i)=>`
  <div class="cert-card tilt">
    ${img
      ? `<img class="cert-badge-img" src="${img}" alt="${name} certificate">`
      : `<div class="cert-badge">${String(i+1).padStart(2,'0')}</div>`
    }
    <h3>${name}</h3>
    <div class="org">${org} </div>
  </div>`).join('');

const exp = [
  ["Ongoing","Freelance Web Designer","Design &amp; build brand websites end to end."],
  ["Ongoing","Freelance AI Creative Designer","AI-driven photoshoots and generative campaign visuals."],
  ["Ongoing","Prompt Engineer","Iterative prompt systems for consistent, on-brand AI output."],
  ["Ongoing","Photo &amp; Video Editor","Retouching, compositing, and short-form video editing for clients."],
  ["Ongoing","Front-End Developer","Translating design systems into responsive interfaces."],
];
document.getElementById('exp-timeline').innerHTML = exp.map(([y,t,d])=>`
  <div class="t-item reveal in-view">
    <div class="t-dot"></div>
    <div class="t-card"><div class="t-year">${y}</div><h3>${t}</h3><p>${d}</p></div>
  </div>`).join('');

const achievements = [
  [40,'Projects Completed'],[9,'Certificates Earned'],[120,'Creative Designs'],
  [300,'AI Generations'],[12,'Client Works'],[4,'Freelance Projects']
];
document.getElementById('achieve-grid').innerHTML = achievements.map(([n,l])=>`
  <div class="achieve-card"><div class="achieve-ring"></div>
    <div class="achieve-num" data-target="${n}"><span>0</span>+</div>
    <div class="achieve-lab">${l}</div>
  </div>`).join('');

const services = [
  ["01","AI Image Generation","Concept-to-image pipelines built on prompt iteration."],
  ["02","Prompt Engineering","Reliable, repeatable prompts tuned for brand consistency."],
  ["03","Photo Manipulation","Composite realism — masking, lighting, perspective matching."],
  ["04","Professional Retouching","Skin, hair, and detail work that stays believable."],
  ["05","Video Editing","Cuts, motion graphics, sound design, and color grade."],
  ["06","Creative Branding &amp; UI","Identity systems carried through to web interfaces."],
];
document.getElementById('serv-grid').innerHTML = services.map(([n,t,d])=>`
  <div class="serv-card"><div class="serv-icon">${n}</div>
    <div><h3>${t}</h3><p>${d}</p></div>
  </div>`).join('');

/* ---- AI VIDEO SHOWREEL ----
   Put your video files in a folder named "videos" next to index.html
   (e.g. videos/brand-reel.mp4). Fill in the src as shown below. Leave
   src as null to show a clean "Video Placeholder" card until you add
   the real file — nothing breaks either way. poster is an optional
   thumbnail image shown before play. */
const aiVideos = [
{
title:"GLUETON Brand Film",
tool:"Gemini",
desc:"Premium AI fashion commercial.",
src:"videos/glueton.mp4",
poster:"posters/glueton.png"
},

{
title:"STREAKZ Sports Reel",
tool:"Pixverse.AI",
desc:"Sportswear promotional video.",
src:"videos/streakz.mp4",
poster:"posters/streakz.png"
}
];
document.getElementById('video-grid').innerHTML = aiVideos.map(v=>`
  <div class="video-card reveal-scale">
    <div class="video-frame">
      ${v.src
        ? `<video controls playsinline preload="metadata" ${v.poster?`poster="${v.poster}"`:''} onerror="this.parentElement.innerHTML = '<div class=&quot;video-placeholder&quot;><div class=&quot;video-play&quot;>&#9654;</div><span>Video Placeholder</span></div>';">
             <source src="${v.src}" type="video/mp4">
           </video>`
        : `<div class="video-placeholder"><div class="video-play">▶</div><span>Video Placeholder</span></div>`
      }
    </div>
    <div class="video-caption">
      <div class="video-tag">${v.tool}</div>
      <h4>${v.title}</h4>
      <p>${v.desc}</p>
    </div>
  </div>`).join('');
document.querySelectorAll('#video-grid .video-card').forEach(el=>io.observe(el));
/* ---- TOOLBELT LOGOS ----
   Put your logo image files in a folder named "logos" next to index.html
   (e.g. logos/photoshop.svg). Fill in the path as the 2nd item below.
   Leave it as null to show a clean text-monogram badge instead until
   you add the real logo. */
const editingTools = [
  ["Photoshop", "images/projects/toolkit/photoshop.jpg"],
  ["Illustrator", "images/projects/toolkit/illustrator.svg"],
  ["Premiere Pro", "images/projects/toolkit/premierpro.jpg"],
  ["Lightroom", "images/projects/toolkit/lightroom.jpg"],
  ["After Effects", "images/projects/toolkit/aftereffects.jpg"],
  ["Figma", "images/projects/toolkit/figma.jpg"],
];
const aiImageTools = [
  ["Midjourney", "images/projects/toolkit/midjourney.jpg"],
  ["Adobe Firefly","images/projects/toolkit/firefly.webp"],
  ["Stable Diffusion","images/projects/toolkit/stable.avif"],
  ["ChatGPT / DALL·E", "images/projects/toolkit/dalle.png"],
  ["Gemini AI", "images/projects/toolkit/gemini.jpg"],
  ["Canva AI", "images/projects/toolkit/canva.jpg"],
];
const aiVideoTools = [
  ["Runway", "images/projects/toolkit/runaway.png"],
  ["krea","images/projects/toolkit/krea.png"],
  ["Sora", "images/projects/toolkit/dalle.png"],
  ["Luma AI", "images/projects/toolkit/luma.jpg"],
  ["Kling AI", "images/projects/toolkit/kling.webp"],
  ["CapCut", "images/projects/toolkit/capcut.png"],
];

function renderToolGrid(containerId, tools){
  document.getElementById(containerId).innerHTML = tools.map(([name,logo])=>`
    <div class="tool-logo-card">
      ${logo
        ? `<img class="tool-logo-img" src="${logo}" alt="${name} logo" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'tool-logo-fallback',textContent:'${name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}'}))">`
        : `<div class="tool-logo-fallback">${name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</div>`
      }
      <div class="tool-logo-name">${name}</div>
    </div>`).join('');
}
renderToolGrid('editing-tools', editingTools);
renderToolGrid('ai-image-tools', aiImageTools);
renderToolGrid('ai-video-tools', aiVideoTools);
/* ---- TESTIMONIALS ----
   Put client photos in a folder named "testimonials" next to index.html
   (e.g. testimonials/aravind.jpg). Fill in the photo path as the 4th item
   below. Leave it null to show a clean initials avatar instead. Rating
   is out of 5. */
const testimonials = [
  {
    quote:"Vijey turned our product shoot around fast without losing the premium feel we wanted. Every revision was quick and on-brand.",
    name:"HARI.R", role:"Founder, Glueton", photo:null, rating:5
  },
  {
    quote:"The website he built for us balanced clean UI with strong branding. Communication was clear from brief to launch.",
    name:"RAJA K K", role:"Owner, STREAKZ", photo:null, rating:5
  },
  {
    quote:"AI-generated visuals that actually looked like our brand, not generic stock. Genuinely impressed with the process.",
    name:"SANJAY S", role:"Marketing Lead, HRS Impex", photo:null, rating:5
  },
];
document.getElementById('testi-grid').innerHTML = testimonials.map(t=>`
  <div class="testi-card">
    <div>
      <div class="testi-quote-mark">&ldquo;</div>
      <p class="testi-text">${t.quote}</p>
      <div class="testi-stars">${"★".repeat(t.rating)}${"☆".repeat(5-t.rating)}</div>
    </div>
    <div class="testi-foot">
      ${t.photo
        ? `<img class="testi-avatar-img" src="${t.photo}" alt="${t.name}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'testi-avatar-fallback',textContent:'${t.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}'}))">`
        : `<div class="testi-avatar-fallback">${t.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</div>`
      }
      <div class="testi-who"><b>${t.name}</b><span>${t.role}</span></div>
    </div>
  </div>`).join('');
document.querySelectorAll('.testi-card').forEach(el=>{ el.classList.add('reveal'); io.observe(el); });
/* ============================= PROJECT CASE STUDIES ============================= */
const projects = [
  {
    name: "GLUETON",
    tags: ["Brand Identity", "AI Photoshoot", "Product Editing", "Web Design"],
    meta: "Premium clothing brand — full identity and AI-driven product photography.",
    before: "images/projects/glueton/before.jpeg",
    after: "images/projects/glueton/after.png",
    steps: [
      {
        number: "01",
        title: "Original Capture",
        image: "images/projects/glueton/step1.jpeg",
        points: [
          "Raw product shot",
          "Studio lighting notes",
          "Flat garment reference"
        ]
      },
      {
        number: "02",
        title: "Creative Planning",
        image: "images/projects/glueton/step2.png",
        points: [
          "Prompt drafting",
          "Model placement",
          "Composition sketch"
        ]
      },
      {
        number: "03",
        title: "AI Generation",
        image: "images/projects/glueton/step3.png",
        points: [
          "Generated model shot",
          "Lighting refinement",
          "Pose iteration"
        ]
      },
      {
        number: "04",
        title: "Photoshop Process",
        image: "images/projects/glueton/step4.png",
        points: [
          "Background swap",
          "Fabric retouch",
          "Shadow & highlight pass"
        ]
      },
      {
        number: "05",
        title: "Color Grading",
        image: "images/projects/glueton/step5.png",
        points: [
          "Luxury warm tone",
          "Contrast balance",
          "Brand color match"
        ]
      },
      {
        number: "06",
        title: "Final Export",
        image: "images/projects/glueton/step6.png",
        points: [
          "Hero campaign image",
          "Multi-format delivery",
          "Client handoff"
        ]
      }
    ]
  },

  {
    name: "streakz",
    tags: ["AI VISUALIZATION", "CATALOGUE DEVELOPMENT", "SHOWCASE PLATFORM"],
    meta: "An AI-powered digital sportswear catalogue built to showcase customizable apparel collections for dealers and customers.",
    before: "images/projects/streakz/before.jpeg",
    after: "images/projects/streakz/after.jpeg",
    steps: [
      {
        number: "01",
        title: "Planning",
        image: "images/projects/streakz/step1.png",
        points: [
          "Requirements",
          "Branding",
          "Structure"
        ]
      },
      {
        number: "02",
        title: "Visualization",
        image: "images/projects/streakz/step2.png",
        points: [
          "Mockups",
          "Variations",
          "Preview"
        ]
      },
      {
        number: "03",
        title: "Organization",
        image: "images/projects/streakz/step3.png",
        points: [
          "Catalogue",
          "Categories",
          "Naming"
        ]
      },
      {
        number: "04",
        title: "Development",
        image: "images/projects/streakz/step4.png",
        points: [
          "HTML",
          "CSS",
          "JavaScript"
        ]
      },
      {
        number: "05",
        title: "Deployment",
        image: "images/projects/streakz/step5.png",
        points: [
          "Testing",
          "Publishing",
          "Sharing"
        ]
      },
      {
        number: "06",
        title: "Delivery",
        image: "images/projects/streakz/step6.jpeg",
        points: [
          "Showcase",
          "Dealers",
          "Customers"
        ]
      }
    ]
  },

  {
    name: "LEAK PROOF SOLUTIONS",
    tags: ["Website Design", "Brand Identity", "Marketing Creatives"],
    meta: "Construction & waterproofing company — trust-first brand and web presence.",
        before: "images/projects/leakproof/step1.png",
    after: "images/projects/leakproof/step5.png",

    steps: [
      {
        number: "01",
        title: "Discovery",
        image: "images/projects/leakproof/step1.png",
        points: [
          "Industry research",
          "Competitor scan",
          "Voice & tone"
        ]
      },
      {
        number: "02",
        title: "Identity",
        image: "images/projects/leakproof/step2.png",
        points: [
          "Logo direction",
          "Color & type system",
          "Brand guide"
        ]
      },
      {
        number: "03",
        title: "Marketing Creatives",
        image: "images/projects/leakproof/step3.png",
        points: [
          "Service graphics",
          "Social templates",
          "Print collateral"
        ]
      },
      {
        number: "04",
        title: "Website Design",
        image: "images/projects/leakproof/step4.png",
        points: [
          "Layout & UI",
          "Service pages",
          "Contact funnel"
        ]
      },
      {
        number: "05",
        title: "Final Delivery",
        image: "images/projects/leakproof/step5.png",
        points: [
          "Build & launch",
          "Asset library",
          "Style guide handoff"
        ]
      }
    ]
  },
  {
    name: "HRS IMPEX",
    tags: ["AI Product Photoshoot", "Creative Editing", "Catalogue Design"],
    meta: "Garment manufacturing — AI photoshoots and full catalogue production.",
            before: "images/projects/hrs/step1.jpeg",
    after: "images/projects/hrs/step5.png",

    steps: [
      {
        number: "01",
        title: "Original Image",
        image: "images/projects/hrs/step1.jpeg",
        points: [
          "Flat garment photo",
          "Reference styling",
          "Lighting notes"
        ]
      },
      {
        number: "02",
        title: "AI Prompt",
        image: "images/projects/hrs/step2.png",
        points: [
          "Prompt writing",
          "Model & scene setup",
          "Style reference"
        ]
      },
      {
        number: "03",
        title: "Generated Image",
        image: "images/projects/hrs/step3.png",
        points: [
          "AI output pass",
          "Lighting fix",
          "Composition check"
        ]
      },
      {
        number: "04",
        title: "Retouching",
        image: "images/projects/hrs/step4.png",
        points: [
          "Fabric detail",
          "Skin & hair",
          "Perspective correction"
        ]
      },
      {
        number: "05",
        title: "Catalogue Design",
        image: "images/projects/hrs/step5.png",
        points: [
          "Layout grid",
          "Typography",
          "Print-ready export"
        ]
      }
    ]
  }
];

const arrowSVG = `<svg viewBox="0 0 46 14"><path d="M2 7 H40 M32 1 L40 7 L32 13"/></svg>`;

const list = document.getElementById('project-list');
projects.forEach((proj, pi)=>{
  const wrap = document.createElement('div');
  wrap.className = 'project-case';
  wrap.innerHTML = `
    <div class="case-head reveal">
      <div>
        <div class="eyebrow">Case Study 0${pi+1}</div>
        <h3>${proj.name}</h3>
      </div>
      <div class="case-tags">${proj.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    </div>
    <p class="case-meta reveal" style="margin-bottom:40px;">${proj.meta}</p>
    <div class="pipeline"></div>
    <div class="ba-slider reveal-scale">
      <div class="ba-before"><span></span></div>
      <div class="ba-after"><span></span></div>
      <div class="ba-scan"></div>
      <div class="ba-handle"></div>
      <div class="ba-tag left">Before</div>
      <div class="ba-tag right">After</div>
    </div>
    <div class="case-final"><a href="#contact" class="btn btn-ghost" style="padding:11px 22px;font-size:11px;">Request Similar Project</a></div>
  `;
  const pipeline = wrap.querySelector('.pipeline');
  const before = wrap.querySelector(".ba-before");
const after = wrap.querySelector(".ba-after");

before.style.backgroundImage = `url(${proj.before})`;
after.style.backgroundImage = `url(${proj.after})`;
proj.steps.forEach((s, i) => {

    const step = document.createElement("div");

    step.className = "pipe-step";

    step.innerHTML = `
        <div class="n">STEP ${s.number}</div>

        <h4>${s.title}</h4>

        <ul>
            ${s.points.map(point => `
                <li>${point}</li>
            `).join("")}
        </ul>

        <div class="pipe-thumb tilt">
            <img src="${s.image}" alt="${s.title}">
        </div>
    `;

    pipeline.appendChild(step);

    ioStep.observe(step);

    if(i < proj.steps.length - 1){

        const arrow = document.createElement("div");

        arrow.className = "pipe-arrow";

        arrow.innerHTML = arrowSVG;

        pipeline.appendChild(arrow);

        ioStep.observe(arrow);

    }

});

list.appendChild(wrap);

});

document.querySelectorAll('#project-list .reveal, #project-list .reveal-scale')
.forEach(el => io.observe(el));

document.querySelectorAll('#project-list .reveal, #project-list .reveal-scale').forEach(el=>io.observe(el));

/* ============================= BEFORE/AFTER SLIDER ============================= */
document.querySelectorAll('.ba-slider').forEach(slider=>{
  const after = slider.querySelector('.ba-after');
  const handle = slider.querySelector('.ba-handle');
  let dragging=false;
  function setPos(clientX){
    const rect = slider.getBoundingClientRect();
    let pct = ((clientX - rect.left)/rect.width)*100;
    pct = Math.max(0,Math.min(100,pct));
    after.style.clipPath = `inset(0 0 0 ${pct}%)`;
    handle.style.left = pct+'%';
  }
  slider.addEventListener('mousedown', e=>{dragging=true; setPos(e.clientX);});
  window.addEventListener('mousemove', e=>{ if(dragging) setPos(e.clientX); });
  window.addEventListener('mouseup', ()=>dragging=false);
  slider.addEventListener('touchstart', e=>setPos(e.touches[0].clientX));
  slider.addEventListener('touchmove', e=>setPos(e.touches[0].clientX));
});

/* ============================= CAPABILITIES MINI PIPELINES ============================= */
const capabilities = [
  ["Photo Retouch",["Original","Blemish Removal","Skin Retouch","Eye Enhancement","Hair Cleanup","Lighting","Color Correction","Final Image"]],
  ["Background Replacement",["Original Background","Subject Cutout","Edge Refinement","Shadow Creation","New Background","Light Matching","Color Matching","Final Blend"]],
  ["Photo Manipulation",["Original","Object Selection","Masking","Adding New Objects","Perspective Match","Lighting Match","Atmosphere","Color Grade","Final Artwork"]],
  ["Social Media Design",["Reference","Wireframe","Layout","Typography","Color Palette","Final Design"]],
  ["Website Design",["Sketch","Wireframe","UI Components","High Fidelity","Prototype","Final Website"]],
  ["Video Editing",["Raw Footage","Cutting","Transitions","Effects","Motion Graphics","Sound Design","Color Grade","Final Video"]],
  ["Prompt Engineering",["Idea","Prompt V1","AI Output","Prompt V2","Improved Output","Photoshop Enhancement","Final Result"]],
];
document.getElementById('cap-list').innerHTML = capabilities.map(([title,steps])=>`
  <div class="cap-row reveal">
    <div class="cap-label">${title}</div>
    <div class="cap-chips">
      ${steps.map((s,i)=> `<span class="cap-chip">${s}</span>` + (i<steps.length-1? `<span class="cap-arrow-mini">→</span>` : '')).join('')}
    </div>
  </div>`).join('');
document.querySelectorAll('#cap-list .reveal').forEach(el=>io.observe(el));

/* ============================= 3D TILT ON HOVER ============================= */
document.addEventListener('mousemove', e=>{
  const el = e.target.closest && e.target.closest('.tilt');
  document.querySelectorAll('.tilt.tilt-active').forEach(t=>{ if(t!==el){ t.style.transform=''; t.classList.remove('tilt-active'); }});
  if(!el) return;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left)/r.width - .5;
  const py = (e.clientY - r.top)/r.height - .5;
  el.classList.add('tilt-active');
  el.style.transform = `perspective(600px) rotateX(${(-py*10).toFixed(2)}deg) rotateY(${(px*12).toFixed(2)}deg) translateY(-2px)`;
});
document.addEventListener('mouseleave', ()=>{
  document.querySelectorAll('.tilt.tilt-active').forEach(t=>{ t.style.transform=''; t.classList.remove('tilt-active'); });
}, true);

/* ============================= COUNT UP ============================= */
const counters = document.querySelectorAll('.achieve-num');
const ioCount = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el = e.target.querySelector('span');
      const target = +e.target.dataset.target;
      let cur = 0;
      const step = Math.max(1, Math.round(target/50));
      const t = setInterval(()=>{
        cur += step;
        if(cur>=target){ cur=target; clearInterval(t); }
        el.textContent = cur;
      },24);
      ioCount.unobserve(e.target);
    }
  });
},{threshold:.5});
counters.forEach(c=>ioCount.observe(c));
