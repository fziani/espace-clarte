const STORAGE_KEY = "espace_clarte_state_v1";

const ROUTINES = {
  teeth: {
    label: "Se laver les dents",
    steps: [
      {
        title: "Prendre la brosse et le dentifrice",
        note: "Eau tiède si l'eau froide est désagréable"
      },
      {
        title: "Déposer une noisette de dentifrice",
        note: "Environ la taille d'un petit pois"
      },
      {
        title: "Brosser le haut des dents (~1 min)",
        note: "Poils inclinés vers la gencive, petits cercles doux de l'arrière vers l'avant, sans frotter fort"
      },
      {
        title: "Brosser le bas des dents (~1 min)",
        note: "Même mouvement doux en petits cercles, de l'arrière vers l'avant"
      },
      {
        title: "Passer sur les faces internes et les molaires",
        note: "Arrière des dents et surfaces de mastication, sans forcer"
      },
      {
        title: "Cracher l'excédent",
        note: "Rincer peu ou pas selon votre confort en bouche"
      },
      {
        title: "Rincer la brosse et la poser à sa place",
        note: "Fin de la routine"
      }
    ]
  },

  dress: {
    label: "S'habiller",
    steps: [
      {
        title: "Vérifier la météo et l'activité du jour",
        note: "Adapter l'épaisseur et le confort avant de sortir"
      },
      {
        title: "Sortir les vêtements prévus sur un endroit dégagé",
        note: "Haut, bas, sous-vêtements, chaussettes"
      },
      {
        title: "Enfiler les sous-vêtements et le bas",
        note: "Vérifier coutures, étiquettes et serrage de la taille"
      },
      {
        title: "Enfiler le haut et les chaussettes",
        note: "Privilégier des matières confortables et sans gêne"
      },
      {
        title: "Ranger les vêtements de nuit",
        note: "Plier ou poser au panier prévu à cet effet"
      }
    ]
  },

  homework: {
    label: "Faire ses devoirs",
    steps: [
      {
        title: "Installer un espace calme et dégagé",
        note: "Retirer les objets inutiles et limiter les distractions"
      },
      {
        title: "Lister la ou les consignes précises à faire",
        note: "Noter la matière et ce qui est attendu"
      },
      {
        title: "Démarrer par la tâche la plus courte ou la plus claire",
        note: "Fixer un bloc court (10 à 20 minutes)"
      },
      {
        title: "Faire une pause courte si la concentration baisse",
        note: "Boire de l'eau, s'étirer ou changer de posture sans écran"
      },
      {
        title: "Relire rapidement et ranger le matériel dans le sac",
        note: "Vérifier que rien ne reste sur la table"
      }
    ]
  },

  shower: {
    label: "Prendre sa douche",
    steps: [
      {
        title: "Préparer serviette et vêtements propres à portée de main",
        note: "Éviter d'avoir à ouvrir la porte mouillé"
      },
      {
        title: "Régler la température de l'eau avant d'entrer",
        note: "Ajuster le débit et la chaleur selon votre confort sensoriel"
      },
      {
        title: "Mouiller le corps et appliquer le savon ou gel lavant",
        note: "Procéder zone par zone sans se presser"
      },
      {
        title: "Rincer soigneusement l'ensemble du corps",
        note: "Vérifier qu'il ne reste plus de produit glissant"
      },
      {
        title: "Couper l'eau, se sécher et s'habiller",
        note: "Accrocher la serviette et mettre le linge sale au panier"
      }
    ]
  },

  pajamas: {
    label: "Se mettre en pyjama",
    steps: [
      {
        title: "Sortir le pyjama prévu",
        note: "Choisir une coupe ample et une matière agréable"
      },
      {
        title: "Retirer les vêtements de la journée",
        note: "Plier ou mettre au linge sale selon l'usage"
      },
      {
        title: "Enfiler le haut et le bas du pyjama",
        note: "Vérifier l'absence d'étiquettes ou d'élastiques gênants"
      },
      {
        title: "Poser les vêtements retirés à leur place",
        note: "Garder l'espace autour du lit dégagé"
      }
    ]
  },

  table: {
    label: "Mettre la table",
    steps: [
      {
        title: "Compter le nombre de personnes présentes",
        note: "Éviter les allers-retours inutiles"
      },
      {
        title: "Poser assiettes et couverts à chaque place",
        note: "Ajouter serviettes et verres selon le repas"
      },
      {
        title: "Apporter l'eau et les éléments de base",
        note: "Carafe, pain ou condiments utiles dès le début"
      }
    ]
  },

  schoolbag: {
    label: "Préparer son sac d'école",
    steps: [
      {
        title: "Consulter l'emploi du temps et le cahier de textes",
        note: "Repérer les matières et documents demandés"
      },
      {
        title: "Rassembler cahiers, livres, trousse et documents",
        note: "Poser tout sur une surface plane avant de glisser dans le sac"
      },
      {
        title: "Ajouter gourde, goûter ou affaires spécifiques",
        note: "Vérifier l'étanchéité avant de fermer"
      },
      {
        title: "Fermer le sac et le poser près de la sortie",
        note: "Prêt pour le lendemain"
      }
    ]
  },

  leave_home: {
    label: "Sas avant de sortir",
    steps: [
      {
        title: "Vérifier les essentiels fixes",
        note: "Clés, téléphone/moyen de paiement, papiers ou badge"
      },
      {
        title: "Prendre gourde, casque/lunettes ou protection adaptée",
        note: "Selon la durée et le trajet"
      },
      {
        title: "Faire un rapide contrôle visuel de la pièce",
        note: "Lumière, fenêtre ou appareil laissé allumé"
      },
      {
        title: "Mettre chaussures et manteau, puis fermer la porte",
        note: "Transition engagée"
      }
    ]
  },

  return_home: {
    label: "Sas retour à la maison",
    steps: [
      {
        title: "Poser sac et clés à leur emplacement fixe",
        note: "Éviter de les égarer en entrant"
      },
      {
        title: "Retirer chaussures et vêtements d'extérieur",
        note: "Passer sur une tenue confortable si besoin"
      },
      {
        title: "S'accorder 5 minutes de transition calme",
        note: "Boire un verre d'eau et respirer avant d'enchaîner"
      }
    ]
  },

  calm_down: {
    label: "Retour au calme sensoriel",
    steps: [
      {
        title: "Réduire les stimulations immédiates",
        note: "Baisser la lumière, couper les sons ou passer en mode silencieux"
      },
      {
        title: "S'installer dans une posture stable et confortable",
        note: "Assis ou allongé, épaules relâchées"
      },
      {
        title: "Boire un peu d'eau et faire quelques respirations lentes",
        note: "Expiration plus longue que l'inspiration"
      },
      {
        title: "Utiliser un repère apaisant (objet, couverture, casque)",
        note: "Rester ainsi quelques minutes sans exigence de productivité"
      }
    ]
  },

  desk_reset: {
    label: "Remise à zéro du bureau",
    steps: [
      {
        title: "Évacuer tasses, verres, emballages et papiers hors propos",
        note: "Ramener vers la cuisine ou le tri"
      },
      {
        title: "Fermer les onglets ou fenêtres non nécessaires",
        note: "Ne garder que l'essentiel"
      },
      {
        title: "Noter une seule prochaine action pour la session suivante",
        note: "Facilite le prochain démarrage"
      }
    ]
  },

  wind_down: {
    label: "Coupure & coucher",
    steps: [
      {
        title: "Arrêter les écrans stimulants ou baisser la luminosité",
        note: "Passer sur un éclairage doux"
      },
      {
        title: "Préparer les affaires du lendemain si nécessaire",
        note: "Alléger l'esprit avant de se coucher"
      },
      {
        title: "Faire une activité calme de transition",
        note: "Lecture légère, étirements doux ou musique calme"
      },
      {
        title: "Aller au lit et couper la lumière",
        note: "Fin de journée"
      }
    ]
  }
};

