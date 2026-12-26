/* ==========================================================================
   Portfolio Fatou Tabah — Dynamisme, Simulateur Réseau, CV Lightbox & Modales
   ========================================================================== */

const EMAIL_ADDRESS = "fatouma02diao@gmail.com";

// 1. Barre de progression au défilement
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
});

// 2. Effet dynamique de rôle
const roles = [
  "Étudiante en Réseaux Informatiques",
  "Admin Linux : Messagerie, PKI/HTTPS & ClamAV",
  "Sécurité pfSense & Windows Server",
  "Routage VLAN, OSPF & Développement Web"
];

const typedRole = document.getElementById("typedRole");
let roleIdx = 0;
let charIdx = roles[0].length;
let isDeleting = false;

function tickRole() {
  if (!typedRole) return;
  const current = roles[roleIdx];

  if (!isDeleting) {
    charIdx++;
    typedRole.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(tickRole, 2200);
      return;
    }
    setTimeout(tickRole, 45);
  } else {
    charIdx--;
    typedRole.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(tickRole, 320);
      return;
    }
    setTimeout(tickRole, 24);
  }
}
setTimeout(() => {
  isDeleting = true;
  tickRole();
}, 2400);

// 3. Thème clair / sombre
const rootEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  if (theme === "dark") {
    rootEl.setAttribute("data-theme", "dark");
  } else {
    rootEl.removeAttribute("data-theme");
  }
  localStorage.setItem("fatou-portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("fatou-portfolio-theme");
if (savedTheme) applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = rootEl.getAttribute("data-theme") === "dark";
    applyTheme(isDark ? "light" : "dark");
  });
}

// 4. Menu mobile & lien actif
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-link");
if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((s) => navObserver.observe(s));
}

// 5. Animations d'apparition au scroll
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

