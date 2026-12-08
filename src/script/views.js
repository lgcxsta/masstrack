const dm = (d) => SCH[d].map((x, s) => [s, ML[s][x]]),
  r = (v) => Math.round(v * F());
const tot = (d) =>
  dm(d)
    .reduce((t, [, m]) => t.map((v, i) => v + m[2 + i] * F()), [0, 0, 0, 0])
    .map(Math.round);
const q = (n, u) =>
  u === "u" ? String(+(n * F()).toFixed(1)).replace(".", ",") : r(n) + " " + u;
const gauge = (k) => {
  const R = 72,
    C = 2 * Math.PI * R,
    a = 0.75 * C,
    f = Math.min(k / 3000, 1),
    c = (x, s) =>
      `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${s}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${x} ${C}" transform="rotate(135 90 90)"/>`;
  return `<svg viewBox="0 0 180 180" class="ga">${c(a, "var(--bd)")}${c(a * f, "var(--g)")}<text x="90" y="98" text-anchor="middle" class="gk">${k.toLocaleString("fr-FR")}</text><text x="90" y="122" text-anchor="middle" class="gl">kcal</text></svg>`;
};
const cur = () => (S.w.length ? S.w[S.w.length - 1].k : S.start);

const ICONS = {
  calendar:
    '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
  clock:
    '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
  fire: '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><path d="M12 2c0 4-4 7-4 11a4 4 0 0 0 8 0c0-4-4-7-4-11z"></path></svg>',
  dna: '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><path d="M2 15c6.667-6 13.333 0 20-6"></path><path d="M9 22c1.798-1.998 2.5-3.5 3-5"></path><path d="M15 2c-1.798 1.998-2.5 3.5-3 5"></path><path d="M2 9c6.667 6 13.333 0 20 6"></path></svg>',
  bread:
    '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><path d="M4 11c0-3.3 2.7-6 6-6s6 2.7 6 6"></path><path d="M10 5a4 4 0 0 1 8 0"></path></svg>',
  droplet:
    '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
  cup: '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>',
  pill: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><rect x="2" y="7" width="20" height="10" rx="5" ry="5" transform="rotate(-45 12 12)"></rect><line x1="4.93" y1="19.07" x2="19.07" y2="4.93"></line></svg>',
  check:
    '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  fork: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M18 2v6a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V2"></path><path d="M12 11v11"></path><path d="M6 2v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2"></path></svg>',
  cart: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
  calc: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line><path d="M8 10h.01"></path><path d="M12 10h.01"></path><path d="M16 10h.01"></path><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path></svg>',
  tips: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path></svg>',
  dumbbell:
    '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M6.5 6.5h11v11h-11z"></path><line x1="2" y1="12" x2="6.5" y2="12"></line><line x1="17.5" y1="12" x2="22" y2="12"></line><path d="M2 8v8"></path><path d="M22 8v8"></path></svg>',
  chart:
    '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line><line x1="2" y1="20" x2="22" y2="20"></line></svg>',
  home: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
  user: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
  edit: '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
  trash:
    '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
  plus: '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
};

// --- AUTHENTIFICATION ---
const auth = () => {
  const isReg = S.authMode === "register";
  return `
    <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(rgba(9, 14, 12, 0.8), rgba(9, 14, 12, 0.9)), url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2000&auto=format&fit=crop') center/cover; padding: 20px;">
      <div class="cd" style="max-width: 400px; width: 100%; padding: 35px; background: rgba(17, 25, 22, 0.85); backdrop-filter: blur(15px); border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);">
        <div style="text-align: center; margin-bottom: 25px;">
          <h1 style="color: var(--g); font-size: 2rem; margin: 0 0 5px 0;">Mass<span>Track</span></h1>
          <p class="mu" style="margin: 0;">${isReg ? "Crée ton compte" : "Connecte-toi à ton espace"}</p>
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 15px;">
          <div>
            <label class="mu" style="display: block; margin-bottom: 5px;">Identifiant / Pseudo</label>
            <input id="auth-user" type="text" placeholder="Ton pseudo" style="width: 100%; padding: 12px; border-radius: 10px;">
          </div>
          <div>
            <label class="mu" style="display: block; margin-bottom: 5px;">Mot de passe</label>
            <input id="auth-pass" type="password" placeholder="Ton mot de passe" style="width: 100%; padding: 12px; border-radius: 10px;">
          </div>
          
          <button class="cta g" data-a="doAuth" style="margin-top: 10px; padding: 14px; border-radius: 10px;">
            ${isReg ? "S'inscrire" : "Se connecter"}
          </button>
          
          <button class="bt" data-a="toggleAuth" style="background: none; border: none; color: var(--mu); text-align: center; margin-top: 5px; cursor: pointer;">
            ${isReg ? "Déjà un compte ? Connecte-toi" : "Pas encore de compte ? Inscris-toi"}
          </button>
        </div>
      </div>
    </div>
  `;
};

