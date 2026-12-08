const TD = new Date().toISOString().slice(0, 10),
  DN = [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
    "Dimanche",
  ];

// On place l'état par défaut dans une fonction pour pouvoir le réinitialiser à la déconnexion
const defaultState = () => ({
  route: "nutri",
  sub: "menu",
  day: (new Date().getDay() + 6) % 7,
  fp: 100,
  qp: 0,
  water: {},
  sup: { cre: 1, whey: 1, om: 0 },
  shop: {},
  w: [{ d: TD, k: 60, t: "" }],
  hab: {},
  log: {},
  goal: 75,
  start: 60,
  theme: "dark",
  p: { age: 21, h: 175, w: 60, act: 1.55, sur: 400 },
  ses: "Upper A",
  authMode: "login",
});

let S = defaultState();
const F = () => S.fp / 100,
  $ = (s) => document.querySelector(s);

// On récupère l'ID utilisateur s'il s'est déjà connecté auparavant
let USER_ID = localStorage.getItem("masstrack_user_id") || null;

const loadData = async () => {
  // S'il n'est pas connecté, on s'arrête là et on affiche la page de connexion
  if (!USER_ID) {
    render();
    return;
  }

  // Sinon, on charge ses données depuis MySQL
  try {
    const response = await fetch(`api.php?action=load&user_id=${USER_ID}`);
    const data = await response.json();

    if (data.success && data.state && data.state !== "{}") {
      Object.assign(S, JSON.parse(data.state));
    }
  } catch (e) {
    console.error("Erreur lors du chargement :", e);
  }
  render();
};

const save = async () => {
  if (!USER_ID) return; // Sécurité : on ne sauvegarde rien s'il n'est pas connecté
  try {
    await fetch("api.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "save",
        user_id: USER_ID,
        state: JSON.stringify(S),
      }),
    });
  } catch (e) {
    console.error("Erreur lors de la sauvegarde :", e);
  }
};