// 6. Simulateur Interactif d'Architectures Réseau (3 labs réels)
const SIMULATIONS = {
  mail: {
    title: "journal@server.lpri.net:~",
    failLabel: "Simuler un virus EICAR",
    nodes: [
      { step: "1", title: "Roundcube / SMTP", sub: "etudiant@lpri.net" },
      { step: "2", title: "Amavis + ClamAV", sub: "Scan antivirus :10024" },
      { step: "3", title: "DNS BIND9 (MX)", sub: "groupeasy.test → .10.2" },
      { step: "4", title: "Serveur 2 / Maildir", sub: "Livraison & Dovecot" }
    ],
    successSteps: [
      { idx: 0, type: "info", log: "[POSTFIX A] Email reçu en HTTPS/Roundcube vers etudiant@groupeasy.test." },
      { idx: 1, type: "info", log: "[AMAVIS/CLAMAV] Analyse antivirus effectuée : Passed CLEAN (port 10024 → 10025)." },
      { idx: 2, type: "info", log: "[BIND9 DNS] Résolution MX groupeasy.test → mail2.groupeasy.test (192.168.10.2)." },
      { idx: 3, type: "ok", log: "[POSTFIX B] Double scan ClamAV OK → livré dans /home/etudiant/Maildir/new/ !" }
    ],
    failSteps: [
      { idx: 0, type: "info", log: "[POSTFIX A] Email entrant contenant la pièce jointe test EICAR (69 octets)..." },
      { idx: 1, type: "err", log: "[AMAVIS/CLAMAV] ALERTE : Blocked INFECTED (Eicar-Signature) {DiscardedInbound, Quarantined} !" },
      { idx: 2, type: "err", log: "[SÉCURITÉ] Relais SMTP interrompu : le virus n'atteint jamais le destinataire." },
      { idx: 3, type: "ok", log: "[POSTMASTER] Alerte VIRUS envoyée automatiquement à l'administrateur dans Roundcube." }
    ]
  },
  pfsense: {
    title: "journal@pfsense-auth:~",
    failLabel: "Simuler un accès refusé",
    nodes: [
      { step: "1", title: "Poste Utilisateur", sub: "Demande d'accès LAN" },
      { step: "2", title: "Pare-feu pfSense", sub: "Portail d'identification" },
      { step: "3", title: "Windows Server", sub: "Vérification compte" },
      { step: "4", title: "Accès Réseau", sub: "Règle autorisée / bloquée" }
    ],
    successSteps: [
      { idx: 0, type: "info", log: "[CLIENT] Tentative de connexion réseau depuis 192.168.10.24..." },
      { idx: 1, type: "info", log: "[PFSENSE] Trafic intercepté : authentification utilisateur requise." },
      { idx: 2, type: "info", log: "[WIN-SRV] Vérification des identifiants auprès de Windows Server..." },
      { idx: 3, type: "ok", log: "[AUTORISÉ] Identité validée : session pfSense ouverte et accès accordé." }
    ],
    failSteps: [
      { idx: 0, type: "info", log: "[CLIENT] Tentative de connexion depuis un compte inconnu..." },
      { idx: 1, type: "info", log: "[PFSENSE] Demande transmise pour contrôle d'identité." },
      { idx: 2, type: "err", log: "[WIN-SRV] Échec d'authentification : compte introuvable ou mot de passe invalide." },
      { idx: 3, type: "err", log: "[BLOQUÉ] Pare-feu pfSense maintient le blocage d'accès au réseau." }
    ]
  },
  ospf: {
    title: "router@ospf-area0:~",
    failLabel: "Simuler une coupure de lien",
    nodes: [
      { step: "1", title: "VLAN 10", sub: "192.168.10.0/24" },
      { step: "2", title: "Switch Trunk", sub: "Tag 802.1Q" },
      { step: "3", title: "Routeur R1 → R2", sub: "OSPF Area 0" },
      { step: "4", title: "VLAN 20", sub: "192.168.20.0/24" }
    ],
    successSteps: [
      { idx: 0, type: "info", log: "[VLAN 10] Paquet envoyé vers un poste du VLAN 20 (192.168.20.15)." },
      { idx: 1, type: "info", log: "[TRUNK] Trame étiquetée 802.1Q acheminée vers la passerelle." },
      { idx: 2, type: "info", log: "[OSPF] Table de routage consultée : meilleur chemin Area 0 sélectionné." },
      { idx: 3, type: "ok", log: "[LIVRÉ] Routage inter-VLAN réussi, réponse ICMP reçue en 2 ms." }
    ],
    failSteps: [
      { idx: 0, type: "info", log: "[VLAN 10] Envoi de paquets vers 192.168.20.15..." },
      { idx: 1, type: "info", log: "[TRUNK] Acheminement vers R1 opérationnel." },
      { idx: 2, type: "err", log: "[OSPF] Alerte : lien primaire tombé — recalcul SPF vers la route de secours..." },
      { idx: 3, type: "ok", log: "[CONVERGENCE] Route alternative activée automatiquement par OSPF !" }
    ]
  }
};

let activeDemo = "mail";
let simTimers = [];

const simNodesEl = document.getElementById("simNodes");
const consoleTitleEl = document.getElementById("consoleTitle");
const consoleStatusEl = document.getElementById("consoleStatus");
const consoleBodyEl = document.getElementById("consoleBody");
const runSimBtn = document.getElementById("runSimBtn");
const runFailSimBtn = document.getElementById("runFailSimBtn");
const resetSimBtn = document.getElementById("resetSimBtn");
const demoTabs = document.querySelectorAll(".demo-tab");

function clearSimTimers() {
  simTimers.forEach((t) => clearTimeout(t));
  simTimers = [];
}

function renderDemo(key) {
  clearSimTimers();
  activeDemo = key;
  const sim = SIMULATIONS[key];
  if (!sim || !simNodesEl) return;

  consoleTitleEl.textContent = sim.title;
  consoleStatusEl.textContent = "Prêt";
  runFailSimBtn.textContent = sim.failLabel;

  simNodesEl.innerHTML = "";
  sim.nodes.forEach((node) => {
    const div = document.createElement("div");
    div.className = "sim-node";
    div.innerHTML = `
      <span class="node-step">${node.step}</span>
      <h4>${node.title}</h4>
      <p>${node.sub}</p>
    `;
    simNodesEl.appendChild(div);
  });

  consoleBodyEl.innerHTML =
    '<p class="log-line log-muted">&gt; Cliquez sur « Lancer la simulation » pour démarrer la démonstration étape par étape.</p>';
}