const card = ([s, m], index, dayIndex) => {
  const [n, t, bg, fg] = SL[s];

  // Vérifie si ce repas a été consommé ce jour-là
  S.eatenMeals = S.eatenMeals || {};
  S.eatenMeals[dayIndex] = S.eatenMeals[dayIndex] || {};
  const isEaten = !!S.eatenMeals[dayIndex][index];

  return `
    <div class="mc" style="border: 2px solid ${isEaten ? "var(--g)" : "var(--bd)"}; opacity: ${isEaten ? "1" : "0.85"};">
      <div class="im" style="background-image:url('${m[1]}')">
        <button class="ck ${isEaten ? "on" : ""}" style="position: absolute; top: 12px; left: 12px; width: 34px; height: 34px; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px);" data-a="toggleMeal" data-v="${dayIndex}-${index}">
          ${isEaten ? ICONS.check : ""}
        </button>
      </div>
      <div class="mb">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span class="bd" style="background:${bg};color:${fg}">${n}</span>
          <span style="font-size: 0.8rem; font-weight: bold; color: ${isEaten ? "var(--g)" : "var(--mu)"};">
            ${isEaten ? "✓ Mangé" : "À prendre"}
          </span>
        </div>
        <span class="tm">${ICONS.clock} ${t}</span>
        <h3>${m[0]}</h3>
        <div class="ig">${m[6].map((i) => `<span>• ${i[0]}</span><span>${q(i[1], i[2])}</span>`).join("")}</div>
      </div>
      <div class="st">
        ${[
          [ICONS.fire, r(m[2]), "kcal"],
          [ICONS.dna, r(m[3]) + " g", "Protéines"],
          [ICONS.bread, r(m[4]) + " g", "Glucides"],
          [ICONS.droplet, r(m[5]) + " g", "Lipides"],
        ]
          .map(
            (x) => `
          <div class="sx">${x[0]}<div><b>${x[1]}</b><small>${x[2]}</small></div></div>
        `,
          )
          .join("")}
      </div>
    </div>
  `;
};

const menu = () => {
  const dayIndex = S.day;
  S.eatenMeals = S.eatenMeals || {};
  S.eatenMeals[dayIndex] = S.eatenMeals[dayIndex] || {};

  // Calcul du total des repas cochés (réel) vs total prévu
  const mealsList = dm(dayIndex);
  let eatenKcal = 0,
    eatenProt = 0;

  mealsList.forEach(([s, m], idx) => {
    if (S.eatenMeals[dayIndex][idx]) {
      eatenKcal += m[2] * F();
      eatenProt += m[3] * F();
    }
  });

  const totalPossibleKcal = tot(dayIndex)[0];
  const ok = eatenKcal >= 2565;

  return `
    <div>
      <div class="th">
        <div class="ic">${ICONS.calendar}</div>
        <div>
          <h1>Menu de la semaine</h1>
          <p>Coche les repas que tu as mangés pour comptabiliser tes apports réels !</p>
        </div>
        <button class="bt" data-a="qp">⚙ Changer les quantités</button>
      </div>
      
      ${
        S.qp
          ? `
        <div class="qp">Portions : <b>${S.fp} %</b><input type="range" min="70" max="130" step="5" value="${S.fp}" data-c="fp"><button class="bt" data-a="fp100">Réinitialiser</button></div>
      `
          : ""
      }
      
      <div class="dt">${DN.map((n, i) => `<button class="${i == S.day ? "on" : ""}" data-a="day" data-v="${i}">${n}</button>`).join("")}</div>
      
      ${mealsList.map((item, idx) => card(item, idx, dayIndex)).join("")}
      
      <div class="inf">
        <b>ℹ Suivi des repas validés.<small>Coche chaque plat dès qu'il est consommé pour valider ton total journalier.</small></b>
        <span>💡 Astuces : bois 3 L/jour, valide tes compléments et suis ton total en direct à droite.</span>
      </div>
    </div>
    
    <aside>
      <div class="cd">
        <h3>Bilan du jour (${DN[S.day]})</h3>
        ${gauge(Math.round(eatenKcal))}
        <p style="text-align:center" class="mu">Consommé : <b>${Math.round(eatenKcal)} kcal</b> / Objectif 2700-3000</p>
        
        <div class="mx">
          <div style="border-color:var(--rd)"><b>${Math.round(eatenProt)} g</b><br>Protéines</div>
          <div style="border-color:var(--yl)"><b>${tot(S.day)[2]} g</b><br>Glucides</div>
          <div style="border-color:var(--bl)"><b>${tot(S.day)[3]} g</b><br>Lipides</div>
        </div>
        
        <div class="ok">${ICONS.check} ${eatenKcal >= 2700 ? "Objectif atteint !" : "Continue de valider tes repas pour progresser"}</div>
      </div>

      <div class="cd">
        <h3>Hydratation</h3>
        <span class="mu">Objectif : 3 L / jour (<b style="color:var(--g)">${wat() * 0.5} L</b> bus)</span>
        <div class="cups">${cups()}</div>
      </div>

      <div class="cd">
        <h3>Compléments <small class="mu">(optionnels)</small></h3>
        ${SUP.map(
          (s) => `
          <div class="su">
            <span>${ICONS.pill}</span>
            <div><b>${s[1]}</b><small>${s[2]}</small></div>
            <button class="ck ${S.sup[s[0]] ? "on" : ""}" data-a="sup" data-v="${s[0]}">${S.sup[s[0]] ? ICONS.check : ""}</button>
          </div>
        `,
        ).join("")}
      </div>

      <button class="cta b" data-a="addday">${ICONS.cart} Ajouter à la liste de courses</button>
      <button class="cta g" data-a="copy">${ICONS.calendar} Copier le menu du ${DN[S.day].toLowerCase()}</button>
    </aside>
  `;
};
const wat = () => S.water[TD] || 0,
  cups = () => {
    const n = Math.max(6, wat());
    return (
      Array.from(
        { length: n },
        (_, i) =>
          `<button class="${i < wat() ? "f" : ""}" data-a="cup" data-v="${i}">${ICONS.cup} Eau</button>`,
      ).join("") + `<button class="pl" data-a="cup" data-v="add">+</button>`
    );
  };
