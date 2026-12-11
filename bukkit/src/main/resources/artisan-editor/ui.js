import { createModuleI18n as Et, fieldText as At, newTextKey as F, injectModuleStyles as Be, useServerDocuments as Tt, textValue as $, useStatsRead as ne, statsQuery as Le, StatCard as $t, StatsPanel as fe, Funnel as Lt, SortableTable as Oe, statsBreakdown as Ot, useUiLang as Ve, Button as G, ActionChainEditor as Rt, projectLangs as Ye, LocalizedField as Je, MiniMessageInput as Ze, textValues as Xe, useOptionList as It, SortableList as we, McText as ae, mcWrap as Dt, ItemInput as Pt, MaterialInput as Mt, ConditionsEditor as Kt, useProject as Ht, useContentLang as Ft, updateDocument as Qt, selectDocumentItem as Ut, SDK_VERSION as Gt } from "@artisan/editor-sdk";
import { jsx as o, jsxs as f, Fragment as D } from "react/jsx-runtime";
import { useState as R, useRef as et, useEffect as Ne } from "react";
const J = {
  kindLabel: "Quest groups",
  collection: "Quest groups",
  title: "Title",
  description: "Description",
  actorType: "Who plays",
  "actor.player": "Each player",
  "actor.global": "The whole server",
  "actor.guild": "Each guild",
  actorUnknown: 'This server has no "{{type}}" actor type: its plugin is missing.',
  reset: "Period reset",
  cron: "Schedule (cron)",
  cronInvalid: "A cron has 5 fields: minute hour day month weekday.",
  nextRun: "next: {{when}}",
  noReset: "Never resets",
  distribution: "Distribution",
  strategy: "How quests are handed out",
  "strategy.none": "All at once",
  "strategy.random": "At random",
  completedWhen: "Completed if",
  completedWhenHint: "The quest counts as completed as soon as these conditions hold, played or not, and the next one becomes the active quest. While they do not hold, it stays to be done.",
  completedWhenEmpty: "Only once the quest is completed",
  amount: "Quests handed out",
  triggers: "Hand out when",
  "trigger.actor_load": "the player joins",
  "trigger.period_reset": "the period resets",
  "trigger.quest_complete": "a quest is completed",
  perTier: "Quests per period",
  maxActive: "Active at once",
  questsPerPeriod: "Quests per period",
  rotationsPerPeriod: "Rotations per period",
  noLimit: "No limit",
  rotationEnabled: "Rotate quests",
  tiers: "Tiers",
  tierKey: "Key",
  addTier: "Add a tier",
  noTier: "No tier",
  quests: "Quests",
  questCount: "{{count}} quests",
  questCountOne: "1 quest",
  addQuest: "New quest",
  newQuestTitle: "New quest",
  remove: "Remove",
  key: "Key",
  keyTaken: "Another quest of this group has this key.",
  formerKeys: "Formerly {{keys}}: players keep their progress.",
  forgetFormerKeys: "Start from zero instead",
  keyChanged: "The key changes from {{from}} to {{to}}.",
  keyChangeAsk: "What becomes of the progress players have on this quest?",
  keyChangeKeep: "Keep it",
  keyChangeKeepHint: "The progress saved under {{from}} follows to the new key (old_key is written). Done once per database when the file is published.",
  keyChangeReset: "Start from zero",
  keyChangeResetHint: "The quest counts as new: the progress saved under {{from}} is left where it is and no longer used.",
  keyChangeUnanswered: "Without an answer the progress is kept. The publish screen says how many players are concerned.",
  objectiveKeyTaken: "Another objective of this quest has this key: they would share their progress.",
  tier: "Tier",
  duration: "Time limit",
  durationInvalid: "Write a duration such as 24h, 1h30m or 90s.",
  stages: "Stages",
  stage: "Stage {{n}}",
  addStage: "Add a stage",
  flow: "Order of the objectives",
  "flow.parallel": "In any order",
  "flow.sequential": "One after the other",
  addObjective: "Add an objective",
  type: "Type",
  questEvents: "Quest events",
  "questHook.start": "The quest starts",
  "questHook.objective_progress": "An objective progresses",
  "questHook.objective_complete": "An objective is completed",
  "questHook.complete": "The quest is completed",
  addEvent: "Add an event…",
  removeEvent: "Remove this event and its actions",
  legacySteps: "Old MSQuests format, kept as is: the server converts it on load, /msquests migrate rewrites it.",
  hooks: "Group events",
  "hook.distribution": "Quests are handed out",
  "hook.actor_load": "A player is loaded",
  "hook.quest_start": "A quest starts",
  "hook.objective_progress": "An objective progresses",
  "hook.objective_complete": "An objective is completed",
  "hook.quest_complete": "A quest is completed",
  "hook.period_complete": "Every quest of the period is completed",
  more: "More options",
  objectiveKeyHint: "Progress is stored under this key: changing it resets the progress of the players doing this quest.",
  stageName: "Stage name",
  stageNameDefault: "Name (default: Stage {{n}})",
  questName: "Quest name",
  questDescription: "Quest description",
  objectives: "Objectives",
  missing: "To fill: {{fields}}",
  kept: "Kept as is: {{fields}}",
  preview: "In game",
  noQuests: "No quest yet.",
  "objective.block_break": "Break blocks",
  "objective.craft_item": "Craft items",
  "objective.harvest_crop": "Harvest crops",
  "objective.fishing": "Fish",
  "objective.deliver_item": "Deliver items",
  "objective.talk_npc": "Talk to an NPC",
  "objective.kill_entity": "Kill mobs",
  "objective.breed_animal": "Breed animals",
  "objective.travel": "Travel",
  "objective.execute_command": "Run a command",
  "objective.placeholder": "Reach a placeholder value",
  "param.material": "Material",
  "param.item": "Item",
  "param.crop": "Crop",
  "param.fish_type": "Fish",
  "param.amount": "Amount",
  "param.itemKey": "Custom item key",
  "param.entity_type": "Entity",
  "param.distance": "Distance (blocks)",
  "param.command": "Command",
  "param.placeholder": "Placeholder",
  "param.value": "Value",
  "param.npc": "NPC",
  "param.line": "What the NPC says",
  "param.missing_line": "What the NPC says while items are missing",
  giverLine: "What the NPC says to offer it",
  lineHint: "Said by the NPC's speaker, like a conversation's page. A conversation named beside it is played instead.",
  "param.conversation": "Conversation",
  "param.missing": "Conversation while items are missing",
  giverNpc: "Given by the NPC",
  giverConversation: "Conversation of the offer",
  giverDistributed: "This group also hands its quests out by itself: a player may receive this one before meeting the NPC.",
  any: "any",
  groupSettings: "Group settings",
  questSettings: "Quest settings",
  identity: "Identity",
  "strategy.ordered": "In order",
  "reset.never": "Never",
  "reset.daily": "Every day",
  "reset.weekly": "Every week",
  "reset.monthly": "Every month",
  "reset.custom": "Cron…",
  resetTime: "Time",
  resetDay: "Day",
  resetDayOfMonth: "Day of the month",
  duplicate: "Duplicate",
  cancel: "Cancel",
  removeConfirm: "Remove “{{name}}”?",
  moreActions: "More actions",
  toComplete: "To complete",
  noObjectivesShort: "No objective",
  actionCount: "{{count}} actions",
  actionCountOne: "1 action",
  eventCount: "Events: {{count}}",
  tierCount: "Tiers: {{count}}",
  noTimeLimit: "No time limit",
  conditionCount: "Conditions: {{count}}",
  givenBy: "Given by {{npc}}",
  "stats.group": "Quest group",
  "stats.noGroup": "No quest group on this server yet.",
  "stats.started": "Started",
  "stats.completed": "Completed",
  "stats.abandoned": "Abandoned",
  "stats.expired": "Expired",
  "stats.overPeriod": "over the period",
  "stats.unavailable": "These numbers could not be read.",
  "stats.funnel": "Progress through the group",
  "stats.allTime": "all time, every player",
  "stats.funnelStarted": "Started {{quest}}",
  "stats.funnelCompleted": "Completed {{quest}}",
  "stats.quests": "Quests",
  "stats.questsHint": "sorted by where players do not finish",
  "stats.quest": "Quest",
  "stats.unfinished": "Not finished",
  "stats.inProgress": "In progress now",
  "stats.median": "Median time",
  "stats.stuck": "Where it gets stuck",
  "stats.stuckHint": "the stage each quest in progress stands on, now",
  "stats.stage": "Stage",
  "stats.waiting": "Players on it",
  "stats.medianWait": "Median time on it",
  "stats.longestWait": "Longest",
  "stats.nobodyStuck": "No quest of this group is in progress.",
  "stats.noQuestYet": "Nothing recorded for this group over the period.",
  "stats.offline": "The server must be online to compute these numbers.",
  "stats.notComputed": "These numbers need ArtisanQuests reading its quests from Artisan (content_source: artisan).",
  "stats.day": "d"
}, ce = {
  kindLabel: "Groupes de quêtes",
  collection: "Groupes de quêtes",
  title: "Titre",
  description: "Description",
  actorType: "Qui joue",
  "actor.player": "Chaque joueur",
  "actor.global": "Tout le serveur",
  "actor.guild": "Chaque guilde",
  actorUnknown: "Ce serveur n'a pas de type d'acteur « {{type}} » : son plugin manque.",
  reset: "Réinitialisation",
  cron: "Planification (cron)",
  cronInvalid: "Un cron a 5 champs : minute heure jour mois jour-de-semaine.",
  nextRun: "prochaine : {{when}}",
  noReset: "Jamais réinitialisé",
  distribution: "Distribution",
  strategy: "Comment les quêtes sont données",
  "strategy.none": "Toutes d'un coup",
  "strategy.random": "Au hasard",
  completedWhen: "Complétée si",
  completedWhenHint: "La quête compte comme terminée dès que ces conditions sont vraies, qu'elle ait été jouée ou non, et la suivante devient la quête active. Tant qu'elles sont fausses, elle reste à faire.",
  completedWhenEmpty: "Seulement une fois la quête terminée",
  amount: "Quêtes données",
  triggers: "Donner quand",
  "trigger.actor_load": "le joueur se connecte",
  "trigger.period_reset": "la période se réinitialise",
  "trigger.quest_complete": "une quête est terminée",
  perTier: "Quêtes par période",
  maxActive: "Actives en même temps",
  questsPerPeriod: "Quêtes par période",
  rotationsPerPeriod: "Rotations par période",
  noLimit: "Sans limite",
  rotationEnabled: "Faire tourner les quêtes",
  tiers: "Paliers",
  tierKey: "Clé",
  addTier: "Ajouter un palier",
  noTier: "Aucun palier",
  quests: "Quêtes",
  questCount: "{{count}} quêtes",
  questCountOne: "1 quête",
  addQuest: "Nouvelle quête",
  newQuestTitle: "Nouvelle quête",
  remove: "Supprimer",
  key: "Clé",
  keyTaken: "Une autre quête du groupe a déjà cette clé.",
  formerKeys: "Anciennement {{keys}} : les joueurs gardent leur progression.",
  forgetFormerKeys: "Repartir de zéro à la place",
  keyChanged: "La clé passe de {{from}} à {{to}}.",
  keyChangeAsk: "Que devient la progression des joueurs sur cette quête ?",
  keyChangeKeep: "La garder",
  keyChangeKeepHint: "La progression enregistrée sous {{from}} suit vers la nouvelle clé (old_key est écrit). Fait une seule fois par base à la publication du fichier.",
  keyChangeReset: "Repartir de zéro",
  keyChangeResetHint: "La quête compte comme nouvelle : la progression enregistrée sous {{from}} reste où elle est et n'est plus utilisée.",
  keyChangeUnanswered: "Sans réponse, la progression est gardée. L'écran de publication indique combien de joueurs sont concernés.",
  objectiveKeyTaken: "Un autre objectif de la quête a déjà cette clé : ils partageraient leur progression.",
  tier: "Palier",
  duration: "Durée limite",
  durationInvalid: "Écrivez une durée comme 24h, 1h30m ou 90s.",
  stages: "Étapes",
  stage: "Étape {{n}}",
  addStage: "Ajouter une étape",
  flow: "Ordre des objectifs",
  "flow.parallel": "Dans n'importe quel ordre",
  "flow.sequential": "L'un après l'autre",
  addObjective: "Ajouter un objectif",
  type: "Type",
  questEvents: "Événements de la quête",
  "questHook.start": "La quête commence",
  "questHook.objective_progress": "Un objectif progresse",
  "questHook.objective_complete": "Un objectif est terminé",
  "questHook.complete": "La quête est terminée",
  addEvent: "Ajouter un événement…",
  removeEvent: "Retirer cet événement et ses actions",
  legacySteps: "Ancien format MSQuests, conservé tel quel : le serveur le convertit au chargement, /msquests migrate le réécrit.",
  hooks: "Événements du groupe",
  "hook.distribution": "Les quêtes sont distribuées",
  "hook.actor_load": "Un joueur est chargé",
  "hook.quest_start": "Une quête commence",
  "hook.objective_progress": "Un objectif progresse",
  "hook.objective_complete": "Un objectif est terminé",
  "hook.quest_complete": "Une quête est terminée",
  "hook.period_complete": "Toutes les quêtes de la période sont terminées",
  more: "Plus d'options",
  objectiveKeyHint: "La progression est stockée sous cette clé : la changer remet à zéro la progression des joueurs qui font cette quête.",
  stageName: "Nom de l'étape",
  stageNameDefault: "Nom (par défaut : Étape {{n}})",
  questName: "Nom de la quête",
  questDescription: "Description de la quête",
  objectives: "Objectifs",
  missing: "À remplir : {{fields}}",
  kept: "Conservé tel quel : {{fields}}",
  preview: "En jeu",
  noQuests: "Aucune quête pour l'instant.",
  "objective.block_break": "Casser des blocs",
  "objective.craft_item": "Fabriquer des objets",
  "objective.harvest_crop": "Récolter des cultures",
  "objective.fishing": "Pêcher",
  "objective.deliver_item": "Livrer des objets",
  "objective.talk_npc": "Parler à un PNJ",
  "objective.kill_entity": "Tuer des créatures",
  "objective.breed_animal": "Faire se reproduire des animaux",
  "objective.travel": "Parcourir une distance",
  "objective.execute_command": "Exécuter une commande",
  "objective.placeholder": "Atteindre une valeur de placeholder",
  "param.material": "Matériau",
  "param.item": "Item",
  "param.crop": "Culture",
  "param.fish_type": "Poisson",
  "param.amount": "Quantité",
  "param.itemKey": "Clé d'objet personnalisé",
  "param.entity_type": "Créature",
  "param.distance": "Distance (blocs)",
  "param.command": "Commande",
  "param.placeholder": "Placeholder",
  "param.value": "Valeur",
  "param.npc": "PNJ",
  "param.line": "Réplique du PNJ",
  "param.missing_line": "Réplique tant qu'il manque des objets",
  giverLine: "Réplique de la proposition",
  lineHint: "Dite par l'orateur du PNJ, comme une page de conversation. Une conversation nommée à côté est jouée à sa place.",
  "param.conversation": "Conversation",
  "param.missing": "Conversation tant qu'il manque des objets",
  giverNpc: "Donnée par le PNJ",
  giverConversation: "Conversation de la proposition",
  giverDistributed: "Ce groupe distribue aussi ses quêtes tout seul : un joueur peut recevoir celle-ci avant d'avoir vu le PNJ.",
  any: "n'importe lequel",
  groupSettings: "Réglages du groupe",
  questSettings: "Réglages de la quête",
  identity: "Identité",
  "strategy.ordered": "Dans l'ordre",
  "reset.never": "Jamais",
  "reset.daily": "Chaque jour",
  "reset.weekly": "Chaque semaine",
  "reset.monthly": "Chaque mois",
  "reset.custom": "Cron…",
  resetTime: "Heure",
  resetDay: "Jour",
  resetDayOfMonth: "Jour du mois",
  duplicate: "Dupliquer",
  cancel: "Annuler",
  removeConfirm: "Supprimer « {{name}} » ?",
  moreActions: "Autres actions",
  toComplete: "À compléter",
  noObjectivesShort: "Aucun objectif",
  actionCount: "{{count}} actions",
  actionCountOne: "1 action",
  eventCount: "Événements : {{count}}",
  tierCount: "Paliers : {{count}}",
  noTimeLimit: "Sans limite de temps",
  conditionCount: "Conditions : {{count}}",
  givenBy: "Donnée par {{npc}}",
  "stats.group": "Groupe de quêtes",
  "stats.noGroup": "Aucun groupe de quêtes sur ce serveur pour l'instant.",
  "stats.started": "Commencées",
  "stats.completed": "Terminées",
  "stats.abandoned": "Abandonnées",
  "stats.expired": "Expirées",
  "stats.overPeriod": "sur la période",
  "stats.unavailable": "Ces chiffres n'ont pas pu être lus.",
  "stats.funnel": "Progression dans le groupe",
  "stats.allTime": "depuis toujours, tous les joueurs",
  "stats.funnelStarted": "{{quest}} commencée",
  "stats.funnelCompleted": "{{quest}} terminée",
  "stats.quests": "Quêtes",
  "stats.questsHint": "triées par là où les joueurs ne finissent pas",
  "stats.quest": "Quête",
  "stats.unfinished": "Non terminées",
  "stats.inProgress": "En cours maintenant",
  "stats.median": "Durée médiane",
  "stats.stuck": "Là où ça coince",
  "stats.stuckHint": "l'étape où se trouve chaque quête en cours, maintenant",
  "stats.stage": "Étape",
  "stats.waiting": "Joueurs dessus",
  "stats.medianWait": "Temps médian dessus",
  "stats.longestWait": "Le plus long",
  "stats.nobodyStuck": "Aucune quête de ce groupe n'est en cours.",
  "stats.noQuestYet": "Rien d'enregistré pour ce groupe sur la période.",
  "stats.offline": "Le serveur doit être en ligne pour calculer ces chiffres.",
  "stats.notComputed": "Ces chiffres demandent qu'ArtisanQuests lise ses quêtes dans Artisan (content_source: artisan).",
  "stats.day": "j"
}, Re = { en: J.kindLabel, fr: ce.kindLabel }, Wt = { en: J.collection, fr: ce.collection }, _e = Et({ en: J, fr: ce });
function tt(e) {
  const t = e === "fr" ? ce : J;
  return (n, a) => {
    const s = t[n] ?? J[n] ?? n;
    return a ? s.replace(/\{\{(\w+)\}\}/g, (i, r) => String(a[r] ?? i)) : s;
  };
}
const ee = "quest_group", nt = "quest_groups", zt = "quests", Ce = "quest_group/v1";
function Bt(e) {
  const t = { ...E(e) };
  return typeof t.strategy == "string" && t.strategy.toLowerCase() === "ladder" && (t.strategy = "sequential"), t;
}
const qe = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function at(e = Date.now()) {
  let t = "", n = e;
  for (let i = 0; i < 10; i++)
    t = qe[n % 32] + t, n = Math.floor(n / 32);
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  let s = "";
  for (let i = 0; i < 16; i++) s += qe[a[i] % 32];
  return t + s;
}
function Z(e, t) {
  const n = new Set(t);
  if (!n.has(e)) return e;
  for (let a = 2; ; a++) if (!n.has(`${e}_${a}`)) return `${e}_${a}`;
}
function Vt(e, t) {
  const n = new Set(t), a = new Uint8Array(4);
  for (; ; ) {
    crypto.getRandomValues(a);
    const s = Array.from(a, (r) => qe[r % 32].toLowerCase()).join(""), i = `${de(e)}_${s}`;
    if (!n.has(i)) return i;
  }
}
function st(e) {
  return e.toLowerCase().replace(/[^a-z0-9_]/g, "_");
}
function de(e) {
  return e.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "") || "quest";
}
function E(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? { ...e } : {};
}
function he(e) {
  return Array.isArray(e) ? e : [];
}
function S(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" ? String(e) : "";
}
function V(e, ...t) {
  const n = { ...e };
  for (const a of t) delete n[a];
  return n;
}
function Yt(e, t) {
  const n = {}, a = [];
  function s(u) {
    if (u && typeof u == "object" && !Array.isArray(u)) {
      const h = F(), b = {};
      for (const [v, y] of Object.entries(u)) b[v] = S(y);
      return n[h] = b, { key: h };
    }
    const c = typeof u == "string" ? /^\{i18n:(.+)\}$/.exec(u) : null;
    if (c) {
      const h = t.translations?.[c[1]];
      return h && (n[c[1]] = { ...h }), { key: c[1] };
    }
    const p = F();
    return n[p] = u == null || u === "" ? {} : { [t.lang]: S(u) }, { key: p };
  }
  const i = Object.entries(E(e.tiers)).map(([u, c]) => {
    const p = E(c);
    return { key: u, title: s(p.title), rest: V(p, "title") };
  }), r = /* @__PURE__ */ new Set(), l = he(e.quests).map((u, c) => {
    const p = E(u), h = he(p.stages).map((g, q) => {
      const k = E(g), w = S(k.flow).toLowerCase();
      return {
        key: S(k.key) || `stage_${q + 1}`,
        title: s(k.title),
        flow: w === "parallel" || w === "sequential" ? w : "",
        objectives: he(k.objectives).map((A, j) => {
          const L = E(A);
          return {
            key: S(L.key) || `objective_${j + 1}`,
            savedKey: S(L.key) || void 0,
            type: S(L.type),
            params: V(L, "key", "type")
          };
        }),
        rest: V(k, "key", "title", "flow", "objectives")
      };
    }), b = S(p.key) || `quest_${c + 1}`, v = S(p.uid) || void 0;
    let y = v ?? b;
    return r.has(y) && (y = `${y}_${c}`), r.add(y), {
      key: b,
      uid: y,
      savedUid: v,
      savedKey: S(p.key) || void 0,
      oldKeys: rt(p.old_key),
      oldPlaces: Zt(p.old_key),
      tier: S(p.tier),
      title: s(p.title),
      description: s(p.description),
      duration: S(p.duration),
      stages: h,
      rest: Jt(p)
    };
  }), d = {
    id: S(e.id),
    projectId: t.projectId,
    uid: S(e.uid) || void 0,
    title: s(e.title),
    description: s(e.description),
    actorType: S(e.actor_type) || "player",
    reset: E(e.reset),
    limits: E(e.limits),
    rotation: E(e.rotation),
    distribution: Bt(e.distribution),
    tiers: i,
    quests: l,
    rest: it(V(
      E(e),
      "id",
      "schema",
      "uid",
      "title",
      "description",
      "actor_type",
      "reset",
      "limits",
      "rotation",
      "distribution",
      "tiers",
      "quests"
    ))
  };
  return e.schema !== void 0 && e.schema !== Ce && a.push(`schema: ${String(e.schema)}`), { doc: d, i18nKeys: n, unsupported: a };
}
function it(e) {
  return e.on !== void 0 && (e.actions == null && (e.actions = e.on), delete e.on), e;
}
function Jt(e) {
  const t = it(
    V(e, "key", "uid", "old_key", "tier", "title", "description", "duration", "stages", "reward_display")
  );
  if (t.rewards !== void 0) {
    const n = E(t.actions);
    n.complete == null && (t.actions = { ...n, complete: t.rewards }), delete t.rewards;
  }
  return t;
}
function rt(e) {
  return (Array.isArray(e) ? e : e == null ? [] : [e]).map((n) => S(n)).filter((n) => n !== "");
}
function Zt(e) {
  return (Array.isArray(e) ? e : e == null ? [] : [e]).filter((n) => n !== null && typeof n == "object" && !Array.isArray(n));
}
function ot(e, t) {
  e.savedKey === void 0 || t === "" || t === e.key || e.oldKeys.includes(t) || e.oldKeys.push(t);
}
function lt(e, t) {
  const n = [];
  for (const a of [...e.oldKeys, e.savedKey ?? ""])
    a === "" || a === e.key || t.has(a) || n.includes(a) || n.push(a);
  return n;
}
function Xt(e) {
  const t = e.savedKey;
  return t === void 0 || t === "" || t === e.key || e.keyChoice !== void 0 || e.oldKeys.includes(t) ? null : t;
}
function ye(e, t) {
  if (t === "keep") {
    e.savedKey !== void 0 && ot(e, e.savedKey), e.keyChoice = "keep";
    return;
  }
  e.oldKeys = [], e.oldPlaces = [], e.savedKey = void 0, e.keyChoice = "reset";
}
function en(e, t) {
  const n = [...lt(e, t), ...e.oldPlaces];
  return n.length === 0 ? void 0 : n.length === 1 ? n[0] : n;
}
function tn(e, t) {
  const { old_key: n, ...a } = e.params, s = [];
  for (const r of [...rt(n), e.savedKey ?? ""])
    r === "" || r === e.key || t.has(r) || s.includes(r) || s.push(r);
  const i = s.length === 0 ? void 0 : s.length === 1 ? s[0] : s;
  return nn({ key: e.key, old_key: i, type: e.type, ...a });
}
function nn(e) {
  return e.old_key === void 0 && delete e.old_key, e;
}
function an(e) {
  return typeof e == "string" ? e === "" : Object.values(e).every((t) => t === "");
}
function M(e) {
  const t = {};
  for (const [n, a] of Object.entries(e))
    a == null || a === "" || Array.isArray(a) && a.length === 0 || typeof a == "object" && !Array.isArray(a) && Object.keys(a).length === 0 || (t[n] = a);
  return t;
}
const sn = [
  "id",
  "schema",
  "uid",
  "title",
  "description",
  "actor_type",
  "window",
  "reset",
  "limits",
  "rotation",
  "distribution",
  "tiers",
  "actions",
  "quests"
];
function rn(e, t) {
  const n = (c) => At(t, c.key), a = (c) => {
    const p = n(c);
    return an(p) ? void 0 : p;
  }, s = {};
  for (const c of e.tiers) s[c.key] = { ...c.rest, title: n(c.title) };
  const i = new Set(e.quests.map((c) => c.key)), r = e.quests.map((c) => {
    const p = new Set(c.stages.flatMap((h) => h.objectives.map((b) => b.key)));
    return M({
      key: c.key,
      uid: c.savedUid,
      old_key: en(c, i),
      tier: c.tier,
      title: n(c.title),
      description: a(c.description),
      duration: c.duration,
      ...c.rest,
      stages: c.stages.map(
        (h) => M({
          key: h.key,
          title: a(h.title),
          flow: h.flow,
          ...h.rest,
          objectives: h.objectives.map((b) => tn(b, p))
        })
      )
    });
  }), l = {
    ...e.rest,
    id: e.id,
    schema: Ce,
    uid: e.uid,
    title: n(e.title),
    description: a(e.description),
    actor_type: e.actorType,
    reset: M(e.reset),
    limits: M(e.limits),
    rotation: M(e.rotation),
    distribution: M(e.distribution),
    tiers: s,
    quests: r
  }, d = {};
  for (const c of sn) c in l && (d[c] = l[c]);
  for (const c of Object.keys(l)) c in d || (d[c] = l[c]);
  const u = M(d);
  return u.quests = r, u;
}
function* on(e) {
  const t = `${nt}.${e.id}`;
  yield { lText: e.title, key: `${t}.title`, path: "title", kind: "quest_group.title" }, yield {
    lText: e.description,
    key: `${t}.description`,
    path: "description",
    kind: "quest_group.description"
  };
  for (const a of e.tiers)
    yield {
      lText: a.title,
      key: `${t}.tiers.${a.key}.title`,
      path: `tiers.${a.key}.title`,
      kind: "quest_group.tier"
    };
  const n = /* @__PURE__ */ new Set();
  for (let a = 0; a < e.quests.length; a++) {
    const s = e.quests[a], i = n.has(s.key) ? `${s.key}_${a}` : s.key;
    n.add(s.key);
    const r = `${t}.quests.${i}`;
    yield {
      lText: s.title,
      key: `${r}.title`,
      path: `quests[${a}].title`,
      kind: "quest.title"
    }, yield {
      lText: s.description,
      key: `${r}.description`,
      path: `quests[${a}].description`,
      kind: "quest.description"
    };
    const l = /* @__PURE__ */ new Set();
    for (let d = 0; d < s.stages.length; d++) {
      const u = s.stages[d], c = l.has(u.key) ? `${u.key}_${d}` : u.key;
      l.add(u.key), yield {
        lText: u.title,
        key: `${r}.stages.${c}.title`,
        path: `quests[${a}].stages[${d}].title`,
        kind: "quest.stage"
      };
    }
  }
}
function Ie(e) {
  return !!e && typeof e == "object" && !Array.isArray(e) && "type" in e;
}
function ln(e) {
  const t = Array.isArray(e) ? e : e == null ? [] : [e];
  return {
    chain: t.filter((n) => !Ie(n)),
    legacy: t.filter(Ie)
  };
}
function De(e, t) {
  const n = [...e, ...t];
  return n.length ? n : void 0;
}
function cn(e) {
  const t = String(e.type), n = e.command ?? e.message ?? e.title ?? e.material;
  return typeof n == "string" ? `${t} · ${n}` : t;
}
const dn = [
  "distribution",
  "actor_load",
  "quest_start",
  "objective_progress",
  "objective_complete",
  "quest_complete",
  "period_complete"
], un = ["start", "objective_progress", "objective_complete", "complete"], ct = {
  started: "quests:started",
  completed: "quests:completed",
  abandoned: "quests:abandoned",
  expired: "quests:expired"
}, se = Object.keys(ct), pn = "quests:progress", mn = "quests:stuck", U = (e) => typeof e == "number" && Number.isFinite(e) ? e : 0;
function fn(e) {
  return e.map((t) => ({
    quest: String(t.quest ?? ""),
    started: U(t.started),
    inProgress: U(t.in_progress),
    completed: U(t.completed),
    medianSeconds: typeof t.median_seconds == "number" ? t.median_seconds : null
  }));
}
function hn(e) {
  return e.map((t) => ({
    quest: String(t.quest ?? ""),
    stage: String(t.stage ?? ""),
    players: U(t.players),
    medianSeconds: U(t.median_seconds),
    longestSeconds: U(t.longest_seconds)
  }));
}
function yn(e, t, n) {
  const a = (i, r) => t[i]?.find((l) => l.value === r)?.count ?? 0, s = e.map((i) => i.key);
  for (const i of se)
    for (const r of t[i] ?? []) s.includes(r.value) || s.push(r.value);
  return s.map((i) => {
    const r = a("started", i), l = a("completed", i), d = n.find((u) => u.quest === i);
    return {
      key: i,
      started: r,
      completed: l,
      abandoned: a("abandoned", i),
      expired: a("expired", i),
      unfinished: r > 0 ? Math.max(0, 1 - l / r) : null,
      inProgress: d?.inProgress ?? 0,
      medianSeconds: d?.medianSeconds ?? null
    };
  });
}
const Pe = (e) => (e ?? []).reduce((t, n) => t + n.count, 0);
function gn(e) {
  return e.distribution.strategy === "sequential";
}
function vn(e, t) {
  const n = e[0];
  if (!n) return [];
  const a = (i) => t.find((r) => r.quest === i), s = a(n.key)?.started ?? 0;
  return s === 0 ? [] : [
    { key: n.key, kind: "started", value: s },
    ...e.map((i) => ({ key: i.key, kind: "completed", value: a(i.key)?.completed ?? 0 }))
  ];
}
function bn(e, t = "d") {
  const n = Math.max(0, Math.round(e));
  if (n < 60) return `${n} s`;
  const a = Math.round(n / 60);
  if (a < 60) return `${a} min`;
  const s = Math.floor(a / 60);
  if (s < 24) return a % 60 === 0 ? `${s} h` : `${s} h ${String(a % 60).padStart(2, "0")}`;
  const i = Math.floor(s / 24);
  return s % 24 === 0 ? `${i} ${t}` : `${i} ${t} ${s % 24} h`;
}
function qn(e, t, n) {
  if (t === void 0 || t === 0) return null;
  const a = (e - t) / t, s = new Intl.NumberFormat(n, { style: "percent", maximumFractionDigits: 0 }).format(Math.abs(a));
  return `${a >= 0 ? "▲" : "▼"} ${s}`;
}
const dt = `
.aq { display: flex; flex-direction: column; gap: 16px; padding: var(--page-pad, 12px); color: var(--text); font-size: 13px; width: 100%; max-width: 1500px; margin: 0 auto; box-sizing: border-box; }
.aq .input, .aq .select { height: 34px; padding: 5px 10px; font-size: 13px; }
.aq .textarea { padding: 6px 10px; font-size: 13px; min-height: 56px; resize: vertical; }
.aq-card { display: flex; flex-direction: column; border: 1px solid var(--border-soft); border-radius: var(--r-md); background: var(--surface-raised); min-width: 0; }
.aq-pad { padding: 14px 16px; gap: 10px; }
.aq-card-head { display: flex; align-items: center; gap: 10px; padding: 12px 16px; }
.aq-h { font-family: var(--font-display); font-size: 14px; font-weight: 600; color: var(--text); }
.aq-h-row { display: inline-flex; align-items: center; gap: 8px; }
.aq-help { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; border-radius: 50%; border: 1px solid var(--border-soft); color: var(--text-mut); font-family: var(--font-body, inherit); font-size: 11px; font-weight: 600; cursor: help; }
.aq-help:hover, .aq-help:focus-visible { color: var(--text); border-color: var(--text-mut); outline: none; }
.aq-help::after { content: attr(data-tip); position: absolute; left: 0; top: calc(100% + 6px); z-index: 20; width: max-content; max-width: min(360px, 70vw); padding: 8px 10px; border: 1px solid var(--border-soft); border-radius: var(--r-sm, 6px); background: var(--surface-raised-2); color: var(--text); font-size: 12px; font-weight: 400; line-height: 1.4; text-align: left; white-space: normal; box-shadow: 0 6px 18px rgb(0 0 0 / .35); opacity: 0; pointer-events: none; transition: opacity .1s; }
.aq-help:hover::after, .aq-help:focus-visible::after { opacity: 1; }
.aq-count, .aq-mut { color: var(--text-mut); }
.aq-grow { flex: 1; }
.aq-eyebrow { font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--text-mut); }
.aq-empty { padding: 14px 16px; border-top: 1px solid var(--border-soft); color: var(--text-mut); }
.aq-mono { font-family: var(--font-mono); font-size: 12px; }

.aq-fold-head { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 10px; min-height: 48px; padding: 8px 16px; background: none; border: 0; color: inherit; font: inherit; text-align: left; cursor: pointer; border-radius: var(--r-md); }
.aq-fold-head.is-inner { min-height: 40px; padding: 6px 0; border-radius: 0; }
.aq-fold-title { font-weight: 600; color: var(--text-mut); }
.aq-fold-head:hover .aq-fold-title, .aq-fold-head:hover .aq-chevron { color: var(--text); }
.aq-fold-body { display: flex; flex-direction: column; gap: 10px; padding-bottom: 6px; }
.aq-chevron { flex: none; color: var(--text-mut); transition: transform .12s; }
.aq-chevron.is-open { transform: rotate(90deg); }

.aq-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
.aq-chip { display: inline-flex; align-items: center; gap: 6px; max-width: 320px; height: 24px; padding: 0 10px; border-radius: var(--r-pill, 999px); background: var(--surface-raised-2); color: var(--text-mut); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.aq-chip.is-ok { background: var(--success-soft); color: var(--success); }
.aq-chip.is-warn { background: var(--warning-soft); color: var(--warning); }

.aq-seg { display: flex; flex-wrap: wrap; gap: 6px; }
.aq-opt { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; border-radius: var(--r-sm); border: 1px solid var(--border-soft); background: transparent; color: var(--text-mut); font: inherit; cursor: pointer; white-space: nowrap; }
.aq-opt:hover { color: var(--text); border-color: var(--border-strong); }
.aq-opt.is-on { background: var(--brand-soft); border-color: var(--brand-line); color: var(--text); font-weight: 600; }

.aq-settings { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1px; background: var(--border-soft); border-top: 1px solid var(--border-soft); border-radius: 0 0 var(--r-md) var(--r-md); overflow: hidden; }
.aq-block { display: flex; flex-direction: column; gap: 12px; padding: 16px; background: var(--surface-raised); min-width: 0; }
.aq-block.is-wide { grid-column: 1 / -1; }
.aq-block-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 32px; }
.aq-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.aq-row { display: flex; gap: 8px; align-items: flex-end; }
.aq-row > * { flex: 1; min-width: 0; }
.aq-row > .aq-icon-btn, .aq-row > .aq-confirm { flex: none; }
.aq-top { align-items: flex-start; }
.aq-tier { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px; padding-top: 12px; border-top: 1px solid var(--border-soft); }
.aq-tier > * { flex: 1 1 120px; min-width: 0; }
.aq-tier > .aq-field:first-child { flex: 1 1 100%; }
.aq-tier > .aq-icon-btn, .aq-tier > .aq-confirm { flex: none; }
.aq-wrap { flex-wrap: wrap; }
.aq-wrap > * { flex: 1 1 160px; }
.aq-reset > * { flex: 0 1 160px; }
.aq-ok { color: var(--success); font-size: 12px; }
.aq-err { color: var(--danger); font-size: 12px; }
.aq-keychange { display: flex; flex-direction: column; gap: 6px; padding: 8px; border: 1px solid var(--border); border-radius: 6px; }
.aq-forget { padding: 0; border: 0; background: none; color: var(--text); font: inherit; cursor: pointer; text-decoration: underline; }
.aq-warn { color: var(--warning); font-size: 12px; }
.aq-check { display: flex; align-items: center; gap: 8px; min-height: 28px; cursor: pointer; }

.aq-icon-btn { width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--r-sm); border: 0; background: none; color: var(--text-faint); font-size: 16px; cursor: pointer; flex: none; }
.aq-icon-btn:hover:not(:disabled), .aq-icon-btn[aria-expanded="true"] { background: var(--surface-hover); color: var(--text); }
.aq-icon-btn:disabled { opacity: .35; cursor: default; }
.aq-confirm { display: inline-flex; align-items: center; gap: 8px; flex: none; color: var(--text-mut); }
.aq-danger { height: 30px; padding: 0 12px; border-radius: var(--r-sm); border: 1px solid var(--danger); background: var(--danger-soft); color: var(--danger); font: inherit; font-weight: 600; cursor: pointer; }
.aq-menu-anchor { position: relative; flex: none; }
.aq-menu { position: absolute; right: 0; top: 36px; z-index: 20; min-width: 180px; display: flex; flex-direction: column; padding: 4px; border: 1px solid var(--border-strong); border-radius: var(--r-sm); background: var(--surface-raised-2); box-shadow: 0 12px 32px rgba(0, 0, 0, .35); }
.aq-menu > button { height: 34px; padding: 0 10px; border: 0; border-radius: var(--r-xs, 6px); background: none; color: var(--text); font: inherit; text-align: left; cursor: pointer; }
.aq-menu > button:hover { background: var(--surface-hover); }
.aq-menu > button.is-danger { color: var(--danger); }

.aq-quests { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.aq-quest { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; min-height: 56px; padding: 4px 10px 4px 6px; border-top: 1px solid var(--border-soft); }
.aq-quest:hover { background: var(--surface-hover); }
.aq-quest:last-child { border-radius: 0 0 var(--r-md) var(--r-md); }
.aq-n { flex: none; width: 24px; height: 24px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; background: var(--surface-raised-2); color: var(--text-mut); font-weight: 700; font-size: 12px; }
.aq-n.is-brand { background: var(--brand); color: var(--brand-fg); }
.aq-quest-main { flex: 1 1 240px; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 6px 0; cursor: pointer; background: none; border: 0; color: inherit; text-align: left; font: inherit; }
.aq-quest-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.aq-quest-sub { color: var(--text-mut); font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aq-quest > .aq-chips { flex: 0 1 auto; justify-content: flex-end; }

.aq-quest-page { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 16px; }
.aq-quest-col { flex: 999 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.aq-aside { flex: 0 0 auto; min-width: 0; max-width: 100%; position: sticky; top: 16px; }
.aq-quest-head { display: flex; flex-direction: column; gap: 8px; padding: 14px 16px 10px; }
.aq-quest-page .aq-fold-head.is-inner { margin: 0 16px; border-top: 1px solid var(--border-soft); }
.aq-quest-page .aq-card > .aq-fold-body { padding: 0 16px 14px; }

.aq-stages { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 16px; }
.aq-stage { gap: 8px; padding: 12px 14px; }
.aq-stage-head { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.aq-stage-label { flex: none; color: var(--brand); }
.aq-quest-name { font-weight: 600; }
.aq .aq-stage-title { flex: 1 1 320px; min-width: 0; font-weight: 600; }
.aq-objectives { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.aq-obj { border-radius: var(--r-sm); background: var(--surface-inset); border: 1px solid transparent; }
.aq-obj.is-open { border-color: var(--border-strong); }
.aq-obj.has-problem:not(.is-open) { border-color: var(--warning); }
.aq-obj-line { display: flex; align-items: center; gap: 2px; padding: 0 6px 0 2px; }
.aq-obj-main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 8px; background: none; border: 0; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.aq-obj-main:hover .aq-obj-text, .aq-obj-main:hover .aq-chevron { color: var(--text); }
.aq-obj-n { flex: none; min-width: 22px; color: var(--text-faint); font-family: var(--font-mono); font-size: 11px; }
.aq-obj-icon { flex: none; width: 20px; text-align: center; }
.aq-obj-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-mut); }
.aq-obj-text strong { color: var(--text); font-weight: 600; }
.aq-obj-form { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border-top: 1px solid var(--border-soft); }
.aq-types { display: flex; flex-direction: column; gap: 8px; padding-top: 4px; }
.aq-add { align-self: flex-start; }

.aq-line { border-radius: var(--r-sm); background: var(--surface-inset); border: 1px solid transparent; }
.aq-line.is-open { border-color: var(--border-strong); }
.aq-line-head { display: flex; align-items: center; gap: 4px; padding-right: 6px; }
.aq-line-main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 12px; background: none; border: 0; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.aq-line-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aq-line-body { padding: 10px 12px; border-top: 1px solid var(--border-soft); }
.aq-chain { display: flex; flex-direction: column; gap: 6px; }
.aq-event-add { width: auto; min-width: 220px; }
.aq-legacy { display: flex; flex-direction: column; gap: 4px; padding: 8px; border: 1px dashed var(--border-strong); border-radius: var(--r-sm); }
.aq-legacy-row { display: flex; align-items: center; gap: 6px; }
.aq-legacy-row code { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--text-mut); }

.aq-preview { display: flex; overflow-x: auto; }
.aq-preview-frame { box-sizing: border-box; flex: none; min-width: 360px; display: flex; flex-direction: column; gap: 4px; padding: 6px 8px; border-radius: 2px; background: var(--mc-tooltip-bg, #100010); border: 2px solid var(--mc-tooltip-border-top, #2a0a66); }
.aq-preview-stage { display: flex; flex-direction: column; gap: 4px; padding-top: 8px; }
.aq-stats { display: flex; flex-direction: column; gap: 16px; color: var(--text); }
.aq-stats-pick { display: flex; align-items: center; gap: 10px; }
.aq-stats-pick .select { height: 32px; padding: 5px 10px; font-size: 13px; min-width: 220px; }
.aq-stats-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; }
.aq-stats-empty { padding: 24px 0; text-align: center; color: var(--text-mut); font-size: 13px; }
.aq-section { display: flex; flex-direction: column; gap: 8px; }
.aq-hint { color: var(--text-mut); font-size: 12px; }
`;
function kn(e) {
  Be("msquests", dt);
  const t = _e(), n = Tt(ee).map((i) => ({
    group: i.document,
    project: i.project
  })), a = n.find((i) => i.group.id === e.focus) ?? n[0];
  if (!a) return /* @__PURE__ */ o("p", { className: "aq-stats-empty", children: t("stats.noGroup") });
  const s = (i) => $(i.project, i.group.title.key, e.lang) || i.group.id;
  return /* @__PURE__ */ f("div", { className: "aq-stats", children: [
    /* @__PURE__ */ f("label", { className: "aq-stats-pick", children: [
      /* @__PURE__ */ o("span", { className: "aq-h", children: t("stats.group") }),
      /* @__PURE__ */ o(
        "select",
        {
          className: "select",
          value: a.group.id,
          onChange: (i) => e.onFocus(i.target.value),
          children: n.map((i) => /* @__PURE__ */ o("option", { value: i.group.id, children: s(i) }, i.group.id))
        }
      )
    ] }),
    /* @__PURE__ */ o(xn, { ...e, group: a.group, project: a.project }, a.group.id)
  ] });
}
function xn({
  serverId: e,
  period: t,
  player: n,
  compare: a,
  lang: s,
  group: i,
  project: r
}) {
  const l = _e(), d = `${e}|${i.id}`, u = (m, x) => Promise.all(
    se.map(
      (N) => Ot(e, { event: ct[N], from: m, to: x, player: n, dims: { group: i.id } }, "quest")
    )
  ).then((N) => Object.fromEntries(se.map((P, te) => [P, N[te] ?? []]))), c = ne(
    `${d}|${t.from}|${t.to}|${n ?? ""}`,
    () => u(t.from, t.to)
  ), p = ne(
    `${d}|${t.previous.from}|${t.previous.to}|${n ?? ""}|${a}`,
    () => a ? u(t.previous.from, t.previous.to) : Promise.resolve(void 0)
  ), h = ne(
    `${d}|progress`,
    () => Le(e, pn, { group: i.id }).then((m) => fn(m.rows))
  ), b = ne(
    `${d}|stuck`,
    () => Le(e, mn, { group: i.id }).then((m) => hn(m.rows))
  ), v = (m) => {
    const x = i.quests.find((N) => N.key === m);
    return x && $(r, x.title.key, s) || m;
  }, y = (m, x) => {
    const N = i.quests.find((P) => P.key === m)?.stages.find((P) => P.key === x);
    return N && $(r, N.title.key, s) || x;
  }, g = (m) => new Intl.NumberFormat(s).format(m), q = (m) => new Intl.NumberFormat(s, { style: "percent", maximumFractionDigits: 0 }).format(m), k = (m) => m === null ? "–" : bn(m, l("stats.day"));
  if (c.error) return /* @__PURE__ */ o("p", { className: "aq-stats-empty", children: l("stats.unavailable") });
  const w = yn(i.quests, c.data ?? {}, h.data ?? []), A = gn(i) ? vn(i.quests, h.data ?? []) : [], j = (m) => m === void 0 ? null : l(
    m === "server_offline" ? "stats.offline" : m === "unknown_query" ? "stats.notComputed" : "stats.unavailable"
  ), L = {
    started: void 0,
    completed: !0,
    abandoned: !1,
    expired: !1
  };
  return /* @__PURE__ */ f(D, { children: [
    /* @__PURE__ */ o("div", { className: "aq-stats-cards", children: se.map((m) => {
      const x = Pe(c.data?.[m]), N = qn(x, p.data ? Pe(p.data[m]) : void 0, s), P = N?.startsWith("▲") ?? !1, te = L[m];
      return /* @__PURE__ */ o(
        $t,
        {
          label: l(`stats.${m}`),
          value: c.data ? g(x) : "…",
          sub: l("stats.overPeriod"),
          trend: N === null ? void 0 : {
            label: N,
            tone: te === void 0 ? "default" : P === te ? "positive" : "negative"
          }
        },
        m
      );
    }) }),
    A.length > 0 && /* @__PURE__ */ o(fe, { title: l("stats.funnel"), hint: l("stats.allTime"), children: /* @__PURE__ */ o(
      Lt,
      {
        steps: A.map((m) => ({
          id: `${m.kind}:${m.key}`,
          label: l(m.kind === "started" ? "stats.funnelStarted" : "stats.funnelCompleted", {
            quest: v(m.key)
          }),
          value: m.value
        })),
        formatValue: g,
        formatShare: q
      }
    ) }),
    /* @__PURE__ */ f(fe, { title: l("stats.quests"), hint: l("stats.questsHint"), children: [
      w.length === 0 ? /* @__PURE__ */ o("p", { className: "aq-stats-empty", children: l("stats.noQuestYet") }) : /* @__PURE__ */ o(
        Oe,
        {
          rows: w,
          rowId: (m) => m.key,
          initialSort: "unfinished",
          columns: wn(l, v, g, q, k)
        }
      ),
      h.error && /* @__PURE__ */ o("p", { className: "aq-hint", children: j(h.error) })
    ] }),
    /* @__PURE__ */ o(fe, { title: l("stats.stuck"), hint: l("stats.stuckHint"), children: b.error ? /* @__PURE__ */ o("p", { className: "aq-stats-empty", children: j(b.error) }) : b.data && b.data.length === 0 ? /* @__PURE__ */ o("p", { className: "aq-stats-empty", children: l("stats.nobodyStuck") }) : /* @__PURE__ */ o(
      Oe,
      {
        rows: b.data ?? [],
        rowId: (m) => `${m.quest}/${m.stage}`,
        initialSort: "players",
        columns: [
          { id: "quest", label: l("stats.quest"), value: (m) => v(m.quest) },
          { id: "stage", label: l("stats.stage"), value: (m) => y(m.quest, m.stage) },
          {
            id: "players",
            label: l("stats.waiting"),
            align: "right",
            value: (m) => m.players,
            render: (m) => g(m.players)
          },
          {
            id: "median",
            label: l("stats.medianWait"),
            align: "right",
            value: (m) => m.medianSeconds,
            render: (m) => k(m.medianSeconds)
          },
          {
            id: "longest",
            label: l("stats.longestWait"),
            align: "right",
            value: (m) => m.longestSeconds,
            render: (m) => k(m.longestSeconds)
          }
        ]
      }
    ) })
  ] });
}
function wn(e, t, n, a, s) {
  const i = (r, l) => ({
    id: r,
    label: l,
    align: "right",
    value: (d) => d[r],
    render: (d) => n(d[r])
  });
  return [
    { id: "quest", label: e("stats.quest"), value: (r) => t(r.key) },
    i("started", e("stats.started")),
    i("completed", e("stats.completed")),
    {
      id: "unfinished",
      label: e("stats.unfinished"),
      align: "right",
      // A quest nobody started sorts last: it has nothing to say about where players stop.
      value: (r) => r.unfinished ?? -1,
      render: (r) => r.unfinished === null ? "–" : a(r.unfinished)
    },
    i("abandoned", e("stats.abandoned")),
    i("expired", e("stats.expired")),
    i("inProgress", e("stats.inProgress")),
    {
      id: "median",
      label: e("stats.median"),
      align: "right",
      value: (r) => r.medianSeconds ?? -1,
      render: (r) => s(r.medianSeconds)
    }
  ];
}
function X({ open: e }) {
  return /* @__PURE__ */ o(
    "svg",
    {
      "aria-hidden": "true",
      className: `aq-chevron${e ? " is-open" : ""}`,
      width: "14",
      height: "14",
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: /* @__PURE__ */ o("path", { d: "M6 3l5 5-5 5" })
    }
  );
}
function C({ tone: e, title: t, children: n }) {
  return /* @__PURE__ */ o("span", { className: `aq-chip${e ? ` is-${e}` : ""}`, title: t, children: n });
}
function Nn() {
  return /* @__PURE__ */ f("svg", { "aria-hidden": "true", width: "16", height: "16", viewBox: "0 0 16 16", fill: "currentColor", children: [
    /* @__PURE__ */ o("circle", { cx: "3", cy: "8", r: "1.5" }),
    /* @__PURE__ */ o("circle", { cx: "8", cy: "8", r: "1.5" }),
    /* @__PURE__ */ o("circle", { cx: "13", cy: "8", r: "1.5" })
  ] });
}
function ue({
  label: e,
  onClick: t,
  disabled: n,
  expanded: a,
  children: s
}) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: "aq-icon-btn",
      title: e,
      "aria-label": e,
      "aria-expanded": a,
      onClick: t,
      disabled: n,
      children: s
    }
  );
}
function _n({
  label: e,
  children: t
}) {
  const [n, a] = R(!1), s = et(null);
  return Ne(() => {
    if (!n) return;
    const i = (l) => {
      s.current?.contains(l.target) || a(!1);
    }, r = (l) => {
      l.key === "Escape" && (l.preventDefault(), a(!1));
    };
    return window.addEventListener("mousedown", i), window.addEventListener("keydown", r, !0), () => {
      window.removeEventListener("mousedown", i), window.removeEventListener("keydown", r, !0);
    };
  }, [n]), /* @__PURE__ */ f("div", { className: "aq-menu-anchor", ref: s, children: [
    /* @__PURE__ */ o(ue, { label: e, expanded: n, onClick: () => a(!n), children: /* @__PURE__ */ o(Nn, {}) }),
    n && /* @__PURE__ */ o("div", { className: "aq-menu", role: "menu", children: t(() => a(!1)) })
  ] });
}
function _(e, t, n) {
  n === void 0 || n === "" ? delete e[t] : e[t] = n;
}
function je(e, t, n) {
  if (n < 0 || n >= e.length) return;
  const [a] = e.splice(t, 1);
  e.splice(n, 0, a);
}
function ut(e) {
  const t = /* @__PURE__ */ new Set();
  return e.map((n, a) => {
    const s = t.has(n) ? `${n}#${a}` : n;
    return t.add(n), s;
  });
}
function pt(e) {
  return {
    key: `stage_${e}`,
    title: { key: F() },
    flow: "parallel",
    objectives: [],
    rest: {}
  };
}
const K = { name: "amount", kind: "int", required: !0 }, Se = [
  { type: "block_break", icon: "⛏", params: [{ name: "material", kind: "material" }, K] },
  {
    type: "craft_item",
    icon: "⚒",
    params: [{ name: "item", kind: "item", legacy: "material" }, K]
  },
  {
    type: "harvest_crop",
    icon: "🌾",
    params: [{ name: "crop", kind: "material", required: !0 }, K]
  },
  {
    type: "fishing",
    icon: "🎣",
    params: [{ name: "item", kind: "item", legacy: "fish_type" }, K]
  },
  {
    type: "deliver_item",
    icon: "📦",
    params: [
      { name: "item", kind: "item", legacy: "material" },
      K,
      { name: "itemKey", kind: "text", advanced: !0 },
      { name: "npc", kind: "text", advanced: !0 },
      { name: "line", kind: "line", advanced: !0 },
      { name: "missing_line", kind: "line", advanced: !0 },
      { name: "conversation", kind: "text", advanced: !0 },
      { name: "missing", kind: "text", advanced: !0 }
    ]
  },
  {
    type: "talk_npc",
    icon: "💬",
    params: [
      { name: "npc", kind: "text", required: !0 },
      { name: "line", kind: "line" },
      { name: "conversation", kind: "text", advanced: !0 }
    ]
  },
  { type: "kill_entity", icon: "⚔", params: [{ name: "entity_type", kind: "entity" }, K] },
  { type: "breed_animal", icon: "♥", params: [{ name: "entity_type", kind: "entity" }, K] },
  { type: "travel", icon: "➜", params: [{ name: "distance", kind: "int", required: !0 }] },
  {
    type: "execute_command",
    icon: "/",
    params: [{ name: "command", kind: "text", required: !0 }]
  },
  {
    type: "placeholder",
    icon: "%",
    params: [
      { name: "placeholder", kind: "text", required: !0 },
      { name: "value", kind: "text", required: !0 }
    ]
  }
];
function z(e) {
  return Se.find((t) => t.type === e);
}
function mt(e) {
  const t = {};
  for (const n of z(e)?.params ?? [])
    n.kind === "int" && (t[n.name] = 1);
  return t;
}
function pe(e) {
  return e.amount ?? e.distance;
}
function Ee(e, t) {
  const n = e[t.name];
  if (n && typeof n == "object" && !Array.isArray(n)) return n;
  const a = t.legacy ? e[t.legacy] : void 0;
  return typeof a == "string" && a !== "" ? { material: a } : {};
}
function Cn(e, t, n, a) {
  t.legacy && delete e[t.legacy];
  const s = !n || Object.keys(n).length === 0;
  s ? delete e[t.name] : e[t.name] = n, s || a === void 0 ? delete e.match : e.match = a;
}
function ft(e) {
  const t = e.title;
  if (typeof t == "string" && t.trim() !== "") return t.replace(/<[^>]*>/g, "");
  const n = e.material ?? e.item;
  return typeof n == "string" ? n : "";
}
function Ae(e, t) {
  const n = z(e);
  return n ? n.params.filter((a) => a.kind !== "int" && a.kind !== "line").map((a) => a.kind === "item" ? ft(Ee(t, a)) : t[a.name]).filter((a) => typeof a == "string" && a !== "").join(" = ") : Object.keys(t).map((a) => t[a]).filter((a) => typeof a == "string" && a !== "").join(" = ");
}
function ht(e, t) {
  return (z(e)?.params ?? []).filter((n) => n.required && (t[n.name] === void 0 || t[n.name] === "")).map((n) => n.name);
}
const jn = [
  "ALLAY",
  "ARMADILLO",
  "AXOLOTL",
  "BAT",
  "BEE",
  "BLAZE",
  "BOGGED",
  "BREEZE",
  "CAMEL",
  "CAT",
  "CAVE_SPIDER",
  "CHICKEN",
  "COD",
  "COW",
  "CREAKING",
  "CREEPER",
  "DOLPHIN",
  "DONKEY",
  "DROWNED",
  "ELDER_GUARDIAN",
  "ENDER_DRAGON",
  "ENDERMAN",
  "ENDERMITE",
  "EVOKER",
  "FOX",
  "FROG",
  "GHAST",
  "GLOW_SQUID",
  "GOAT",
  "GUARDIAN",
  "HOGLIN",
  "HORSE",
  "HUSK",
  "ILLUSIONER",
  "IRON_GOLEM",
  "LLAMA",
  "MAGMA_CUBE",
  "MOOSHROOM",
  "MULE",
  "OCELOT",
  "PANDA",
  "PARROT",
  "PHANTOM",
  "PIG",
  "PIGLIN",
  "PIGLIN_BRUTE",
  "PILLAGER",
  "PLAYER",
  "POLAR_BEAR",
  "PUFFERFISH",
  "RABBIT",
  "RAVAGER",
  "SALMON",
  "SHEEP",
  "SHULKER",
  "SILVERFISH",
  "SKELETON",
  "SKELETON_HORSE",
  "SLIME",
  "SNIFFER",
  "SNOW_GOLEM",
  "SPIDER",
  "SQUID",
  "STRAY",
  "STRIDER",
  "TADPOLE",
  "TRADER_LLAMA",
  "TROPICAL_FISH",
  "TURTLE",
  "VEX",
  "VILLAGER",
  "VINDICATOR",
  "WANDERING_TRADER",
  "WARDEN",
  "WITCH",
  "WITHER",
  "WITHER_SKELETON",
  "WOLF",
  "ZOGLIN",
  "ZOMBIE",
  "ZOMBIE_HORSE",
  "ZOMBIE_VILLAGER",
  "ZOMBIFIED_PIGLIN"
], Sn = "#f59e0b";
function re(e, t) {
  return z(t) ? e(`objective.${t}`) : t;
}
function oe(e, t) {
  const n = Ae(t.type, t.params), a = pe(t.params);
  return `${re(e, t.type)}${n ? ` · ${n}` : ""}${a !== void 0 ? ` · 0/${String(a)}` : ""}`;
}
function Q(e) {
  return e.replace(/<[^<>]*>/g, "").trim();
}
function Te(e) {
  const t = e.distribution?.strategy;
  return typeof t == "string" && ["sequential", "ladder"].includes(t.toLowerCase());
}
function En(e, t, n) {
  const a = tt(n), s = Te(e);
  return e.quests.map((i, r) => {
    const l = $(t, i.title.key, n);
    return {
      id: i.uid,
      label: Q(l) || i.key,
      detail: i.tier || void 0,
      caption: An(a, i),
      marker: s ? String(r + 1) : void 0,
      hover: {
        title: l || i.key,
        text: $(t, i.description.key, n) || void 0,
        lines: Tn(a, i, t, n)
      }
    };
  });
}
function An(e, t) {
  const n = t.stages.flatMap((i) => i.objectives), a = n[0];
  if (!a) return;
  const s = n.length - 1;
  return s > 0 ? `${oe(e, a)} +${String(s)}` : oe(e, a);
}
function Tn(e, t, n, a) {
  const s = t.stages.length > 1;
  return t.stages.flatMap(
    (i, r) => i.objectives.map((l) => {
      const d = oe(e, l);
      return s ? `<gray>${Q($(n, i.title.key, a)) || e("stage", { n: r + 1 })} ·</gray> ${d}` : d;
    })
  );
}
function $n(e, t) {
  const n = tt(t), a = typeof e.distribution?.strategy == "string" ? e.distribution.strategy.toLowerCase() : "", s = e.quests.length, i = s === 1 ? n("questCountOne") : n("questCount", { count: s }), r = a === "sequential" || a === "ladder" ? "ordered" : a;
  return ["none", "ordered", "random"].includes(r) ? `${i} · ${n(`strategy.${r}`).toLowerCase()}` : i;
}
function Ln(e, t) {
  const n = pe(t.params), a = Ae(t.type, t.params), s = n !== void 0 ? String(n) : "", i = s && a ? `${s} × ${a}` : s || a;
  return i ? `${re(e, t.type)} · ${i}` : re(e, t.type);
}
function yt(e) {
  return e.stages.flatMap((t) => t.objectives);
}
function On(e) {
  const t = yt(e), n = t.map((a) => a.key);
  return t.some(
    (a) => ht(a.type, a.params).length > 0 || n.indexOf(a.key) !== n.lastIndexOf(a.key)
  );
}
function Rn(e) {
  return Object.values(E(e.rest.actions)).reduce(
    (t, n) => t + (Array.isArray(n) ? n.length : n == null ? 0 : 1),
    0
  );
}
function gt(e) {
  const t = e.completed_when;
  return Array.isArray(t) ? t : t ? [t] : [];
}
function Me(e) {
  const t = e.map((n) => {
    if (typeof n == "string") return n;
    const a = n && typeof n == "object" ? n.expression : void 0;
    return typeof a == "string" ? a : null;
  });
  return t.every((n) => n !== null) ? t.join(" · ") : null;
}
function In(e, t, n) {
  const a = structuredClone(e);
  a.uid = at(), a.savedUid = void 0, a.savedKey = void 0, a.oldKeys = [], a.oldPlaces = [];
  for (const s of a.stages)
    for (const i of s.objectives)
      i.savedKey = void 0, delete i.params.old_key;
  a.key = Z(`${e.key}_copy`, t), a.title = n(e.title), a.description = n(e.description);
  for (const [s, i] of a.stages.entries()) i.title = n(e.stages[s].title);
  return a;
}
const Ke = ["player", "global"], ge = /* @__PURE__ */ new Set();
function Dn(e, t, n) {
  if (n && n.length > 0)
    return t && !n.includes(t) ? [...n, t] : [...n];
  const a = e?.documents?.[ee];
  for (const s of Array.isArray(a) ? a : []) {
    const i = s.actorType;
    typeof i == "string" && i && ge.add(i);
  }
  return t && ge.add(t), [...Ke, ...[...ge].filter((s) => !Ke.includes(s)).sort()];
}
function vt(e, t) {
  if (typeof e == "string") return e === "" ? {} : { [t]: e };
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const n = {};
  for (const [a, s] of Object.entries(e))
    typeof s == "string" && s !== "" && (n[a] = s);
  return n;
}
function Pn(e, t, n, a) {
  const s = vt(e, t);
  return a === "" ? delete s[n] : s[n] = a, Object.keys(s).length > 0 ? s : void 0;
}
const bt = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  fr: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"]
}, Mn = /^\d+$/;
function ve(e, t, n) {
  const a = String(n).padStart(2, "0");
  return e === "fr" ? n === 0 ? `${t} h` : `${t} h ${a}` : `${String(t).padStart(2, "0")}:${a}`;
}
function O(e, t, n) {
  return Mn.test(e) && Number(e) >= t && Number(e) <= n;
}
function be(e) {
  return e.trim().split(/\s+/).length === 5;
}
function Kn(e, t) {
  const n = t === "fr", a = e.trim().split(/\s+/);
  if (a.length !== 5) return null;
  const [s, i, r, l, d] = a;
  if (l !== "*") return null;
  const u = /^\*\/(\d+)$/;
  if (r === "*" && d === "*") {
    if (O(s, 0, 59) && O(i, 0, 23))
      return n ? `tous les jours à ${ve(t, +i, +s)}` : `every day at ${ve(t, +i, +s)}`;
    const p = u.exec(i);
    if (O(s, 0, 59) && p)
      return n ? `toutes les ${p[1]} h, à la minute ${s}` : `every ${p[1]} hours, at minute ${s}`;
    if (O(s, 0, 59) && i === "*")
      return n ? `toutes les heures, à la minute ${s}` : `every hour, at minute ${s}`;
    const h = u.exec(s);
    return h && i === "*" ? n ? `toutes les ${h[1]} minutes` : `every ${h[1]} minutes` : null;
  }
  if (!O(s, 0, 59) || !O(i, 0, 23)) return null;
  const c = ve(t, +i, +s);
  if (r === "*" && O(d, 0, 7)) {
    const p = bt[n ? "fr" : "en"][Number(d) % 7];
    return n ? `chaque ${p} à ${c}` : `every ${p} at ${c}`;
  }
  return d === "*" && O(r, 1, 31) ? n ? `le ${r === "1" ? "1er" : r} de chaque mois à ${c}` : `on day ${r} of each month at ${c}` : null;
}
function B(e, t, n) {
  const a = /* @__PURE__ */ new Set();
  for (const s of e.split(",")) {
    const i = /^(\*|(\d+)(?:-(\d+))?)(?:\/(\d+))?$/.exec(s);
    if (!i) return null;
    const r = i[4] ? Number(i[4]) : 1, l = i[1] === "*" ? t : Number(i[2]), d = i[1] === "*" ? n : i[3] ? Number(i[3]) : i[4] ? n : l;
    if (r < 1 || l < t || d > n || l > d) return null;
    for (let u = l; u <= d; u += r) a.add(u);
  }
  return a;
}
function Hn(e, t) {
  const n = e.trim().split(/\s+/);
  if (n.length !== 5) return null;
  const a = B(n[0], 0, 59), s = B(n[1], 0, 23), i = B(n[2], 1, 31), r = B(n[3], 1, 12), l = B(n[4], 0, 7);
  if (!a || !s || !i || !r || !l) return null;
  l.has(7) && l.add(0);
  const d = n[2] === "*", u = n[4] === "*", c = (b) => d && u ? !0 : d ? l.has(b.getDay()) : u ? i.has(b.getDate()) : i.has(b.getDate()) || l.has(b.getDay()), p = new Date(t.getTime());
  p.setSeconds(0, 0), p.setMinutes(p.getMinutes() + 1);
  const h = t.getTime() + 366 * 24 * 3600 * 1e3;
  for (; p.getTime() <= h; ) {
    if (!r.has(p.getMonth() + 1) || !c(p)) {
      p.setDate(p.getDate() + 1), p.setHours(0, 0, 0, 0);
      continue;
    }
    if (!s.has(p.getHours())) {
      p.setHours(p.getHours() + 1, 0, 0, 0);
      continue;
    }
    if (a.has(p.getMinutes())) return p;
    p.setMinutes(p.getMinutes() + 1);
  }
  return null;
}
function Fn(e) {
  const t = e.trim().split(/\s+/);
  if (e.trim() === "") return { kind: "never" };
  if (t.length !== 5) return { kind: "custom" };
  const [n, a, s, i, r] = t;
  if (i !== "*" || !O(n, 0, 59) || !O(a, 0, 23)) return { kind: "custom" };
  const l = `${a.padStart(2, "0")}:${n.padStart(2, "0")}`;
  return s === "*" && r === "*" ? { kind: "daily", time: l } : s === "*" && O(r, 0, 7) ? { kind: "weekly", time: l, day: Number(r) % 7 } : r === "*" && O(s, 1, 31) ? { kind: "monthly", time: l, day: Number(s) } : { kind: "custom" };
}
function Qn(e) {
  if (e.kind === "never") return "";
  if (e.kind === "custom") return null;
  const t = /^(\d{1,2}):(\d{2})$/.exec(e.time), n = t ? Math.min(23, Number(t[1])) : 4, a = t ? Math.min(59, Number(t[2])) : 0;
  return e.kind === "daily" ? `${a} ${n} * * *` : e.kind === "weekly" ? `${a} ${n} * * ${e.day}` : `${a} ${n} ${Math.min(31, Math.max(1, e.day))} * *`;
}
function Un(e) {
  return bt[e === "fr" ? "fr" : "en"];
}
function Gn(e) {
  const t = qt(e);
  return t !== "" && t !== "none";
}
function qt(e) {
  return typeof e.strategy == "string" ? e.strategy.toLowerCase() : "";
}
function kt(e, t) {
  return t === "player" || t === "global" || t === "guild" ? e(`actor.${t}`) : t;
}
const Wn = "quests:actor_types";
function le(e) {
  const t = qt(e);
  return t === "sequential" || t === "ladder" ? "ordered" : t === "none" || t === "random" ? t : "";
}
function zn({ ctx: e, group: t }) {
  const { t: n } = e, a = Ve(), s = typeof t.reset.cron == "string" ? t.reset.cron : "", i = le(t.distribution), r = Object.keys(E(t.rest.actions)).length, l = s ? Kn(s, a) ?? s : n("noReset");
  return /* @__PURE__ */ f("span", { className: "aq-chips", children: [
    /* @__PURE__ */ o(C, { children: kt(n, t.actorType) }),
    i && /* @__PURE__ */ o(C, { children: n(`strategy.${i}`) }),
    /* @__PURE__ */ o(C, { children: l.charAt(0).toUpperCase() + l.slice(1) }),
    t.tiers.length > 0 && /* @__PURE__ */ o(C, { children: n("tierCount", { count: t.tiers.length }) }),
    r > 0 && /* @__PURE__ */ o(C, { children: n("eventCount", { count: r }) })
  ] });
}
function $e({
  t: e,
  label: t,
  sure: n,
  onRemove: a
}) {
  const [s, i] = R(!1);
  return s ? /* @__PURE__ */ f("span", { className: "aq-confirm", children: [
    /* @__PURE__ */ o(G, { size: "sm", variant: "ghost", onClick: () => i(!1), children: e("cancel") }),
    /* @__PURE__ */ o("button", { type: "button", className: "aq-danger", onClick: a, children: e("remove") })
  ] }) : /* @__PURE__ */ o(ue, { label: t, onClick: () => n ? a() : i(!0), children: "×" });
}
function Bn({
  ctx: e,
  value: t,
  onChange: n
}) {
  const { chain: a, legacy: s } = ln(t);
  return /* @__PURE__ */ f("div", { className: "aq-chain", children: [
    /* @__PURE__ */ o(
      Rt,
      {
        projectId: e.projectId,
        value: a,
        onChange: (i) => n(De(i, s))
      }
    ),
    s.length > 0 && /* @__PURE__ */ o("div", { className: "aq-legacy", title: e.t("legacySteps"), children: s.map((i, r) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: a step has no identity
      /* @__PURE__ */ f("div", { className: "aq-legacy-row", children: [
        /* @__PURE__ */ o("code", { children: cn(i) }),
        /* @__PURE__ */ o(
          ue,
          {
            label: e.t("remove"),
            onClick: () => n(De(a, s.filter((l, d) => d !== r))),
            children: "×"
          }
        )
      ] }, r)
    )) })
  ] });
}
function xt({
  ctx: e,
  title: t,
  hooks: n,
  label: a,
  value: s,
  onChange: i
}) {
  const { t: r } = e, l = E(s), [d, u] = R([]), [c, p] = R(null), h = n.filter((v) => l[v] != null || d.includes(v)), b = n.filter((v) => !h.includes(v));
  return /* @__PURE__ */ f(D, { children: [
    /* @__PURE__ */ f("div", { className: "aq-block-head", children: [
      /* @__PURE__ */ o("span", { className: "aq-eyebrow", children: t }),
      b.length > 0 && /* @__PURE__ */ f(
        "select",
        {
          className: "select aq-event-add",
          "aria-label": r("addEvent"),
          value: "",
          onChange: (v) => {
            const y = b.find((g) => g === v.target.value);
            y && (u((g) => [...g, y]), p(y));
          },
          children: [
            /* @__PURE__ */ f("option", { value: "", children: [
              "+ ",
              r("addEvent")
            ] }),
            b.map((v) => /* @__PURE__ */ o("option", { value: v, children: a(v) }, v))
          ]
        }
      )
    ] }),
    h.map((v) => {
      const y = c === v, g = Array.isArray(l[v]) ? l[v].length : l[v] ? 1 : 0;
      return /* @__PURE__ */ f("div", { className: `aq-line${y ? " is-open" : ""}`, children: [
        /* @__PURE__ */ f("div", { className: "aq-line-head", children: [
          /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              className: "aq-line-main",
              "aria-expanded": y,
              onClick: () => p(y ? null : v),
              children: [
                /* @__PURE__ */ o(X, { open: y }),
                /* @__PURE__ */ o("span", { className: "aq-line-text", children: a(v) }),
                g > 0 && /* @__PURE__ */ o(C, { children: g === 1 ? r("actionCountOne") : r("actionCount", { count: g }) })
              ]
            }
          ),
          /* @__PURE__ */ o(
            $e,
            {
              t: r,
              label: r("removeEvent"),
              sure: g === 0,
              onRemove: () => {
                u((q) => q.filter((k) => k !== v)), i(v, void 0);
              }
            }
          )
        ] }),
        y && /* @__PURE__ */ o("div", { className: "aq-line-body", children: /* @__PURE__ */ o(Bn, { ctx: e, value: l[v], onChange: (q) => i(v, q) }) })
      ] }, v);
    })
  ] });
}
function me({
  label: e,
  value: t,
  options: n,
  onChange: a
}) {
  return /* @__PURE__ */ o("div", { className: "aq-seg", role: "radiogroup", "aria-label": e, children: n.map((s) => /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": t === s.value,
      className: `aq-opt${t === s.value ? " is-on" : ""}`,
      onClick: () => a(s.value),
      children: s.label
    },
    s.value
  )) });
}
function W({
  ctx: e,
  label: t,
  node: n,
  multiline: a,
  rows: s,
  bare: i,
  placeholder: r
}) {
  const l = Ye(e.project);
  return /* @__PURE__ */ o(
    Je,
    {
      className: "aq-field",
      label: t,
      langs: l,
      activeLang: e.lang,
      defaultLang: l[0] ?? e.lang,
      values: Xe(e.project, n.key),
      onChange: (d, u) => e.edit(() => {
      }, [{ key: n.key, lang: d, value: u }]),
      inline: i,
      renderEditor: (d) => /* @__PURE__ */ o(
        Ze,
        {
          value: d.value,
          onChange: d.onChange,
          placeholder: d.fallback ?? r,
          multiline: a,
          rows: a ? s : void 0,
          "aria-label": d.label
        }
      )
    }
  );
}
function T({
  label: e,
  children: t,
  hint: n,
  title: a
}) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the control is the child
    /* @__PURE__ */ f("label", { className: "aq-field", title: a, children: [
      /* @__PURE__ */ o("span", { className: "field-label", children: e }),
      t,
      n
    ] })
  );
}
function Vn(e) {
  return typeof e == "number" ? String(e) : typeof e == "string" ? e : "";
}
function H({
  label: e,
  value: t,
  onChange: n,
  placeholder: a
}) {
  return /* @__PURE__ */ o(T, { label: e, children: /* @__PURE__ */ o(
    "input",
    {
      className: "input",
      type: "number",
      min: 0,
      step: 1,
      value: Vn(t),
      placeholder: a,
      onChange: (s) => {
        const i = s.target.value.trim();
        n(i === "" ? void 0 : Math.max(0, Math.trunc(Number(i))));
      }
    }
  ) });
}
const Yn = ["actor_load", "period_reset", "quest_complete"];
function Jn({ ctx: { t: e, edit: t }, group: n }) {
  const a = le(n.distribution), s = a === "ordered", i = Array.isArray(n.distribution.triggers) ? n.distribution.triggers : [];
  return /* @__PURE__ */ f("div", { className: "aq-block", children: [
    /* @__PURE__ */ o("span", { className: "aq-eyebrow", children: e("distribution") }),
    /* @__PURE__ */ f("div", { className: "aq-field", children: [
      /* @__PURE__ */ o("span", { className: "field-label", children: e("strategy") }),
      /* @__PURE__ */ o(
        me,
        {
          label: e("strategy"),
          value: a,
          options: ["none", "ordered", "random"].map((r) => ({
            value: r,
            label: e(`strategy.${r}`)
          })),
          onChange: (r) => t((l) => {
            r === "ordered" && le(l.distribution) === "ordered" || (l.distribution.strategy = r === "ordered" ? "sequential" : r);
          })
        }
      )
    ] }),
    !s && /* @__PURE__ */ f(D, { children: [
      /* @__PURE__ */ f("div", { className: "aq-row", children: [
        /* @__PURE__ */ o(
          H,
          {
            label: e("amount"),
            value: n.distribution.amount,
            onChange: (r) => t((l) => _(l.distribution, "amount", r))
          }
        ),
        /* @__PURE__ */ o(
          H,
          {
            label: e("maxActive"),
            value: n.limits.max_active,
            onChange: (r) => t((l) => _(l.limits, "max_active", r))
          }
        )
      ] }),
      /* @__PURE__ */ f("div", { className: "aq-field", children: [
        /* @__PURE__ */ o("span", { className: "field-label", children: e("triggers") }),
        Yn.map((r) => /* @__PURE__ */ f("label", { className: "aq-check", children: [
          /* @__PURE__ */ o(
            "input",
            {
              type: "checkbox",
              checked: i.includes(r),
              onChange: (l) => t((d) => {
                const u = Array.isArray(d.distribution.triggers) ? d.distribution.triggers : [], c = l.target.checked ? [...u, r] : u.filter((p) => p !== r);
                _(d.distribution, "triggers", c.length ? c : void 0);
              })
            }
          ),
          e(`trigger.${r}`)
        ] }, r))
      ] })
    ] }),
    /* @__PURE__ */ o(
      H,
      {
        label: e("questsPerPeriod"),
        placeholder: e("noLimit"),
        value: n.limits.max_per_period,
        onChange: (r) => t((l) => _(l.limits, "max_per_period", r))
      }
    ),
    !s && /* @__PURE__ */ f("div", { className: "aq-row", children: [
      /* @__PURE__ */ f("label", { className: "aq-check", children: [
        /* @__PURE__ */ o(
          "input",
          {
            type: "checkbox",
            checked: n.rotation.enabled === !0,
            onChange: (r) => t((l) => _(l.rotation, "enabled", r.target.checked ? !0 : void 0))
          }
        ),
        e("rotationEnabled")
      ] }),
      n.rotation.enabled === !0 ? /* @__PURE__ */ o(
        H,
        {
          label: e("rotationsPerPeriod"),
          placeholder: e("noLimit"),
          value: n.rotation.max_per_period,
          onChange: (r) => t((l) => _(l.rotation, "max_per_period", r))
        }
      ) : null
    ] })
  ] });
}
const Zn = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "";
  }
})();
function Xn(e, t) {
  const n = Hn(e, /* @__PURE__ */ new Date());
  if (!n) return null;
  try {
    return new Intl.DateTimeFormat(t, {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    }).format(n);
  } catch {
    return n.toLocaleString();
  }
}
function ea({ ctx: e, group: t }) {
  const { t: n, edit: a } = e, s = Ve(), i = typeof t.reset.cron == "string" ? t.reset.cron : "", r = Fn(i), [l, d] = R(!1), u = l && i !== "" ? { kind: "custom" } : r, c = typeof t.reset.timezone == "string" ? t.reset.timezone : "", p = i && be(i) ? Xn(i, s) : null, h = (y) => {
    const g = Qn(y);
    g !== null && a((q) => _(q.reset, "cron", g));
  }, b = "time" in u ? u.time : "04:00", v = (y) => {
    d(y === "custom"), y === "never" ? h({ kind: y }) : y === "daily" ? h({ kind: y, time: b }) : y === "weekly" ? h({ kind: y, time: b, day: 1 }) : y === "monthly" ? h({ kind: y, time: b, day: 1 }) : i === "" && a((g) => _(g.reset, "cron", "0 4 * * *"));
  };
  return /* @__PURE__ */ f(D, { children: [
    /* @__PURE__ */ o(
      me,
      {
        label: n("reset"),
        value: u.kind,
        options: ["never", "daily", "weekly", "monthly", "custom"].map((y) => ({
          value: y,
          label: n(`reset.${y}`)
        })),
        onChange: v
      }
    ),
    u.kind !== "never" && /* @__PURE__ */ f("div", { className: "aq-row aq-reset", children: [
      u.kind === "weekly" && /* @__PURE__ */ o(T, { label: n("resetDay"), children: /* @__PURE__ */ o(
        "select",
        {
          className: "select",
          value: u.day,
          onChange: (y) => h({ ...u, day: Number(y.target.value) }),
          children: [1, 2, 3, 4, 5, 6, 0].map((y) => /* @__PURE__ */ o("option", { value: y, children: Un(s)[y] }, y))
        }
      ) }),
      u.kind === "monthly" && /* @__PURE__ */ o(
        H,
        {
          label: n("resetDayOfMonth"),
          value: u.day,
          onChange: (y) => h({ ...u, day: y ?? 1 })
        }
      ),
      u.kind === "custom" ? /* @__PURE__ */ o(
        T,
        {
          label: n("cron"),
          hint: be(i) ? void 0 : /* @__PURE__ */ o("span", { className: "aq-err", children: n("cronInvalid") }),
          children: /* @__PURE__ */ o(
            "input",
            {
              className: "input aq-mono",
              value: i,
              placeholder: "0 4 * * *",
              onChange: (y) => a((g) => _(g.reset, "cron", y.target.value))
            }
          )
        }
      ) : /* @__PURE__ */ o(T, { label: n("resetTime"), children: /* @__PURE__ */ o(
        "input",
        {
          className: "input",
          type: "time",
          value: u.time,
          onChange: (y) => y.target.value && h({ ...u, time: y.target.value })
        }
      ) })
    ] }),
    i && be(i) && (c || p) && /* @__PURE__ */ o("span", { className: "aq-ok", children: c && c !== Zn ? c : p ? n("nextRun", { when: p }) : "" })
  ] });
}
function ta({ ctx: e, group: t }) {
  const { t: n, edit: a } = e, s = le(t.distribution) === "ordered", i = t.distribution.tiers ?? {};
  return /* @__PURE__ */ f("div", { className: "aq-block", children: [
    /* @__PURE__ */ f("div", { className: "aq-block-head", children: [
      /* @__PURE__ */ o("span", { className: "aq-eyebrow", children: n("tiers") }),
      /* @__PURE__ */ f(
        G,
        {
          size: "sm",
          variant: "ghost",
          onClick: () => a((r) => {
            r.tiers.push({
              key: Z(
                "tier",
                r.tiers.map((l) => l.key)
              ),
              title: { key: F() },
              rest: {}
            });
          }),
          children: [
            "+ ",
            n("addTier")
          ]
        }
      )
    ] }),
    t.tiers.map((r, l) => /* @__PURE__ */ f("div", { className: "aq-tier", children: [
      /* @__PURE__ */ o(W, { ctx: e, label: n("title"), node: r.title }),
      /* @__PURE__ */ o(T, { label: n("tierKey"), children: /* @__PURE__ */ o(
        "input",
        {
          className: "input aq-mono",
          defaultValue: r.key,
          onBlur: (d) => {
            const u = de(d.target.value);
            u !== r.key && a((c) => {
              const p = Z(
                u,
                c.tiers.map((b) => b.key)
              );
              c.tiers[l].key = p;
              for (const b of c.quests) b.tier === r.key && (b.tier = p);
              const h = c.distribution.tiers;
              h && r.key in h && (h[p] = h[r.key], delete h[r.key]);
            });
          }
        }
      ) }),
      !s && /* @__PURE__ */ o(
        H,
        {
          label: n("perTier"),
          value: i[r.key],
          onChange: (d) => a((u) => {
            const c = { ...u.distribution.tiers ?? {} };
            _(c, r.key, d), _(u.distribution, "tiers", Object.keys(c).length ? c : void 0);
          })
        }
      ),
      /* @__PURE__ */ o(
        $e,
        {
          t: n,
          label: n("remove"),
          sure: !t.quests.some((d) => d.tier === r.key),
          onRemove: () => a((d) => {
            d.tiers.splice(l, 1);
          })
        }
      )
    ] }, r.key)),
    t.tiers.length === 0 && /* @__PURE__ */ o("span", { className: "aq-mut", children: n("noTier") })
  ] });
}
function na({ ctx: e, group: t }) {
  const { t: n, edit: a, project: s } = e, i = It(Wn)?.map((d) => d.value), r = Dn(s, t.actorType, i), l = !!i?.length && !!t.actorType && !i.includes(t.actorType);
  return /* @__PURE__ */ f("div", { className: "aq-settings", children: [
    /* @__PURE__ */ f("div", { className: "aq-block", children: [
      /* @__PURE__ */ o("span", { className: "aq-eyebrow", children: n("identity") }),
      /* @__PURE__ */ o(W, { ctx: e, label: n("title"), node: t.title }),
      /* @__PURE__ */ o(W, { ctx: e, label: n("description"), node: t.description, multiline: !0 }),
      /* @__PURE__ */ f("div", { className: "aq-field", children: [
        /* @__PURE__ */ o("span", { className: "field-label", children: n("actorType") }),
        /* @__PURE__ */ o(
          me,
          {
            label: n("actorType"),
            value: t.actorType,
            options: r.map((d) => ({ value: d, label: kt(n, d) })),
            onChange: (d) => a((u) => {
              u.actorType = d;
            })
          }
        ),
        l && /* @__PURE__ */ o("span", { className: "aq-warn", children: n("actorUnknown", { type: t.actorType }) })
      ] })
    ] }),
    /* @__PURE__ */ o(Jn, { ctx: e, group: t }),
    /* @__PURE__ */ f("div", { className: "aq-block", children: [
      /* @__PURE__ */ o("span", { className: "aq-eyebrow", children: n("reset") }),
      /* @__PURE__ */ o(ea, { ctx: e, group: t })
    ] }),
    /* @__PURE__ */ o(ta, { ctx: e, group: t }),
    /* @__PURE__ */ o("div", { className: "aq-block is-wide", children: /* @__PURE__ */ o(
      xt,
      {
        ctx: e,
        title: n("hooks"),
        hooks: dn,
        label: (d) => n(`hook.${d}`),
        value: t.rest.actions,
        onChange: (d, u) => a((c) => {
          const p = { ...E(c.rest.actions) };
          _(p, d, u), _(c.rest, "actions", Object.keys(p).length ? p : void 0);
        })
      },
      t.id
    ) })
  ] });
}
function aa({
  ctx: e,
  group: t,
  onOpen: n
}) {
  const { t: a, edit: s, project: i, lang: r } = e, [l, d] = R(t.quests.length === 0), [u, c] = R(null), p = Te(t), h = Object.keys(t.rest).filter((y) => y !== "actions"), b = () => {
    const y = F(), g = at();
    s(
      (q) => {
        q.quests.push({
          key: Z(
            "quest",
            q.quests.map((k) => k.key)
          ),
          uid: g,
          oldKeys: [],
          oldPlaces: [],
          tier: "",
          title: { key: y },
          description: { key: F() },
          duration: "",
          stages: [pt(1)],
          rest: {}
        });
      },
      [{ key: y, lang: r, value: a("newQuestTitle") }]
    ), n(g);
  }, v = (y) => {
    const g = [], q = (k) => {
      const w = F();
      for (const [A, j] of Object.entries(Xe(i, k.key)))
        j !== "" && g.push({ key: w, lang: A, value: j });
      return { key: w };
    };
    s((k) => {
      k.quests.splice(
        y + 1,
        0,
        In(
          k.quests[y],
          k.quests.map((w) => w.key),
          q
        )
      );
    }, g);
  };
  return /* @__PURE__ */ f(D, { children: [
    /* @__PURE__ */ f("section", { className: "aq-card", children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: "aq-fold-head",
          "aria-expanded": l,
          onClick: () => d(!l),
          children: [
            /* @__PURE__ */ o(X, { open: l }),
            /* @__PURE__ */ o("span", { className: "aq-h", children: a("groupSettings") }),
            !l && /* @__PURE__ */ o(zn, { ctx: e, group: t })
          ]
        }
      ),
      l && /* @__PURE__ */ o(na, { ctx: e, group: t })
    ] }),
    /* @__PURE__ */ f("section", { className: "aq-card", children: [
      /* @__PURE__ */ f("div", { className: "aq-card-head", children: [
        /* @__PURE__ */ o("span", { className: "aq-h", children: a("quests") }),
        /* @__PURE__ */ o("span", { className: "aq-count", children: t.quests.length }),
        /* @__PURE__ */ o("span", { className: "aq-grow" }),
        /* @__PURE__ */ f(G, { size: "sm", variant: "primary", onClick: b, children: [
          "+ ",
          a("addQuest")
        ] })
      ] }),
      t.quests.length === 0 && /* @__PURE__ */ o("div", { className: "aq-empty", children: a("noQuests") }),
      /* @__PURE__ */ o(
        we,
        {
          ids: t.quests.map((y) => y.uid),
          onMove: (y, g) => s((q) => je(q.quests, y, g)),
          className: "aq-quests",
          itemClassName: "aq-quest",
          children: (y, g) => {
            const q = t.quests[y], k = Q($(i, q.title.key, r)) || q.key, w = yt(q), A = gt(q.rest), j = t.tiers.find((m) => m.key === q.tier), L = Rn(q);
            return /* @__PURE__ */ f(D, { children: [
              g,
              p && /* @__PURE__ */ o("span", { className: "aq-n", children: y + 1 }),
              /* @__PURE__ */ f("button", { type: "button", className: "aq-quest-main", onClick: () => n(q.uid), children: [
                /* @__PURE__ */ o("span", { className: "aq-quest-title", children: k }),
                /* @__PURE__ */ o("span", { className: "aq-quest-sub", children: w.length === 0 ? a("noObjectivesShort") : w.map((m) => Ln(a, m)).join("  ·  ") })
              ] }),
              u === q.uid ? /* @__PURE__ */ f("span", { className: "aq-confirm", children: [
                /* @__PURE__ */ o("span", { children: a("removeConfirm", { name: k }) }),
                /* @__PURE__ */ o(G, { size: "sm", variant: "ghost", onClick: () => c(null), children: a("cancel") }),
                /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: "aq-danger",
                    onClick: () => {
                      c(null), s((m) => {
                        m.quests.splice(y, 1);
                      });
                    },
                    children: a("remove")
                  }
                )
              ] }) : /* @__PURE__ */ f(D, { children: [
                /* @__PURE__ */ f("span", { className: "aq-chips", children: [
                  On(q) && /* @__PURE__ */ o(C, { tone: "warn", children: a("toComplete") }),
                  p && A.length > 0 && /* @__PURE__ */ f(C, { title: a("completedWhenHint"), children: [
                    a("completedWhen"),
                    " ",
                    Me(A) !== null ? /* @__PURE__ */ o("span", { className: "aq-mono", children: Me(A) }) : a("conditionCount", { count: A.length })
                  ] }),
                  q.tier && /* @__PURE__ */ o(C, { children: j && Q($(i, j.title.key, r)) || q.tier }),
                  q.duration && /* @__PURE__ */ o(C, { children: q.duration }),
                  L > 0 && /* @__PURE__ */ o(C, { children: L === 1 ? a("actionCountOne") : a("actionCount", { count: L }) })
                ] }),
                /* @__PURE__ */ o(_n, { label: a("moreActions"), children: (m) => /* @__PURE__ */ f(D, { children: [
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      onClick: () => {
                        m(), v(y);
                      },
                      children: a("duplicate")
                    }
                  ),
                  /* @__PURE__ */ f(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      className: "is-danger",
                      onClick: () => {
                        m(), c(q.uid);
                      },
                      children: [
                        a("remove"),
                        "…"
                      ]
                    }
                  )
                ] }) })
              ] })
            ] });
          }
        }
      ),
      h.length > 0 && /* @__PURE__ */ o("div", { className: "aq-empty", children: a("kept", { fields: h.join(", ") }) })
    ] })
  ] });
}
const sa = 170, He = { color: "#aaaaaa", italic: !1 }, Fe = { color: "#ffffff", italic: !1 };
function ia({ ctx: e, quest: t }) {
  const { t: n, project: a, lang: s } = e, i = (u) => u.split(`
`).flatMap((c) => c === "" ? [""] : Dt(c, sa)), r = $(a, t.title.key, s) || t.key, l = $(a, t.description.key, s), d = t.stages.length > 1;
  return /* @__PURE__ */ o("div", { className: "aq-preview", children: /* @__PURE__ */ f("div", { className: "aq-preview-frame", children: [
    /* @__PURE__ */ o(ae, { source: i(r).join(`
`), defaults: Fe, scale: 2 }),
    l && /* @__PURE__ */ o(ae, { source: i(l).join(`
`), defaults: He, scale: 2 }),
    t.stages.map((u, c) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: stages are listed in order
      /* @__PURE__ */ f("div", { className: "aq-preview-stage", children: [
        d && /* @__PURE__ */ o(
          ae,
          {
            source: i($(a, u.title.key, s) || n("stage", { n: c + 1 })).join(`
`),
            defaults: Fe,
            scale: 2
          }
        ),
        u.objectives.length > 0 && /* @__PURE__ */ o(
          ae,
          {
            source: u.objectives.flatMap((p) => i(`• ${oe(n, p)}`)).join(`
`),
            defaults: He,
            scale: 2
          }
        )
      ] }, c)
    ))
  ] }) });
}
function wt({
  ctx: e,
  label: t,
  value: n,
  onChange: a
}) {
  const s = Ye(e.project), i = s[0] ?? e.lang;
  return /* @__PURE__ */ o("span", { title: e.t("lineHint"), className: "aq-grow", children: /* @__PURE__ */ o(
    Je,
    {
      className: "aq-field",
      label: t,
      langs: s,
      activeLang: e.lang,
      defaultLang: i,
      values: vt(n, i),
      onChange: (r, l) => a(Pn(n, i, r, l)),
      renderEditor: (r) => /* @__PURE__ */ o(
        Ze,
        {
          value: r.value,
          onChange: r.onChange,
          placeholder: r.fallback,
          "aria-label": r.label
        }
      )
    }
  ) });
}
function Nt(e) {
  return e.rest.giver && typeof e.rest.giver == "object" ? e.rest.giver : {};
}
function _t(e) {
  const t = Nt(e);
  return typeof t.npc == "string" ? t.npc : "";
}
function ra({
  ctx: e,
  group: t,
  quest: n,
  editQuest: a
}) {
  const { t: s } = e, i = Nt(n), r = (u, c) => a((p) => {
    const h = { ...i };
    _(h, u, c.trim()), typeof h.npc == "string" && h.npc !== "" ? p.rest.giver = h : delete p.rest.giver;
  }), l = _t(n), d = Gn(t.distribution);
  return /* @__PURE__ */ f(D, { children: [
    /* @__PURE__ */ f("div", { className: "aq-row aq-top aq-wrap", children: [
      /* @__PURE__ */ o(T, { label: s("giverNpc"), children: /* @__PURE__ */ o(
        "input",
        {
          className: "input aq-mono",
          value: l,
          onChange: (u) => r("npc", u.target.value)
        }
      ) }),
      l && /* @__PURE__ */ o(T, { label: s("giverConversation"), children: /* @__PURE__ */ o(
        "input",
        {
          className: "input aq-mono",
          value: typeof i.conversation == "string" ? i.conversation : "",
          onChange: (u) => r("conversation", u.target.value)
        }
      ) })
    ] }),
    l && /* @__PURE__ */ o(
      wt,
      {
        ctx: e,
        label: s("giverLine"),
        value: i.line,
        onChange: (u) => a((c) => {
          const p = { ...i };
          _(p, "line", u), c.rest.giver = p;
        })
      }
    ),
    l && d && /* @__PURE__ */ o("span", { className: "aq-warn", children: s("giverDistributed") })
  ] });
}
function oa({
  ctx: { t: e },
  group: t,
  quest: n,
  keyTaken: a,
  editQuest: s
}) {
  const i = et(n.key), r = a ? null : Xt(n), l = lt(n, new Set(t.quests.map((d) => d.key)));
  return /* @__PURE__ */ o(
    T,
    {
      label: e("key"),
      hint: a ? /* @__PURE__ */ o("span", { className: "aq-err", children: e("keyTaken") }) : r ? /* @__PURE__ */ f("span", { className: "aq-keychange", role: "group", "aria-label": e("keyChangeAsk"), children: [
        /* @__PURE__ */ f("span", { className: "aq-warn", children: [
          e("keyChanged", { from: r, to: n.key }),
          " ",
          e("keyChangeAsk")
        ] }),
        /* @__PURE__ */ f("span", { className: "aq-row aq-wrap", children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: "btn btn-sm",
              title: e("keyChangeKeepHint", { from: r }),
              onClick: () => s((d) => ye(d, "keep")),
              children: e("keyChangeKeep")
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: "btn btn-sm",
              title: e("keyChangeResetHint", { from: r }),
              onClick: () => s((d) => ye(d, "reset")),
              children: e("keyChangeReset")
            }
          )
        ] }),
        /* @__PURE__ */ o("span", { children: e("keyChangeUnanswered") })
      ] }) : l.length > 0 ? /* @__PURE__ */ f("span", { children: [
        e("formerKeys", { keys: l.join(", ") }),
        " ",
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: "aq-forget",
            title: e("keyChangeResetHint", { from: l.join(", ") }),
            onClick: () => s((d) => ye(d, "reset")),
            children: e("forgetFormerKeys")
          }
        )
      ] }) : void 0,
      children: /* @__PURE__ */ o(
        "input",
        {
          className: "input aq-mono",
          value: n.key,
          onFocus: () => {
            i.current = n.key;
          },
          onChange: (d) => s((u) => {
            u.key = st(d.target.value);
          }),
          onBlur: () => {
            const d = de(n.key), u = i.current;
            (d !== n.key || u !== d) && s((c) => {
              c.key = d, u !== c.savedKey && ot(c, u);
            });
          }
        }
      )
    }
  );
}
const la = /^(\d+|(\d+[dhms])+)$/;
function ca({
  ctx: e,
  group: t,
  index: n,
  editQuest: a
}) {
  const { t: s, project: i, lang: r } = e, l = t.quests[n], d = t.quests.some((y, g) => g !== n && y.key === l.key), u = l.duration !== "" && !la.test(l.duration.replace(/\s/g, "").toLowerCase()), c = _t(l), p = t.tiers.find((y) => y.key === l.tier), [h, b] = R(!1), v = h || d || u;
  return /* @__PURE__ */ f(D, { children: [
    /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        className: "aq-fold-head is-inner",
        "aria-expanded": v,
        onClick: () => b(!v),
        children: [
          /* @__PURE__ */ o(X, { open: v }),
          /* @__PURE__ */ o("span", { className: "aq-fold-title", children: s("questSettings") }),
          !v && /* @__PURE__ */ f("span", { className: "aq-chips", children: [
            l.tier && /* @__PURE__ */ o(C, { children: p && Q($(i, p.title.key, r)) || l.tier }),
            /* @__PURE__ */ o(C, { children: l.duration || s("noTimeLimit") }),
            c && /* @__PURE__ */ o(C, { children: s("givenBy", { npc: c }) }),
            /* @__PURE__ */ o(C, { children: /* @__PURE__ */ o("span", { className: "aq-mono", children: l.key }) })
          ] })
        ]
      }
    ),
    v && /* @__PURE__ */ f("div", { className: "aq-fold-body", children: [
      /* @__PURE__ */ f("div", { className: "aq-row aq-top aq-wrap", children: [
        t.tiers.length > 0 || l.tier ? /* @__PURE__ */ o(T, { label: s("tier"), children: /* @__PURE__ */ f(
          "select",
          {
            className: "select",
            value: l.tier,
            onChange: (y) => a((g) => {
              g.tier = y.target.value;
            }),
            children: [
              /* @__PURE__ */ o("option", { value: "", children: s("noTier") }),
              t.tiers.map((y) => /* @__PURE__ */ o("option", { value: y.key, children: Q($(i, y.title.key, r)) || y.key }, y.key)),
              l.tier && !p && /* @__PURE__ */ o("option", { value: l.tier, children: l.tier })
            ]
          }
        ) }) : null,
        /* @__PURE__ */ o(
          T,
          {
            label: s("duration"),
            hint: u ? /* @__PURE__ */ o("span", { className: "aq-err", children: s("durationInvalid") }) : void 0,
            children: /* @__PURE__ */ o(
              "input",
              {
                className: "input",
                value: l.duration,
                placeholder: "24h",
                onChange: (y) => a((g) => {
                  g.duration = y.target.value.trim();
                })
              }
            )
          }
        ),
        /* @__PURE__ */ o(oa, { ctx: e, group: t, quest: l, keyTaken: d, editQuest: a })
      ] }),
      /* @__PURE__ */ o(ra, { ctx: e, group: t, quest: l, editQuest: a })
    ] })
  ] });
}
function da({
  t: e,
  projectId: t,
  spec: n,
  params: a,
  onChange: s
}) {
  const i = Ee(a, n), r = Array.isArray(a.match) ? a.match : void 0, l = (d, u) => s((c) => Cn(c, n, d, u));
  return /* @__PURE__ */ o(T, { label: e(`param.${n.name}`), children: /* @__PURE__ */ o(
    Pt,
    {
      projectId: t,
      value: i,
      match: r,
      onChange: (d) => l(d, r),
      onMatchChange: (d) => l(i, d)
    }
  ) });
}
function ua({
  t: e,
  spec: t,
  value: n,
  onChange: a
}) {
  const s = e(`param.${t.name}`), i = typeof n == "string" || typeof n == "number" ? String(n) : "";
  if (t.kind === "int")
    return /* @__PURE__ */ o(H, { label: s, value: n, onChange: a });
  if (t.kind === "material")
    return /* @__PURE__ */ o(T, { label: s, children: /* @__PURE__ */ o(
      Mt,
      {
        value: i,
        placeholder: e("any"),
        "aria-label": s,
        onChange: (l) => a(l.toUpperCase().replace(/\s+/g, "_"))
      }
    ) });
  const r = t.kind === "entity";
  return /* @__PURE__ */ f(T, { label: s, children: [
    /* @__PURE__ */ o(
      "input",
      {
        className: `input${r ? " aq-mono" : ""}`,
        list: r ? "aq-entities" : void 0,
        value: i,
        placeholder: r ? e("any") : "",
        onChange: (l) => a(r ? l.target.value.toUpperCase().replace(/\s+/g, "_") : l.target.value)
      }
    ),
    r && /* @__PURE__ */ o("datalist", { id: "aq-entities", children: jn.map((l) => /* @__PURE__ */ o("option", { value: l }, l)) })
  ] });
}
function pa({
  ctx: e,
  t,
  projectId: n,
  n: a,
  objective: s,
  open: i,
  onToggle: r,
  keyTaken: l,
  handle: d,
  onChange: u,
  onRename: c,
  onRemove: p
}) {
  const h = z(s.type), b = h ? h.params : Object.keys(s.params).map((m) => ({ name: m, kind: "text" })), v = pe(s.params), y = Ae(s.type, s.params), g = ht(s.type, s.params), q = l || g.length > 0, k = b.filter((m) => m.advanced), [w, A] = R(!1), j = w || l, L = (m) => m.kind === "item" ? /* @__PURE__ */ o(
    da,
    {
      t,
      projectId: n,
      spec: m,
      params: s.params,
      onChange: (x) => u((N) => x(N.params))
    },
    m.name
  ) : m.kind === "line" ? /* @__PURE__ */ o(
    wt,
    {
      ctx: e,
      label: t(`param.${m.name}`),
      value: s.params[m.name],
      onChange: (x) => u((N) => _(N.params, m.name, x))
    },
    m.name
  ) : /* @__PURE__ */ o(
    ua,
    {
      t,
      spec: m,
      value: s.params[m.name],
      onChange: (x) => u((N) => _(N.params, m.name, x))
    },
    m.name
  );
  return /* @__PURE__ */ f("div", { className: `aq-obj${i ? " is-open" : ""}${q ? " has-problem" : ""}`, children: [
    /* @__PURE__ */ f("div", { className: "aq-obj-line", children: [
      d,
      /* @__PURE__ */ f("button", { type: "button", className: "aq-obj-main", onClick: r, "aria-expanded": i, children: [
        a && /* @__PURE__ */ o("span", { className: "aq-obj-n", children: a }),
        /* @__PURE__ */ o("span", { className: "aq-obj-icon", "aria-hidden": !0, children: h?.icon ?? "?" }),
        /* @__PURE__ */ f("span", { className: "aq-obj-text", children: [
          re(t, s.type),
          v !== void 0 && /* @__PURE__ */ f("strong", { children: [
            " · ",
            String(v)
          ] }),
          y ? ` × ${y}` : v !== void 0 && h ? ` × ${t("any")}` : ""
        ] }),
        q && /* @__PURE__ */ o(C, { tone: "warn", children: l ? t("objectiveKeyTaken") : t("missing", {
          fields: g.map((m) => t(`param.${m}`)).join(", ")
        }) }),
        /* @__PURE__ */ o(X, { open: i })
      ] }),
      /* @__PURE__ */ o(ue, { label: t("remove"), onClick: p, children: "×" })
    ] }),
    i && /* @__PURE__ */ f("div", { className: "aq-obj-form", children: [
      /* @__PURE__ */ f("div", { className: "aq-row aq-top aq-wrap", children: [
        /* @__PURE__ */ o(T, { label: t("type"), children: /* @__PURE__ */ f(
          "select",
          {
            className: "select",
            value: s.type,
            onChange: (m) => u((x) => {
              x.type = m.target.value, x.params = mt(x.type);
            }),
            children: [
              Se.map((m) => /* @__PURE__ */ f("option", { value: m.type, children: [
                m.icon,
                " ",
                t(`objective.${m.type}`)
              ] }, m.type)),
              !h && /* @__PURE__ */ o("option", { value: s.type, children: s.type })
            ]
          }
        ) }),
        b.filter((m) => !m.advanced).map(L)
      ] }),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: "aq-fold-head is-inner",
          "aria-expanded": j,
          onClick: () => A(!j),
          children: [
            /* @__PURE__ */ o(X, { open: j }),
            /* @__PURE__ */ o("span", { className: "aq-fold-title", children: t("more") }),
            !j && /* @__PURE__ */ o(C, { children: /* @__PURE__ */ o("span", { className: "aq-mono", children: s.key }) })
          ]
        }
      ),
      j && /* @__PURE__ */ f("div", { className: "aq-row aq-top aq-wrap", children: [
        k.map(L),
        /* @__PURE__ */ o(
          T,
          {
            label: t("key"),
            title: t("objectiveKeyHint"),
            hint: l ? /* @__PURE__ */ o("span", { className: "aq-err", children: t("objectiveKeyTaken") }) : void 0,
            children: /* @__PURE__ */ o(
              "input",
              {
                className: "input aq-mono",
                value: s.key,
                onChange: (m) => {
                  const x = st(m.target.value);
                  u((N) => {
                    N.key = x;
                  }), c(x);
                },
                onBlur: () => {
                  const m = de(s.key);
                  m !== s.key && (u((x) => {
                    x.key = m;
                  }), c(m));
                }
              }
            )
          }
        )
      ] })
    ] })
  ] });
}
function ma({
  ctx: e,
  quest: t,
  stage: n,
  si: a,
  handle: s,
  editQuest: i
}) {
  const { t: r } = e, [l, d] = R(null), [u, c] = R(!1), p = (g) => i((q) => g(q.stages[a])), h = n.flow || "parallel", b = t.stages.flatMap((g) => g.objectives.map((q) => q.key)), v = u || n.objectives.length === 0, y = (g) => {
    const q = Vt(g, b);
    i((k) => {
      k.stages[a].objectives.push({ key: q, type: g, params: mt(g) });
    }), d(q), c(!1);
  };
  return /* @__PURE__ */ f("div", { className: "aq-card aq-stage", children: [
    /* @__PURE__ */ f("div", { className: "aq-stage-head", children: [
      s,
      /* @__PURE__ */ o("span", { className: "aq-eyebrow aq-stage-label", children: r("stage", { n: a + 1 }) }),
      /* @__PURE__ */ o("div", { className: "aq-stage-title", children: /* @__PURE__ */ o(
        W,
        {
          ctx: e,
          bare: !0,
          label: r("stageName"),
          node: n.title,
          placeholder: r("stageNameDefault", { n: a + 1 })
        }
      ) }),
      n.objectives.length > 1 && /* @__PURE__ */ o(
        me,
        {
          label: r("flow"),
          value: h,
          options: ["parallel", "sequential"].map((g) => ({
            value: g,
            label: r(`flow.${g}`)
          })),
          onChange: (g) => p((q) => {
            q.flow = g;
          })
        }
      ),
      /* @__PURE__ */ o(
        $e,
        {
          t: r,
          label: r("remove"),
          sure: n.objectives.length === 0,
          onRemove: () => i((g) => {
            g.stages.splice(a, 1);
          })
        }
      )
    ] }),
    /* @__PURE__ */ f("span", { className: "aq-eyebrow", children: [
      r("objectives"),
      " ",
      /* @__PURE__ */ o("span", { className: "aq-count", children: n.objectives.length })
    ] }),
    /* @__PURE__ */ o(
      we,
      {
        ids: ut(n.objectives.map((g) => g.key)),
        onMove: (g, q) => p((k) => je(k.objectives, g, q)),
        className: "aq-objectives",
        children: (g, q) => {
          const k = n.objectives[g];
          return /* @__PURE__ */ o(
            pa,
            {
              ctx: e,
              t: r,
              projectId: e.projectId,
              n: h === "sequential" ? `${a + 1}.${g + 1}` : "",
              objective: k,
              open: l === k.key,
              onToggle: () => d(l === k.key ? null : k.key),
              keyTaken: b.filter((w) => w === k.key).length > 1,
              handle: q,
              onChange: (w) => p((A) => w(A.objectives[g])),
              onRename: (w) => {
                l === k.key && d(w);
              },
              onRemove: () => p((w) => {
                w.objectives.splice(g, 1);
              })
            }
          );
        }
      }
    ),
    v ? /* @__PURE__ */ f("div", { className: "aq-types", children: [
      /* @__PURE__ */ o("span", { className: "aq-eyebrow", children: r("addObjective") }),
      /* @__PURE__ */ o("div", { className: "aq-seg", children: Se.map((g) => /* @__PURE__ */ f("button", { type: "button", className: "aq-opt", onClick: () => y(g.type), children: [
        /* @__PURE__ */ o("span", { "aria-hidden": !0, children: g.icon }),
        " ",
        r(`objective.${g.type}`)
      ] }, g.type)) })
    ] }) : /* @__PURE__ */ f(G, { size: "sm", variant: "ghost", className: "aq-add", onClick: () => c(!0), children: [
      "+ ",
      r("addObjective")
    ] })
  ] });
}
function fa(e) {
  Ne(() => {
    const t = (n) => {
      n.key !== "Escape" || n.defaultPrevented || n.target?.closest("input, textarea, select, [contenteditable='true']") || window.document.querySelector('[role="dialog"], [role="menu"], [role="listbox"]') || (n.preventDefault(), e());
    };
    return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
  }, [e]);
}
function ha({
  ctx: e,
  group: t,
  index: n,
  onLeave: a
}) {
  const { t: s, edit: i } = e, r = t.quests[n], l = (c, p) => i((h) => c(h.quests[n]), p), d = Object.keys(r.rest).filter(
    (c) => c !== "actions" && c !== "giver" && c !== "completed_when"
  ), u = Te(t);
  return fa(a), /* @__PURE__ */ f("div", { className: "aq-quest-page", children: [
    /* @__PURE__ */ f("div", { className: "aq-quest-col", children: [
      /* @__PURE__ */ f("section", { className: "aq-card", children: [
        /* @__PURE__ */ f("div", { className: "aq-quest-head", children: [
          /* @__PURE__ */ o("div", { className: "aq-quest-name", children: /* @__PURE__ */ o(W, { ctx: e, label: s("questName"), node: r.title }) }),
          /* @__PURE__ */ o(
            W,
            {
              ctx: e,
              multiline: !0,
              rows: 2,
              label: s("questDescription"),
              node: r.description
            }
          )
        ] }),
        /* @__PURE__ */ o(ca, { ctx: e, group: t, index: n, editQuest: l })
      ] }),
      /* @__PURE__ */ o(
        we,
        {
          ids: ut(r.stages.map((c) => c.key)),
          onMove: (c, p) => l((h) => je(h.stages, c, p)),
          className: "aq-stages",
          children: (c, p) => /* @__PURE__ */ o(
            ma,
            {
              ctx: e,
              quest: r,
              stage: r.stages[c],
              si: c,
              handle: p,
              editQuest: l
            }
          )
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          size: "sm",
          variant: "ghost",
          className: "aq-add",
          onClick: () => l((c) => {
            const p = Z(
              `stage_${c.stages.length + 1}`,
              c.stages.map((h) => h.key)
            );
            c.stages.push({ ...pt(c.stages.length + 1), key: p });
          }),
          children: [
            "+ ",
            s("addStage")
          ]
        }
      ),
      u && /* @__PURE__ */ f("section", { className: "aq-card aq-pad", children: [
        /* @__PURE__ */ f("span", { className: "aq-h aq-h-row", children: [
          s("completedWhen"),
          /* @__PURE__ */ o("span", { className: "aq-help", tabIndex: 0, role: "note", "aria-label": s("completedWhenHint"), "data-tip": s("completedWhenHint"), children: "?" })
        ] }),
        /* @__PURE__ */ o(
          Kt,
          {
            projectId: e.projectId,
            value: gt(r.rest),
            emptyHint: s("completedWhenEmpty"),
            onChange: (c) => l((p) => _(p.rest, "completed_when", c.length > 0 ? c : void 0))
          },
          r.uid
        )
      ] }),
      /* @__PURE__ */ f("section", { className: "aq-card aq-pad", children: [
        /* @__PURE__ */ o(
          xt,
          {
            ctx: e,
            title: s("questEvents"),
            hooks: un,
            label: (c) => s(`questHook.${c}`),
            value: r.rest.actions,
            onChange: (c, p) => l((h) => {
              const b = { ...E(h.rest.actions) };
              _(b, c, p), _(h.rest, "actions", Object.keys(b).length > 0 ? b : void 0);
            })
          },
          r.uid
        ),
        d.length > 0 && /* @__PURE__ */ o("span", { className: "aq-mut", children: s("kept", { fields: d.join(", ") }) })
      ] })
    ] }),
    /* @__PURE__ */ f("aside", { className: "aq-card aq-pad aq-aside", children: [
      /* @__PURE__ */ o("span", { className: "aq-eyebrow", children: s("preview") }),
      /* @__PURE__ */ o(ia, { ctx: e, quest: r })
    ] })
  ] });
}
function ya({ projectId: e, documentId: t, document: n, item: a }) {
  Be("msquests", dt);
  const s = n, i = Ht(e), r = Ft(), l = _e(), [d, u] = R(a ?? null);
  Ne(() => {
    u(a ?? null);
  }, [a]);
  const c = (v) => {
    u(v), Ut({ documentId: t, item: v });
  }, h = { projectId: e, project: i, lang: r, t: l, edit: (v, y) => {
    const g = structuredClone(s);
    v(g), Qt({ projectId: e, kind: ee, id: t, doc: g, texts: y });
  } }, b = d ? s.quests.findIndex((v) => v.uid === d) : -1;
  return /* @__PURE__ */ o("div", { className: "aq", children: b >= 0 ? /* @__PURE__ */ o(ha, { ctx: h, group: s, index: b, onLeave: () => c(null) }, d) : /* @__PURE__ */ o(aa, { ctx: h, group: s, onOpen: c }) });
}
function ga({ className: e }) {
  return /* @__PURE__ */ f(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: e,
      "aria-hidden": !0,
      children: [
        /* @__PURE__ */ o("path", { d: "M15 12h-5" }),
        /* @__PURE__ */ o("path", { d: "M15 8h-5" }),
        /* @__PURE__ */ o("path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }),
        /* @__PURE__ */ o("path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" })
      ]
    }
  );
}
const va = {
  kind: ee,
  dir: nt,
  schemaVersion: Ce,
  // Created in the module's folder only (SDK 1.8); a group already elsewhere still loads.
  projects: [zt],
  // Data with no links: one "Quests" entry and page instead of a node per group (SDK 1.9).
  collection: { labels: Wt },
  // A group's id is its key on the server (`quest_group_key`): typed by hand, no prefix.
  label: Re.en,
  labels: Re,
  icon: ga,
  component: ya,
  // The view is a page of its own: its cards, and the quest beside what the player sees.
  ownHeader: !0,
  wide: !0,
  title: (e, { project: t, lang: n }) => Q($(t, e.title.key, n)),
  // The sidebar reads "Niveaux de guilde", the file's id stays in the group's settings.
  listByTitle: !0,
  create: ({ id: e, projectId: t }) => ({
    id: e,
    projectId: t,
    // Empty keys: the host mints them at their canonical address.
    title: { key: "" },
    description: { key: "" },
    actorType: "player",
    reset: {},
    limits: {},
    rotation: {},
    distribution: {},
    tiers: [],
    quests: [],
    rest: {}
  }),
  parse: (e, t) => Yt(e, t),
  serialize: (e, t) => rn(e, t),
  ltextSites: (e) => on(e),
  board: {
    size: { width: 300, height: 48 },
    accent: Sn,
    // The group's quests, one selectable row each: the Properties panel opens the one clicked.
    items: (e, { project: t, lang: n }) => En(e, t, n),
    summary: (e, { lang: t }) => $n(e, t)
  }
}, Qe = "quests:groups", Ue = "quests:quests", ba = "quests:active";
function qa(e) {
  return e.startsWith("msquests:") ? `quests:${e.slice(9)}` : e;
}
const Ge = {
  en: {
    block_break: "Mine %amount% %material%",
    breed_animal: "Breed %amount% %entity_type%",
    craft_item: "Craft %amount% %material%",
    harvest_crop: "Harvest %amount% %crop%",
    deliver_item: "Deliver %amount% %material%",
    talk_npc: "Talk to %npc%",
    kill_entity: "Kill %amount% %entity_type%",
    execute_command: "Run the command %command%",
    fishing: "Catch %amount% %fish_type%",
    placeholder: "Reach %value%",
    travel: "Travel %distance% blocks"
  },
  fr: {
    block_break: "Miner %amount% × %material%",
    breed_animal: "Faire se reproduire %amount% × %entity_type%",
    craft_item: "Fabriquer %amount% × %material%",
    harvest_crop: "Récolter %amount% × %crop%",
    deliver_item: "Livrer %amount% × %material%",
    talk_npc: "Parler à %npc%",
    kill_entity: "Tuer %amount% × %entity_type%",
    execute_command: "Exécuter la commande %command%",
    fishing: "Pêcher %amount% × %fish_type%",
    placeholder: "Atteindre %value%",
    travel: "Parcourir %distance% blocs"
  }
}, We = { en: "Available", fr: "Disponible" };
function ka(e, t, n) {
  const a = qa(t);
  if (a !== Qe && a !== Ue && a !== ba) return null;
  const s = e.documents?.[ee];
  if (!s || s.length === 0) return null;
  const i = e.defaultLang ?? "en", r = n?.serverRows, l = n?.params?.group || void 0, d = [...s].sort((c, p) => c.id < p.id ? -1 : c.id > p.id ? 1 : 0);
  if (a === Qe) {
    const c = ke(r, "key");
    return d.map((p) => xa(p, c.get(p.id), i));
  }
  if (a === Ue) {
    const c = ke(r, "id");
    return d.filter((p) => !l || p.id === l).flatMap((p) => p.quests.map((h) => Ct(p, h, c.get(`${p.id}:${h.key}`), i)));
  }
  if (!r) return null;
  const u = new Map(s.map((c) => [c.id, c]));
  return r.flatMap((c) => {
    const p = u.get(I(c.group));
    if (!p) return [c];
    const h = p.quests.find((b) => b.key === I(c.quest_key));
    return h ? [Sa(h, c, i)] : [];
  });
}
function xa(e, t, n) {
  const a = ke(Y(t?.quests), "key");
  return {
    key: e.id,
    name: e.title,
    description: e.description,
    actor_type: e.actorType,
    max_active: xe(e.limits.max_active, 1),
    max_per_period: xe(e.limits.max_per_period, 0),
    rotatable: e.rotation.enabled === !0,
    // The period follows the server's clock and zone: its value stands until a deploy.
    period_end: t?.period_end ?? 0,
    active_count: t?.active_count ?? 0,
    completed_count: t?.completed_count ?? 0,
    can_rotate: t?.can_rotate ?? !1,
    quests: e.quests.map((s) => Ct(e, s, a.get(s.key), n))
  };
}
function Ct(e, t, n, a) {
  const s = e.tiers.find((i) => i.key === t.tier);
  return {
    id: `${e.id}:${t.key}`,
    group: e.id,
    key: t.key,
    name: t.title,
    description: t.description,
    duration: $a(t.duration),
    tier: t.tier,
    tier_name: s ? s.title : "",
    assigned: n?.assigned ?? !1,
    status_key: n?.status_key ?? "NOT_STARTED",
    status: n?.status ?? We[a.slice(0, 2)] ?? We.en,
    can_start: n?.can_start ?? !1,
    start_blocker: n?.start_blocker ?? "",
    start_blocker_label: n?.start_blocker_label ?? "",
    // `reference` in `QuestRows.questRow`: the attempt the server holds for this player.
    ...jt(t, n?.assigned === !0 ? n : void 0, a)
  };
}
function jt(e, t, n) {
  const a = t ? wa(t) : void 0, s = _a(e, a, t ? Na(t) : "", n), i = s.find((l) => l.active === !0), r = i ? i.objectives.find((l) => l.done !== !0) : void 0;
  return {
    objective_name: r?.name ?? "",
    objective_progress: r?.progress ?? 0,
    objective_target: r?.target ?? 0,
    progress_ratio: a ? St(s.map((l) => l.progress_ratio)) : 0,
    stage_index: s.filter((l) => l.completed === !0).length,
    stage_name: i?.name ?? "",
    stage_flow: i?.flow ?? "",
    stages: s.map((l) => ({ ...l, objectives: l.objectives.map(({ done: d, ...u }) => u) }))
  };
}
function wa(e) {
  const t = /* @__PURE__ */ new Map(), n = [
    ...Y(e.objectives),
    ...Y(e.stages).flatMap((a) => Y(a.objectives))
  ];
  for (const a of n) {
    const s = I(a.status_key);
    t.set(I(a.key), {
      progress: xe(a.progress, 0),
      flag: s === "COMPLETED" || s === "FAILED" ? s : "",
      row: a
    });
  }
  return t;
}
function Na(e) {
  return I(Y(e.stages).find((t) => t.active === !0)?.key);
}
function _a(e, t, n, a) {
  const s = t && n ? e.stages.findIndex((l) => l.key === n) : -1, i = e.stages.map((l, d) => {
    const u = d < s, c = l.objectives.map((p) => {
      const h = ja(p, Ca(p, t), a);
      return u && h.status_key !== "FAILED" && (h.status_key = "COMPLETED"), h;
    });
    return {
      key: l.key,
      name: l.title,
      flow: Ta(l),
      index: d,
      // `QuestStage.isCompleted`: passed, or all objectives done, so an empty stage is.
      completed: t !== void 0 && (u || c.every((p) => p.done)),
      active: !1,
      progress_ratio: t ? u ? 1 : St(c.map((p) => p.progress_ratio)) : 0,
      objectives: c
    };
  });
  if (!t) return i;
  const r = i.find((l) => l.completed !== !0);
  if (r) {
    r.active = !0;
    const l = r.objectives, d = l.find((u) => u.done !== !0);
    for (const u of l)
      u.status_key === "PENDING" && (r.flow !== "SEQUENTIAL" || u === d) && (u.status_key = "IN_PROGRESS");
  }
  return i;
}
function Ca(e, t) {
  if (!t) return;
  const n = e.params.old_key, a = [...Array.isArray(n) ? n : n == null ? [] : [n], e.savedKey];
  let s = t.get(e.key);
  for (const r of a) {
    if (s) break;
    typeof r == "string" && (s = t.get(r));
  }
  if (!s) return;
  const i = I(s.row.type);
  return i === "" || i === e.type ? s : void 0;
}
function ja(e, t, n) {
  const a = Aa(e), s = t?.progress ?? 0, i = t?.row, r = i && i.type === e.type && i.target === a, l = t !== void 0 && (t.flag === "COMPLETED" || s >= a);
  return {
    key: e.key,
    name: r && typeof i.name == "string" ? i.name : Ea(e, n),
    type: e.type,
    progress: s,
    target: a,
    // `AbstractQuestObjective`: done once completed, or once the progress reaches the target
    // (a lowered one included); the ratio is clamped, so a lowered target reads 1, not 1.4.
    progress_ratio: t ? a <= 0 || l ? 1 : Math.min(Math.max(s / a, 0), 1) : 0,
    completed: l,
    status_key: t?.flag === "FAILED" ? "FAILED" : l ? "COMPLETED" : "PENDING",
    done: l
  };
}
function Sa(e, t, n) {
  const a = jt(e, t, n), s = a.stages;
  return {
    ...t,
    name: e.title,
    description: e.description,
    stage_index: a.stage_index,
    stage_count: e.stages.length,
    stage_name: a.stage_name,
    stage_flow: a.stage_flow,
    progress_ratio: a.progress_ratio,
    objective_name: a.objective_name,
    objective_progress: a.objective_progress,
    objective_target: a.objective_target,
    objectives: s.flatMap((i) => i.objectives),
    stages: s
  };
}
function Ea(e, t) {
  const a = (Ge[t.slice(0, 2)] ?? Ge.en)[e.type];
  if (!a) return e.type;
  const s = e.params, i = {
    amount: String(s.amount ?? ""),
    distance: String(s.distance ?? ""),
    command: I(s.command),
    value: I(s.value),
    // Bukkit's translation keys, as the objective configs write them (`<lang:…>`).
    crop: ie("block", s.crop),
    entity_type: ie("entity", s.entity_type),
    material: e.type === "block_break" ? ie("block", s.material) : ze(e),
    fish_type: ze(e)
  };
  return a.replace(/%([a-z_]+)%/g, (r, l) => i[l] ?? "");
}
function ie(e, t) {
  const n = I(t).toLowerCase().replace(/^minecraft:/, "");
  return n === "" ? "" : `<lang:${e}.minecraft.${n}>`;
}
function ze(e) {
  const t = z(e.type)?.params.find((i) => i.kind === "item");
  if (!t) return "";
  const n = Ee(e.params, t), a = n.title;
  if (typeof a == "string" && a.trim() !== "") return a;
  const s = I(n.material);
  return /^(minecraft:)?[a-z_0-9]+$/i.test(s) && !s.includes(":") ? ie("item", s) : s || ft(n);
}
function Aa(e) {
  const t = pe(e.params);
  if (t === void 0) return 1;
  const n = Number(t);
  return Number.isFinite(n) ? n : 1;
}
function Ta(e) {
  return e.flow === "" ? "PARALLEL" : e.flow.toUpperCase();
}
function $a(e) {
  const t = e.trim().toLowerCase().replace(/ /g, "");
  if (t === "") return 0;
  if (/^\d+$/.test(t)) return Number(t);
  const n = /^(?:(\d+)d)?(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
  if (!n) return 0;
  const [, a, s, i, r] = n;
  return Number(a ?? 0) * 86400 + Number(s ?? 0) * 3600 + Number(i ?? 0) * 60 + Number(r ?? 0);
}
function ke(e, t) {
  return new Map((e ?? []).map((n) => [I(n[t]), n]));
}
function Y(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function St(e) {
  return e.length === 0 ? 0 : e.reduce((t, n) => t + n, 0) / e.length;
}
function xe(e, t) {
  return typeof e == "number" && Number.isFinite(e) ? e : t;
}
function I(e) {
  return typeof e == "string" ? e : "";
}
const La = {
  id: "msquests",
  displayName: "Quests",
  schemaVersion: "quest_group/v1",
  sdk: Gt,
  sidebar: { icon: () => null, label: "Quests", to: "/m/msquests" },
  // Quests are Documents: they are edited from the project, no screen of their own.
  routes: [],
  // The groups. The tracked quest is a HUD element of Artisan's (`hud_elements/quest_tracking.yaml`).
  documents: [va],
  // The quest sources previewed from the draft, joined to the player's state on the server.
  localPreviewRows: ka,
  // The Quests tab of the server's Statistics space (SDK 1.23).
  stats: { label: { en: "Quests", fr: "Quêtes" }, component: kn }
}, Da = { ...La, sdk: "1.25.0" };
export {
  Da as default
};