function appendLog(text, type) {
  const p = document.createElement("p");
  p.className = `log-line log-${type}`;
  p.textContent = text;
  consoleBodyEl.appendChild(p);
}

function playSimulation(mode) {
  clearSimTimers();
  const sim = SIMULATIONS[activeDemo];
  const steps = mode === "fail" ? sim.failSteps : sim.successSteps;
  const nodeEls = simNodesEl.querySelectorAll(".sim-node");

  nodeEls.forEach((n) => n.classList.remove("is-active", "is-success", "is-error"));
  consoleBodyEl.innerHTML = "";
  consoleStatusEl.textContent = "En cours...";

  steps.forEach((step, index) => {
    const timer = setTimeout(() => {
      nodeEls.forEach((n) => n.classList.remove("is-active"));
      const target = nodeEls[step.idx];
      if (target) {
        if (step.type === "err") {
          target.classList.add("is-error");
        } else if (step.type === "ok") {
          target.classList.add("is-success");
        } else {
          target.classList.add("is-active");
        }
      }
      appendLog(step.log, step.type);

      if (index === steps.length - 1) {
        consoleStatusEl.textContent = step.type === "err" ? "Bloqué" : "Terminé ✓";
      }
    }, index * 850);

    simTimers.push(timer);
  });
}

demoTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    demoTabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle("active", isSelected);
      t.setAttribute("aria-selected", String(isSelected));
    });
    renderDemo(tab.dataset.demo);
  });
});

if (runSimBtn) runSimBtn.addEventListener("click", () => playSimulation("success"));
if (runFailSimBtn) runFailSimBtn.addEventListener("click", () => playSimulation("fail"));
if (resetSimBtn) resetSimBtn.addEventListener("click", () => renderDemo(activeDemo));

renderDemo("mail");

// 7. Filtres de compétences
const skillFilters = document.querySelectorAll(".skill-filter");
const skillTiles = document.querySelectorAll(".skill-tile");

skillFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.skillCat;
    skillFilters.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    skillTiles.forEach((tile) => {
      const show = cat === "all" || tile.dataset.skillCat === cat;
      tile.classList.toggle("is-hidden", !show);
      if (show) tile.classList.add("is-visible");
    });
  });
});