const SUP = [
  [
    "cre",
    "Créatine",
    "5 g par jour",
    "Créatine monohydrate, 3-5 g/jour, tous les jours, sans phase de charge. Évite-la en cas de problème rénal.",
  ],
  [
    "whey",
    "Whey protéine",
    "1 dose (25-30 g) après l’entraînement",
    "Pratique pour atteindre tes protéines (≈ 2 g/kg).",
  ],
  [
    "om",
    "Oméga-3",
    "1-2 g par jour",
    "Utile si tu manges peu de poisson gras.",
  ],
];

const allM = () => ML.flatMap((a, s) => a.map((m, i) => [s, i, m]));
const rec = () =>
  `<div><div class="th"><div class="ic">${ICONS.fork}</div><div><h1>Recettes</h1><p>Toutes les recettes du menu</p></div></div><div class="rg">${allM()
    .map(
      ([s, i, m]) =>
        `<div class="cd"><div class="im" style="background-image:url('${m[1]}')"></div><div class="in"><span class="bd" style="background:${SL[s][2]};color:${SL[s][3]}">${SL[s][0]}</span><h3>${m[0]}</h3><p class="mu">${m[2]} kcal · P ${m[3]} g · G ${m[4]} g · L ${m[5]} g</p><p class="mu">${m[6].map((x) => x[0] + " " + q(x[1], x[2])).join(", ")}</p><button class="bt" data-a="addm" data-v="${s}-${i}">${ICONS.cart} Ajouter aux courses</button></div></div>`,
    )
    .join("")}</div></div>`;
const shop = () => {
  const k = Object.keys(S.shop);
  const content =
    k.length > 0
      ? k
          .map((n) => {
            const x = S.shop[n];
            return `
          <div class="su">
            <button class="ck ${x.d ? "on" : ""}" style="margin:0" data-a="shoptog" data-v="${n}">${x.d ? ICONS.check : ""}</button>
            <span style="${x.d ? "text-decoration:line-through;opacity:.5" : ""}">${n.split("|")[0]}</span>
            <b style="margin-left:auto">${x.u === "u" ? +x.n.toFixed(1) : Math.round(x.n) + " " + x.u}</b>
          </div>
        `;
          })
          .join("")
      : "<p class='mu'>Liste vide. Ajoute un jour, une recette ou toute la semaine.</p>";
  return `
    <div>
      <div class="th">
        <div class="ic">${ICONS.cart}</div>
        <div>
          <h1>Liste de courses</h1>
          <p>${k.length} article(s)</p>
        </div>
        <button class="bt" data-a="shopall">Ajouter toute la semaine</button>
      </div>
      <div class="cd">${content}</div>
      <button class="bt" data-a="shopdone">Retirer les articles cochés</button> 
      <button class="bt" data-a="shopclr">Tout vider</button>
    </div>
  `;
};
const calc = () => {
    const p = S.p,
      b = 10 * p.w + 6.25 * p.h - 5 * p.age + 5,
      m = b * p.act,
      t = m + p.sur,
      pr = 2 * p.w,
      l = 1.3 * p.w;
    const inp = (l, k, x = "") =>
      `<div><label class="mu">${l}</label><input type="number" value="${p[k]}" data-c="p.${k}" ${x}></div>`;
    return `<div><div class="th"><div class="ic">${ICONS.calc}</div><div><h1>Calculateur de calories</h1><p>Formule de Mifflin-St Jeor</p></div></div><div class="cd"><div class="grid">${inp("Âge", "age")}${inp("Taille (cm)", "h")}${inp("Poids (kg)", "w", 'step=".5"')}<div><label class="mu">Activité</label><select data-c="p.act">${[
      [1.375, "Légère"],
      [1.55, "Modérée"],
      [1.725, "Élevée"],
    ]
      .map(
        (a) =>
          `<option value="${a[0]}" ${a[0] == p.act ? "selected" : ""}>${a[1]}</option>`,
      )
      .join(
        "",
      )}</select></div>${inp("Surplus (kcal)", "sur", 'step="50"')}</div></div><div class="grid">${[
      ["Métabolisme de base", r2(b) + " kcal"],
      ["Maintenance", r2(m) + " kcal"],
      ["Objectif", r2(t) + " kcal"],
      ["Protéines", r2(pr) + " g"],
      ["Lipides", r2(l) + " g"],
      ["Glucides", r2((t - pr * 4 - l * 9) / 4) + " g"],
    ]
      .map(
        (x) =>
          `<div class="cd"><span class="mu">${x[0]}</span><div class="big">${x[1]}</div></div>`,
      )
      .join("")}</div></div>`;
  },
  r2 = (v) => Math.round(v);
