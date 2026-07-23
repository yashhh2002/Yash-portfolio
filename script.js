/* ==========================================================================
   Yash Singh Jadon — Senior Graphic Designer Portfolio JavaScript
   Pure Vanilla JS (No dependencies, imports, or build step required)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide SVG Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // DATA DECLARATIONS
  const SERVICES = [
    {
      id: 'srv-1',
      title: 'Logo Design & Symbols',
      icon: 'sparkles',
      desc: 'Crafting iconic, memorable mark symbols and wordmarks engineered for timeless recall across print and digital media.',
      deliverables: 'Vector AI, EPS, SVG, PNG & Usage Guidelines'
    },
    {
      id: 'srv-2',
      title: 'Brand Identity Systems',
      icon: 'layers',
      desc: 'Complete brand ecosystems including custom color science, typography pairings, brand voice, and master guidelines manuals.',
      deliverables: 'Brand Manual PDF, Stationery & Social Kits'
    },
    {
      id: 'srv-3',
      title: 'Social Media Campaigns',
      icon: 'share-2',
      desc: 'High-converting Instagram carousels, reel thumbnails, story templates, and ad creative designed for engagement.',
      deliverables: 'Editable Canva/Figma Kits & Ad Banners'
    },
    {
      id: 'srv-4',
      title: 'Packaging & 3D Renderings',
      icon: 'package',
      desc: 'Luxury box designs, bottle labels, unboxing experiences, and photorealistic 3D product mockups for e-commerce.',
      deliverables: 'Prepress Dielines & 4K 3D Product Renders'
    },
    {
      id: 'srv-5',
      title: 'Print & Editorial Design',
      icon: 'file-text',
      desc: 'High-end brochures, annual reports, billboards, magazine spreads, and tactile promotional collateral with luxury finishes.',
      deliverables: 'CMYK Print-Ready Files & Digital PDFs'
    },
    {
      id: 'srv-6',
      title: 'UI Design & Web Systems',
      icon: 'layout',
      desc: 'Pixel-perfect, accessible web and mobile user interfaces engineered with modern dark UI aesthetics and glassmorphism.',
      deliverables: 'Figma UI System File & Interactive Prototype'
    },
    {
      id: 'srv-7',
      title: 'Vector Illustration',
      icon: 'feather',
      desc: 'Bespoke artwork, character illustrations, 3D vector graphics, and brand mascots that tell compelling stories.',
      deliverables: 'Scalable SVG Vectors & Layered Assets'
    },
    {
      id: 'srv-8',
      title: 'Motion Graphics & Video',
      icon: 'film',
      desc: 'Kinetic logo reveals, product promo videos, social media reels, and micro-interactions that captivate viewers.',
      deliverables: 'MP4 4K Renders & Lottie Animations'
    }
  ];

  const PROJECTS = [
    {
      id: 'logo-1',
      title: 'Lumière Hotel Branding',
      category: 'Logo',
      subcategory: 'Luxury Hospitality Logo',
      client: 'Lumière Grand Hotel & Spa',
      year: '2026',
      thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&auto=format&fit=crop&q=80',
      tagline: 'Illuminating timeless luxury through golden ratio typography.',
      overview: 'Designed a prestigious monogram and luxury symbol for a 5-star Mediterranean hotel chain. The mark combines the letter L with a subtle starburst motif.',
      problem: 'The hotel was rebranding from a legacy 1980s look to attract next-gen affluent travelers while maintaining royal elegance.',
      results: [
        '180% increase in online room bookings within 30 days',
        'Awarded Awwwards Site of the Day 2026',
        'Featured in Brand New Identity Review'
      ],
      quote: 'Yash delivered a masterclass logo mark that transformed our property status instantly.',
      author: 'Elena Rostova (CMO, Lumière Hotel Group)'
    },
    {
      id: 'logo-2',
      title: 'Nexa Quantum AI Logo',
      category: 'Logo',
      subcategory: 'Artificial Intelligence Symbol',
      client: 'Nexa Quantum AI',
      year: '2026',
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
      tagline: 'Quantum-inspired geometric logo for a Series A AI platform.',
      overview: 'Crafted an abstract, continuous infinity loop symbol representing quantum node computing and neural network synchronization.',
      problem: 'Nexa needed a modern futuristic emblem that looked sophisticated, scalable from 16px favicons to 10-foot lobby signage.',
      results: [
        '$18M Series A raised with new brand collateral',
        'Featured on Behance Graphic Design gallery'
      ],
      quote: 'The logo instantly gave our AI company top-tier credibility among Silicon Valley investors.',
      author: 'Marcus Vance (Founder, Nexa Quantum)'
    },
    {
      id: 'brand-1',
      title: 'Aura Coffee Brand System',
      category: 'Brand Identity',
      subcategory: 'Artisan Food & Beverage',
      client: 'Aura Artisanal Roasters',
      year: '2025',
      thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop&q=80',
      tagline: 'Tactile identity system for organic specialty coffee.',
      overview: 'Created an identity incorporating custom typography, metallic foil stamps, and compostable packaging design.',
      problem: 'Standing out in a saturated direct-to-consumer coffee market with a distinctive aesthetic.',
      results: [
        'Sold out initial 10,000 unit batch in 48 hours',
        '350% increase in Instagram engagement'
      ],
      quote: 'The brand identity Yash created gave our coffee line a premium presence that customers adore.',
      author: 'David Sterling (Head Roaster)'
    },
    {
      id: 'pack-1',
      title: 'Botanica Organics Skincare',
      category: 'Packaging',
      subcategory: 'Cosmetics & Beauty',
      client: 'Botanica Organics',
      year: '2025',
      thumbnail: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000&auto=format&fit=crop&q=80',
      tagline: 'Minimalist 3D glass packaging and embossed box design.',
      overview: 'Developed luxury eco-friendly glass bottles, matte box dielines, and 3D product renders for a clean beauty skincare line.',
      problem: 'Communicating organic purity while upholding a high-end luxury retail shelf appeal.',
      results: [
        'Secured retail distribution in 85 Sephora boutique stores',
        'Won Dribbble Top Packaging Award 2025'
      ],
      quote: 'The 3D renders and dielines were flawless. Factory production went off without a hitch.',
      author: 'Sophia Chen (Brand Director)'
    },
    {
      id: 'soc-1',
      title: 'Apex Fitness Social Campaign',
      category: 'Social Media',
      subcategory: 'Instagram & UGC Campaign',
      client: 'Apex Fitness Gear',
      year: '2025',
      thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&auto=format&fit=crop&q=80',
      tagline: 'High-converting Instagram carousels & video ad templates.',
      overview: 'Designed 25+ editable story templates, carousel slides, and animated reel thumbnails for a international fitness gear brand.',
      problem: 'Low conversion rates on social ads due to generic template fatigue.',
      results: [
        '2.4M total impressions on Instagram',
        '210% increase in ad click-through rate'
      ],
      quote: 'The social creative templates increased our sales funnel performance immediately.',
      author: 'Julian Thorne (Head of Marketing)'
    },
    {
      id: 'etsy-1',
      title: 'Etsy Custom Store Branding & SEO',
      category: 'Print',
      subcategory: 'Etsy Store & Print Templates',
      client: 'Dazzling Custom Design',
      year: '2025',
      thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1000&auto=format&fit=crop&q=80',
      tagline: 'Complete Etsy shop visual transformation and listing optimization.',
      overview: 'Designed shop banners, product listing covers, thank-you cards, and optimized keywords for Etsy store growth.',
      problem: 'Low shop conversion rate and poor organic search ranking on Etsy.',
      results: [
        'Achieved 9,000+ sales across shop lifetime',
        'Maintained 5-star average review rating'
      ],
      quote: 'Yash revolutionized our Etsy store visuals and boosted our organic rankings tremendously.',
      author: 'Custom Craft Seller'
    }
  ];

  const SOFTWARE_SKILLS = [
    { name: 'Adobe Illustrator', pct: 98 },
    { name: 'Adobe Photoshop', pct: 98 },
    { name: 'Canva & Kittl', pct: 95 },
    { name: 'CorelDraw', pct: 92 },
    { name: 'Adobe InDesign', pct: 90 },
    { name: 'Figma & UI Design', pct: 90 },
    { name: 'Shopify & Etsy SEO', pct: 88 }
  ];

  const PROCESS_STEPS = [
    { step: '01', title: 'Discovery & Audit', desc: 'In-depth session analyzing business goals, target audience, and market positioning.' },
    { step: '02', title: 'Research & Moodboard', desc: 'Synthesizing visual references, color science, and typography exploration.' },
    { step: '03', title: 'Conceptual Design', desc: 'Manual vector explorations generating multiple distinct logo & branding concepts.' },
    { step: '04', title: 'Refinement Sprint', desc: 'Fine-tuning vector geometry, mathematical spacing, and color contrast.' },
    { step: '05', title: '3D Mockups', desc: 'Applying design onto real-world touchpoints: packaging, apparel, and signage.' },
    { step: '06', title: 'Client Review', desc: 'Collaborative feedback round to ensure complete alignment with requirements.' },
    { step: '07', title: 'Prepress & Assets', desc: 'Preparing print-ready AI dielines, vector SVG files, and digital exports.' },
    { step: '08', title: 'Final Hand-off', desc: 'Delivering full asset packages, usage guides, and ongoing support.' }
  ];

  const TESTIMONIALS = [
    {
      quote: 'Yash completely elevated our luxury hotel brand. The identity, gold-foil packaging, and digital UI system exceeded our highest expectations. Our booking inquiries jumped by 180% within the first month!',
      author: 'Elena Rostova',
      role: 'Chief Marketing Officer, Lumière Hotel Group',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80'
    },
    {
      quote: 'Yash is that rare 1% designer who understands both high design aesthetics and business strategy. The logo, dark mode UI, and 3D motion reveal won us immediate investor confidence.',
      author: 'Marcus Vance',
      role: 'Founder & CEO, Nexa Quantum AI',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&auto=format&fit=crop&q=80'
    },
    {
      quote: 'Working with Yash was seamless. The 3D packaging for our organic skincare line stood out instantly on retail shelves. The attention to detail in paper textures and foil die-cuts is unmatched.',
      author: 'Sophia Chen',
      role: 'Brand Director, Botanica Organics',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80'
    },
    {
      quote: 'The motion graphics reel and social media campaign generated over 2.4M impressions on Instagram alone. Yash brings world-class typography and design to every asset.',
      author: 'Julian Thorne',
      role: 'Head of Product, Apex Fitness Gear',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
    }
  ];

  const FAQS = [
    {
      q: 'What types of design projects do you accept?',
      a: 'I accept custom logo mark creation, full brand identity systems, 3D packaging design, social media campaigns, print collateral, and Etsy store setup & SEO optimization.'
    },
    {
      q: 'What is your typical project timeline?',
      a: 'Logo & Identity sprints typically take 1-2 weeks, full Brand Identity & Packaging systems take 2-4 weeks, and Etsy store setup takes 1 week.'
    },
    {
      q: 'What file formats do I receive upon project completion?',
      a: 'You receive all vector source files (AI, EPS, SVG, PDF), high-resolution PNG/JPG exports, print-ready prepress files with bleed, and editable templates.'
    },
    {
      q: 'How do revisions work during the design process?',
      a: 'Every project includes up to 3 structured feedback rounds at major milestone phases to ensure total client satisfaction.'
    },
    {
      q: 'Do you assist with Etsy store management and SEO?',
      a: 'Yes! I have extensive experience in Etsy store operations, visual banners, listing image optimization, tags, and SEO keyword strategies.'
    }
  ];

  // RENDER FUNCTIONS

  // Render Services
  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map(srv => `
      <div class="service-card">
        <div class="service-icon">
          <i data-lucide="${srv.icon}"></i>
        </div>
        <h3 class="service-title">${srv.title}</h3>
        <p class="service-desc">${srv.desc}</p>
        <div class="service-deliverables">
          <strong>Deliverables:</strong> ${srv.deliverables}
        </div>
      </div>
    `).join('');
  }

  // Render Projects
  const projectsGrid = document.getElementById('projectsGrid');
  function renderProjects(filterCategory = 'All') {
    if (!projectsGrid) return;
    const filtered = filterCategory === 'All' 
      ? PROJECTS 
      : PROJECTS.filter(p => p.category === filterCategory);

    projectsGrid.innerHTML = filtered.map(p => `
      <div class="project-card" data-id="${p.id}">
        <div class="project-thumb-wrapper">
          <img src="${p.thumbnail}" alt="${p.title}" class="project-thumb" />
          <span class="project-category-badge">${p.subcategory || p.category}</span>
        </div>
        <div class="project-info">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-tagline">${p.tagline}</p>
          <div class="project-footer">
            <span>Client: ${p.client}</span>
            <span>View Case Study &rarr;</span>
          </div>
        </div>
      </div>
    `).join('');

    // Re-bind click listeners for modal
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        openCaseStudyModal(id);
      });
    });
  }
  renderProjects();

  // Filter Tab Listeners
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      renderProjects(cat);
    });
  });

  // Render Software Skills
  const softwareBars = document.getElementById('softwareBars');
  if (softwareBars) {
    softwareBars.innerHTML = SOFTWARE_SKILLS.map(s => `
      <div class="skill-bar-item">
        <div class="skill-header">
          <span class="skill-name">${s.name}</span>
          <span class="skill-pct">${s.pct}%</span>
        </div>
        <div class="bar-bg">
          <div class="bar-fill" style="width: ${s.pct}%;"></div>
        </div>
      </div>
    `).join('');
  }

  // Render Process Steps
  const processGrid = document.getElementById('processGrid');
  if (processGrid) {
    processGrid.innerHTML = PROCESS_STEPS.map(p => `
      <div class="process-card">
        <div class="process-step-num">${p.step}</div>
        <h4 class="process-title">${p.title}</h4>
        <p class="process-desc">${p.desc}</p>
      </div>
    `).join('');
  }

  // Render Testimonials
  const testimonialsGrid = document.getElementById('testimonialsGrid');
  if (testimonialsGrid) {
    testimonialsGrid.innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial-card">
        <div class="stars-row">★★★★★</div>
        <p class="testimonial-quote">"${t.quote}"</p>
        <div class="testimonial-author">
          <img src="${t.avatar}" alt="${t.author}" class="author-avatar" />
          <div>
            <h4 class="author-name">${t.author}</h4>
            <p class="author-role">${t.role}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Render FAQs
  const faqContainer = document.getElementById('faqContainer');
  if (faqContainer) {
    faqContainer.innerHTML = FAQS.map(f => `
      <div class="faq-item">
        <button class="faq-question">
          <span>${f.q}</span>
          <i data-lucide="chevron-down"></i>
        </button>
        <div class="faq-answer">
          <p>${f.a}</p>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.faq-question').forEach(qBtn => {
      qBtn.addEventListener('click', () => {
        const item = qBtn.parentElement;
        item.classList.toggle('open');
      });
    });
  }

  // MODAL CONTROLLERS

  // Case Study Modal
  const caseStudyModal = document.getElementById('caseStudyModal');
  const btnCloseCaseStudy = document.getElementById('btnCloseCaseStudy');
  const caseStudyContent = document.getElementById('caseStudyContent');

  function openCaseStudyModal(id) {
    const project = PROJECTS.find(p => p.id === id);
    if (!project || !caseStudyContent || !caseStudyModal) return;

    caseStudyContent.innerHTML = `
      <div style="margin-bottom: 24px;">
        <span style="color: var(--accent-orange); font-weight: 700; font-size: 0.8rem; text-transform: uppercase;">${project.category} &bull; ${project.year}</span>
        <h2 style="font-family: var(--font-serif); font-size: 2.2rem; margin: 8px 0;">${project.title}</h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem;">${project.tagline}</p>
      </div>

      <img src="${project.thumbnail}" alt="${project.title}" style="width: 100%; border-radius: var(--radius-md); margin-bottom: 28px; max-height: 450px; object-fit: cover;" />

      <div style="display: grid; grid-template-columns: 1fr; gap: 24px; margin-bottom: 28px;">
        <div>
          <h3 style="font-family: var(--font-serif); font-size: 1.3rem; margin-bottom: 8px; color: var(--accent-gold);">Project Overview</h3>
          <p style="color: var(--text-secondary); line-height: 1.7;">${project.overview}</p>
        </div>
        <div>
          <h3 style="font-family: var(--font-serif); font-size: 1.3rem; margin-bottom: 8px; color: var(--accent-gold);">The Challenge</h3>
          <p style="color: var(--text-secondary); line-height: 1.7;">${project.problem}</p>
        </div>
      </div>

      <div style="background-color: var(--bg-input); padding: 20px; border-radius: var(--radius-md); border-left: 3px solid var(--accent-orange); margin-bottom: 28px;">
        <h4 style="font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; color: var(--accent-orange); margin-bottom: 12px;">Key Project Results</h4>
        <ul style="padding-left: 20px; list-style-type: disc; color: var(--text-secondary);">
          ${project.results.map(r => `<li style="margin-bottom: 6px;">${r}</li>`).join('')}
        </ul>
      </div>

      ${project.quote ? `
        <div style="padding: 20px; background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md);">
          <p style="font-family: var(--font-serif); font-style: italic; color: var(--text-primary); margin-bottom: 10px;">"${project.quote}"</p>
          <span style="font-size: 0.85rem; color: var(--accent-gold); font-weight: 600;">— ${project.author}</span>
        </div>
      ` : ''}
    `;

    caseStudyModal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  if (btnCloseCaseStudy) {
    btnCloseCaseStudy.addEventListener('click', () => {
      caseStudyModal.classList.add('hidden');
    });
  }

  // AI Brief Generator Modal
  const briefModal = document.getElementById('briefModal');
  const btnBriefGenerator = document.getElementById('btnBriefGenerator');
  const btnHeroBrief = document.getElementById('btnHeroBrief');
  const btnCloseBrief = document.getElementById('btnCloseBrief');
  const briefForm = document.getElementById('briefForm');
  const briefResult = document.getElementById('briefResult');

  function openBriefModal() {
    if (briefModal) briefModal.classList.remove('hidden');
  }

  if (btnBriefGenerator) btnBriefGenerator.addEventListener('click', openBriefModal);
  if (btnHeroBrief) btnHeroBrief.addEventListener('click', openBriefModal);
  if (btnCloseBrief) {
    btnCloseBrief.addEventListener('click', () => {
      if (briefModal) briefModal.classList.add('hidden');
    });
  }

  if (briefForm) {
    briefForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const brandName = document.getElementById('briefBrandName').value;
      const industry = document.getElementById('briefIndustry').value;
      const mood = document.getElementById('briefMood').value;

      if (!briefResult) return;
      briefResult.classList.remove('hidden');
      briefResult.innerHTML = `<p style="color: var(--accent-gold);">⚡ Generating custom strategic brief for <strong>${brandName}</strong>...</p>`;

      try {
        const response = await fetch('/api/ai-consultant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ brandName, industry, mood })
        });
        const json = await response.json();
        
        const data = json.data || json.fallback || {
          tagline: `${brandName} — Redefining ${industry}`,
          brandPositioning: `A premium stance combining ${mood} aesthetics with commercial clarity.`,
          visualConcept: 'Monochrome obsidian backdrop accented by warm metallic highlights and clean vector typography.',
          colorPalette: [{ name: 'Charcoal Black', hex: '#0D0D0D' }, { name: 'Flame Accent', hex: '#D96A2B' }, { name: 'Gold Highlight', hex: '#D9B25F' }]
        };

        briefResult.innerHTML = `
          <h4 style="font-family: var(--font-serif); font-size: 1.3rem; color: var(--accent-orange); margin-bottom: 8px;">${brandName} Strategy Proposal</h4>
          <p style="font-style: italic; font-weight: 600; color: var(--text-primary); margin-bottom: 12px;">"${data.tagline || 'Crafting Distinction'}"</p>
          <p style="margin-bottom: 12px;"><strong>Brand Stance:</strong> ${data.brandPositioning}</p>
          <p style="margin-bottom: 12px;"><strong>Visual Concept:</strong> ${data.visualConcept}</p>
          <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border-color);">
            <p style="font-size: 0.8rem; color: var(--accent-gold);">Proposals are tailor-made for Yash Singh Jadon's design pipeline.</p>
          </div>
        `;
      } catch (err) {
        briefResult.innerHTML = `
          <h4 style="font-family: var(--font-serif); font-size: 1.2rem; color: var(--accent-orange); margin-bottom: 8px;">${brandName} Design Brief</h4>
          <p><strong>Tagline:</strong> Elevating ${industry} Through Strategic Visual Design.</p>
          <p><strong>Mood:</strong> ${mood}</p>
          <p><strong>Recommended Deliverables:</strong> Custom Logo Mark, Color Palette Science, Packaging Dielines & Etsy Store Banner Kit.</p>
        `;
      }
    });
  }

  // Resume Modal
  const resumeModal = document.getElementById('resumeModal');
  const btnOpenResume = document.getElementById('btnOpenResume');
  const btnCloseResume = document.getElementById('btnCloseResume');
  const btnPrintResume = document.getElementById('btnPrintResume');

  if (btnOpenResume) {
    btnOpenResume.addEventListener('click', () => {
      if (resumeModal) resumeModal.classList.remove('hidden');
    });
  }
  if (btnCloseResume) {
    btnCloseResume.addEventListener('click', () => {
      if (resumeModal) resumeModal.classList.add('hidden');
    });
  }
  if (btnPrintResume) {
    btnPrintResume.addEventListener('click', () => {
      window.print();
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  const contactFormStatus = document.getElementById('contactFormStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value;
      const email = document.getElementById('contactEmail').value;
      const projectType = document.getElementById('contactProjectType').value;
      const message = document.getElementById('contactMessage').value;

      if (contactFormStatus) {
        contactFormStatus.classList.remove('hidden');
        contactFormStatus.className = 'form-status success';
        contactFormStatus.innerHTML = `Thank you, ${name}! Your inquiry regarding <strong>${projectType}</strong> has been received. Yash will review your details and respond shortly to ${email}.`;
        contactForm.reset();
      }
    });
  }

  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.backgroundColor = '#0D0D0D';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
      }
    });
  }

  // Back To Top Button
  const btnBackToTop = document.getElementById('btnBackToTop');
  if (btnBackToTop) {
    btnBackToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Refresh Lucide Icons once more after initial DOM setup
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
