(function () {
  const forceMotion = new URLSearchParams(window.location.search).get("motion") === "1";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches && !forceMotion;

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const state = {
    rippleBoost: 0,
    nodesBoost: 0,
    selectedCreators: 0,
    pointerX: 0,
    pointerY: 0,
  };

  function initThreeBackground() {
    const canvas = document.getElementById("ripple-canvas");
    if (!canvas) return;
    if (prefersReducedMotion) {
      initStaticCanvas(canvas);
      return;
    }
    if (!window.THREE) {
      initCanvasFallback(canvas);
      return;
    }

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x061a22, 0.045);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    camera.position.set(0, 4.3, 10.5);
    camera.lookAt(0, 0, 0);

    const waterGeometry = new THREE.PlaneBufferGeometry(30, 18, 160, 96);
    const waterMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uRipple: { value: 0 },
        uNodes: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uRipple;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float wave = sin(pos.x * 1.35 + uTime * 0.9) * 0.16;
          wave += cos(pos.y * 1.8 - uTime * 0.7) * 0.12;
          float d = length(pos.xy);
          wave += sin(d * 3.8 - uTime * 2.2) * 0.08 * (0.35 + uRipple);
          pos.z += wave;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform float uRipple;
        uniform float uNodes;

        void main() {
          vec3 deep = vec3(0.025, 0.095, 0.125);
          vec3 teal = vec3(0.04, 0.34, 0.39);
          vec3 aqua = vec3(0.19, 0.84, 0.79);
          float caustic = pow(abs(sin((vUv.x + uTime * 0.018) * 36.0) * cos((vUv.y - uTime * 0.02) * 24.0)), 5.0);
          vec3 color = mix(deep, teal, vUv.y * 0.8);
          color += aqua * caustic * (0.08 + uRipple * 0.08);
          color += aqua * uNodes * 0.035;
          float alpha = 0.10 + caustic * 0.08 + uRipple * 0.05 + uNodes * 0.02;
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2.45;
    water.position.set(0, -1.3, -2.2);
    scene.add(water);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x31d6c9,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    const rings = [];
    for (let index = 0; index < 4; index += 1) {
      const ring = new THREE.Mesh(new THREE.TorusBufferGeometry(1.2 + index * 0.7, 0.012, 8, 160), ringMaterial.clone());
      ring.rotation.x = -Math.PI / 2.35;
      ring.position.set(0, -0.82, -1.3 - index * 0.35);
      scene.add(ring);
      rings.push(ring);
    }

    const particleCount = 80;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const angle = index * 2.399;
      const radius = 1.2 + (index % 17) * 0.18;
      particlePositions[index * 3] = Math.cos(angle) * radius;
      particlePositions[index * 3 + 1] = -0.3 + Math.sin(index * 1.7) * 1.2;
      particlePositions[index * 3 + 2] = -2.5 + Math.sin(angle) * radius * 0.7 - (index % 9) * 0.28;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xb9f5e8,
      size: 0.055,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x31d6c9,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const nodeSpheres = [];
    const sphereGeometry = new THREE.SphereBufferGeometry(0.075, 18, 18);
    for (let index = 0; index < 9; index += 1) {
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial.clone());
      const angle = index * 0.72;
      sphere.position.set(Math.cos(angle) * (1.4 + index * 0.16), 0.35 + Math.sin(index) * 0.7, -2.4 - index * 0.42);
      scene.add(sphere);
      nodeSpheres.push(sphere);
    }

    const floatPanels = [];
    const panelGeometry = new THREE.PlaneBufferGeometry(2.3, 1.3, 1, 1);
    for (let index = 0; index < 3; index += 1) {
      const panelMaterial = new THREE.MeshBasicMaterial({
        color: 0xf4fbfa,
        transparent: true,
        opacity: 0.08 - index * 0.015,
        depthWrite: false,
      });
      const panel = new THREE.Mesh(panelGeometry, panelMaterial);
      panel.position.set(-2.6 + index * 2.35, 1.2 - index * 0.28, -2.6 - index * 0.95);
      panel.rotation.set(-0.28, -0.16 + index * 0.08, 0.08 - index * 0.05);
      scene.add(panel);
      floatPanels.push(panel);
    }

    const heroCards = [];
    const heroCardGeometry = new THREE.PlaneBufferGeometry(1.7, 0.96, 1, 1);
    const heroCardPalette = [0xdffff7, 0xc8f7f0, 0xfef7ea];
    for (let index = 0; index < 3; index += 1) {
      const cardMaterial = new THREE.MeshBasicMaterial({
        color: heroCardPalette[index],
        transparent: true,
        opacity: 0.16 - index * 0.02,
        depthWrite: false,
      });
      const card = new THREE.Mesh(heroCardGeometry, cardMaterial);
      card.position.set(2.9 - index * 1.35, 1.4 - index * 0.32, -1.8 - index * 0.9);
      card.rotation.set(-0.12, -0.42 + index * 0.12, 0.12 - index * 0.05);
      scene.add(card);
      heroCards.push(card);
    }

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (event) => {
      state.pointerX = event.clientX / window.innerWidth - 0.5;
      state.pointerY = event.clientY / window.innerHeight - 0.5;
    });
    resize();

    function animate(time) {
      state.rippleBoost *= 0.965;
      state.nodesBoost *= 0.985;
      const t = time * 0.001;
      const ripple = Math.min(1, state.rippleBoost);
      const nodes = Math.min(1, state.nodesBoost);
      waterMaterial.uniforms.uTime.value = t;
      waterMaterial.uniforms.uRipple.value = ripple;
      waterMaterial.uniforms.uNodes.value = nodes;

      water.rotation.z = Math.sin(t * 0.15) * 0.015;
      rings.forEach((ring) => {
        ring.material.opacity = 0;
      });
      particles.rotation.y = t * 0.055;
      particleMaterial.opacity = 0.28 + nodes * 0.62;
      particleMaterial.size = 0.052 + nodes * 0.04;
      nodeSpheres.forEach((sphere, index) => {
        const lift = Math.sin(t * 0.8 + index) * 0.08;
        sphere.position.y += (0.28 + lift + nodes * 0.18 - sphere.position.y) * 0.025;
        sphere.material.opacity = 0.26 + nodes * 0.5;
        sphere.scale.setScalar(1 + nodes * 0.75 + Math.sin(t + index) * 0.06);
      });
      floatPanels.forEach((panel, index) => {
        panel.position.y = 1.05 - index * 0.24 + Math.sin(t * 0.42 + index) * 0.12;
        panel.rotation.y = -0.18 + index * 0.09 + Math.sin(t * 0.25 + index) * 0.05;
        panel.rotation.z = 0.07 - index * 0.04 + Math.cos(t * 0.36 + index) * 0.03;
        panel.material.opacity = 0.06 + nodes * 0.08 - index * 0.01;
      });
      heroCards.forEach((card, index) => {
        const sway = Math.sin(t * (0.54 + index * 0.08) + index * 1.3);
        card.position.x = 2.9 - index * 1.35 + state.pointerX * (0.5 + index * 0.12);
        card.position.y = 1.4 - index * 0.32 + sway * 0.14 - state.pointerY * (0.28 + index * 0.04);
        card.rotation.y = -0.42 + index * 0.12 + state.pointerX * 0.24 + sway * 0.04;
        card.rotation.x = -0.12 + state.pointerY * 0.14;
      });
      camera.position.x += (Math.sin(t * 0.12) * 0.2 + state.pointerX * 0.9 - camera.position.x) * 0.04;
      camera.position.y += (4.3 + Math.sin(t * 0.18) * 0.08 - state.pointerY * 0.45 - camera.position.y) * 0.04;
      camera.lookAt(state.pointerX * 0.7, -0.2 - state.pointerY * 0.35, -1.6);
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  function initStaticCanvas(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function draw() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 0.2;
      ctx.strokeStyle = "#e9fffb";
      ctx.lineWidth = 1;
      for (let y = -20; y < height + 40; y += 42) {
        ctx.beginPath();
        for (let x = -20; x < width + 24; x += 24) {
          const yy = y + Math.sin(x * 0.012) * 7 + Math.cos(x * 0.006) * 4;
          if (x === -20) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    }

    window.addEventListener("resize", draw);
    draw();
  }

  function initCanvasFallback(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const nodes = Array.from({ length: 28 }, (_, index) => ({
      seed: index * 97.31,
      radius: 0.18 + (index % 5) * 0.025,
      size: 1.8 + (index % 4) * 0.8,
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
      state.rippleBoost *= 0.965;
      state.nodesBoost *= 0.985;
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 0.18;
      ctx.strokeStyle = "#e9fffb";
      ctx.lineWidth = 1;
      for (let y = -40; y < height + 60; y += 38) {
        ctx.beginPath();
        for (let x = -20; x < width + 24; x += 24) {
          const yy = y + Math.sin(x * 0.012 + t * 0.8) * 8 + Math.cos(x * 0.006 - t) * 4;
          if (x === -20) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }

      const cx = width / 2;
      const cy = height * 0.52;

      ctx.globalAlpha = Math.min(1, state.nodesBoost) * 0.88;
      nodes.forEach((node) => {
        const orbitX = width * (0.12 + node.radius + state.nodesBoost * 0.22);
        const orbitY = height * (0.08 + node.radius * 0.8 + state.nodesBoost * 0.14);
        const x = cx + Math.sin(t * 0.35 + node.seed) * orbitX;
        const y = cy + Math.cos(t * 0.28 + node.seed) * orbitY;
        ctx.beginPath();
        ctx.fillStyle = "#f4fbfa";
        ctx.arc(x, y, node.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(draw);
  }

  function initHeroScan() {
    const form = document.getElementById("hero-scan-form");
    const input = document.getElementById("store-url");
    const progress = document.getElementById("scan-progress");
    const domain = document.getElementById("scan-domain");
    if (!form || !input || !progress) return;

    input.addEventListener("focus", () => {
      state.rippleBoost = 1;
    });

    input.addEventListener("input", () => {
      state.rippleBoost = 1;
      state.nodesBoost = Math.min(1, state.nodesBoost + 0.08);
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      state.rippleBoost = 1.4;
      state.nodesBoost = 1;
      progress.classList.add("active");
      const value = input.value.trim();
      if (value && domain) {
        try {
          const parsed = new URL(value.startsWith("http") ? value : `https://${value}`);
          domain.textContent = parsed.hostname.replace(/^www\./, "");
        } catch {
          domain.textContent = value.replace(/^https?:\/\//, "").split("/")[0] || "your-store.com";
        }
      }
      setTimeout(() => {
        document.getElementById("scan")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 620);
    });
  }

  function initScanChips() {
    const buttons = document.querySelectorAll(".chip");
    const goal = document.getElementById("campaign-goal");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        if (goal) goal.textContent = button.dataset.goal || button.textContent;
      });
    });
  }

  function initCreatorCards() {
    const cards = Array.from(document.querySelectorAll(".creator-card"));
    const filters = document.querySelectorAll(".filter-button");
    const count = document.getElementById("selected-count");

    function updateCount() {
      const selected = cards.filter((card) => card.classList.contains("selected")).length;
      state.selectedCreators = selected;
      if (count) count.textContent = String(selected);
    }

    cards.forEach((card) => {
      const button = card.querySelector(".select-dot");
      button?.addEventListener("click", () => {
        card.classList.toggle("selected");
        state.nodesBoost = 1;
        updateCount();
      });
    });

    filters.forEach((filter) => {
      filter.addEventListener("click", () => {
        filters.forEach((button) => button.classList.remove("active"));
        filter.classList.add("active");
        const type = filter.dataset.filter;
        cards.forEach((card) => {
          const trust = Number(card.dataset.trust || 0);
          const sentiment = Number(card.dataset.sentiment || 0);
          const hidden = (type === "trust" && trust < 82) || (type === "sentiment" && sentiment < 75);
          card.classList.toggle("hidden", hidden);
        });
      });
    });
  }

  function initDealCalculator() {
    const price = document.getElementById("price-slider");
    const margin = document.getElementById("margin-slider");
    const views = document.getElementById("views-slider");
    const priceValue = document.getElementById("price-value");
    const marginValue = document.getElementById("margin-value");
    const viewsValue = document.getElementById("views-value");
    const headline = document.getElementById("deal-headline");
    const note = document.getElementById("deal-note");
    const meter = document.getElementById("water-meter-fill");
    if (!price || !margin || !views) return;

    function update() {
      const p = Number(price.value);
      const m = Number(margin.value);
      const v = Number(views.value);
      const base = Math.round((p * (m / 100) * 4 + v * 2.2) / 5) * 5;
      const cpm = Math.max(8, Math.round((p * (m / 100)) / 1.6));
      const health = Math.min(92, Math.max(32, m + v / 2 - p / 8));

      priceValue.textContent = `$${p}`;
      marginValue.textContent = `${m}%`;
      viewsValue.textContent = `${v}k`;
      headline.textContent = `$${base} base + $${cpm} CPM bonus`;

      if (health > 68) {
        note.textContent = "Viable offer: strong creator upside with a protected acquisition range.";
        meter.style.background = "linear-gradient(180deg, rgba(120, 217, 107, 0.72), rgba(11, 110, 143, 0.94))";
      } else if (health > 50) {
        note.textContent = "Review margin: the offer can work, but keep a performance cap in place.";
        meter.style.background = "linear-gradient(180deg, rgba(232, 201, 74, 0.74), rgba(11, 110, 143, 0.9))";
      } else {
        note.textContent = "Risky offer: lower the base fee or target creators with stronger conversion fit.";
        meter.style.background = "linear-gradient(180deg, rgba(255, 107, 95, 0.72), rgba(11, 110, 143, 0.9))";
      }
      meter.style.height = `${health}%`;
    }

    [price, margin, views].forEach((slider) => slider.addEventListener("input", update));
    update();
  }

  function initOutreach() {
    const text = document.getElementById("message-text");
    const tones = document.querySelectorAll(".tone");
    if (!text) return;

    const messages = {
      casual:
        "Hey Maya, loved your recent breakdown on barrier-repair ingredients. Ripple matched you with CleanWave because your comments are full of people asking what to buy next. They are launching a $48 starter kit and want a natural explainer, not a scripted ad. The offer is $125 upfront plus an $18 CPM bonus if the video takes off.",
      founder:
        "Hi Maya, I am helping CleanWave find creators whose audience already trusts their product judgment. Your ingredient explainers stood out because the comment quality is unusually strong. We would love to send the starter kit and offer $125 upfront plus an $18 CPM performance bonus for an honest educational post.",
      polished:
        "Hi Maya, your ingredient-led skincare content is a strong fit for CleanWave's starter kit launch. Ripple identified high audience trust, strong comment sentiment, and a natural match with first-purchase education. The proposed structure is $125 upfront with an $18 CPM bonus tied to performance.",
    };

    let typingTimer;
    function typeMessage(value) {
      clearInterval(typingTimer);
      text.textContent = "";
      let index = 0;
      typingTimer = setInterval(() => {
        text.textContent = value.slice(0, index);
        index += 3;
        if (index > value.length) {
          text.textContent = value;
          clearInterval(typingTimer);
        }
      }, 14);
    }

    tones.forEach((button) => {
      button.addEventListener("click", () => {
        tones.forEach((tone) => tone.classList.remove("active"));
        button.classList.add("active");
        typeMessage(messages[button.dataset.tone] || messages.casual);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          typeMessage(messages.casual);
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(text);
  }

  function initDashboard() {
    const content = document.getElementById("dashboard-content");
    const tabs = document.querySelectorAll(".tab");
    if (!content) return;

    const views = {
      discovery: [
        ["Saved creators", "126", "Beauty, wellness, founder-led"],
        ["High-trust matches", "38", "Sentiment above 85"],
        ["Draft queue", "14", "Ready for outreach"],
      ],
      campaigns: [
        ["Active campaign", "CleanWave launch", "18 creators in motion"],
        ["Live views", "284k", "Cost per engaged view down 22%"],
        ["Posted videos", "11", "7 awaiting approval"],
      ],
      inbox: [
        ["Pending approval", "9", "Pitches sent, waiting reply"],
        ["Active chats", "6", "Terms being confirmed"],
        ["Product status", "4 received", "2 agreements generated"],
      ],
    };

    function render(name) {
      content.innerHTML = views[name]
        .map(
          ([label, value, detail]) => `
            <article class="dash-card">
              <span>${label}</span>
              <strong>${value}</strong>
              <p>${detail}</p>
              <div class="micro-chart" aria-hidden="true"></div>
            </article>
          `,
        )
        .join("");
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((item) => item.classList.remove("active"));
        tab.classList.add("active");
        render(tab.dataset.tab || "discovery");
      });
    });

    render("discovery");
  }

  function initRevealAnimations() {
    document.body.classList.add("is-loaded");
    const targets = document.querySelectorAll(
      ".problem .section-heading, .workflow-panel, .scan .section-heading, .scan-demo, .creators .section-heading, .creator-toolbar, .creator-card, .deal .section-heading, .deal-demo, .outreach .section-heading, .outreach-demo, .dashboard .section-heading, .dashboard-demo, .final-cta",
    );

    targets.forEach((element) => element.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    targets.forEach((element) => observer.observe(element));
  }

  function initMagneticButtons() {
    if (prefersReducedMotion) return;
    const buttons = document.querySelectorAll(".scan-form button, .big-cta, .header-cta");
    buttons.forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        button.style.transform = `translate3d(${x * 10}px, ${y * 8}px, 0)`;
      });

      button.addEventListener("pointerleave", () => {
        button.style.transform = "";
      });
    });
  }

  initThreeBackground();
  initHeroScan();
  initScanChips();
  initCreatorCards();
  initDealCalculator();
  initOutreach();
  initDashboard();
  initRevealAnimations();
  initMagneticButtons();
})();