// 8. Filtres de projets
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// 9. Modale Études de Cas (Optimisée Entretien)
const PROJECTS = {
  "mail-pki": {
    category: "Projet Phare • Debian 13, PKI, Messagerie & Antivirus",
    title: "Messagerie Sécurisée, PKI/HTTPS & Inter-Domaines",
    summary:
      "Déploiement complet en laboratoire VMware (Debian 13 + client Windows 10) d'une infrastructure web HTTPS avec PKI interne et d'une messagerie d'entreprise sécurisée fonctionnant sur deux serveurs et deux domaines distincts (lpri.net et groupeasy.test).",
    highlights: [
      "Création d'une Autorité de Certification interne (OpenSSL), certificats serveur avec SAN, HTTPS Apache2 et import de la CA sur Windows 10 (certutil).",
      "Installation et configuration complète de Postfix (SMTP/TLS/Maildir), Dovecot 2.4 (IMAP), Roundcube (Webmail HTTPS) et BIND9 (zones DNS & enregistrements MX).",
      "Intégration antivirus Amavis + ClamAV sur les ports 10024/10025, validée par le blocage et la mise en quarantaine d'un fichier test EICAR avec alerte postmaster.",
      "Clonage d'un second serveur (192.168.10.2, mail2.groupeasy.test), ajout de la zone MX dans BIND9 et validation de l'envoi SMTP inter-domaines avec double scan ClamAV.",
      "Dépannages résolus : conflit VirtualHost Apache (default-ssl), ordre FQDN dans /etc/hosts, surcharge mbox/Maildir (10-mail.conf) et paramètre username_domain de Roundcube."
    ],
    pitch:
      "En entretien, je peux montrer comment chaque brique communique (DNS MX → Postfix → Amavis/ClamAV → Maildir → Dovecot → Roundcube) et expliquer concrètement les pannes réelles que j'ai diagnostiquées via les logs.",
    tags: [
      { label: "Debian 13", tone: "tag-blue" },
      { label: "OpenSSL / PKI", tone: "tag-blue" },
      { label: "Apache HTTPS", tone: "tag-blue" },
      { label: "Postfix / Dovecot", tone: "tag-teal" },
      { label: "Roundcube", tone: "tag-teal" },
      { label: "ClamAV / Amavis", tone: "tag-teal" },
      { label: "BIND9 DNS", tone: "tag-indigo" }
    ],
    link: null
  },
  pfsense: {
    category: "Projet scolaire • Administration & Sécurité Réseau",
    title: "Pare-feu pfSense & Authentification Windows Server",
    summary:
      "Empêcher tout accès non contrôlé au réseau local en déployant un pare-feu pfSense relié à un serveur Windows afin d'authentifier chaque utilisateur avant de lui ouvrir l'accès.",
    highlights: [
      "Configuration réseau du pare-feu pfSense (WAN/LAN) et mise en place des règles de filtrage.",
      "Déploiement et liaison avec Windows Server hébergeant les comptes utilisateurs.",
      "Activation de l'authentification obligatoire avant toute connexion au réseau.",
      "Validation complète : refus automatique sans compte valide et ouverture de session après identification."
    ],
    pitch:
      "En entretien, je peux expliquer le rôle exact de pfSense face au serveur Windows, comment l'utilisateur est authentifié avant d'accéder au réseau, et comment vérifier les règles de filtrage.",
    tags: [
      { label: "pfSense", tone: "tag-blue" },
      { label: "Windows Server", tone: "tag-blue" },
      { label: "Authentification", tone: "tag-teal" },
      { label: "Sécurité réseau", tone: "tag-teal" }
    ],
    link: null
  },
  "vlan-ospf": {
    category: "Projet scolaire • Réseaux & Routage",
    title: "Architecture Multi-VLAN & Routage Dynamique OSPF",
    summary:
      "Concevoir un réseau d'entreprise proprement segmenté par services (VLAN) tout en assurant une communication fiable et dynamique entre plusieurs routeurs via OSPF.",
    highlights: [
      "Création et affectation des VLAN sur les commutateurs pour cloisonner les domaines de diffusion.",
      "Configuration des liens Trunk et mise en œuvre du routage inter-VLAN.",
      "Configuration du protocole OSPF pour partager automatiquement les routes entre les routeurs.",
      "Vérification de la connectivité de bout en bout et lecture des tables de routage."
    ],
    pitch:
      "En entretien, je peux détailler l'intérêt de segmenter avec des VLAN, la différence entre un port Access et un lien Trunk, et comment OSPF choisit la meilleure route.",
    tags: [
      { label: "VLAN", tone: "tag-teal" },
      { label: "Inter-VLAN", tone: "tag-teal" },
      { label: "OSPF", tone: "tag-blue" },
      { label: "IPv4 / Sous-réseaux", tone: "tag-blue" }
    ],
    link: null
  },
  "timbi-moto": {
    category: "Projet Web • Développement Front-End",
    title: "Timbi Moto — Plateforme de Taxi-Moto",
    summary:
      "Développer une application web moderne et responsive dédiée au transport par taxi-moto, permettant aux passagers d'estimer et suivre une course et aux conducteurs de gérer leur activité.",
    highlights: [
      "Développement en HTML5, CSS3 et JavaScript pur, sans dépendance lourde.",
      "Radar interactif, carte vectorielle SVG cliquable, calcul de tarifs et suivi par étapes.",
      "Tableau de bord conducteur synchronisé et mode clair/sombre.",
      "Versionnement du code avec Git et publication en ligne."
    ],
    pitch:
      "En entretien, ce projet montre ma capacité à passer de la théorie à une vraie application web fonctionnelle, structurée et publiée sur GitHub.",
    tags: [
      { label: "HTML5", tone: "tag-indigo" },
      { label: "CSS3", tone: "tag-indigo" },
      { label: "JavaScript", tone: "tag-indigo" },
      { label: "GitHub", tone: "tag-blue" }
    ],
    link: {
      label: "Voir le code sur GitHub ↗",
      url: "https://github.com/Fatoumata307/timbi"
    }
  }
};

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalHighlights = document.getElementById("modalHighlights");
const modalPitch = document.getElementById("modalPitch");
const modalTags = document.getElementById("modalTags");
const modalFooter = document.getElementById("modalFooter");

