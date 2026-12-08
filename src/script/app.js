const toast = (t) => {
  const e = $("#toast");
  e.textContent = t;
  e.style.display = "block";
  setTimeout(() => (e.style.display = "none"), 1800);
};
const addIng = (m) =>
  m[6].forEach((i) => {
    const k = i[0] + "|" + i[2];
    let x = S.shop[k];
    if (!x) {
      x = { n: 0, u: i[2], d: 0 };
      S.shop[k] = x;
    }
    x.n += i[1] * F();
  });

const A = {
  nav: (v) => (S.route = v),
  sub: (v) => (S.sub = v),
  day: (v) => (S.day = +v),
  qp: () => (S.qp = !S.qp),
  fp100: () => (S.fp = 100),
  theme: (v) => (S.theme = v),
  cup: (v) => {
    const w = wat();
    S.water[TD] = v == "add" ? w + 1 : w == +v + 1 ? +v : +v + 1;
  },
  sup: (v) => (S.sup[v] = S.sup[v] ? 0 : 1),
  setTrainDay: (v) => (S.trainViewDay = v),
  addday: () => {
    dm(S.day).forEach(([, m]) => addIng(m));
    toast("Ajouté à la liste de courses");
  },
  addm: (v) => {
    const [s, i] = v.split("-");
    addIng(ML[s][i]);
    toast("Ajouté aux courses");
  },
  shopall: () => DN.forEach((_, d) => dm(d).forEach(([, m]) => addIng(m))),
  shoptog: (v) => (S.shop[v].d = S.shop[v].d ? 0 : 1),
  shopdone: () =>
    Object.keys(S.shop).forEach((k) => S.shop[k].d && delete S.shop[k]),
  shopclr: () => (S.shop = {}),
  ses: (v) => (S.ses = v),

  toggleMeal: (v) => {
    const [dayIdx, mealIdx] = v.split("-");
    S.eatenMeals = S.eatenMeals || {};
    S.eatenMeals[dayIdx] = S.eatenMeals[dayIdx] || {};
    S.eatenMeals[dayIdx][mealIdx] = !S.eatenMeals[dayIdx][mealIdx];
  },
  habToggle: (v) => {
    const d = S.habDate ? S.habDate : TD;
    const a = S.hab[d] ? S.hab[d] : (S.hab[d] = []);
    const i = a.indexOf(v);
    i < 0 ? a.push(v) : a.splice(i, 1);
  },
  habAdd: () => {
    const n = prompt("Nom de la nouvelle tâche ?");
    if (n) {
      if (!S.myHabits) S.myHabits = [];
      S.myHabits.push({ id: "h" + Date.now(), n });
    }
  },
  habEdit: (v) => {
    const h = S.myHabits.find((x) => x.id === v);
    if (h) {
      const n = prompt("Modifier le nom :", h.n);
      if (n) h.n = n;
    }
  },
  habDel: (v) => {
    if (confirm("Supprimer définitivement cette tâche ?")) {
      S.myHabits = S.myHabits.filter((x) => x.id !== v);
      S.activeHabit = null;
    }
  },
  habToday: () => (S.habDate = TD),
  habExpand: (v) => (S.activeHabit = S.activeHabit === v ? null : v),

  addw: () => {
    const k = parseFloat($("#wk").value),
      d = $("#wd").value;
    if (!k) return;
    if (!d) return;
    S.w.push({ d, k, t: $("#wt").value });
    S.w.sort((a, b) => a.d.localeCompare(b.d));
  },
  delw: (v) => S.w.splice(+v, 1),
  copy: () => {
    const t = tot(S.day),
      txt =
        `Menu du ${DN[S.day]} (${t[0]} kcal, P ${t[1]} g, G ${t[2]} g, L ${t[3]} g)\n` +
        dm(S.day)
          .map(
            ([s, m]) => `${SL[s][1]} ${SL[s][0]} : ${m[0]} (${r(m[2])} kcal)`,
          )
          .join("\n");
    const ta = document.createElement("textarea");
    ta.value = txt;
    document.body.append(ta);
    ta.select();
    try {
      navigator.clipboard && navigator.clipboard.writeText(txt);
    } catch (e) {}
    try {
      document.execCommand("copy");
    } catch (e) {}
    ta.remove();
    toast("Menu copié !");
  },

  // --- NOUVELLES ACTIONS D'AUTHENTIFICATION ---
  toggleAuth: () => {
    S.authMode = S.authMode === "register" ? "login" : "register";
  },
  logout: () => {
    USER_ID = null;
    localStorage.removeItem("masstrack_user_id");
    localStorage.removeItem("masstrack_user_name");
    localStorage.removeItem("masstrack_user_role");
    localStorage.removeItem("masstrack_sub_status");
    localStorage.removeItem("masstrack_sub_expiry");

    S = defaultState();
    render();
    toast("Déconnecté");
  },
  doAuth: async () => {
    const u = $("#auth-user").value.trim();
    const p = $("#auth-pass").value.trim();
    if (!u || !p) return toast("Remplis tous les champs !");

    const action = S.authMode === "register" ? "register" : "login";

    try {
      const res = await fetch("api.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, username: u, password: p }),
      });
      const data = await res.json();

      if (data.success) {
        USER_ID = data.user_id;
        localStorage.setItem("masstrack_user_id", USER_ID);
        localStorage.setItem("masstrack_user_name", u);
        localStorage.setItem("masstrack_user_role", data.role || "user");

        // --- AJOUT : ENREGISTREMENT DU STATUT D'ABONNEMENT ---
        localStorage.setItem(
          "masstrack_sub_status",
          data.sub_status || "inactive",
        );
        localStorage.setItem("masstrack_sub_expiry", data.sub_expiry || "");
        // ----------------------------------------------------

        const isAdmin = localStorage.getItem("masstrack_user_role") === "admin";

        if (isAdmin) {
          console.log("Connecté en tant qu'Administrateur");
        }

        if (data.state && data.state !== "{}") {
          Object.assign(S, JSON.parse(data.state));
        } else {
          S = defaultState();
          save();
        }

        toast(
          action === "register"
            ? "Compte créé avec succès !"
            : "Connexion réussie !",
        );

        render();
      } else {
        toast(data.message || "Une erreur est survenue.");
      }
    } catch (e) {
      toast("Erreur de connexion au serveur.");
    }
  },
};

document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-a]");
  if (!a) return;
  A[a.dataset.a](a.dataset.v);
  if (USER_ID) save();
  render();
});

document.addEventListener("change", (e) => {
  const c = e.target.dataset.c;
  if (!c) return;

  // On récupère la valeur (on ne la convertit en nombre que si c'est un input de type number)
  let v = e.target.value;
  if (e.target.tagName === "INPUT" && e.target.type === "number") {
    v = v === "" ? "" : +v;
  }

  let o = S;
  const parts = c.split(".");
  parts.slice(0, -1).forEach((k) => (o = o[k] || (o[k] = {})));
  o[parts[parts.length - 1]] = v;

  save();
  render();
});

// Lancement
loadData();