const sup = () =>
  `<div><div class="th"><div class="ic">${ICONS.pill}</div><div><h1>Compléments</h1><p>Optionnels mais utiles</p></div></div>${SUP.map((s) => `<div class="cd"><div class="su" style="border:0"><span style="font-size:1.6rem">${ICONS.pill}</span><div><b>${s[1]}</b><small>${s[2]}</small></div><button class="ck ${S.sup[s[0]] ? "on" : ""}" data-a="sup" data-v="${s[0]}">${S.sup[s[0]] ? ICONS.check : ""}</button></div><p class="mu">${s[3]}</p></div>`).join("")}</div>`;
const NT = [
  [
    "Mange assez, tous les jours",
    "Même sans faim : le surplus est la base de la prise de masse.",
  ],
  [
    "Surplus raisonnable",
    "+300 à 400 kcal vise 0,25 à 0,5 kg/semaine. Trop vite = plus de gras.",
  ],
  ["Protéines", "≈ 2 g/kg par jour, réparties sur les repas."],
  ["Bois tes calories", "Smoothies lait, avoine, banane, beurre de cacahuète."],
  ["Aliments peu rassasiants", "Riz, pâtes, pain, flocons d’avoine."],
  ["Prépare à l’avance", "Meal prep le dimanche, 4 à 5 repas par jour."],
];
const nt = () =>
  `<div><div class="th"><div class="ic">${ICONS.check}</div><div><h1>Conseils nutritionnels</h1></div></div><div class="grid">${NT.map((x) => `<div class="cd"><b>${x[0]}</b><p class="mu">${x[1]}</p></div>`).join("")}</div></div>`;
const SUBS = [
  ["menu", "Menu de la semaine"],
  ["rec", "Recettes"],
  ["shop", "Liste de courses"],
  ["calc", "Calculateur de calories"],
  ["sup", "Compléments"],
  ["nt", "Conseils nutritionnels"],
];
const prog = () =>
  Math.max(0, Math.min(100, ((cur() - S.start) / (S.goal - S.start)) * 100));
const TR = {
  "Upper A": [
    [
      "Développé couché",
      "3-4",
      "6-10",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      "Poitrine, Épaules, Triceps",
    ],
    [
      "Rowing",
      "3-4",
      "8-10",
      "https://images.unsplash.com/photo-1603287681832-b71bfc8f1792?auto=format&fit=crop&w=600&q=80",
      "Dos, Biceps",
    ],
    [
      "Développé militaire",
      "3",
      "8-12",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=600&q=80",
      "Épaules, Triceps",
    ],
    [
      "Tirage vertical",
      "3",
      "8-12",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      "Grand dorsal",
    ],
    [
      "Élévations latérales",
      "3",
      "12-15",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      "Faisceau latéral des épaules",
    ],
    [
      "Curl biceps",
      "3",
      "10-12",
      "https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=600&q=80",
      "Biceps",
    ],
    [
      "Triceps poulie",
      "3",
      "10-12",
      "https://images.unsplash.com/photo-1530822847156-5df68365db12?auto=format&fit=crop&w=600&q=80",
      "Triceps",
    ],
  ],
  "Lower A": [
    [
      "Squat",
      "3-4",
      "6-10",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      "Quadriceps, Fessiers",
    ],
    [
      "Soulevé de terre roumain",
      "3",
      "8-10",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      "Ischio-jambiers, Fessiers",
    ],
    [
      "Presse à cuisses",
      "3",
      "10-12",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      "Quadriceps",
    ],
    [
      "Leg curl",
      "3",
      "10-12",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      "Ischio-jambiers",
    ],
    [
      "Mollets debout",
      "4",
      "12-15",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      "Mollets",
    ],
    [
      "Gainage (s)",
      "3",
      "30-45",
      "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=600&q=80",
      "Sangle abdominale",
    ],
  ],
  "Upper B": [
    [
      "Développé incliné",
      "3-4",
      "8-12",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      "Pectoraux supérieurs",
    ],
    [
      "Tirage prise serrée",
      "3-4",
      "6-10",
      "https://images.unsplash.com/photo-1603287681832-b71bfc8f1792?auto=format&fit=crop&w=600&q=80",
      "Dos, Épaisseur",
    ],
    [
      "Dips assistés",
      "3",
      "8-12",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=600&q=80",
      "Pectoraux inférieurs, Triceps",
    ],
    [
      "Rowing haltère",
      "3",
      "10-12",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      "Grand dorsal unilatéral",
    ],
    [
      "Oiseau",
      "3",
      "12-15",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      "Arrière d'épaule",
    ],
    [
      "Curl marteau",
      "3",
      "10-12",
      "https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=600&q=80",
      "Brachial, Biceps",
    ],
  ],
  "Lower B": [
    [
      "Soulevé de terre",
      "3",
      "5-8",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      "Chaîne postérieure complète",
    ],
    [
      "Fentes bulgares",
      "3",
      "10",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      "Cuisses, Fessiers unilatéral",
    ],
    [
      "Leg extension",
      "3",
      "12-15",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      "Quadriceps isolation",
    ],
    [
      "Hip thrust",
      "3",
      "10-12",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      "Fessiers",
    ],
    [
      "Mollets assis",
      "4",
      "12-15",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      "Soléaire (mollets)",
    ],
    [
      "Crunch poulie",
      "3",
      "12-15",
      "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=600&q=80",
      "Abdominaux",
    ],
  ],
};

