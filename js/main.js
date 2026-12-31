/* ==========================================================================
   Portfolio Fatoumata BAH — Dynamisme, Simulateur Réseau, CV & Modales
   ========================================================================== */

const EMAIL_ADDRESS = "fatima2005bah@gmail.com";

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
  "Étudiante en Réseaux Informatiques — ISI Dakar",
  "Supervision : Zabbix 7.0 LTS, PostgreSQL & Alerting Telegram",
  "Sécurité : pfSense + CrowdSec & Active Directory 2022",
  "Admin Linux : Debian, Ubuntu, Rocky & Asterisk VoIP TLS",
  "Routage : VLAN, STP, EtherChannel, OSPF & Dev Web/Python"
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
    setTimeout(tickRole, 42);
  } else {
    charIdx--;
    typedRole.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(tickRole, 320);
      return;
    }
    setTimeout(tickRole, 22);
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
    { threshold: 0.1 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

// 6. Simulateur Interactif d'Architectures Réseau (3 labs réels)
const SIMULATIONS = {
  pfsense: {
    title: "journal@pfsense-crowdsec:~",
    failLabel: "Simuler une attaque / refus",
    nodes: [
      { step: "1", title: "Poste Client", sub: "IP DHCP + DNS" },
      { step: "2", title: "pfSense + CrowdSec", sub: "Portail captif + IPS" },
      { step: "3", title: "Active Directory", sub: "Win Server 2022 (LDAP)" },
      { step: "4", title: "Accès & GPO", sub: "Session autorisée" }
    ],
    successSteps: [
      { idx: 0, type: "info", log: "[CLIENT] Bail DHCP obtenu, demande d'accès web interceptée sur le LAN." },
      { idx: 1, type: "info", log: "[PFSENSE] Redirection vers le portail captif + analyse comportementale CrowdSec OK." },
      { idx: 2, type: "info", log: "[AD-2022] Authentification LDAP/AAA validée par le contrôleur de domaine." },
      { idx: 3, type: "ok", log: "[AUTORISÉ] Accès réseau ouvert et stratégies GPO appliquées au poste." }
    ],
    failSteps: [
      { idx: 0, type: "info", log: "[CLIENT] Multiples tentatives de connexion suspectes détectées..." },
      { idx: 1, type: "err", log: "[CROWDSEC] Comportement malveillant détecté : décision de bannissement IP !" },
      { idx: 2, type: "err", log: "[AD-2022] Authentification LDAP/AAA rejetée (identifiants invalides)." },
      { idx: 3, type: "err", log: "[BLOQUÉ] Pare-feu pfSense bloque immédiatement l'hôte sur l'interface LAN." }
    ]
  },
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
      { idx: 0, type: "info", log: "[POSTFIX A] Email envoyé en HTTPS/Roundcube vers etudiant@groupeasy.test." },
      { idx: 1, type: "info", log: "[AMAVIS/CLAMAV] Analyse antivirus effectuée : Passed CLEAN (port 10024 → 10025)." },
      { idx: 2, type: "info", log: "[BIND9 DNS] Résolution MX groupeasy.test → mail2.groupeasy.test (192.168.10.2)." },
      { idx: 3, type: "ok", log: "[POSTFIX B] Double scan ClamAV OK → livré dans /home/etudiant/Maildir/new/ !" }
    ],
    failSteps: [
      { idx: 0, type: "info", log: "[POSTFIX A] Email entrant contenant la signature test EICAR (69 octets)..." },
      { idx: 1, type: "err", log: "[AMAVIS/CLAMAV] ALERTE : Blocked INFECTED (Eicar-Signature) {DiscardedInbound, Quarantined} !" },
      { idx: 2, type: "err", log: "[SÉCURITÉ] Relais SMTP stoppé : le virus n'atteint jamais la boîte destinataire." },
      { idx: 3, type: "ok", log: "[POSTMASTER] Alerte VIRUS envoyée automatiquement à l'administrateur dans Roundcube." }
    ]
  },
  ospf: {
    title: "router@ospf-area0:~",
    failLabel: "Simuler une coupure de lien",
    nodes: [
      { step: "1", title: "VLAN 10", sub: "Accès & STP OK" },
      { step: "2", title: "EtherChannel", sub: "Trunk agrégé 802.1Q" },
      { step: "3", title: "Routeur R1 → R2", sub: "OSPF Area 0" },
      { step: "4", title: "VLAN 20", sub: "192.168.20.0/24" }
    ],
    successSteps: [
      { idx: 0, type: "info", log: "[VLAN 10] Paquet envoyé vers un poste du VLAN 20 (192.168.20.15)." },
      { idx: 1, type: "info", log: "[ETHERCHANNEL] Trame taguée 802.1Q transmise sur le lien agrégé sans boucle STP." },
      { idx: 2, type: "info", log: "[OSPF] Table de routage consultée : meilleur chemin Area 0 sélectionné." },
      { idx: 3, type: "ok", log: "[LIVRÉ] Routage inter-VLAN réussi, réponse ICMP reçue en 2 ms." }
    ],
    failSteps: [
      { idx: 0, type: "info", log: "[VLAN 10] Trafic continu vers 192.168.20.15..." },
      { idx: 1, type: "info", log: "[ETHERCHANNEL] Un câble du faisceau tombe : bascule transparente sur le lien actif." },
      { idx: 2, type: "err", log: "[OSPF] Lien primaire R1-R2 coupé : recalcul SPF vers le chemin de secours..." },
      { idx: 3, type: "ok", log: "[CONVERGENCE] Route de secours activée automatiquement par OSPF !" }
    ]
  },
  zabbix: {
    title: "etudiant@srv-zabbix:~",
    failLabel: "Simuler une panne Nginx",
    nodes: [
      { step: "1", title: "srv-web (Nginx)", sub: "192.168.155.20 • SSL" },
      { step: "2", title: "Zabbix Agent 2", sub: "Port 10050 (UFW strict)" },
      { step: "3", title: "Zabbix 7.0 + PGSQL", sub: "192.168.155.10 • 84 items" },
      { step: "4", title: "Bot Telegram", sub: "Alerte temps réel" }
    ],
    successSteps: [
      { idx: 0, type: "info", log: "[SRV-WEB] Nginx HTTP/HTTPS actif (certificat X.509 valide 30j) — ICMP Ping OK (0,5 ms)." },
      { idx: 1, type: "info", log: "[AGENT 2] Collecte sécurisée depuis 192.168.155.10 uniquement : CPU, RAM, Disque, SSL." },
      { idx: 2, type: "info", log: "[ZABBIX 7.0] Scénario web HTTP 200 + 'Statut : OK' validé ; 84 métriques archivées en PostgreSQL." },
      { idx: 3, type: "ok", log: "[NOMINAL] Tous les indicateurs sont au vert sur le tableau de bord Zabbix." }
    ],
    failSteps: [
      { idx: 0, type: "err", log: "[SRV-WEB] Incident : sudo systemctl stop nginx — port 80/443 indisponible (Ping ICMP reste OK)." },
      { idx: 1, type: "info", log: "[ZABBIX 7.0] Échec du scénario web 'Site Web Nginx' (vérification toutes les 30 s)." },
      { idx: 2, type: "err", log: "[TRIGGER HIGH] Incident ID 99 ouvert : 'Site Web Nginx INDISPONIBLE sur srv-web'." },
      { idx: 3, type: "ok", log: "[TELEGRAM] Alerte 'Problem' envoyée → systemctl start nginx → notification 'Resolved in 3m 30s' !" }
    ]
  }
};