let lastFocusedEl = null;

function openProjectModal(projectId) {
  const project = PROJECTS[projectId];
  if (!project || !modal) return;

  lastFocusedEl = document.activeElement;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.summary;
  modalPitch.textContent = project.pitch;

  modalHighlights.innerHTML = "";
  project.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalTags.innerHTML = "";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = `tag ${tag.tone}`;
    span.textContent = tag.label;
    modalTags.appendChild(span);
  });

  modalFooter.innerHTML = "";
  if (project.link) {
    const a = document.createElement("a");
    a.href = project.link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "btn btn-primary btn-sm";
    a.textContent = project.link.label;
    modalFooter.appendChild(a);
  }

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-secondary btn-sm";
  closeBtn.textContent = "Fermer";
  closeBtn.addEventListener("click", closeProjectModal);
  modalFooter.appendChild(closeBtn);

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

document.querySelectorAll("[data-project-id]").forEach((trigger) => {
  trigger.addEventListener("click", () => openProjectModal(trigger.dataset.projectId));
});

if (modalClose) modalClose.addEventListener("click", closeProjectModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
}

// 10. Aperçu CV & Lightbox Plein Écran (supporte 1 ou 2 captures automatiquement)
const cvCard2 = document.getElementById("cvCard2");
const cvImg1 = document.getElementById("cvImg1");
const cvImg2 = document.getElementById("cvImg2");
const cvLightbox = document.getElementById("cvLightbox");
const cvLightboxImg = document.getElementById("cvLightboxImg");
const cvLightboxClose = document.getElementById("cvLightboxClose");
const zoomCvBtn = document.getElementById("zoomCvBtn");

// Affiche automatiquement la page 2 du CV si assets/cv-page-2.png ou .jpg existe
if (cvImg2 && cvCard2) {
  cvImg2.addEventListener("load", () => {
    cvCard2.classList.remove("is-hidden");
    cvCard2.classList.add("is-visible");
  });
  cvImg2.addEventListener("error", () => {
    if (!cvImg2.dataset.triedJpg) {
      cvImg2.dataset.triedJpg = "1";
      cvImg2.src = "assets/cv-page-2.jpg";
    } else {
      cvCard2.classList.add("is-hidden");
    }
  });
}

function openCvLightbox(src) {
  if (!cvLightbox || !cvLightboxImg) return;
  lastFocusedEl = document.activeElement;
  cvLightboxImg.src = src;
  cvLightbox.hidden = false;
  document.body.style.overflow = "hidden";
  cvLightboxClose.focus();
}

function closeCvLightbox() {
  if (!cvLightbox || cvLightbox.hidden) return;
  cvLightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

document.querySelectorAll(".cv-zoom-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.querySelector("img");
    if (img && img.currentSrc) {
      openCvLightbox(img.currentSrc);
    } else if (img) {
      openCvLightbox(img.src);
    }
  });
});

if (zoomCvBtn && cvImg1) {
  zoomCvBtn.addEventListener("click", () => {
    openCvLightbox(cvImg1.currentSrc || cvImg1.src);
  });
}

if (cvLightboxClose) cvLightboxClose.addEventListener("click", closeCvLightbox);
if (cvLightbox) {
  cvLightbox.addEventListener("click", (e) => {
    if (e.target === cvLightbox) closeCvLightbox();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
    closeCvLightbox();
  }
});

// 11. Toast, Copie d'email & Formulaire
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      showToast("Email copié : " + EMAIL_ADDRESS);
    } catch {
      showToast(EMAIL_ADDRESS);
    }
  });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("senderSubject").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (!name || !email || !subject || !message) {
      showToast("Merci de remplir tous les champs.");
      return;
    }

    const mailSubject = encodeURIComponent(`[Portfolio Entretien] ${subject}`);
    const mailBody = encodeURIComponent(
      `Bonjour Fatou,\n\nNom : ${name}\nEmail : ${email}\n\n${message}`
    );

    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${mailSubject}&body=${mailBody}`;
    showToast("Ouverture de votre messagerie...");
    contactForm.reset();
  });
}

// 12. Année dynamique
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