// --- ENTRAÎNEMENT INTELLIGENT PERSONNALISABLE ---
const WK_DAYS = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche",
];

const train = () => {
  if (!S.scheduleDays || typeof S.scheduleDays !== "object") {
    S.scheduleDays = {
      Lundi: "Upper A",
      Mardi: "Lower A",
      Mercredi: "Repos",
      Jeudi: "Upper B",
      Vendredi: "Lower B",
      Samedi: "Repos",
      Dimanche: "Repos",
    };
  }

  const jsDayIndex = (new Date().getDay() + 6) % 7;
  const currentDayName = WK_DAYS[jsDayIndex];
  const selectedDay = S.trainViewDay || currentDayName;
  const sessionType = S.scheduleDays[selectedDay] || "Repos";

  return `
    <div class="th">
      <div class="ic">${ICONS.dumbbell}</div>
      <div>
        <h1>Entraînement</h1>
        <p>Programme de prise de masse intelligent sur 4 jours</p>
      </div>
    </div>

    <!-- Panneau de personnalisation des jours -->
    <div class="cd" style="margin-bottom: 16px;">
      <h3 style="margin-bottom: 10px;">📅 Organise tes jours d'entraînement</h3>
      <p class="mu" style="margin-bottom: 12px; font-size: 0.85rem;">Choisis quelle séance tu fais chaque jour de la semaine :</p>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px;">
        ${WK_DAYS.map(
          (day) => `
          <div style="background: var(--p2); padding: 8px; border-radius: 8px; border: 1px solid var(--bd);">
            <label style="font-size: 0.8rem; font-weight: bold; display: block; margin-bottom: 4px; color: var(--g);">${day}</label>
            <select data-c="scheduleDays.${day}" style="font-size: 0.85rem; padding: 4px;">
              <option value="Repos" ${S.scheduleDays[day] === "Repos" ? "selected" : ""}>💤 Repos</option>
              <option value="Upper A" ${S.scheduleDays[day] === "Upper A" ? "selected" : ""}>💪 Upper A</option>
              <option value="Lower A" ${S.scheduleDays[day] === "Lower A" ? "selected" : ""}>🦵 Lower A</option>
              <option value="Upper B" ${S.scheduleDays[day] === "Upper B" ? "selected" : ""}>💪 Upper B</option>
              <option value="Lower B" ${S.scheduleDays[day] === "Lower B" ? "selected" : ""}>🦵 Lower B</option>
            </select>
          </div>
        `,
        ).join("")}
      </div>
    </div>

    <!-- Sélecteur de jour pour voir la séance -->
    <div class="cd" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
      <div>
        <span class="mu">Séance affichée pour :</span>
        <h3 style="margin: 2px 0 0 0; color: var(--g);">${selectedDay} (${sessionType})</h3>
      </div>
      <div style="display: flex; gap: 6px; flex-wrap: wrap;">
        ${WK_DAYS.map(
          (d) => `
          <button class="bt ${d === selectedDay ? "on" : ""}" style="padding: 6px 12px; font-size: 0.8rem; ${d === selectedDay ? "background: var(--g); color: #06260d; font-weight: bold;" : ""}" data-a="setTrainDay" data-v="${d}">${d}</button>
        `,
        ).join("")}
      </div>
    </div>

    ${
      sessionType === "Repos"
        ? `
      <div class="cd" style="text-align: center; padding: 40px;">
        <h2>Jour de Repos 💤</h2>
        <p class="mu">Profite de ta journée pour récupérer, bien t'hydrater et faire le plein de calories !</p>
      </div>
    `
        : `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; margin-bottom: 16px;">
        ${TR[sessionType]
          .map((e, i) => {
            const k = sessionType + "|" + i;
            const l = S.log[k] || {};
            const [a, b] = e[2].split("-").map(parseFloat);
            const advice = l.r
              ? b && l.r >= b
                ? "↑ +2,5 kg, repars à " + a
                : "Vise " + (l.r + 1) + " reps"
              : "—";

            return `
            <div class="cd" style="display: flex; flex-direction: column; overflow: hidden; padding: 0; margin-bottom: 0;">
              <div style="height: 140px; background-image: url('${e[3]}'); background-size: cover; background-position: center; position: relative;">
                <div style="position: absolute; top: 10px; left: 10px; background: rgba(0,0,0,0.7); backdrop-filter: blur(5px); padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; color: var(--g); font-weight: bold;">
                  ${e[4]}
                </div>
              </div>
              <div style="padding: 14px; flex: 1; display: flex; flex-direction: column; gap: 10px;">
                <h3 style="margin: 0; font-size: 1.1rem;">${e[0]}</h3>
                <div style="display: flex; gap: 15px; font-size: 0.85rem;" class="mu">
                  <span><b>Séries :</b> ${e[1]}</span>
                  <span><b>Reps :</b> ${e[2]}</span>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; background: var(--p2); padding: 10px; border-radius: 8px; border: 1px solid var(--bd);">
                  <div>
                    <label style="font-size: 0.75rem;" class="mu">Charge (kg)</label>
                    <input type="number" step=".5" value="${l.kg !== undefined ? l.kg : ""}" data-c="log.${k}.kg" style="padding: 6px;">
                  </div>
                  <div>
                    <label style="font-size: 0.75rem;" class="mu">Reps faites</label>
                    <input type="number" value="${l.r !== undefined ? l.r : ""}" data-c="log.${k}.r" style="padding: 6px;">
                  </div>
                </div>
                <div style="font-size: 0.8rem; color: var(--g);">
                  💡 Conseil : <b>${advice}</b>
                </div>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `
    }

    <div class="cd">
      <b>Échauffement & Conseils généraux</b>
      <p class="mu">5 min de cardio, mobilité, puis séries d’approche 50 % × 10, 70 % × 5, 85 % × 3. Étirements 30 s par muscle après la séance. Deload toutes les 6 à 8 semaines.</p>
    </div>
  `;
};
const chart = () => {
  const W = 600,
    H = 240,
    p = 32,
    ys = [S.start, S.goal, ...S.w.map((e) => e.k)],
    mn = Math.min(...ys) - 1,
    mx = Math.max(...ys) + 1,
    Y = (v) => H - p - ((v - mn) / (mx - mn)) * (H - 2 * p);
  let s = `<line x1="${p}" x2="${W - p}" y1="${Y(S.goal)}" y2="${Y(S.goal)}" stroke="var(--g)" stroke-dasharray="6"/><text x="${p}" y="${Y(S.goal) - 5}" font-size="11" fill="var(--g)">Objectif ${S.goal} kg</text>`;
  if (S.w.length) {
    const t0 = new Date(S.w[0].d),
      sp = Math.max(new Date(S.w[S.w.length - 1].d) - t0, 1),
      X = (e) =>
        S.w.length == 1 ? W / 2 : p + ((new Date(e.d) - t0) / sp) * (W - 2 * p);
    s +=
      `<polyline fill="none" stroke="var(--g)" stroke-width="3" points="${S.w.map((e) => X(e) + "," + Y(e.k)).join(" ")}"/>` +
      S.w
        .map(
          (e) => `<circle cx="${X(e)}" cy="${Y(e.k)}" r="4" fill="var(--g)"/>`,
        )
        .join("");
  }
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${s}</svg>`;
};
const suivi = () => {
  let msg = "Ajoute au moins 2 pesées pour voir ton rythme.";
  if (S.w.length > 1) {
    const a = S.w[0],
      b = S.w[S.w.length - 1],
      wk = Math.max((new Date(b.d) - new Date(a.d)) / 6048e5, 1 / 7),
      v = (b.k - a.k) / wk;
    msg =
      `Rythme : ${v.toFixed(2)} kg/semaine. ` +
      (v < 0.2
        ? "Trop lent : +150-200 kcal."
        : v > 0.6
          ? "Trop rapide : −150 kcal."
          : "Dans la bonne zone.");
  }
  return `<div class="th"><div class="ic">${ICONS.chart}</div><div><h1>Suivi</h1><p>${msg}</p></div></div><div class="cd"><div class="grid"><div><label class="mu">Date</label><input id="wd" type="date" value="${TD}"></div><div><label class="mu">Poids (kg)</label><input id="wk" type="number" step=".1"></div><div><label class="mu">Tour de taille (cm)</label><input id="wt" type="number" step=".5"></div><div style="align-self:end"><button class="cta g" style="margin:0" data-a="addw">Ajouter</button></div></div></div><div class="cd">${chart()}</div><div class="cd tw"><table><tr><th>Date</th><th>Poids</th><th>Taille</th><th></th></tr>${S.w
    .map(
      (e, i) =>
        `<tr><td>${e.d}</td><td>${e.k} kg</td><td>${e.t || "—"}</td><td><button class="x" data-a="delw" data-v="${i}">Supprimer</button></td></tr>`,
    )
    .reverse()
    .join("")}</table></div>`;
};
const tipsP = () =>
  `<div class="th"><div class="ic">${ICONS.tips}</div><div><h1>Conseils</h1></div></div><div class="grid">${[
    ["Sommeil", "7 à 9 h par nuit : c’est là que le muscle se construit."],
    [
      "Surcharge progressive",
      "Quand tu atteins le haut de la fourchette partout, ajoute 2,5 kg.",
    ],
    ["Repos", "Les jours off comptent : marche légère, pas de cardio intense."],
    ["Deload", "Une semaine allégée toutes les 6 à 8 semaines."],
    [
      "Suivi",
      "Moyenne hebdomadaire du poids, mensurations et photos tous les mois.",
    ],
    ["Santé", "En cas de doute ou de pathologie, consulte un médecin."],
  ]
    .map((x) => `<div class="cd"><b>${x[0]}</b><p class="mu">${x[1]}</p></div>`)
    .join("")}</div>`;

const NAV = [
  ["dash", "Tableau de bord", ICONS.home],
  ["train", "Entraînement", ICONS.dumbbell],
  ["nutri", "Nutrition", ICONS.fork],
  ["suivi", "Suivi", ICONS.chart],
  ["hab", "Habitudes", ICONS.check],
  ["tips", "Conseils", ICONS.tips],
];

const getHabits = () => {
  if (!S.myHabits || S.myHabits.length === 0) {
    S.myHabits = [
      { id: "w", n: "Boire 3 L d’eau" },
      { id: "s", n: "Dormir 7-9 h" },
      { id: "c", n: "Prendre la créatine" },
      { id: "m", n: "Manger les 5 repas" },
      { id: "t", n: "Séance faite (ou repos actif)" },
      { id: "e", n: "Étirements" },
    ];
  }
  return S.myHabits;
};

const day14 = Array.from({ length: 14 }, (_, i) =>
  new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10),
);

const hab = () => {
  const habits = getHabits();
  const viewDate = S.habDate || TD;
  const currentHabits = S.hab[viewDate] || [];

  const habRows = habits
    .map((h) => {
      const isOn = currentHabits.includes(h.id);
      const isExpanded = S.activeHabit === h.id;
      let historyHtml = "";

      if (isExpanded) {
        const dotsHtml = day14
          .map((d) => {
            const dotOn = (S.hab[d] || []).includes(h.id);
            return `
          <div style="display:flex; flex-direction:column; align-items:center; gap:4px; min-width:32px;">
            <small style="font-size:0.6rem; color:var(--mu)">${d.slice(8, 10)}/${d.slice(5, 7)}</small>
            <i class="dot ${dotOn ? "on" : ""}" title="${d}"></i>
          </div>`;
          })
          .join("");

        historyHtml = `
        <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--bd);">
          <p class="mu" style="margin: 0 0 8px 0; font-size: 0.85rem;">Historique (14 derniers jours) :</p>
          <div style="display:flex; gap:4px; overflow-x:auto; padding-bottom:8px;">
            ${dotsHtml}
          </div>
          <div style="display:flex; gap:8px; margin-top:8px;">
            <button class="bt" style="padding:6px 12px; font-size:0.8rem; display:flex; align-items:center; gap:6px;" data-a="habEdit" data-v="${h.id}">${ICONS.edit} Modifier</button>
            <button class="bt" style="padding:6px 12px; font-size:0.8rem; color:var(--rd); display:flex; align-items:center; gap:6px;" data-a="habDel" data-v="${h.id}">${ICONS.trash} Supprimer</button>
          </div>
        </div>
      `;
      }

      return `
      <div class="su" style="flex-direction:column; align-items:stretch; background:${isExpanded ? "var(--p2)" : "transparent"}; padding:${isExpanded ? "10px" : "8px 0"}; border-radius:8px; margin-bottom:4px; border:${isExpanded ? "1px solid var(--bd)" : "none"};">
        <div style="display:flex; align-items:center; gap:10px; width:100%;">
          <button class="ck ${isOn ? "on" : ""}" style="margin:0" data-a="habToggle" data-v="${h.id}">${isOn ? ICONS.check : ""}</button>
          <span style="flex:1; cursor:pointer; font-weight:${isExpanded ? "bold" : "normal"}; ${isOn ? "text-decoration:line-through; opacity:0.6;" : ""}" data-a="habExpand" data-v="${h.id}">${h.n}</span>
          <button class="bt" style="background:none; border:none; padding:4px; color:var(--mu);" data-a="habExpand" data-v="${h.id}">${isExpanded ? "▲" : "▼"}</button>
        </div>
        ${historyHtml}
      </div>
    `;
    })
    .join("");

  return `
    <div class="th">
      <div class="ic">${ICONS.calendar}</div>
      <div>
        <h1>Historique & Habitudes</h1>
        <p>${currentHabits.length}/${habits.length} complétées le ${viewDate}</p>
      </div>
    </div>

    <div class="cd" style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
      <input type="date" value="${viewDate}" data-c="habDate" style="flex:1; min-width:150px;">
      <button class="bt" data-a="habToday">Aujourd'hui</button>
    </div>

    <div class="cd">
      ${habRows || '<p class="mu">Aucune tâche. Ajoutez-en une !</p>'}
    </div>
    
    <button class="cta g" data-a="habAdd" style="display:flex; justify-content:center; gap:8px;">${ICONS.plus} Ajouter une tâche</button>
  `;
};

// --- TABLEAU DE BORD AVEC BANNIÈRE ET CITATION ---
const dash = () => {
  const jsDayIndex = (new Date().getDay() + 6) % 7;
  const currentDayName = WK_DAYS[jsDayIndex];
  S.scheduleDays = S.scheduleDays || {
    Lundi: "Upper A",
    Mardi: "Lower A",
    Mercredi: "Repos",
    Jeudi: "Upper B",
    Vendredi: "Lower B",
    Samedi: "Repos",
    Dimanche: "Repos",
  };
  const todaysSession = S.scheduleDays[currentDayName] || "Repos";

  return `
    <div>
      <div class="th">
        <div class="ic">${ICONS.home}</div>
        <div>
          <h1>Tableau de bord</h1>
          <p>Ton programme en un coup d’œil</p>
        </div>
      </div>

      <div style="position: relative; height: 180px; border-radius: 14px; overflow: hidden; margin-bottom: 20px; background-image: url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop'); background-size: cover; background-position: center; display: flex; align-items: flex-end; padding: 20px; border: 1px solid var(--bd);">
        <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2));"></div>
        <div style="position: relative; z-index: 1; color: white;">
          <span style="background: var(--g); color: #06260d; font-size: 0.75rem; font-weight: bold; padding: 3px 8px; border-radius: 4px; text-transform: uppercase;">Motivation du jour</span>
          <h2 style="margin: 6px 0 2px 0; font-size: 1.3rem; font-weight: 700; color: white;">« La douleur que tu ressens aujourd'hui sera la force que tu ressentiras demain. »</h2>
        </div>
      </div>
      
      <div class="grid">
        <div class="cd">
          <span class="mu">Poids actuel</span>
          <div class="big">${cur()} kg</div>
          <div class="pb"><i style="width:${prog()}%"></i></div>
          <span class="mu">Objectif ${S.goal} kg</span>
        </div>
        <div class="cd">
          <span class="mu">Menu du jour</span>
          <div class="big">${tot((new Date().getDay() + 6) % 7)[0]} kcal</div>
        </div>
        <div class="cd">
          <span class="mu">Séance d'aujourd'hui (${currentDayName})</span>
          <div class="big" style="font-size: 1.3rem; margin-top: 5px; color: var(--g);">${todaysSession}</div>
        </div>
        <div class="cd">
          <span class="mu">Eau</span>
          <div class="big">${wat() * 0.5} / 3 L</div>
        </div>
        <div class="cd">
          <span class="mu">Habitudes</span>
          <div class="big">${(S.hab[TD] || []).length} / ${getHabits().length}</div>
        </div>
        <div class="cd">
          <span class="mu">Courses</span>
          <div class="big">${Object.keys(S.shop).length}</div>
        </div>
      </div>
    </div>
  `;
};

function render() {
  document.documentElement.dataset.theme = S.theme;

  if (!USER_ID) {
    $("#app").innerHTML = auth();
    return;
  }

  const role = localStorage.getItem("masstrack_user_role");
  const isNutri = S.route == "nutri";
  const V = { dash, train, suivi, hab, tips: tipsP };

  $("#app").innerHTML = `
    <header>
      <div class="logo"><i></i><div><b>Mass<span>Track</span></b><small>Ton programme complet de prise de masse</small></div></div>
      <nav>${NAV.map((x) => `<button class="${x[0] == S.route ? "on" : ""}" data-a="nav" data-v="${x[0]}">${x[2]}${x[1]}</button>`).join("")}</nav>
      
      ${
        role === "admin"
          ? `
        <button class="bt" style="background:var(--gd); border-color:var(--g); color:var(--g); font-weight:bold; height: 38px; padding: 0 12px; border-radius: 19px;" onclick="alert('Panneau Admin actif')">
          🛡️ Admin
        </button>
      `
          : ""
      }

      <div class="tg"><button class="${S.theme == "light" ? "on" : ""}" data-a="theme" data-v="light">☀️</button><button class="${S.theme == "dark" ? "on" : ""}" data-a="theme" data-v="dark">🌙</button></div>
      
      <div class="av" data-a="logout" style="width: auto; height: 38px; padding: 0 10px 0 12px; gap: 8px; border-radius: 20px; cursor: pointer; color: var(--tx); display: flex; align-items: center; background: var(--p2); border: 1px solid var(--bd);" title="Se déconnecter">
        <span style="font-weight: 600; font-size: 0.85rem; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${localStorage.getItem("masstrack_user_name") || "Profil"}</span>
        <div style="display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--bd);">
          ${ICONS.user}
        </div>
      </div>
    </header>
    <div class="wr ${isNutri ? (S.sub == "menu" ? "" : "n2") : "n1"}">
      ${
        isNutri
          ? `
        <div class="sb">
          <h2>Nutrition</h2>
          ${SUBS.map((s) => `<button class="si ${s[0] == S.sub ? "on" : ""}" data-a="sub" data-v="${s[0]}"><span>${s[1]}</span></button>`).join("")}
          <div class="gc"><small class="mu">Mon objectif</small><h3 style="margin:4px 0">${S.start} kg → ${S.goal} kg</h3><div class="pb"><i style="width:${prog()}%"></i></div><small class="mu">+${S.goal - S.start} kg · actuel ${cur()} kg</small></div>
          <div class="qt">« Une bonne nutrition est la base de tes résultats. »</div>
        </div>
      `
          : ""
      }
      <main style="min-width:0">
        ${isNutri ? `<div style="display:contents">${{ menu: () => "", rec, shop, calc, sup, nt }[S.sub]()}</div>` : V[S.route]()}
      </main>
    </div>
  `;

  if (isNutri && S.sub == "menu") {
    const w = $(".wr"),
      m = $("main"),
      h = menu(),
      d = document.createElement("div");
    d.innerHTML = h;
    m.innerHTML = "";
    const [a, b] = [...d.children];
    m.append(a);
    w.append(b);
  }
}