let activeDemo = "pfsense";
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

renderDemo("pfsense");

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
  "zabbix-monitoring": {
    category: "Projet Personnel • Administration Linux & Supervision",
    title: "Supervision Réseau & Serveurs Linux (Zabbix 7.0 LTS)",
    summary:
      "Conception et déploiement d'une infrastructure complète de supervision d'entreprise sous VMware (Ubuntu 24.04 LTS) : un serveur Zabbix 7.0 LTS avec PostgreSQL et Nginx surveillant un serveur web cible sécurisé en HTTPS/SSL, avec alertes automatiques en temps réel sur Telegram.",
    highlights: [
      "Configuration réseau statique hors plage DHCP VMware avec nmcli (srv-zabbix : 192.168.155.10) et Netplan YAML chmod 600 (srv-web : 192.168.155.20).",
      "Durcissement système : OpenSSH, certificat SSL/TLS X.509 OpenSSL sur Nginx (HTTP 80 + HTTPS 443) et pare-feu UFW restreignant le port agent 10050 à la seule IP de srv-zabbix.",
      "Déploiement Zabbix 7.0 LTS + PostgreSQL 16 (stockage des configurations, métriques et historique d'incidents) + Zabbix Agent 2 (84 métriques actives).",
      "Double supervision interne/externe : CPU, RAM, stockage, Ping ICMP (fping), validité/expiration du certificat SSL, et scénario web HTTP 200 vérifiant le contenu ('Statut : OK') toutes les 30s.",
      "Alerting Telegram via Webhook officiel validé par simulation d'incident réel (systemctl stop nginx → alerte 'Problem' ID 99 → redémarrage → notification 'Resolved in 3m 30s')."
    ],
    pitch:
      "En entretien, je peux expliquer la différence entre supervision réseau (Ping ICMP), applicative (scénario web HTTP/SSL) et système (Agent 2), le rôle de PostgreSQL pour l'historique/SLA, et montrer mes captures réelles d'alertes Telegram.",
    tags: [
      { label: "Zabbix 7.0 LTS", tone: "tag-blue" },
      { label: "PostgreSQL", tone: "tag-blue" },
      { label: "Ubuntu 24.04", tone: "tag-teal" },
      { label: "UFW / OpenSSL", tone: "tag-teal" },
      { label: "Nginx / Netplan / nmcli", tone: "tag-indigo" },
      { label: "Telegram Webhook", tone: "tag-indigo" }
    ],
    link: {
      label: "Voir la doc & configs sur GitHub ↗",
      url: "https://github.com/Fatoumata307/lab-supervision-zabbix"
    }
  },
  pfsense: {
    category: "Juin – Juil. 2026 • Sécurité Réseau & Active Directory",
    title: "Portail Captif pfSense + CrowdSec & Windows Server 2022",
    summary:
      "Sécuriser l'accès d'un réseau d'entreprise en combinant un pare-feu pfSense doté d'un portail captif et de la protection CrowdSec avec un annuaire Active Directory sous Windows Server 2022.",
    highlights: [
      "Déploiement de pfSense + CrowdSec avec portail captif et authentification centralisée LDAP/AAA.",
      "Intégration à Active Directory (Windows Server 2022) : contrôleurs de domaine et stratégies de groupe (GPO).",
      "Configuration des services réseau essentiels (DHCP, DNS) et des règles de filtrage pare-feu.",
      "Tests de bout en bout : identification obligatoire des utilisateurs avant tout accès réseau."
    ],
    pitch:
      "En entretien, je peux expliquer comment le portail captif pfSense interroge Active Directory via LDAP/AAA, l'apport de CrowdSec contre les attaques réseau, et le rôle des GPO sur le domaine.",
    tags: [
      { label: "pfSense", tone: "tag-blue" },
      { label: "CrowdSec", tone: "tag-blue" },
      { label: "Windows Server 2022", tone: "tag-teal" },
      { label: "Active Directory / GPO", tone: "tag-teal" },
      { label: "LDAP / AAA / DHCP / DNS", tone: "tag-indigo" }
    ],
    link: null
  },
  "mail-pki": {
    category: "Linux Debian 13 • PKI, Messagerie & Antivirus",
    title: "Messagerie Sécurisée, PKI/HTTPS & Inter-Domaines",
    summary:
      "Déploiement complet en laboratoire VMware (Debian 13 + client Windows 10) d'une infrastructure web HTTPS avec PKI interne et d'une messagerie d'entreprise sécurisée fonctionnant sur deux serveurs et deux domaines distincts (lpri.net et groupeasy.test).",
    highlights: [
      "Création d'une Autorité de Certification interne (OpenSSL), certificats serveur avec SAN, HTTPS Apache2 et import de la CA sur Windows 10 (certutil).",
      "Configuration complète de Postfix (SMTP/TLS/Maildir), Dovecot 2.4 (IMAP), Roundcube (Webmail HTTPS) et BIND9 (zones DNS & enregistrements MX).",
      "Intégration antivirus Amavis + ClamAV (ports 10024/10025), validée par le blocage et la mise en quarantaine d'un fichier test EICAR avec alerte postmaster.",
      "Clonage d'un second serveur (192.168.10.2, mail2.groupeasy.test), ajout de la zone MX dans BIND9 et validation de l'envoi SMTP inter-domaines avec double scan ClamAV.",
      "Dépannages résolus : conflit VirtualHost Apache (default-ssl), ordre FQDN /etc/hosts, surcharge mbox/Maildir (10-mail.conf) et paramètre username_domain Roundcube."
    ],
    pitch:
      "En entretien, je peux retracer tout le parcours d'un email (DNS MX → Postfix → Amavis/ClamAV → Maildir → Dovecot → Roundcube) et détailler les vrais bugs résolus à l'aide des journaux système.",
    tags: [
      { label: "Debian 13", tone: "tag-blue" },
      { label: "OpenSSL / PKI", tone: "tag-blue" },
      { label: "Apache HTTPS", tone: "tag-blue" },
      { label: "Postfix / Dovecot", tone: "tag-teal" },
      { label: "Roundcube / ClamAV", tone: "tag-teal" },
      { label: "BIND9 DNS", tone: "tag-indigo" }
    ],
    link: null
  },
  "asterisk-linux": {
    category: "2025 – 2026 • Administration Linux & VoIP",
    title: "Serveurs Ubuntu / Rocky Linux & VoIP Asterisk TLS",
    summary:
      "Déploiement et administration d'une infrastructure multi-services sous VMware combinant serveurs web/bases de données et téléphonie sur IP sécurisée.",
    highlights: [
      "Administration de serveurs Ubuntu et Rocky Linux dans un environnement virtualisé VMware.",
      "Configuration réseau, déploiement de bases de données (MySQL / phpMyAdmin) et personnalisation web (Apache / Nginx).",
      "Installation et configuration d'un serveur de téléphonie IP Asterisk.",
      "Sécurisation et chiffrement des appels téléphoniques grâce au protocole TLS."
    ],
    pitch:
      "En entretien, je peux expliquer la différence d'administration entre Ubuntu (Debian) et Rocky Linux (Red Hat), ainsi que l'intérêt du chiffrement TLS pour protéger la signalisation VoIP sur Asterisk.",
    tags: [
      { label: "Ubuntu & Rocky Linux", tone: "tag-teal" },
      { label: "VMware", tone: "tag-teal" },
      { label: "Asterisk VoIP", tone: "tag-blue" },
      { label: "TLS", tone: "tag-blue" },
      { label: "Apache / Nginx / MySQL", tone: "tag-indigo" }
    ],
    link: null
  },
  "vlan-ospf": {
    category: "2024 – 2026 • Commutation, Routage & LAN",
    title: "Architecture Multi-VLAN, STP, EtherChannel & OSPF",
    summary:
      "Conception de réseaux locaux fiables et redondants (VLAN, STP, EtherChannel, routage inter-VLAN et OSPF) ainsi que mise en place de réseaux poste à poste sous Windows 11.",
    highlights: [
      "Segmentation logique par VLAN et mise en œuvre du routage inter-VLAN.",
      "Prévention des boucles de niveau 2 (STP) et agrégation de liens physiques (EtherChannel).",
      "Déploiement du protocole de routage dynamique OSPF pour automatiser les échanges de routes.",
      "Mise en place d'un réseau poste à poste Windows 11 et partage de données par câble RJ45."
    ],
    pitch:
      "En entretien, je peux détailler le fonctionnement des VLAN/Trunk 802.1Q, comment STP et EtherChannel assurent disponibilité et bande passante, et comment OSPF converge en cas de panne.",
    tags: [
      { label: "VLAN / Inter-VLAN", tone: "tag-teal" },
      { label: "STP / EtherChannel", tone: "tag-teal" },
      { label: "OSPF", tone: "tag-blue" },
      { label: "Windows 11 / RJ45", tone: "tag-blue" }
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
      "Versionnement du code avec Git et publication sur GitHub."
    ],
    pitch:
      "En entretien, ce projet prouve qu'au-delà de l'administration réseau, je sais aussi concevoir, coder et publier une vraie application web fonctionnelle.",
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

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProjectModal();
});

// 10. Bouton Imprimer / Exporter le CV en PDF
const printCvBtn = document.getElementById("printCvBtn");
if (printCvBtn) {
  printCvBtn.addEventListener("click", () => {
    window.print();
  });
}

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
      `Bonjour Fatoumata,\n\nNom : ${name}\nEmail : ${email}\n\n${message}`
    );

    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${mailSubject}&body=${mailBody}`;
    showToast("Ouverture de votre messagerie...");
    contactForm.reset();
  });
}

// 12. Année dynamique
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