const defaultState = {
  highContrast: false,
  focusMode: false,
  tasks: [
    {
      id: crypto.randomUUID(),
      title: "Boire un verre d'eau",
      note: "Pause courte avant de démarrer",
      done: false
    },
    {
      id: crypto.randomUUID(),
      title: "Choisir une seule priorité pour les 20 prochaines minutes",
      note: "Éviter d'ouvrir plusieurs onglets",
      done: false
    }
  ]
};

let state = loadState();

const els = {
  toggleContrast: document.getElementById("toggle-contrast"),
  toggleFocus: document.getElementById("toggle-focus"),
  stepCounter: document.getElementById("step-counter"),
  currentStepHeading: document.getElementById("current-step-heading"),
  currentNote: document.getElementById("current-note"),
  completeStepBtn: document.getElementById("complete-step-btn"),
  skipStepBtn: document.getElementById("skip-step-btn"),
  taskForm: document.getElementById("task-form"),
  taskTitle: document.getElementById("task-title"),
  taskNote: document.getElementById("task-note"),
  clearDoneBtn: document.getElementById("clear-done-btn"),
  taskList: document.getElementById("task-list"),
  routineButtons: document.querySelectorAll("[data-routine]")
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      highContrast: Boolean(parsed.highContrast),
      focusMode: Boolean(parsed.focusMode),
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : []
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function getPendingTasks() {
  return state.tasks.filter((t) => !t.done);
}

function addRoutine(routineKey) {
  const routine = ROUTINES[routineKey];
  if (!routine) return;

  const newTasks = routine.steps.map((step) => ({
    id: crypto.randomUUID(),
    title: step.title,
    note: step.note,
    done: false
  }));

  state.tasks.push(...newTasks);
  render();
}

function render() {
  document.body.classList.toggle("high-contrast", state.highContrast);
  document.body.classList.toggle("focus-mode", state.focusMode);

  els.toggleContrast.setAttribute("aria-pressed", String(state.highContrast));
  els.toggleFocus.setAttribute("aria-pressed", String(state.focusMode));

  const pending = getPendingTasks();
  const doneCount = state.tasks.length - pending.length;
  els.stepCounter.textContent = `${doneCount} / ${state.tasks.length} terminées`;

  const current = pending[0] || null;
  if (current) {
    els.currentStepHeading.textContent = current.title;
    els.currentNote.textContent = current.note || "";
    els.completeStepBtn.disabled = false;
    els.skipStepBtn.disabled = false;
  } else {
    els.currentStepHeading.textContent = "Aucune étape en attente";
    els.currentNote.textContent = "Vous pouvez ajouter une étape simple ci-dessous ou faire une pause.";
    els.completeStepBtn.disabled = true;
    els.skipStepBtn.disabled = true;
  }

  els.taskList.innerHTML = "";
  const upcoming = pending.slice(1);
  const doneTasks = state.tasks.filter((t) => t.done);
  const orderedList = [...upcoming, ...doneTasks];

  for (const task of orderedList) {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " done" : ""}`;

    const info = document.createElement("div");
    info.className = "task-item-main";

    const titleEl = document.createElement("span");
    titleEl.className = "task-item-title";
    titleEl.textContent = task.title;
    info.appendChild(titleEl);

    if (task.note) {
      const noteEl = document.createElement("span");
      noteEl.className = "task-item-note";
      noteEl.textContent = task.note;
      info.appendChild(noteEl);
    }

    const actions = document.createElement("div");
    actions.className = "task-item-actions";

    if (!task.done) {
      const promoteBtn = document.createElement("button");
      promoteBtn.type = "button";
      promoteBtn.className = "btn btn-secondary btn-small";
      promoteBtn.textContent = "Faire maintenant";
      promoteBtn.addEventListener("click", () => promoteTask(task.id));
      actions.appendChild(promoteBtn);
    }

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "btn btn-ghost btn-small";
    toggleBtn.textContent = task.done ? "Rouvrir" : "Fait";
    toggleBtn.addEventListener("click", () => toggleDone(task.id));
    actions.appendChild(toggleBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-ghost btn-small";
    deleteBtn.textContent = "Suppr.";
    deleteBtn.setAttribute("aria-label", `Supprimer ${task.title}`);
    deleteBtn.addEventListener("click", () => deleteTask(task.id));
    actions.appendChild(deleteBtn);

    li.append(info, actions);
    els.taskList.appendChild(li);
  }

  els.clearDoneBtn.disabled = doneCount === 0;
  saveState();
}

function promoteTask(id) {
  const index = state.tasks.findIndex((t) => t.id === id);
  if (index <= 0) return;
  const [task] = state.tasks.splice(index, 1);
  const firstPendingIndex = state.tasks.findIndex((t) => !t.done);
  if (firstPendingIndex === -1) {
    state.tasks.unshift(task);
  } else {
    state.tasks.splice(firstPendingIndex, 0, task);
  }
  render();
}

function skipCurrentTask() {
  const firstPendingIndex = state.tasks.findIndex((t) => !t.done);
  if (firstPendingIndex === -1) return;
  const [current] = state.tasks.splice(firstPendingIndex, 1);
  state.tasks.push(current);
  render();
}

function completeCurrentTask() {
  const current = getPendingTasks()[0];
  if (!current) return;
  current.done = true;
  render();
}

function toggleDone(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  render();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  render();
}

els.toggleContrast.addEventListener("click", () => {
  state.highContrast = !state.highContrast;
  render();
});

els.toggleFocus.addEventListener("click", () => {
  state.focusMode = !state.focusMode;
  render();
});

els.routineButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    addRoutine(btn.dataset.routine);
  });
});

els.completeStepBtn.addEventListener("click", completeCurrentTask);
els.skipStepBtn.addEventListener("click", skipCurrentTask);

els.taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = els.taskTitle.value.trim();
  const note = els.taskNote.value.trim();
  if (!title) return;

  state.tasks.push({
    id: crypto.randomUUID(),
    title,
    note,
    done: false
  });

  els.taskTitle.value = "";
  els.taskNote.value = "";
  els.taskTitle.focus();
  render();
});

els.clearDoneBtn.addEventListener("click", () => {
  state.tasks = state.tasks.filter((t) => !t.done);
  render();
});

render();