import { createModuleI18n as Lt, newTextKey as Q, textWire as $t, injectModuleStyles as Fe, useServerDocuments as Kt, textValue as T, useStatsRead as ne, statsQuery as Te, StatCard as Mt, StatsPanel as me, Funnel as Ht, SortableTable as Pe, statsBreakdown as Qt, useUiLang as Be, Button as G, ActionChainEditor as It, projectLangs as Ze, LocalizedField as Ve, MiniMessageInput as Je, textValues as Ye, useOptionList as Wt, SortableList as je, McText as ae, mcWrap as Gt, ItemInput as Ut, MaterialInput as Ft, ConditionsEditor as Bt, useProject as Zt, useContentLang as Vt, updateDocument as Jt, selectDocumentItem as Yt, SDK_VERSION as Xt } from "@artisan/editor-sdk";
import { jsx as r, jsxs as g, Fragment as L } from "react/jsx-runtime";
import { useState as O, useRef as Xe, useEffect as we } from "react";
const et = {
  kindLabel: "Questgruppen",
  collection: "Questgruppen",
  title: "Titel",
  description: "Beschreibung",
  actorType: "Wer spielt",
  "actor.player": "Jeder Spieler",
  "actor.global": "Der ganze Server",
  "actor.guild": "Jede Gilde",
  actorUnknown: "Dieser Server hat keinen Akteurtyp „{{type}}“: sein Plugin fehlt.",
  reset: "Zurücksetzen des Zeitraums",
  cron: "Zeitplan (cron)",
  cronInvalid: "Ein Cron hat 5 Felder: Minute Stunde Tag Monat Wochentag.",
  nextRun: "nächster: {{when}}",
  noReset: "Wird nie zurückgesetzt",
  distribution: "Verteilung",
  strategy: "Wie die Quests verteilt werden",
  "strategy.none": "Alle auf einmal",
  "strategy.random": "Zufällig",
  completedWhen: "Abgeschlossen, wenn",
  completedWhenHint: "Die Quest gilt als abgeschlossen, sobald diese Bedingungen erfüllt sind, ob gespielt oder nicht, und die nächste wird zur aktiven Quest. Solange sie nicht erfüllt sind, bleibt sie offen.",
  completedWhenEmpty: "Erst wenn die Quest abgeschlossen ist",
  amount: "Verteilte Quests",
  triggers: "Verteilen, wenn",
  "trigger.actor_load": "der Spieler beitritt",
  "trigger.period_reset": "der Zeitraum zurückgesetzt wird",
  "trigger.quest_complete": "eine Quest abgeschlossen wird",
  perTier: "Quests pro Zeitraum",
  maxActive: "Gleichzeitig aktiv",
  questsPerPeriod: "Quests pro Zeitraum",
  rotationsPerPeriod: "Rotationen pro Zeitraum",
  noLimit: "Kein Limit",
  rotationEnabled: "Quests rotieren",
  tiers: "Stufen",
  tierKey: "Schlüssel",
  addTier: "Stufe hinzufügen",
  noTier: "Keine Stufe",
  quests: "Quests",
  questCount: "{{count}} Quests",
  questCountOne: "1 Quest",
  addQuest: "Neue Quest",
  newQuestTitle: "Neue Quest",
  remove: "Entfernen",
  key: "Schlüssel",
  keyTaken: "Eine andere Quest dieser Gruppe hat diesen Schlüssel.",
  formerKeys: "Früher {{keys}}: die Spieler behalten ihren Fortschritt.",
  forgetFormerKeys: "Stattdessen bei null anfangen",
  keyChanged: "Der Schlüssel ändert sich von {{from}} zu {{to}}.",
  keyChangeAsk: "Was wird aus dem Fortschritt, den Spieler in dieser Quest haben?",
  keyChangeKeep: "Behalten",
  keyChangeKeepHint: "Der unter {{from}} gespeicherte Fortschritt geht auf den neuen Schlüssel über (old_key wird geschrieben). Einmal pro Datenbank beim Veröffentlichen der Datei.",
  keyChangeReset: "Bei null anfangen",
  keyChangeResetHint: "Die Quest gilt als neu: der unter {{from}} gespeicherte Fortschritt bleibt, wo er ist, und wird nicht mehr genutzt.",
  keyChangeUnanswered: "Ohne Antwort wird der Fortschritt behalten. Der Veröffentlichungsbildschirm zeigt, wie viele Spieler betroffen sind.",
  objectiveKeyTaken: "Ein anderes Ziel dieser Quest hat diesen Schlüssel: sie würden sich ihren Fortschritt teilen.",
  tier: "Stufe",
  duration: "Zeitlimit",
  durationInvalid: "Gib eine Dauer wie 24h, 1h30m oder 90s ein.",
  stages: "Abschnitte",
  stage: "Abschnitt {{n}}",
  addStage: "Abschnitt hinzufügen",
  flow: "Reihenfolge der Ziele",
  "flow.parallel": "In beliebiger Reihenfolge",
  "flow.sequential": "Eins nach dem anderen",
  addObjective: "Ziel hinzufügen",
  type: "Typ",
  questEvents: "Quest-Ereignisse",
  "questHook.start": "Die Quest beginnt",
  "questHook.objective_progress": "Ein Ziel kommt voran",
  "questHook.objective_complete": "Ein Ziel ist erreicht",
  "questHook.complete": "Die Quest ist abgeschlossen",
  addEvent: "Ereignis hinzufügen…",
  removeEvent: "Dieses Ereignis und seine Aktionen entfernen",
  legacySteps: "Altes MSQuests-Format, unverändert beibehalten: der Server wandelt es beim Laden um.",
  hooks: "Gruppen-Ereignisse",
  "hook.distribution": "Quests werden verteilt",
  "hook.actor_load": "Ein Spieler wird geladen",
  "hook.quest_start": "Eine Quest beginnt",
  "hook.objective_progress": "Ein Ziel kommt voran",
  "hook.objective_complete": "Ein Ziel ist erreicht",
  "hook.quest_complete": "Eine Quest ist abgeschlossen",
  "hook.period_complete": "Alle Quests des Zeitraums sind abgeschlossen",
  more: "Weitere Optionen",
  objectiveKeyHint: "Der Fortschritt wird unter diesem Schlüssel gespeichert: ihn zu ändern setzt den Fortschritt der Spieler in dieser Quest zurück.",
  stageName: "Name des Abschnitts",
  stageNameDefault: "Name (Standard: Abschnitt {{n}})",
  questName: "Name der Quest",
  questDescription: "Beschreibung der Quest",
  objectives: "Ziele",
  missing: "Auszufüllen: {{fields}}",
  kept: "Unverändert beibehalten: {{fields}}",
  preview: "Im Spiel",
  noQuests: "Noch keine Quest.",
  "objective.block_break": "Blöcke abbauen",
  "objective.craft_item": "Gegenstände herstellen",
  "objective.harvest_crop": "Pflanzen ernten",
  "objective.fishing": "Angeln",
  "objective.deliver_item": "Gegenstände abgeben",
  "objective.talk_npc": "Mit einem NPC sprechen",
  "objective.kill_entity": "Kreaturen töten",
  "objective.breed_animal": "Tiere züchten",
  "objective.travel": "Reisen",
  "objective.execute_command": "Einen Befehl ausführen",
  "objective.placeholder": "Einen Placeholder-Wert erreichen",
  "param.material": "Material",
  "param.item": "Gegenstand",
  "param.crop": "Pflanze",
  "param.fish_type": "Fisch",
  "param.amount": "Anzahl",
  "param.itemKey": "Schlüssel des eigenen Gegenstands",
  "param.entity_type": "Kreatur",
  "param.distance": "Entfernung (Blöcke)",
  "param.command": "Befehl",
  "param.placeholder": "Placeholder",
  "param.value": "Wert",
  "param.npc": "NPC",
  "param.line": "Was der NPC sagt",
  "param.missing_line": "Was der NPC sagt, solange Gegenstände fehlen",
  giverLine: "Was der NPC sagt, um sie anzubieten",
  lineHint: "Vom Sprecher des NPCs gesagt, wie eine Seite eines Gesprächs. Ist daneben ein Gespräch angegeben, wird stattdessen dieses abgespielt.",
  "param.conversation": "Gespräch",
  "param.missing": "Gespräch, solange Gegenstände fehlen",
  giverNpc: "Vergeben vom NPC",
  giverConversation: "Gespräch des Angebots",
  giverDistributed: "Diese Gruppe verteilt ihre Quests auch selbst: ein Spieler kann diese erhalten, bevor er den NPC trifft.",
  any: "beliebig",
  groupSettings: "Gruppeneinstellungen",
  questSettings: "Quest-Einstellungen",
  identity: "Identität",
  "strategy.ordered": "Der Reihe nach",
  "reset.never": "Nie",
  "reset.daily": "Jeden Tag",
  "reset.weekly": "Jede Woche",
  "reset.monthly": "Jeden Monat",
  "reset.custom": "Cron…",
  resetTime: "Uhrzeit",
  resetDay: "Tag",
  resetDayOfMonth: "Tag des Monats",
  duplicate: "Duplizieren",
  cancel: "Abbrechen",
  removeConfirm: "„{{name}}“ entfernen?",
  moreActions: "Weitere Aktionen",
  toComplete: "Zu erfüllen",
  noObjectivesShort: "Kein Ziel",
  actionCount: "{{count}} Aktionen",
  actionCountOne: "1 Aktion",
  eventCount: "Ereignisse: {{count}}",
  tierCount: "Stufen: {{count}}",
  noTimeLimit: "Kein Zeitlimit",
  conditionCount: "Bedingungen: {{count}}",
  givenBy: "Vergeben von {{npc}}",
  "stats.group": "Questgruppe",
  "stats.noGroup": "Noch keine Questgruppe auf diesem Server.",
  "stats.started": "Begonnen",
  "stats.completed": "Abgeschlossen",
  "stats.abandoned": "Abgebrochen",
  "stats.expired": "Abgelaufen",
  "stats.overPeriod": "im Zeitraum",
  "stats.unavailable": "Diese Zahlen konnten nicht gelesen werden.",
  "stats.funnel": "Fortschritt durch die Gruppe",
  "stats.allTime": "gesamte Zeit, alle Spieler",
  "stats.funnelStarted": "{{quest}} begonnen",
  "stats.funnelCompleted": "{{quest}} abgeschlossen",
  "stats.quests": "Quests",
  "stats.questsHint": "sortiert danach, wo Spieler nicht fertig werden",
  "stats.quest": "Quest",
  "stats.unfinished": "Nicht beendet",
  "stats.inProgress": "Gerade laufend",
  "stats.median": "Mediane Zeit",
  "stats.stuck": "Wo es hängt",
  "stats.stuckHint": "der Abschnitt, auf dem jede laufende Quest gerade steht",
  "stats.stage": "Abschnitt",
  "stats.waiting": "Spieler darauf",
  "stats.medianWait": "Mediane Zeit darauf",
  "stats.longestWait": "Am längsten",
  "stats.nobodyStuck": "Keine Quest dieser Gruppe läuft gerade.",
  "stats.noQuestYet": "Für diese Gruppe wurde im Zeitraum nichts erfasst.",
  "stats.offline": "Der Server muss online sein, um diese Zahlen zu berechnen.",
  "stats.notComputed": "Diese Zahlen brauchen die Datenbank von ArtisanQuests, die nicht geöffnet ist.",
  "stats.day": "T"
}, U = {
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
  legacySteps: "Old MSQuests format, kept as is: the server converts it on load.",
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
  "stats.notComputed": "These numbers need the database of ArtisanQuests, which is not open.",
  "stats.day": "d"
}, tt = {
  kindLabel: "Grupos de misiones",
  collection: "Grupos de misiones",
  title: "Título",
  description: "Descripción",
  actorType: "Quién juega",
  "actor.player": "Cada jugador",
  "actor.global": "Todo el servidor",
  "actor.guild": "Cada gremio",
  actorUnknown: 'Este servidor no tiene el tipo de actor "{{type}}": falta su plugin.',
  reset: "Reinicio del periodo",
  cron: "Horario (cron)",
  cronInvalid: "Un cron tiene 5 campos: minuto hora día mes día-de-la-semana.",
  nextRun: "próximo: {{when}}",
  noReset: "Nunca se reinicia",
  distribution: "Reparto",
  strategy: "Cómo se reparten las misiones",
  "strategy.none": "Todas a la vez",
  "strategy.random": "Al azar",
  completedWhen: "Completada si",
  completedWhenHint: "La misión cuenta como completada en cuanto se cumplen estas condiciones, se haya jugado o no, y la siguiente pasa a ser la misión activa. Mientras no se cumplan, queda por hacer.",
  completedWhenEmpty: "Solo cuando la misión se completa",
  amount: "Misiones repartidas",
  triggers: "Repartir cuando",
  "trigger.actor_load": "el jugador entra",
  "trigger.period_reset": "el periodo se reinicia",
  "trigger.quest_complete": "se completa una misión",
  perTier: "Misiones por periodo",
  maxActive: "Activas a la vez",
  questsPerPeriod: "Misiones por periodo",
  rotationsPerPeriod: "Rotaciones por periodo",
  noLimit: "Sin límite",
  rotationEnabled: "Rotar las misiones",
  tiers: "Niveles",
  tierKey: "Clave",
  addTier: "Añadir un nivel",
  noTier: "Sin nivel",
  quests: "Misiones",
  questCount: "{{count}} misiones",
  questCountOne: "1 misión",
  addQuest: "Nueva misión",
  newQuestTitle: "Nueva misión",
  remove: "Quitar",
  key: "Clave",
  keyTaken: "Otra misión de este grupo ya tiene esta clave.",
  formerKeys: "Antes {{keys}}: los jugadores conservan su progreso.",
  forgetFormerKeys: "Empezar de cero en su lugar",
  keyChanged: "La clave pasa de {{from}} a {{to}}.",
  keyChangeAsk: "¿Qué pasa con el progreso que los jugadores tienen en esta misión?",
  keyChangeKeep: "Conservarlo",
  keyChangeKeepHint: "El progreso guardado bajo {{from}} pasa a la nueva clave (se escribe old_key). Se hace una vez por base de datos al publicar el archivo.",
  keyChangeReset: "Empezar de cero",
  keyChangeResetHint: "La misión cuenta como nueva: el progreso guardado bajo {{from}} se queda donde está y ya no se usa.",
  keyChangeUnanswered: "Sin respuesta, el progreso se conserva. La pantalla de publicación dice cuántos jugadores están afectados.",
  objectiveKeyTaken: "Otro objetivo de esta misión tiene esta clave: compartirían su progreso.",
  tier: "Nivel",
  duration: "Límite de tiempo",
  durationInvalid: "Escribe una duración como 24h, 1h30m o 90s.",
  stages: "Etapas",
  stage: "Etapa {{n}}",
  addStage: "Añadir una etapa",
  flow: "Orden de los objetivos",
  "flow.parallel": "En cualquier orden",
  "flow.sequential": "Uno tras otro",
  addObjective: "Añadir un objetivo",
  type: "Tipo",
  questEvents: "Eventos de la misión",
  "questHook.start": "La misión empieza",
  "questHook.objective_progress": "Un objetivo avanza",
  "questHook.objective_complete": "Se completa un objetivo",
  "questHook.complete": "Se completa la misión",
  addEvent: "Añadir un evento…",
  removeEvent: "Quitar este evento y sus acciones",
  legacySteps: "Formato antiguo de MSQuests, conservado tal cual: el servidor lo convierte al cargar.",
  hooks: "Eventos del grupo",
  "hook.distribution": "Se reparten misiones",
  "hook.actor_load": "Se carga un jugador",
  "hook.quest_start": "Empieza una misión",
  "hook.objective_progress": "Un objetivo avanza",
  "hook.objective_complete": "Se completa un objetivo",
  "hook.quest_complete": "Se completa una misión",
  "hook.period_complete": "Se completan todas las misiones del periodo",
  more: "Más opciones",
  objectiveKeyHint: "El progreso se guarda bajo esta clave: cambiarla reinicia el progreso de los jugadores que hacen esta misión.",
  stageName: "Nombre de la etapa",
  stageNameDefault: "Nombre (por defecto: Etapa {{n}})",
  questName: "Nombre de la misión",
  questDescription: "Descripción de la misión",
  objectives: "Objetivos",
  missing: "Por rellenar: {{fields}}",
  kept: "Conservado tal cual: {{fields}}",
  preview: "En el juego",
  noQuests: "Todavía no hay misiones.",
  "objective.block_break": "Romper bloques",
  "objective.craft_item": "Fabricar objetos",
  "objective.harvest_crop": "Cosechar cultivos",
  "objective.fishing": "Pescar",
  "objective.deliver_item": "Entregar objetos",
  "objective.talk_npc": "Hablar con un NPC",
  "objective.kill_entity": "Matar criaturas",
  "objective.breed_animal": "Criar animales",
  "objective.travel": "Viajar",
  "objective.execute_command": "Ejecutar un comando",
  "objective.placeholder": "Alcanzar un valor de placeholder",
  "param.material": "Material",
  "param.item": "Objeto",
  "param.crop": "Cultivo",
  "param.fish_type": "Pez",
  "param.amount": "Cantidad",
  "param.itemKey": "Clave de objeto personalizado",
  "param.entity_type": "Entidad",
  "param.distance": "Distancia (bloques)",
  "param.command": "Comando",
  "param.placeholder": "Placeholder",
  "param.value": "Valor",
  "param.npc": "NPC",
  "param.line": "Lo que dice el NPC",
  "param.missing_line": "Lo que dice el NPC mientras faltan objetos",
  giverLine: "Lo que dice el NPC para ofrecerla",
  lineHint: "Lo dice el orador del NPC, como una página de conversación. Si al lado se indica una conversación, se reproduce esa en su lugar.",
  "param.conversation": "Conversación",
  "param.missing": "Conversación mientras faltan objetos",
  giverNpc: "Dada por el NPC",
  giverConversation: "Conversación de la oferta",
  giverDistributed: "Este grupo también reparte sus misiones por sí mismo: un jugador puede recibir esta antes de encontrar al NPC.",
  any: "cualquiera",
  groupSettings: "Ajustes del grupo",
  questSettings: "Ajustes de la misión",
  identity: "Identidad",
  "strategy.ordered": "En orden",
  "reset.never": "Nunca",
  "reset.daily": "Cada día",
  "reset.weekly": "Cada semana",
  "reset.monthly": "Cada mes",
  "reset.custom": "Cron…",
  resetTime: "Hora",
  resetDay: "Día",
  resetDayOfMonth: "Día del mes",
  duplicate: "Duplicar",
  cancel: "Cancelar",
  removeConfirm: "¿Quitar «{{name}}»?",
  moreActions: "Más acciones",
  toComplete: "Por completar",
  noObjectivesShort: "Ningún objetivo",
  actionCount: "{{count}} acciones",
  actionCountOne: "1 acción",
  eventCount: "Eventos: {{count}}",
  tierCount: "Niveles: {{count}}",
  noTimeLimit: "Sin límite de tiempo",
  conditionCount: "Condiciones: {{count}}",
  givenBy: "Dada por {{npc}}",
  "stats.group": "Grupo de misiones",
  "stats.noGroup": "Todavía no hay grupos de misiones en este servidor.",
  "stats.started": "Empezadas",
  "stats.completed": "Completadas",
  "stats.abandoned": "Abandonadas",
  "stats.expired": "Caducadas",
  "stats.overPeriod": "en el periodo",
  "stats.unavailable": "No se pudieron leer estas cifras.",
  "stats.funnel": "Avance en el grupo",
  "stats.allTime": "desde siempre, todos los jugadores",
  "stats.funnelStarted": "Empezaron {{quest}}",
  "stats.funnelCompleted": "Completaron {{quest}}",
  "stats.quests": "Misiones",
  "stats.questsHint": "ordenadas según dónde los jugadores no terminan",
  "stats.quest": "Misión",
  "stats.unfinished": "Sin terminar",
  "stats.inProgress": "En curso ahora",
  "stats.median": "Tiempo mediano",
  "stats.stuck": "Dónde se atascan",
  "stats.stuckHint": "la etapa en la que está ahora cada misión en curso",
  "stats.stage": "Etapa",
  "stats.waiting": "Jugadores en ella",
  "stats.medianWait": "Tiempo mediano en ella",
  "stats.longestWait": "Máximo",
  "stats.nobodyStuck": "Ninguna misión de este grupo está en curso.",
  "stats.noQuestYet": "Nada registrado para este grupo en el periodo.",
  "stats.offline": "El servidor debe estar en línea para calcular estas cifras.",
  "stats.notComputed": "Estas cifras necesitan la base de datos de ArtisanQuests, que no está abierta.",
  "stats.day": "d"
}, nt = {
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
  legacySteps: "Ancien format MSQuests, conservé tel quel : le serveur le convertit au chargement.",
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
  "stats.notComputed": "Ces chiffres demandent la base de données d'ArtisanQuests, qui n'est pas ouverte.",
  "stats.day": "j"
}, at = {
  kindLabel: "Grupy zadań",
  collection: "Grupy zadań",
  title: "Tytuł",
  description: "Opis",
  actorType: "Kto gra",
  "actor.player": "Każdy gracz",
  "actor.global": "Cały serwer",
  "actor.guild": "Każda gildia",
  actorUnknown: "Ten serwer nie ma typu uczestnika „{{type}}”: brakuje jego pluginu.",
  reset: "Reset okresu",
  cron: "Harmonogram (cron)",
  cronInvalid: "Cron ma 5 pól: minuta godzina dzień miesiąc dzień-tygodnia.",
  nextRun: "następny: {{when}}",
  noReset: "Nigdy się nie resetuje",
  distribution: "Przydział",
  strategy: "Jak przydzielane są zadania",
  "strategy.none": "Wszystkie naraz",
  "strategy.random": "Losowo",
  completedWhen: "Ukończone, jeśli",
  completedWhenHint: "Zadanie liczy się jako ukończone, gdy tylko te warunki są spełnione, rozegrane czy nie, a następne staje się aktywnym zadaniem. Dopóki nie są spełnione, pozostaje do zrobienia.",
  completedWhenEmpty: "Dopiero po ukończeniu zadania",
  amount: "Przydzielane zadania",
  triggers: "Przydziel, gdy",
  "trigger.actor_load": "gracz dołącza",
  "trigger.period_reset": "okres się resetuje",
  "trigger.quest_complete": "zadanie zostaje ukończone",
  perTier: "Zadania na okres",
  maxActive: "Aktywne jednocześnie",
  questsPerPeriod: "Zadania na okres",
  rotationsPerPeriod: "Rotacje na okres",
  noLimit: "Bez limitu",
  rotationEnabled: "Rotuj zadania",
  tiers: "Poziomy",
  tierKey: "Klucz",
  addTier: "Dodaj poziom",
  noTier: "Bez poziomu",
  quests: "Zadania",
  questCount: "Zadania: {{count}}",
  questCountOne: "1 zadanie",
  addQuest: "Nowe zadanie",
  newQuestTitle: "Nowe zadanie",
  remove: "Usuń",
  key: "Klucz",
  keyTaken: "Inne zadanie tej grupy ma już ten klucz.",
  formerKeys: "Wcześniej {{keys}}: gracze zachowują postęp.",
  forgetFormerKeys: "Zacznij od zera",
  keyChanged: "Klucz zmienia się z {{from}} na {{to}}.",
  keyChangeAsk: "Co stanie się z postępem graczy w tym zadaniu?",
  keyChangeKeep: "Zachowaj go",
  keyChangeKeepHint: "Postęp zapisany pod {{from}} przechodzi na nowy klucz (zapisywany jest old_key). Wykonywane raz na bazę danych przy publikacji pliku.",
  keyChangeReset: "Zacznij od zera",
  keyChangeResetHint: "Zadanie liczy się jako nowe: postęp zapisany pod {{from}} zostaje tam, gdzie jest, i nie jest już używany.",
  keyChangeUnanswered: "Bez odpowiedzi postęp jest zachowany. Ekran publikacji pokazuje, ilu graczy to dotyczy.",
  objectiveKeyTaken: "Inny cel tego zadania ma ten klucz: dzieliłyby postęp.",
  tier: "Poziom",
  duration: "Limit czasu",
  durationInvalid: "Wpisz czas trwania, np. 24h, 1h30m lub 90s.",
  stages: "Etapy",
  stage: "Etap {{n}}",
  addStage: "Dodaj etap",
  flow: "Kolejność celów",
  "flow.parallel": "W dowolnej kolejności",
  "flow.sequential": "Jeden po drugim",
  addObjective: "Dodaj cel",
  type: "Typ",
  questEvents: "Zdarzenia zadania",
  "questHook.start": "Zadanie się zaczyna",
  "questHook.objective_progress": "Cel postępuje",
  "questHook.objective_complete": "Cel zostaje ukończony",
  "questHook.complete": "Zadanie zostaje ukończone",
  addEvent: "Dodaj zdarzenie…",
  removeEvent: "Usuń to zdarzenie i jego akcje",
  legacySteps: "Stary format MSQuests, zachowany bez zmian: serwer konwertuje go przy wczytaniu.",
  hooks: "Zdarzenia grupy",
  "hook.distribution": "Zadania zostają przydzielone",
  "hook.actor_load": "Gracz zostaje wczytany",
  "hook.quest_start": "Zadanie się zaczyna",
  "hook.objective_progress": "Cel postępuje",
  "hook.objective_complete": "Cel zostaje ukończony",
  "hook.quest_complete": "Zadanie zostaje ukończone",
  "hook.period_complete": "Wszystkie zadania okresu są ukończone",
  more: "Więcej opcji",
  objectiveKeyHint: "Postęp jest zapisywany pod tym kluczem: jego zmiana resetuje postęp graczy wykonujących to zadanie.",
  stageName: "Nazwa etapu",
  stageNameDefault: "Nazwa (domyślnie: Etap {{n}})",
  questName: "Nazwa zadania",
  questDescription: "Opis zadania",
  objectives: "Cele",
  missing: "Do uzupełnienia: {{fields}}",
  kept: "Zachowane bez zmian: {{fields}}",
  preview: "W grze",
  noQuests: "Brak zadań.",
  "objective.block_break": "Niszcz bloki",
  "objective.craft_item": "Twórz przedmioty",
  "objective.harvest_crop": "Zbieraj plony",
  "objective.fishing": "Łów ryby",
  "objective.deliver_item": "Dostarcz przedmioty",
  "objective.talk_npc": "Porozmawiaj z NPC",
  "objective.kill_entity": "Zabijaj moby",
  "objective.breed_animal": "Rozmnażaj zwierzęta",
  "objective.travel": "Podróżuj",
  "objective.execute_command": "Wykonaj komendę",
  "objective.placeholder": "Osiągnij wartość placeholdera",
  "param.material": "Materiał",
  "param.item": "Przedmiot",
  "param.crop": "Uprawa",
  "param.fish_type": "Ryba",
  "param.amount": "Ilość",
  "param.itemKey": "Klucz własnego przedmiotu",
  "param.entity_type": "Stworzenie",
  "param.distance": "Odległość (bloki)",
  "param.command": "Komenda",
  "param.placeholder": "Placeholder",
  "param.value": "Wartość",
  "param.npc": "NPC",
  "param.line": "Co mówi NPC",
  "param.missing_line": "Co mówi NPC, gdy brakuje przedmiotów",
  giverLine: "Co mówi NPC, proponując je",
  lineHint: "Mówione przez rozmówcę NPC, jak strona rozmowy. Jeśli obok wskazano rozmowę, odtwarzana jest ona.",
  "param.conversation": "Rozmowa",
  "param.missing": "Rozmowa, gdy brakuje przedmiotów",
  giverNpc: "Daje NPC",
  giverConversation: "Rozmowa z propozycją",
  giverDistributed: "Ta grupa przydziela też swoje zadania sama: gracz może dostać to zadanie, zanim spotka NPC.",
  any: "dowolny",
  groupSettings: "Ustawienia grupy",
  questSettings: "Ustawienia zadania",
  identity: "Tożsamość",
  "strategy.ordered": "Po kolei",
  "reset.never": "Nigdy",
  "reset.daily": "Codziennie",
  "reset.weekly": "Co tydzień",
  "reset.monthly": "Co miesiąc",
  "reset.custom": "Cron…",
  resetTime: "Godzina",
  resetDay: "Dzień",
  resetDayOfMonth: "Dzień miesiąca",
  duplicate: "Duplikuj",
  cancel: "Anuluj",
  removeConfirm: "Usunąć „{{name}}”?",
  moreActions: "Więcej akcji",
  toComplete: "Do ukończenia",
  noObjectivesShort: "Brak celu",
  actionCount: "Akcje: {{count}}",
  actionCountOne: "1 akcja",
  eventCount: "Zdarzenia: {{count}}",
  tierCount: "Poziomy: {{count}}",
  noTimeLimit: "Bez limitu czasu",
  conditionCount: "Warunki: {{count}}",
  givenBy: "Daje {{npc}}",
  "stats.group": "Grupa zadań",
  "stats.noGroup": "Na tym serwerze nie ma jeszcze grup zadań.",
  "stats.started": "Rozpoczęte",
  "stats.completed": "Ukończone",
  "stats.abandoned": "Porzucone",
  "stats.expired": "Wygasłe",
  "stats.overPeriod": "w okresie",
  "stats.unavailable": "Nie udało się odczytać tych liczb.",
  "stats.funnel": "Postęp w grupie",
  "stats.allTime": "od początku, wszyscy gracze",
  "stats.funnelStarted": "Rozpoczęli {{quest}}",
  "stats.funnelCompleted": "Ukończyli {{quest}}",
  "stats.quests": "Zadania",
  "stats.questsHint": "posortowane według miejsc, w których gracze nie kończą",
  "stats.quest": "Zadanie",
  "stats.unfinished": "Nieukończone",
  "stats.inProgress": "Teraz w toku",
  "stats.median": "Mediana czasu",
  "stats.stuck": "Gdzie się zacinają",
  "stats.stuckHint": "etap, na którym jest teraz każde zadanie w toku",
  "stats.stage": "Etap",
  "stats.waiting": "Gracze na nim",
  "stats.medianWait": "Mediana czasu na nim",
  "stats.longestWait": "Najdłużej",
  "stats.nobodyStuck": "Żadne zadanie tej grupy nie jest w toku.",
  "stats.noQuestYet": "Nic nie zapisano dla tej grupy w tym okresie.",
  "stats.offline": "Serwer musi być online, aby obliczyć te liczby.",
  "stats.notComputed": "Te liczby wymagają bazy danych ArtisanQuests, która nie jest otwarta.",
  "stats.day": "d"
}, st = {
  kindLabel: "Grupos de missões",
  collection: "Grupos de missões",
  title: "Título",
  description: "Descrição",
  actorType: "Quem joga",
  "actor.player": "Cada jogador",
  "actor.global": "O servidor inteiro",
  "actor.guild": "Cada guilda",
  actorUnknown: 'Este servidor não tem o tipo de ator "{{type}}": falta o plugin dele.',
  reset: "Reinício do período",
  cron: "Agendamento (cron)",
  cronInvalid: "Um cron tem 5 campos: minuto hora dia mês dia-da-semana.",
  nextRun: "próximo: {{when}}",
  noReset: "Nunca reinicia",
  distribution: "Distribuição",
  strategy: "Como as missões são distribuídas",
  "strategy.none": "Todas de uma vez",
  "strategy.random": "Aleatoriamente",
  completedWhen: "Concluída se",
  completedWhenHint: "A missão conta como concluída assim que essas condições forem atendidas, jogada ou não, e a próxima vira a missão ativa. Enquanto não forem, ela continua a fazer.",
  completedWhenEmpty: "Só quando a missão é concluída",
  amount: "Missões distribuídas",
  triggers: "Distribuir quando",
  "trigger.actor_load": "o jogador entra",
  "trigger.period_reset": "o período reinicia",
  "trigger.quest_complete": "uma missão é concluída",
  perTier: "Missões por período",
  maxActive: "Ativas ao mesmo tempo",
  questsPerPeriod: "Missões por período",
  rotationsPerPeriod: "Rotações por período",
  noLimit: "Sem limite",
  rotationEnabled: "Rodar as missões",
  tiers: "Níveis",
  tierKey: "Chave",
  addTier: "Adicionar um nível",
  noTier: "Sem nível",
  quests: "Missões",
  questCount: "{{count}} missões",
  questCountOne: "1 missão",
  addQuest: "Nova missão",
  newQuestTitle: "Nova missão",
  remove: "Remover",
  key: "Chave",
  keyTaken: "Outra missão deste grupo já tem esta chave.",
  formerKeys: "Antes {{keys}}: os jogadores mantêm o progresso.",
  forgetFormerKeys: "Começar do zero em vez disso",
  keyChanged: "A chave muda de {{from}} para {{to}}.",
  keyChangeAsk: "O que acontece com o progresso que os jogadores têm nesta missão?",
  keyChangeKeep: "Manter",
  keyChangeKeepHint: "O progresso salvo em {{from}} passa para a nova chave (old_key é escrito). Feito uma vez por banco de dados quando o arquivo é publicado.",
  keyChangeReset: "Começar do zero",
  keyChangeResetHint: "A missão conta como nova: o progresso salvo em {{from}} fica onde está e não é mais usado.",
  keyChangeUnanswered: "Sem resposta, o progresso é mantido. A tela de publicação mostra quantos jogadores são afetados.",
  objectiveKeyTaken: "Outro objetivo desta missão tem esta chave: eles compartilhariam o progresso.",
  tier: "Nível",
  duration: "Limite de tempo",
  durationInvalid: "Escreva uma duração como 24h, 1h30m ou 90s.",
  stages: "Etapas",
  stage: "Etapa {{n}}",
  addStage: "Adicionar uma etapa",
  flow: "Ordem dos objetivos",
  "flow.parallel": "Em qualquer ordem",
  "flow.sequential": "Um depois do outro",
  addObjective: "Adicionar um objetivo",
  type: "Tipo",
  questEvents: "Eventos da missão",
  "questHook.start": "A missão começa",
  "questHook.objective_progress": "Um objetivo avança",
  "questHook.objective_complete": "Um objetivo é concluído",
  "questHook.complete": "A missão é concluída",
  addEvent: "Adicionar um evento…",
  removeEvent: "Remover este evento e suas ações",
  legacySteps: "Formato antigo do MSQuests, mantido como está: o servidor o converte ao carregar.",
  hooks: "Eventos do grupo",
  "hook.distribution": "Missões são distribuídas",
  "hook.actor_load": "Um jogador é carregado",
  "hook.quest_start": "Uma missão começa",
  "hook.objective_progress": "Um objetivo avança",
  "hook.objective_complete": "Um objetivo é concluído",
  "hook.quest_complete": "Uma missão é concluída",
  "hook.period_complete": "Todas as missões do período são concluídas",
  more: "Mais opções",
  objectiveKeyHint: "O progresso é salvo nesta chave: mudá-la reinicia o progresso dos jogadores que fazem esta missão.",
  stageName: "Nome da etapa",
  stageNameDefault: "Nome (padrão: Etapa {{n}})",
  questName: "Nome da missão",
  questDescription: "Descrição da missão",
  objectives: "Objetivos",
  missing: "A preencher: {{fields}}",
  kept: "Mantido como está: {{fields}}",
  preview: "No jogo",
  noQuests: "Nenhuma missão ainda.",
  "objective.block_break": "Quebrar blocos",
  "objective.craft_item": "Fabricar itens",
  "objective.harvest_crop": "Colher plantações",
  "objective.fishing": "Pescar",
  "objective.deliver_item": "Entregar itens",
  "objective.talk_npc": "Falar com um NPC",
  "objective.kill_entity": "Matar criaturas",
  "objective.breed_animal": "Criar animais",
  "objective.travel": "Viajar",
  "objective.execute_command": "Executar um comando",
  "objective.placeholder": "Atingir um valor de placeholder",
  "param.material": "Material",
  "param.item": "Item",
  "param.crop": "Plantação",
  "param.fish_type": "Peixe",
  "param.amount": "Quantidade",
  "param.itemKey": "Chave de item personalizado",
  "param.entity_type": "Entidade",
  "param.distance": "Distância (blocos)",
  "param.command": "Comando",
  "param.placeholder": "Placeholder",
  "param.value": "Valor",
  "param.npc": "NPC",
  "param.line": "O que o NPC diz",
  "param.missing_line": "O que o NPC diz enquanto faltam itens",
  giverLine: "O que o NPC diz para oferecê-la",
  lineHint: "Dito pelo orador do NPC, como uma página de conversa. Se houver uma conversa indicada ao lado, ela é tocada no lugar.",
  "param.conversation": "Conversa",
  "param.missing": "Conversa enquanto faltam itens",
  giverNpc: "Dada pelo NPC",
  giverConversation: "Conversa da oferta",
  giverDistributed: "Este grupo também distribui as missões sozinho: um jogador pode receber esta antes de encontrar o NPC.",
  any: "qualquer",
  groupSettings: "Configurações do grupo",
  questSettings: "Configurações da missão",
  identity: "Identidade",
  "strategy.ordered": "Em ordem",
  "reset.never": "Nunca",
  "reset.daily": "Todo dia",
  "reset.weekly": "Toda semana",
  "reset.monthly": "Todo mês",
  "reset.custom": "Cron…",
  resetTime: "Hora",
  resetDay: "Dia",
  resetDayOfMonth: "Dia do mês",
  duplicate: "Duplicar",
  cancel: "Cancelar",
  removeConfirm: "Remover “{{name}}”?",
  moreActions: "Mais ações",
  toComplete: "A concluir",
  noObjectivesShort: "Nenhum objetivo",
  actionCount: "{{count}} ações",
  actionCountOne: "1 ação",
  eventCount: "Eventos: {{count}}",
  tierCount: "Níveis: {{count}}",
  noTimeLimit: "Sem limite de tempo",
  conditionCount: "Condições: {{count}}",
  givenBy: "Dada por {{npc}}",
  "stats.group": "Grupo de missões",
  "stats.noGroup": "Nenhum grupo de missões neste servidor ainda.",
  "stats.started": "Iniciadas",
  "stats.completed": "Concluídas",
  "stats.abandoned": "Abandonadas",
  "stats.expired": "Expiradas",
  "stats.overPeriod": "no período",
  "stats.unavailable": "Não foi possível ler estes números.",
  "stats.funnel": "Avanço no grupo",
  "stats.allTime": "desde sempre, todos os jogadores",
  "stats.funnelStarted": "Iniciaram {{quest}}",
  "stats.funnelCompleted": "Concluíram {{quest}}",
  "stats.quests": "Missões",
  "stats.questsHint": "ordenadas por onde os jogadores não terminam",
  "stats.quest": "Missão",
  "stats.unfinished": "Não terminadas",
  "stats.inProgress": "Em andamento agora",
  "stats.median": "Tempo mediano",
  "stats.stuck": "Onde travam",
  "stats.stuckHint": "a etapa em que cada missão em andamento está agora",
  "stats.stage": "Etapa",
  "stats.waiting": "Jogadores nela",
  "stats.medianWait": "Tempo mediano nela",
  "stats.longestWait": "Máximo",
  "stats.nobodyStuck": "Nenhuma missão deste grupo está em andamento.",
  "stats.noQuestYet": "Nada registrado para este grupo no período.",
  "stats.offline": "O servidor precisa estar online para calcular estes números.",
  "stats.notComputed": "Estes números precisam do banco de dados do ArtisanQuests, que não está aberto.",
  "stats.day": "d"
}, ot = {
  kindLabel: "Группы квестов",
  collection: "Группы квестов",
  title: "Название",
  description: "Описание",
  actorType: "Кто играет",
  "actor.player": "Каждый игрок",
  "actor.global": "Весь сервер",
  "actor.guild": "Каждая гильдия",
  actorUnknown: "На этом сервере нет типа участника «{{type}}»: его плагин отсутствует.",
  reset: "Сброс периода",
  cron: "Расписание (cron)",
  cronInvalid: "В cron 5 полей: минута час день месяц день-недели.",
  nextRun: "следующий: {{when}}",
  noReset: "Никогда не сбрасывается",
  distribution: "Выдача",
  strategy: "Как выдаются квесты",
  "strategy.none": "Все сразу",
  "strategy.random": "Случайно",
  completedWhen: "Выполнен, если",
  completedWhenHint: "Квест считается выполненным, как только эти условия выполнены, пройден он или нет, и следующий становится активным квестом. Пока они не выполнены, он остаётся невыполненным.",
  completedWhenEmpty: "Только когда квест выполнен",
  amount: "Выдаваемые квесты",
  triggers: "Выдавать, когда",
  "trigger.actor_load": "игрок заходит",
  "trigger.period_reset": "период сбрасывается",
  "trigger.quest_complete": "квест выполнен",
  perTier: "Квестов за период",
  maxActive: "Активных одновременно",
  questsPerPeriod: "Квестов за период",
  rotationsPerPeriod: "Ротаций за период",
  noLimit: "Без ограничений",
  rotationEnabled: "Ротация квестов",
  tiers: "Уровни",
  tierKey: "Ключ",
  addTier: "Добавить уровень",
  noTier: "Без уровня",
  quests: "Квесты",
  questCount: "Квестов: {{count}}",
  questCountOne: "1 квест",
  addQuest: "Новый квест",
  newQuestTitle: "Новый квест",
  remove: "Удалить",
  key: "Ключ",
  keyTaken: "Этот ключ уже есть у другого квеста этой группы.",
  formerKeys: "Раньше {{keys}}: игроки сохраняют прогресс.",
  forgetFormerKeys: "Начать с нуля",
  keyChanged: "Ключ меняется с {{from}} на {{to}}.",
  keyChangeAsk: "Что будет с прогрессом игроков в этом квесте?",
  keyChangeKeep: "Сохранить",
  keyChangeKeepHint: "Прогресс, сохранённый под {{from}}, переходит к новому ключу (записывается old_key). Выполняется один раз для каждой базы данных при публикации файла.",
  keyChangeReset: "Начать с нуля",
  keyChangeResetHint: "Квест считается новым: прогресс, сохранённый под {{from}}, остаётся на месте и больше не используется.",
  keyChangeUnanswered: "Без ответа прогресс сохраняется. Экран публикации покажет, скольких игроков это касается.",
  objectiveKeyTaken: "Этот ключ есть у другой цели этого квеста: у них был бы общий прогресс.",
  tier: "Уровень",
  duration: "Ограничение времени",
  durationInvalid: "Укажи длительность, например 24h, 1h30m или 90s.",
  stages: "Этапы",
  stage: "Этап {{n}}",
  addStage: "Добавить этап",
  flow: "Порядок целей",
  "flow.parallel": "В любом порядке",
  "flow.sequential": "Одна за другой",
  addObjective: "Добавить цель",
  type: "Тип",
  questEvents: "События квеста",
  "questHook.start": "Квест начинается",
  "questHook.objective_progress": "Цель продвигается",
  "questHook.objective_complete": "Цель выполнена",
  "questHook.complete": "Квест выполнен",
  addEvent: "Добавить событие…",
  removeEvent: "Удалить это событие и его действия",
  legacySteps: "Старый формат MSQuests, сохранён как есть: сервер преобразует его при загрузке.",
  hooks: "События группы",
  "hook.distribution": "Квесты выданы",
  "hook.actor_load": "Игрок загружен",
  "hook.quest_start": "Квест начинается",
  "hook.objective_progress": "Цель продвигается",
  "hook.objective_complete": "Цель выполнена",
  "hook.quest_complete": "Квест выполнен",
  "hook.period_complete": "Все квесты периода выполнены",
  more: "Другие параметры",
  objectiveKeyHint: "Прогресс хранится под этим ключом: его изменение сбрасывает прогресс игроков, проходящих этот квест.",
  stageName: "Название этапа",
  stageNameDefault: "Название (по умолчанию: Этап {{n}})",
  questName: "Название квеста",
  questDescription: "Описание квеста",
  objectives: "Цели",
  missing: "Заполнить: {{fields}}",
  kept: "Сохранено как есть: {{fields}}",
  preview: "В игре",
  noQuests: "Квестов пока нет.",
  "objective.block_break": "Сломать блоки",
  "objective.craft_item": "Создать предметы",
  "objective.harvest_crop": "Собрать урожай",
  "objective.fishing": "Порыбачить",
  "objective.deliver_item": "Доставить предметы",
  "objective.talk_npc": "Поговорить с NPC",
  "objective.kill_entity": "Убить мобов",
  "objective.breed_animal": "Разводить животных",
  "objective.travel": "Пройти расстояние",
  "objective.execute_command": "Выполнить команду",
  "objective.placeholder": "Достичь значения плейсхолдера",
  "param.material": "Материал",
  "param.item": "Предмет",
  "param.crop": "Культура",
  "param.fish_type": "Рыба",
  "param.amount": "Количество",
  "param.itemKey": "Ключ своего предмета",
  "param.entity_type": "Существо",
  "param.distance": "Расстояние (блоки)",
  "param.command": "Команда",
  "param.placeholder": "Плейсхолдер",
  "param.value": "Значение",
  "param.npc": "NPC",
  "param.line": "Что говорит NPC",
  "param.missing_line": "Что говорит NPC, пока не хватает предметов",
  giverLine: "Что говорит NPC, предлагая его",
  lineHint: "Говорит собеседник NPC, как страницу разговора. Если рядом указан разговор, вместо этого играется он.",
  "param.conversation": "Разговор",
  "param.missing": "Разговор, пока не хватает предметов",
  giverNpc: "Выдаёт NPC",
  giverConversation: "Разговор с предложением",
  giverDistributed: "Эта группа также сама выдаёт свои квесты: игрок может получить этот квест до встречи с NPC.",
  any: "любой",
  groupSettings: "Настройки группы",
  questSettings: "Настройки квеста",
  identity: "Основное",
  "strategy.ordered": "По порядку",
  "reset.never": "Никогда",
  "reset.daily": "Каждый день",
  "reset.weekly": "Каждую неделю",
  "reset.monthly": "Каждый месяц",
  "reset.custom": "Cron…",
  resetTime: "Время",
  resetDay: "День",
  resetDayOfMonth: "День месяца",
  duplicate: "Дублировать",
  cancel: "Отмена",
  removeConfirm: "Удалить «{{name}}»?",
  moreActions: "Другие действия",
  toComplete: "Нужно выполнить",
  noObjectivesShort: "Нет целей",
  actionCount: "Действий: {{count}}",
  actionCountOne: "1 действие",
  eventCount: "Событий: {{count}}",
  tierCount: "Уровней: {{count}}",
  noTimeLimit: "Без ограничения времени",
  conditionCount: "Условий: {{count}}",
  givenBy: "Выдаёт {{npc}}",
  "stats.group": "Группа квестов",
  "stats.noGroup": "На этом сервере пока нет групп квестов.",
  "stats.started": "Начато",
  "stats.completed": "Выполнено",
  "stats.abandoned": "Брошено",
  "stats.expired": "Истекло",
  "stats.overPeriod": "за период",
  "stats.unavailable": "Не удалось прочитать эти данные.",
  "stats.funnel": "Прохождение группы",
  "stats.allTime": "за всё время, все игроки",
  "stats.funnelStarted": "Начали {{quest}}",
  "stats.funnelCompleted": "Выполнили {{quest}}",
  "stats.quests": "Квесты",
  "stats.questsHint": "отсортированы по тому, где игроки не доходят до конца",
  "stats.quest": "Квест",
  "stats.unfinished": "Не завершено",
  "stats.inProgress": "Сейчас в процессе",
  "stats.median": "Медианное время",
  "stats.stuck": "Где застревают",
  "stats.stuckHint": "этап, на котором сейчас находится каждый квест в процессе",
  "stats.stage": "Этап",
  "stats.waiting": "Игроков на нём",
  "stats.medianWait": "Медианное время на нём",
  "stats.longestWait": "Дольше всего",
  "stats.nobodyStuck": "Ни один квест этой группы сейчас не проходится.",
  "stats.noQuestYet": "За этот период для группы ничего не записано.",
  "stats.offline": "Для подсчёта этих данных сервер должен быть в сети.",
  "stats.notComputed": "Для этих данных нужна база данных ArtisanQuests, которая не открыта.",
  "stats.day": "д"
}, it = {
  kindLabel: "任务组",
  collection: "任务组",
  title: "标题",
  description: "描述",
  actorType: "谁来完成",
  "actor.player": "每个玩家",
  "actor.global": "整个服务器",
  "actor.guild": "每个公会",
  actorUnknown: "本服务器没有“{{type}}”执行者类型：缺少其插件。",
  reset: "周期重置",
  cron: "计划（cron）",
  cronInvalid: "cron 有 5 个字段：分 时 日 月 星期。",
  nextRun: "下次：{{when}}",
  noReset: "从不重置",
  distribution: "分发",
  strategy: "任务如何分发",
  "strategy.none": "一次全部",
  "strategy.random": "随机",
  completedWhen: "完成条件",
  completedWhenHint: "一旦这些条件成立，无论是否进行过，该任务都算完成，下一个任务成为当前任务。条件不成立时，任务仍待完成。",
  completedWhenEmpty: "仅在任务完成后",
  amount: "分发的任务数",
  triggers: "分发时机",
  "trigger.actor_load": "玩家加入时",
  "trigger.period_reset": "周期重置时",
  "trigger.quest_complete": "任务完成时",
  perTier: "每周期任务数",
  maxActive: "同时进行",
  questsPerPeriod: "每周期任务数",
  rotationsPerPeriod: "每周期轮换次数",
  noLimit: "无限制",
  rotationEnabled: "轮换任务",
  tiers: "档位",
  tierKey: "键",
  addTier: "添加档位",
  noTier: "无档位",
  quests: "任务",
  questCount: "{{count}} 个任务",
  questCountOne: "1 个任务",
  addQuest: "新任务",
  newQuestTitle: "新任务",
  remove: "移除",
  key: "键",
  keyTaken: "本组中另一个任务已使用此键。",
  formerKeys: "原为 {{keys}}：玩家保留其进度。",
  forgetFormerKeys: "改为从零开始",
  keyChanged: "键从 {{from}} 改为 {{to}}。",
  keyChangeAsk: "玩家在此任务上的进度怎么处理？",
  keyChangeKeep: "保留",
  keyChangeKeepHint: "保存在 {{from}} 下的进度转到新键（写入 old_key）。文件发布时每个数据库执行一次。",
  keyChangeReset: "从零开始",
  keyChangeResetHint: "该任务算作新任务：保存在 {{from}} 下的进度保留原处，不再使用。",
  keyChangeUnanswered: "不作选择则保留进度。发布界面会显示涉及多少玩家。",
  objectiveKeyTaken: "此任务中另一个目标已使用此键：它们会共享进度。",
  tier: "档位",
  duration: "时间限制",
  durationInvalid: "请填写时长，如 24h、1h30m 或 90s。",
  stages: "阶段",
  stage: "阶段 {{n}}",
  addStage: "添加阶段",
  flow: "目标顺序",
  "flow.parallel": "任意顺序",
  "flow.sequential": "依次进行",
  addObjective: "添加目标",
  type: "类型",
  questEvents: "任务事件",
  "questHook.start": "任务开始",
  "questHook.objective_progress": "目标有进展",
  "questHook.objective_complete": "目标完成",
  "questHook.complete": "任务完成",
  addEvent: "添加事件……",
  removeEvent: "移除此事件及其操作",
  legacySteps: "旧的 MSQuests 格式，原样保留：服务器加载时会转换。",
  hooks: "组事件",
  "hook.distribution": "分发任务",
  "hook.actor_load": "加载玩家",
  "hook.quest_start": "任务开始",
  "hook.objective_progress": "目标有进展",
  "hook.objective_complete": "目标完成",
  "hook.quest_complete": "任务完成",
  "hook.period_complete": "本周期的所有任务都已完成",
  more: "更多选项",
  objectiveKeyHint: "进度保存在此键下：更改它会重置正在进行此任务的玩家的进度。",
  stageName: "阶段名称",
  stageNameDefault: "名称（默认：阶段 {{n}}）",
  questName: "任务名称",
  questDescription: "任务描述",
  objectives: "目标",
  missing: "待填写：{{fields}}",
  kept: "原样保留：{{fields}}",
  preview: "游戏中",
  noQuests: "还没有任务。",
  "objective.block_break": "破坏方块",
  "objective.craft_item": "合成物品",
  "objective.harvest_crop": "收获作物",
  "objective.fishing": "钓鱼",
  "objective.deliver_item": "交付物品",
  "objective.talk_npc": "与 NPC 交谈",
  "objective.kill_entity": "击杀生物",
  "objective.breed_animal": "繁殖动物",
  "objective.travel": "行进",
  "objective.execute_command": "执行命令",
  "objective.placeholder": "达到占位符的值",
  "param.material": "材料",
  "param.item": "物品",
  "param.crop": "作物",
  "param.fish_type": "鱼",
  "param.amount": "数量",
  "param.itemKey": "自定义物品键",
  "param.entity_type": "实体",
  "param.distance": "距离（格）",
  "param.command": "命令",
  "param.placeholder": "占位符",
  "param.value": "值",
  "param.npc": "NPC",
  "param.line": "NPC 说的话",
  "param.missing_line": "缺少物品时 NPC 说的话",
  giverLine: "NPC 提供任务时说的话",
  lineHint: "由 NPC 的说话人说出，如同对话的一页。若旁边指定了对话，则改为播放该对话。",
  "param.conversation": "对话",
  "param.missing": "缺少物品时的对话",
  giverNpc: "由 NPC 发放",
  giverConversation: "提供任务的对话",
  giverDistributed: "本组也会自行分发任务：玩家可能在遇到 NPC 之前就收到此任务。",
  any: "任意",
  groupSettings: "组设置",
  questSettings: "任务设置",
  identity: "身份",
  "strategy.ordered": "按顺序",
  "reset.never": "从不",
  "reset.daily": "每天",
  "reset.weekly": "每周",
  "reset.monthly": "每月",
  "reset.custom": "Cron……",
  resetTime: "时间",
  resetDay: "日",
  resetDayOfMonth: "每月的日期",
  duplicate: "复制",
  cancel: "取消",
  removeConfirm: "移除“{{name}}”？",
  moreActions: "更多操作",
  toComplete: "待完成",
  noObjectivesShort: "无目标",
  actionCount: "{{count}} 个操作",
  actionCountOne: "1 个操作",
  eventCount: "事件：{{count}}",
  tierCount: "档位：{{count}}",
  noTimeLimit: "无时间限制",
  conditionCount: "条件：{{count}}",
  givenBy: "由 {{npc}} 发放",
  "stats.group": "任务组",
  "stats.noGroup": "本服务器还没有任务组。",
  "stats.started": "已开始",
  "stats.completed": "已完成",
  "stats.abandoned": "已放弃",
  "stats.expired": "已过期",
  "stats.overPeriod": "在此期间",
  "stats.unavailable": "无法读取这些数据。",
  "stats.funnel": "组内进度",
  "stats.allTime": "全部时间，所有玩家",
  "stats.funnelStarted": "开始 {{quest}}",
  "stats.funnelCompleted": "完成 {{quest}}",
  "stats.quests": "任务",
  "stats.questsHint": "按玩家未完成的位置排序",
  "stats.quest": "任务",
  "stats.unfinished": "未完成",
  "stats.inProgress": "当前进行中",
  "stats.median": "中位时间",
  "stats.stuck": "卡在哪里",
  "stats.stuckHint": "每个进行中任务当前所处的阶段",
  "stats.stage": "阶段",
  "stats.waiting": "停留玩家",
  "stats.medianWait": "停留中位时间",
  "stats.longestWait": "最长",
  "stats.nobodyStuck": "本组没有进行中的任务。",
  "stats.noQuestYet": "此期间本组没有记录。",
  "stats.offline": "服务器必须在线才能计算这些数据。",
  "stats.notComputed": "这些数据需要 ArtisanQuests 的数据库，但它未打开。",
  "stats.day": "天"
}, rt = { en: U, fr: nt, es: tt, pt: st, de: et, ru: ot, pl: at, zh: it };
function lt(e) {
  return { ...Object.fromEntries(Object.entries(rt).map(([n, a]) => [n, a[e] ?? U[e]])), en: U[e] };
}
const Oe = lt("kindLabel"), en = lt("collection"), xe = Lt({ en: U, fr: nt, es: tt, pt: st, de: et, ru: ot, pl: at, zh: it });
function ct(e) {
  const t = rt[e] ?? U;
  return (n, a) => {
    const s = t[n] ?? U[n] ?? n;
    return a ? s.replace(/\{\{(\w+)\}\}/g, (o, i) => String(a[i] ?? o)) : s;
  };
}
function S(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" ? String(e) : "";
}
function tn(e) {
  const t = [], n = {}, a = {};
  function s(o) {
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const d = Q(), u = {};
      for (const [c, p] of Object.entries(o)) u[c] = S(p);
      return a[d] = u, Object.keys(u).some((c) => c !== e.lang) && (t.push(d), n[d] = { ...u }), { key: d };
    }
    const i = typeof o == "string" ? /^\{i18n:(.+)\}$/.exec(o) : null;
    if (i) {
      t.push(i[1]);
      const d = e.translations?.[i[1]];
      return d && (a[i[1]] = { ...d }), { key: i[1] };
    }
    const l = Q();
    return a[l] = o == null || o === "" ? {} : { [e.lang]: S(o) }, { key: l };
  }
  return { text: s, i18nKeys: a, translatableKeys: t, mapsAsRead: n };
}
const ee = "quest_group", dt = "quest_groups", nn = "quests", Ce = "quest_group/v1";
function an(e) {
  const t = { ...E(e) };
  return typeof t.strategy == "string" && t.strategy.toLowerCase() === "ladder" && (t.strategy = "sequential"), t;
}
const be = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function ut(e = Date.now()) {
  let t = "", n = e;
  for (let o = 0; o < 10; o++)
    t = be[n % 32] + t, n = Math.floor(n / 32);
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  let s = "";
  for (let o = 0; o < 16; o++) s += be[a[o] % 32];
  return t + s;
}
function Y(e, t) {
  const n = new Set(t);
  if (!n.has(e)) return e;
  for (let a = 2; ; a++) if (!n.has(`${e}_${a}`)) return `${e}_${a}`;
}
function sn(e, t) {
  const n = new Set(t), a = new Uint8Array(4);
  for (; ; ) {
    crypto.getRandomValues(a);
    const s = Array.from(a, (i) => be[i % 32].toLowerCase()).join(""), o = `${ce(e)}_${s}`;
    if (!n.has(o)) return o;
  }
}
function pt(e) {
  return e.toLowerCase().replace(/[^a-z0-9_]/g, "_");
}
function ce(e) {
  return e.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "") || "quest";
}
function E(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? { ...e } : {};
}
function ge(e) {
  return Array.isArray(e) ? e : [];
}
function V(e, ...t) {
  const n = { ...e };
  for (const a of t) delete n[a];
  return n;
}
function on(e, t) {
  const { text: n, i18nKeys: a, translatableKeys: s, mapsAsRead: o } = tn(t), i = [], l = Object.entries(E(e.tiers)).map(([p, h]) => {
    const v = E(h);
    return { key: p, title: n(v.title), rest: V(v, "title") };
  }), d = /* @__PURE__ */ new Set(), u = ge(e.quests).map((p, h) => {
    const v = E(p), k = ge(v.stages).map((q, w) => {
      const N = E(q), _ = S(N.flow).toLowerCase();
      return {
        key: S(N.key) || `stage_${w + 1}`,
        title: n(N.title),
        flow: _ === "parallel" || _ === "sequential" ? _ : "",
        objectives: ge(N.objectives).map((R, m) => {
          const j = E(R);
          return {
            key: S(j.key) || `objective_${m + 1}`,
            savedKey: S(j.key) || void 0,
            type: S(j.type),
            params: V(j, "key", "type")
          };
        }),
        rest: V(N, "key", "title", "flow", "objectives")
      };
    }), y = S(v.key) || `quest_${h + 1}`, f = S(v.uid) || void 0;
    let b = f ?? y;
    return d.has(b) && (b = `${b}_${h}`), d.add(b), {
      key: y,
      uid: b,
      savedUid: f,
      savedKey: S(v.key) || void 0,
      oldKeys: gt(v.old_key),
      oldPlaces: ln(v.old_key),
      tier: S(v.tier),
      title: n(v.title),
      description: n(v.description),
      duration: S(v.duration),
      stages: k,
      rest: rn(v)
    };
  }), c = {
    id: S(e.id),
    projectId: t.projectId,
    uid: S(e.uid) || void 0,
    title: n(e.title),
    description: n(e.description),
    actorType: S(e.actor_type) || "player",
    reset: E(e.reset),
    limits: E(e.limits),
    rotation: E(e.rotation),
    distribution: an(e.distribution),
    tiers: l,
    quests: u,
    rest: mt(V(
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
  return e.schema !== void 0 && e.schema !== Ce && i.push(`schema: ${String(e.schema)}`), { doc: c, i18nKeys: a, translatableKeys: s, mapsAsRead: o, unsupported: i };
}
function mt(e) {
  return e.on !== void 0 && (e.actions == null && (e.actions = e.on), delete e.on), e;
}
function rn(e) {
  const t = mt(
    V(e, "key", "uid", "old_key", "tier", "title", "description", "duration", "stages", "reward_display")
  );
  if (t.rewards !== void 0) {
    const n = E(t.actions);
    n.complete == null && (t.actions = { ...n, complete: t.rewards }), delete t.rewards;
  }
  return t;
}
function gt(e) {
  return (Array.isArray(e) ? e : e == null ? [] : [e]).map((n) => S(n)).filter((n) => n !== "");
}
function ln(e) {
  return (Array.isArray(e) ? e : e == null ? [] : [e]).filter((n) => n !== null && typeof n == "object" && !Array.isArray(n));
}
function ht(e, t) {
  e.savedKey === void 0 || t === "" || t === e.key || e.oldKeys.includes(t) || e.oldKeys.push(t);
}
function yt(e, t) {
  const n = [];
  for (const a of [...e.oldKeys, e.savedKey ?? ""])
    a === "" || a === e.key || t.has(a) || n.includes(a) || n.push(a);
  return n;
}
function cn(e) {
  const t = e.savedKey;
  return t === void 0 || t === "" || t === e.key || e.keyChoice !== void 0 || e.oldKeys.includes(t) ? null : t;
}
function he(e, t) {
  if (t === "keep") {
    e.savedKey !== void 0 && ht(e, e.savedKey), e.keyChoice = "keep";
    return;
  }
  e.oldKeys = [], e.oldPlaces = [], e.savedKey = void 0, e.keyChoice = "reset";
}
function dn(e, t) {
  const n = [...yt(e, t), ...e.oldPlaces];
  return n.length === 0 ? void 0 : n.length === 1 ? n[0] : n;
}
function un(e, t) {
  const { old_key: n, ...a } = e.params, s = [];
  for (const i of [...gt(n), e.savedKey ?? ""])
    i === "" || i === e.key || t.has(i) || s.includes(i) || s.push(i);
  const o = s.length === 0 ? void 0 : s.length === 1 ? s[0] : s;
  return pn({ key: e.key, old_key: o, type: e.type, ...a });
}
function pn(e) {
  return e.old_key === void 0 && delete e.old_key, e;
}
function mn(e) {
  return typeof e == "string" ? e === "" : Object.values(e).every((t) => t === "");
}
function K(e) {
  const t = {};
  for (const [n, a] of Object.entries(e))
    a == null || a === "" || Array.isArray(a) && a.length === 0 || typeof a == "object" && !Array.isArray(a) && Object.keys(a).length === 0 || (t[n] = a);
  return t;
}
const gn = [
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
function hn(e, t) {
  const n = (c) => $t(t, c.key), a = (c) => {
    const p = n(c);
    return mn(p) ? void 0 : p;
  }, s = {};
  for (const c of e.tiers) s[c.key] = { ...c.rest, title: n(c.title) };
  const o = new Set(e.quests.map((c) => c.key)), i = e.quests.map((c) => {
    const p = new Set(c.stages.flatMap((h) => h.objectives.map((v) => v.key)));
    return K({
      key: c.key,
      uid: c.savedUid,
      old_key: dn(c, o),
      tier: c.tier,
      title: n(c.title),
      description: a(c.description),
      duration: c.duration,
      ...c.rest,
      stages: c.stages.map(
        (h) => K({
          key: h.key,
          title: a(h.title),
          flow: h.flow,
          ...h.rest,
          objectives: h.objectives.map((v) => un(v, p))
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
    reset: K(e.reset),
    limits: K(e.limits),
    rotation: K(e.rotation),
    distribution: K(e.distribution),
    tiers: s,
    quests: i
  }, d = {};
  for (const c of gn) c in l && (d[c] = l[c]);
  for (const c of Object.keys(l)) c in d || (d[c] = l[c]);
  const u = K(d);
  return u.quests = i, u;
}
function* yn(e) {
  const t = `${dt}.${e.id}`;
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
    const s = e.quests[a], o = n.has(s.key) ? `${s.key}_${a}` : s.key;
    n.add(s.key);
    const i = `${t}.quests.${o}`;
    yield {
      lText: s.title,
      key: `${i}.title`,
      path: `quests[${a}].title`,
      kind: "quest.title"
    }, yield {
      lText: s.description,
      key: `${i}.description`,
      path: `quests[${a}].description`,
      kind: "quest.description"
    };
    const l = /* @__PURE__ */ new Set();
    for (let d = 0; d < s.stages.length; d++) {
      const u = s.stages[d], c = l.has(u.key) ? `${u.key}_${d}` : u.key;
      l.add(u.key), yield {
        lText: u.title,
        key: `${i}.stages.${c}.title`,
        path: `quests[${a}].stages[${d}].title`,
        kind: "quest.stage"
      };
    }
  }
}
function De(e) {
  return !!e && typeof e == "object" && !Array.isArray(e) && "type" in e;
}
function fn(e) {
  const t = Array.isArray(e) ? e : e == null ? [] : [e];
  return {
    chain: t.filter((n) => !De(n)),
    legacy: t.filter(De)
  };
}
function Re(e, t) {
  const n = [...e, ...t];
  return n.length ? n : void 0;
}
function vn(e) {
  const t = String(e.type), n = e.command ?? e.message ?? e.title ?? e.material;
  return typeof n == "string" ? `${t} · ${n}` : t;
}
const bn = [
  "distribution",
  "actor_load",
  "quest_start",
  "objective_progress",
  "objective_complete",
  "quest_complete",
  "period_complete"
], kn = ["start", "objective_progress", "objective_complete", "complete"], ft = {
  started: "quests:started",
  completed: "quests:completed",
  abandoned: "quests:abandoned",
  expired: "quests:expired"
}, se = Object.keys(ft), qn = "quests:progress", jn = "quests:stuck", W = (e) => typeof e == "number" && Number.isFinite(e) ? e : 0;
function wn(e) {
  return e.map((t) => ({
    quest: String(t.quest ?? ""),
    started: W(t.started),
    inProgress: W(t.in_progress),
    completed: W(t.completed),
    medianSeconds: typeof t.median_seconds == "number" ? t.median_seconds : null
  }));
}
function xn(e) {
  return e.map((t) => ({
    quest: String(t.quest ?? ""),
    stage: String(t.stage ?? ""),
    players: W(t.players),
    medianSeconds: W(t.median_seconds),
    longestSeconds: W(t.longest_seconds)
  }));
}
function Cn(e, t, n) {
  const a = (o, i) => t[o]?.find((l) => l.value === i)?.count ?? 0, s = e.map((o) => o.key);
  for (const o of se)
    for (const i of t[o] ?? []) s.includes(i.value) || s.push(i.value);
  return s.map((o) => {
    const i = a("started", o), l = a("completed", o), d = n.find((u) => u.quest === o);
    return {
      key: o,
      started: i,
      completed: l,
      abandoned: a("abandoned", o),
      expired: a("expired", o),
      unfinished: i > 0 ? Math.max(0, 1 - l / i) : null,
      inProgress: d?.inProgress ?? 0,
      medianSeconds: d?.medianSeconds ?? null
    };
  });
}
const Le = (e) => (e ?? []).reduce((t, n) => t + n.count, 0);
function Nn(e) {
  return e.distribution.strategy === "sequential";
}
function _n(e, t) {
  const n = e[0];
  if (!n) return [];
  const a = (o) => t.find((i) => i.quest === o), s = a(n.key)?.started ?? 0;
  return s === 0 ? [] : [
    { key: n.key, kind: "started", value: s },
    ...e.map((o) => ({ key: o.key, kind: "completed", value: a(o.key)?.completed ?? 0 }))
  ];
}
function zn(e, t = "d") {
  const n = Math.max(0, Math.round(e));
  if (n < 60) return `${n} s`;
  const a = Math.round(n / 60);
  if (a < 60) return `${a} min`;
  const s = Math.floor(a / 60);
  if (s < 24) return a % 60 === 0 ? `${s} h` : `${s} h ${String(a % 60).padStart(2, "0")}`;
  const o = Math.floor(s / 24);
  return s % 24 === 0 ? `${o} ${t}` : `${o} ${t} ${s % 24} h`;
}
function Sn(e, t, n) {
  if (t === void 0 || t === 0) return null;
  const a = (e - t) / t, s = new Intl.NumberFormat(n, { style: "percent", maximumFractionDigits: 0 }).format(Math.abs(a));
  return `${a >= 0 ? "▲" : "▼"} ${s}`;
}
const vt = `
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
function En(e) {
  Fe("msquests", vt);
  const t = xe(), n = Kt(ee).map((o) => ({
    group: o.document,
    project: o.project
  })), a = n.find((o) => o.group.id === e.focus) ?? n[0];
  if (!a) return /* @__PURE__ */ r("p", { className: "aq-stats-empty", children: t("stats.noGroup") });
  const s = (o) => T(o.project, o.group.title.key, e.lang) || o.group.id;
  return /* @__PURE__ */ g("div", { className: "aq-stats", children: [
    /* @__PURE__ */ g("label", { className: "aq-stats-pick", children: [
      /* @__PURE__ */ r("span", { className: "aq-h", children: t("stats.group") }),
      /* @__PURE__ */ r(
        "select",
        {
          className: "select",
          value: a.group.id,
          onChange: (o) => e.onFocus(o.target.value),
          children: n.map((o) => /* @__PURE__ */ r("option", { value: o.group.id, children: s(o) }, o.group.id))
        }
      )
    ] }),
    /* @__PURE__ */ r(An, { ...e, group: a.group, project: a.project }, a.group.id)
  ] });
}
function An({
  serverId: e,
  period: t,
  player: n,
  compare: a,
  lang: s,
  group: o,
  project: i
}) {
  const l = xe(), d = `${e}|${o.id}`, u = (m, j) => Promise.all(
    se.map(
      (x) => Qt(e, { event: ft[x], from: m, to: j, player: n, dims: { group: o.id } }, "quest")
    )
  ).then((x) => Object.fromEntries(se.map(($, te) => [$, x[te] ?? []]))), c = ne(
    `${d}|${t.from}|${t.to}|${n ?? ""}`,
    () => u(t.from, t.to)
  ), p = ne(
    `${d}|${t.previous.from}|${t.previous.to}|${n ?? ""}|${a}`,
    () => a ? u(t.previous.from, t.previous.to) : Promise.resolve(void 0)
  ), h = ne(
    `${d}|progress`,
    () => Te(e, qn, { group: o.id }).then((m) => wn(m.rows))
  ), v = ne(
    `${d}|stuck`,
    () => Te(e, jn, { group: o.id }).then((m) => xn(m.rows))
  ), k = (m) => {
    const j = o.quests.find((x) => x.key === m);
    return j && T(i, j.title.key, s) || m;
  }, y = (m, j) => {
    const x = o.quests.find(($) => $.key === m)?.stages.find(($) => $.key === j);
    return x && T(i, x.title.key, s) || j;
  }, f = (m) => new Intl.NumberFormat(s).format(m), b = (m) => new Intl.NumberFormat(s, { style: "percent", maximumFractionDigits: 0 }).format(m), q = (m) => m === null ? "–" : zn(m, l("stats.day"));
  if (c.error) return /* @__PURE__ */ r("p", { className: "aq-stats-empty", children: l("stats.unavailable") });
  const w = Cn(o.quests, c.data ?? {}, h.data ?? []), N = Nn(o) ? _n(o.quests, h.data ?? []) : [], _ = (m) => m === void 0 ? null : l(
    m === "server_offline" ? "stats.offline" : m === "unknown_query" ? "stats.notComputed" : "stats.unavailable"
  ), R = {
    started: void 0,
    completed: !0,
    abandoned: !1,
    expired: !1
  };
  return /* @__PURE__ */ g(L, { children: [
    /* @__PURE__ */ r("div", { className: "aq-stats-cards", children: se.map((m) => {
      const j = Le(c.data?.[m]), x = Sn(j, p.data ? Le(p.data[m]) : void 0, s), $ = x?.startsWith("▲") ?? !1, te = R[m];
      return /* @__PURE__ */ r(
        Mt,
        {
          label: l(`stats.${m}`),
          value: c.data ? f(j) : "…",
          sub: l("stats.overPeriod"),
          trend: x === null ? void 0 : {
            label: x,
            tone: te === void 0 ? "default" : $ === te ? "positive" : "negative"
          }
        },
        m
      );
    }) }),
    N.length > 0 && /* @__PURE__ */ r(me, { title: l("stats.funnel"), hint: l("stats.allTime"), children: /* @__PURE__ */ r(
      Ht,
      {
        steps: N.map((m) => ({
          id: `${m.kind}:${m.key}`,
          label: l(m.kind === "started" ? "stats.funnelStarted" : "stats.funnelCompleted", {
            quest: k(m.key)
          }),
          value: m.value
        })),
        formatValue: f,
        formatShare: b
      }
    ) }),
    /* @__PURE__ */ g(me, { title: l("stats.quests"), hint: l("stats.questsHint"), children: [
      w.length === 0 ? /* @__PURE__ */ r("p", { className: "aq-stats-empty", children: l("stats.noQuestYet") }) : /* @__PURE__ */ r(
        Pe,
        {
          rows: w,
          rowId: (m) => m.key,
          initialSort: "unfinished",
          columns: Tn(l, k, f, b, q)
        }
      ),
      h.error && /* @__PURE__ */ r("p", { className: "aq-hint", children: _(h.error) })
    ] }),
    /* @__PURE__ */ r(me, { title: l("stats.stuck"), hint: l("stats.stuckHint"), children: v.error ? /* @__PURE__ */ r("p", { className: "aq-stats-empty", children: _(v.error) }) : v.data && v.data.length === 0 ? /* @__PURE__ */ r("p", { className: "aq-stats-empty", children: l("stats.nobodyStuck") }) : /* @__PURE__ */ r(
      Pe,
      {
        rows: v.data ?? [],
        rowId: (m) => `${m.quest}/${m.stage}`,
        initialSort: "players",
        columns: [
          { id: "quest", label: l("stats.quest"), value: (m) => k(m.quest) },
          { id: "stage", label: l("stats.stage"), value: (m) => y(m.quest, m.stage) },
          {
            id: "players",
            label: l("stats.waiting"),
            align: "right",
            value: (m) => m.players,
            render: (m) => f(m.players)
          },
          {
            id: "median",
            label: l("stats.medianWait"),
            align: "right",
            value: (m) => m.medianSeconds,
            render: (m) => q(m.medianSeconds)
          },
          {
            id: "longest",
            label: l("stats.longestWait"),
            align: "right",
            value: (m) => m.longestSeconds,
            render: (m) => q(m.longestSeconds)
          }
        ]
      }
    ) })
  ] });
}
function Tn(e, t, n, a, s) {
  const o = (i, l) => ({
    id: i,
    label: l,
    align: "right",
    value: (d) => d[i],
    render: (d) => n(d[i])
  });
  return [
    { id: "quest", label: e("stats.quest"), value: (i) => t(i.key) },
    o("started", e("stats.started")),
    o("completed", e("stats.completed")),
    {
      id: "unfinished",
      label: e("stats.unfinished"),
      align: "right",
      // A quest nobody started sorts last: it has nothing to say about where players stop.
      value: (i) => i.unfinished ?? -1,
      render: (i) => i.unfinished === null ? "–" : a(i.unfinished)
    },
    o("abandoned", e("stats.abandoned")),
    o("expired", e("stats.expired")),
    o("inProgress", e("stats.inProgress")),
    {
      id: "median",
      label: e("stats.median"),
      align: "right",
      value: (i) => i.medianSeconds ?? -1,
      render: (i) => s(i.medianSeconds)
    }
  ];
}
function X({ open: e }) {
  return /* @__PURE__ */ r(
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
      children: /* @__PURE__ */ r("path", { d: "M6 3l5 5-5 5" })
    }
  );
}
function z({ tone: e, title: t, children: n }) {
  return /* @__PURE__ */ r("span", { className: `aq-chip${e ? ` is-${e}` : ""}`, title: t, children: n });
}
function Pn() {
  return /* @__PURE__ */ g("svg", { "aria-hidden": "true", width: "16", height: "16", viewBox: "0 0 16 16", fill: "currentColor", children: [
    /* @__PURE__ */ r("circle", { cx: "3", cy: "8", r: "1.5" }),
    /* @__PURE__ */ r("circle", { cx: "8", cy: "8", r: "1.5" }),
    /* @__PURE__ */ r("circle", { cx: "13", cy: "8", r: "1.5" })
  ] });
}
function de({
  label: e,
  onClick: t,
  disabled: n,
  expanded: a,
  children: s
}) {
  return /* @__PURE__ */ r(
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
function On({
  label: e,
  children: t
}) {
  const [n, a] = O(!1), s = Xe(null);
  return we(() => {
    if (!n) return;
    const o = (l) => {
      s.current?.contains(l.target) || a(!1);
    }, i = (l) => {
      l.key === "Escape" && (l.preventDefault(), a(!1));
    };
    return window.addEventListener("mousedown", o), window.addEventListener("keydown", i, !0), () => {
      window.removeEventListener("mousedown", o), window.removeEventListener("keydown", i, !0);
    };
  }, [n]), /* @__PURE__ */ g("div", { className: "aq-menu-anchor", ref: s, children: [
    /* @__PURE__ */ r(de, { label: e, expanded: n, onClick: () => a(!n), children: /* @__PURE__ */ r(Pn, {}) }),
    n && /* @__PURE__ */ r("div", { className: "aq-menu", role: "menu", children: t(() => a(!1)) })
  ] });
}
function C(e, t, n) {
  n === void 0 || n === "" ? delete e[t] : e[t] = n;
}
function Ne(e, t, n) {
  if (n < 0 || n >= e.length) return;
  const [a] = e.splice(t, 1);
  e.splice(n, 0, a);
}
function bt(e) {
  const t = /* @__PURE__ */ new Set();
  return e.map((n, a) => {
    const s = t.has(n) ? `${n}#${a}` : n;
    return t.add(n), s;
  });
}
function kt(e) {
  return {
    key: `stage_${e}`,
    title: { key: Q() },
    flow: "parallel",
    objectives: [],
    rest: {}
  };
}
const M = { name: "amount", kind: "int", required: !0 }, _e = [
  { type: "block_break", icon: "⛏", params: [{ name: "material", kind: "material" }, M] },
  {
    type: "craft_item",
    icon: "⚒",
    params: [{ name: "item", kind: "item", legacy: "material" }, M]
  },
  {
    type: "harvest_crop",
    icon: "🌾",
    params: [{ name: "crop", kind: "material", required: !0 }, M]
  },
  {
    type: "fishing",
    icon: "🎣",
    params: [{ name: "item", kind: "item", legacy: "fish_type" }, M]
  },
  {
    type: "deliver_item",
    icon: "📦",
    params: [
      { name: "item", kind: "item", legacy: "material" },
      M,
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
  { type: "kill_entity", icon: "⚔", params: [{ name: "entity_type", kind: "entity" }, M] },
  { type: "breed_animal", icon: "♥", params: [{ name: "entity_type", kind: "entity" }, M] },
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
function B(e) {
  return _e.find((t) => t.type === e);
}
function qt(e) {
  const t = {};
  for (const n of B(e)?.params ?? [])
    n.kind === "int" && (t[n.name] = 1);
  return t;
}
function ue(e) {
  return e.amount ?? e.distance;
}
function ze(e, t) {
  const n = e[t.name];
  if (n && typeof n == "object" && !Array.isArray(n)) return n;
  const a = t.legacy ? e[t.legacy] : void 0;
  return typeof a == "string" && a !== "" ? { material: a } : {};
}
function Dn(e, t, n, a) {
  t.legacy && delete e[t.legacy];
  const s = !n || Object.keys(n).length === 0;
  s ? delete e[t.name] : e[t.name] = n, s || a === void 0 ? delete e.match : e.match = a;
}
function jt(e) {
  const t = e.title;
  if (typeof t == "string" && t.trim() !== "") return t.replace(/<[^>]*>/g, "");
  const n = e.material ?? e.item;
  return typeof n == "string" ? n : "";
}
function Se(e, t) {
  const n = B(e);
  return n ? n.params.filter((a) => a.kind !== "int" && a.kind !== "line").map((a) => a.kind === "item" ? jt(ze(t, a)) : t[a.name]).filter((a) => typeof a == "string" && a !== "").join(" = ") : Object.keys(t).map((a) => t[a]).filter((a) => typeof a == "string" && a !== "").join(" = ");
}
function wt(e, t) {
  return (B(e)?.params ?? []).filter((n) => n.required && (t[n.name] === void 0 || t[n.name] === "")).map((n) => n.name);
}
const Rn = [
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
], Ln = "#f59e0b";
function ie(e, t) {
  return B(t) ? e(`objective.${t}`) : t;
}
function re(e, t) {
  const n = Se(t.type, t.params), a = ue(t.params);
  return `${ie(e, t.type)}${n ? ` · ${n}` : ""}${a !== void 0 ? ` · 0/${String(a)}` : ""}`;
}
function I(e) {
  return e.replace(/<[^<>]*>/g, "").trim();
}
function Ee(e) {
  const t = e.distribution?.strategy;
  return typeof t == "string" && ["sequential", "ladder"].includes(t.toLowerCase());
}
function $n(e, t, n) {
  const a = ct(n), s = Ee(e);
  return e.quests.map((o, i) => {
    const l = T(t, o.title.key, n);
    return {
      id: o.uid,
      label: I(l) || o.key,
      detail: o.tier || void 0,
      caption: Kn(a, o),
      marker: s ? String(i + 1) : void 0,
      hover: {
        title: l || o.key,
        text: T(t, o.description.key, n) || void 0,
        lines: Mn(a, o, t, n)
      }
    };
  });
}
function Kn(e, t) {
  const n = t.stages.flatMap((o) => o.objectives), a = n[0];
  if (!a) return;
  const s = n.length - 1;
  return s > 0 ? `${re(e, a)} +${String(s)}` : re(e, a);
}
function Mn(e, t, n, a) {
  const s = t.stages.length > 1;
  return t.stages.flatMap(
    (o, i) => o.objectives.map((l) => {
      const d = re(e, l);
      return s ? `<gray>${I(T(n, o.title.key, a)) || e("stage", { n: i + 1 })} ·</gray> ${d}` : d;
    })
  );
}
function Hn(e, t) {
  const n = ct(t), a = typeof e.distribution?.strategy == "string" ? e.distribution.strategy.toLowerCase() : "", s = e.quests.length, o = s === 1 ? n("questCountOne") : n("questCount", { count: s }), i = a === "sequential" || a === "ladder" ? "ordered" : a;
  return ["none", "ordered", "random"].includes(i) ? `${o} · ${n(`strategy.${i}`).toLowerCase()}` : o;
}
function Qn(e, t) {
  const n = ue(t.params), a = Se(t.type, t.params), s = n !== void 0 ? String(n) : "", o = s && a ? `${s} × ${a}` : s || a;
  return o ? `${ie(e, t.type)} · ${o}` : ie(e, t.type);
}
function xt(e) {
  return e.stages.flatMap((t) => t.objectives);
}
function In(e) {
  const t = xt(e), n = t.map((a) => a.key);
  return t.some(
    (a) => wt(a.type, a.params).length > 0 || n.indexOf(a.key) !== n.lastIndexOf(a.key)
  );
}
function Wn(e) {
  return Object.values(E(e.rest.actions)).reduce(
    (t, n) => t + (Array.isArray(n) ? n.length : n == null ? 0 : 1),
    0
  );
}
function Ct(e) {
  const t = e.completed_when;
  return Array.isArray(t) ? t : t ? [t] : [];
}
function $e(e) {
  const t = e.map((n) => {
    if (typeof n == "string") return n;
    const a = n && typeof n == "object" ? n.expression : void 0;
    return typeof a == "string" ? a : null;
  });
  return t.every((n) => n !== null) ? t.join(" · ") : null;
}
function Gn(e, t, n) {
  const a = structuredClone(e);
  a.uid = ut(), a.savedUid = void 0, a.savedKey = void 0, a.oldKeys = [], a.oldPlaces = [];
  for (const s of a.stages)
    for (const o of s.objectives)
      o.savedKey = void 0, delete o.params.old_key;
  a.key = Y(`${e.key}_copy`, t), a.title = n(e.title), a.description = n(e.description);
  for (const [s, o] of a.stages.entries()) o.title = n(e.stages[s].title);
  return a;
}
const Ke = ["player", "global"], ye = /* @__PURE__ */ new Set();
function Un(e, t, n) {
  if (n && n.length > 0)
    return t && !n.includes(t) ? [...n, t] : [...n];
  const a = e?.documents?.[ee];
  for (const s of Array.isArray(a) ? a : []) {
    const o = s.actorType;
    typeof o == "string" && o && ye.add(o);
  }
  return t && ye.add(t), [...Ke, ...[...ye].filter((s) => !Ke.includes(s)).sort()];
}
function Nt(e, t) {
  if (typeof e == "string") return e === "" ? {} : { [t]: e };
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const n = {};
  for (const [a, s] of Object.entries(e))
    typeof s == "string" && s !== "" && (n[a] = s);
  return n;
}
function Fn(e, t, n, a) {
  const s = Nt(e, t);
  return a === "" ? delete s[n] : s[n] = a, Object.keys(s).length > 0 ? s : void 0;
}
const _t = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  fr: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"]
}, Bn = /^\d+$/;
function fe(e, t, n) {
  const a = String(n).padStart(2, "0");
  return e === "fr" ? n === 0 ? `${t} h` : `${t} h ${a}` : `${String(t).padStart(2, "0")}:${a}`;
}
function P(e, t, n) {
  return Bn.test(e) && Number(e) >= t && Number(e) <= n;
}
function ve(e) {
  return e.trim().split(/\s+/).length === 5;
}
function Zn(e, t) {
  const n = t === "fr", a = e.trim().split(/\s+/);
  if (a.length !== 5) return null;
  const [s, o, i, l, d] = a;
  if (l !== "*") return null;
  const u = /^\*\/(\d+)$/;
  if (i === "*" && d === "*") {
    if (P(s, 0, 59) && P(o, 0, 23))
      return n ? `tous les jours à ${fe(t, +o, +s)}` : `every day at ${fe(t, +o, +s)}`;
    const p = u.exec(o);
    if (P(s, 0, 59) && p)
      return n ? `toutes les ${p[1]} h, à la minute ${s}` : `every ${p[1]} hours, at minute ${s}`;
    if (P(s, 0, 59) && o === "*")
      return n ? `toutes les heures, à la minute ${s}` : `every hour, at minute ${s}`;
    const h = u.exec(s);
    return h && o === "*" ? n ? `toutes les ${h[1]} minutes` : `every ${h[1]} minutes` : null;
  }
  if (!P(s, 0, 59) || !P(o, 0, 23)) return null;
  const c = fe(t, +o, +s);
  if (i === "*" && P(d, 0, 7)) {
    const p = _t[n ? "fr" : "en"][Number(d) % 7];
    return n ? `chaque ${p} à ${c}` : `every ${p} at ${c}`;
  }
  return d === "*" && P(i, 1, 31) ? n ? `le ${i === "1" ? "1er" : i} de chaque mois à ${c}` : `on day ${i} of each month at ${c}` : null;
}
function Z(e, t, n) {
  const a = /* @__PURE__ */ new Set();
  for (const s of e.split(",")) {
    const o = /^(\*|(\d+)(?:-(\d+))?)(?:\/(\d+))?$/.exec(s);
    if (!o) return null;
    const i = o[4] ? Number(o[4]) : 1, l = o[1] === "*" ? t : Number(o[2]), d = o[1] === "*" ? n : o[3] ? Number(o[3]) : o[4] ? n : l;
    if (i < 1 || l < t || d > n || l > d) return null;
    for (let u = l; u <= d; u += i) a.add(u);
  }
  return a;
}
function Vn(e, t) {
  const n = e.trim().split(/\s+/);
  if (n.length !== 5) return null;
  const a = Z(n[0], 0, 59), s = Z(n[1], 0, 23), o = Z(n[2], 1, 31), i = Z(n[3], 1, 12), l = Z(n[4], 0, 7);
  if (!a || !s || !o || !i || !l) return null;
  l.has(7) && l.add(0);
  const d = n[2] === "*", u = n[4] === "*", c = (v) => d && u ? !0 : d ? l.has(v.getDay()) : u ? o.has(v.getDate()) : o.has(v.getDate()) || l.has(v.getDay()), p = new Date(t.getTime());
  p.setSeconds(0, 0), p.setMinutes(p.getMinutes() + 1);
  const h = t.getTime() + 366 * 24 * 3600 * 1e3;
  for (; p.getTime() <= h; ) {
    if (!i.has(p.getMonth() + 1) || !c(p)) {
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
function Jn(e) {
  const t = e.trim().split(/\s+/);
  if (e.trim() === "") return { kind: "never" };
  if (t.length !== 5) return { kind: "custom" };
  const [n, a, s, o, i] = t;
  if (o !== "*" || !P(n, 0, 59) || !P(a, 0, 23)) return { kind: "custom" };
  const l = `${a.padStart(2, "0")}:${n.padStart(2, "0")}`;
  return s === "*" && i === "*" ? { kind: "daily", time: l } : s === "*" && P(i, 0, 7) ? { kind: "weekly", time: l, day: Number(i) % 7 } : i === "*" && P(s, 1, 31) ? { kind: "monthly", time: l, day: Number(s) } : { kind: "custom" };
}
function Yn(e) {
  if (e.kind === "never") return "";
  if (e.kind === "custom") return null;
  const t = /^(\d{1,2}):(\d{2})$/.exec(e.time), n = t ? Math.min(23, Number(t[1])) : 4, a = t ? Math.min(59, Number(t[2])) : 0;
  return e.kind === "daily" ? `${a} ${n} * * *` : e.kind === "weekly" ? `${a} ${n} * * ${e.day}` : `${a} ${n} ${Math.min(31, Math.max(1, e.day))} * *`;
}
function Xn(e) {
  return _t[e === "fr" ? "fr" : "en"];
}
function ea(e) {
  const t = zt(e);
  return t !== "" && t !== "none";
}
function zt(e) {
  return typeof e.strategy == "string" ? e.strategy.toLowerCase() : "";
}
function St(e, t) {
  return t === "player" || t === "global" || t === "guild" ? e(`actor.${t}`) : t;
}
const ta = "quests:actor_types";
function le(e) {
  const t = zt(e);
  return t === "sequential" || t === "ladder" ? "ordered" : t === "none" || t === "random" ? t : "";
}
function na({ ctx: e, group: t }) {
  const { t: n } = e, a = Be(), s = typeof t.reset.cron == "string" ? t.reset.cron : "", o = le(t.distribution), i = Object.keys(E(t.rest.actions)).length, l = s ? Zn(s, a) ?? s : n("noReset");
  return /* @__PURE__ */ g("span", { className: "aq-chips", children: [
    /* @__PURE__ */ r(z, { children: St(n, t.actorType) }),
    o && /* @__PURE__ */ r(z, { children: n(`strategy.${o}`) }),
    /* @__PURE__ */ r(z, { children: l.charAt(0).toUpperCase() + l.slice(1) }),
    t.tiers.length > 0 && /* @__PURE__ */ r(z, { children: n("tierCount", { count: t.tiers.length }) }),
    i > 0 && /* @__PURE__ */ r(z, { children: n("eventCount", { count: i }) })
  ] });
}
function Ae({
  t: e,
  label: t,
  sure: n,
  onRemove: a
}) {
  const [s, o] = O(!1);
  return s ? /* @__PURE__ */ g("span", { className: "aq-confirm", children: [
    /* @__PURE__ */ r(G, { size: "sm", variant: "ghost", onClick: () => o(!1), children: e("cancel") }),
    /* @__PURE__ */ r("button", { type: "button", className: "aq-danger", onClick: a, children: e("remove") })
  ] }) : /* @__PURE__ */ r(de, { label: t, onClick: () => n ? a() : o(!0), children: "×" });
}
function aa({
  ctx: e,
  value: t,
  onChange: n
}) {
  const { chain: a, legacy: s } = fn(t);
  return /* @__PURE__ */ g("div", { className: "aq-chain", children: [
    /* @__PURE__ */ r(
      It,
      {
        projectId: e.projectId,
        value: a,
        onChange: (o) => n(Re(o, s))
      }
    ),
    s.length > 0 && /* @__PURE__ */ r("div", { className: "aq-legacy", title: e.t("legacySteps"), children: s.map((o, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: a step has no identity
      /* @__PURE__ */ g("div", { className: "aq-legacy-row", children: [
        /* @__PURE__ */ r("code", { children: vn(o) }),
        /* @__PURE__ */ r(
          de,
          {
            label: e.t("remove"),
            onClick: () => n(Re(a, s.filter((l, d) => d !== i))),
            children: "×"
          }
        )
      ] }, i)
    )) })
  ] });
}
function Et({
  ctx: e,
  title: t,
  hooks: n,
  label: a,
  value: s,
  onChange: o
}) {
  const { t: i } = e, l = E(s), [d, u] = O([]), [c, p] = O(null), h = n.filter((k) => l[k] != null || d.includes(k)), v = n.filter((k) => !h.includes(k));
  return /* @__PURE__ */ g(L, { children: [
    /* @__PURE__ */ g("div", { className: "aq-block-head", children: [
      /* @__PURE__ */ r("span", { className: "aq-eyebrow", children: t }),
      v.length > 0 && /* @__PURE__ */ g(
        "select",
        {
          className: "select aq-event-add",
          "aria-label": i("addEvent"),
          value: "",
          onChange: (k) => {
            const y = v.find((f) => f === k.target.value);
            y && (u((f) => [...f, y]), p(y));
          },
          children: [
            /* @__PURE__ */ g("option", { value: "", children: [
              "+ ",
              i("addEvent")
            ] }),
            v.map((k) => /* @__PURE__ */ r("option", { value: k, children: a(k) }, k))
          ]
        }
      )
    ] }),
    h.map((k) => {
      const y = c === k, f = Array.isArray(l[k]) ? l[k].length : l[k] ? 1 : 0;
      return /* @__PURE__ */ g("div", { className: `aq-line${y ? " is-open" : ""}`, children: [
        /* @__PURE__ */ g("div", { className: "aq-line-head", children: [
          /* @__PURE__ */ g(
            "button",
            {
              type: "button",
              className: "aq-line-main",
              "aria-expanded": y,
              onClick: () => p(y ? null : k),
              children: [
                /* @__PURE__ */ r(X, { open: y }),
                /* @__PURE__ */ r("span", { className: "aq-line-text", children: a(k) }),
                f > 0 && /* @__PURE__ */ r(z, { children: f === 1 ? i("actionCountOne") : i("actionCount", { count: f }) })
              ]
            }
          ),
          /* @__PURE__ */ r(
            Ae,
            {
              t: i,
              label: i("removeEvent"),
              sure: f === 0,
              onRemove: () => {
                u((b) => b.filter((q) => q !== k)), o(k, void 0);
              }
            }
          )
        ] }),
        y && /* @__PURE__ */ r("div", { className: "aq-line-body", children: /* @__PURE__ */ r(aa, { ctx: e, value: l[k], onChange: (b) => o(k, b) }) })
      ] }, k);
    })
  ] });
}
function pe({
  label: e,
  value: t,
  options: n,
  onChange: a
}) {
  return /* @__PURE__ */ r("div", { className: "aq-seg", role: "radiogroup", "aria-label": e, children: n.map((s) => /* @__PURE__ */ r(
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
function F({
  ctx: e,
  label: t,
  node: n,
  multiline: a,
  rows: s,
  bare: o,
  placeholder: i
}) {
  const l = Ze(e.project);
  return /* @__PURE__ */ r(
    Ve,
    {
      className: "aq-field",
      label: t,
      langs: l,
      activeLang: e.lang,
      defaultLang: l[0] ?? e.lang,
      values: Ye(e.project, n.key),
      onChange: (d, u) => e.edit(() => {
      }, [{ key: n.key, lang: d, value: u }]),
      inline: o,
      renderEditor: (d) => /* @__PURE__ */ r(
        Je,
        {
          value: d.value,
          onChange: d.onChange,
          placeholder: d.fallback ?? i,
          multiline: a,
          rows: a ? s : void 0,
          "aria-label": d.label
        }
      )
    }
  );
}
function A({
  label: e,
  children: t,
  hint: n,
  title: a
}) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the control is the child
    /* @__PURE__ */ g("label", { className: "aq-field", title: a, children: [
      /* @__PURE__ */ r("span", { className: "field-label", children: e }),
      t,
      n
    ] })
  );
}
function sa(e) {
  return typeof e == "number" ? String(e) : typeof e == "string" ? e : "";
}
function H({
  label: e,
  value: t,
  onChange: n,
  placeholder: a
}) {
  return /* @__PURE__ */ r(A, { label: e, children: /* @__PURE__ */ r(
    "input",
    {
      className: "input",
      type: "number",
      min: 0,
      step: 1,
      value: sa(t),
      placeholder: a,
      onChange: (s) => {
        const o = s.target.value.trim();
        n(o === "" ? void 0 : Math.max(0, Math.trunc(Number(o))));
      }
    }
  ) });
}
const oa = ["actor_load", "period_reset", "quest_complete"];
function ia({ ctx: { t: e, edit: t }, group: n }) {
  const a = le(n.distribution), s = a === "ordered", o = Array.isArray(n.distribution.triggers) ? n.distribution.triggers : [];
  return /* @__PURE__ */ g("div", { className: "aq-block", children: [
    /* @__PURE__ */ r("span", { className: "aq-eyebrow", children: e("distribution") }),
    /* @__PURE__ */ g("div", { className: "aq-field", children: [
      /* @__PURE__ */ r("span", { className: "field-label", children: e("strategy") }),
      /* @__PURE__ */ r(
        pe,
        {
          label: e("strategy"),
          value: a,
          options: ["none", "ordered", "random"].map((i) => ({
            value: i,
            label: e(`strategy.${i}`)
          })),
          onChange: (i) => t((l) => {
            i === "ordered" && le(l.distribution) === "ordered" || (l.distribution.strategy = i === "ordered" ? "sequential" : i);
          })
        }
      )
    ] }),
    !s && /* @__PURE__ */ g(L, { children: [
      /* @__PURE__ */ g("div", { className: "aq-row", children: [
        /* @__PURE__ */ r(
          H,
          {
            label: e("amount"),
            value: n.distribution.amount,
            onChange: (i) => t((l) => C(l.distribution, "amount", i))
          }
        ),
        /* @__PURE__ */ r(
          H,
          {
            label: e("maxActive"),
            value: n.limits.max_active,
            onChange: (i) => t((l) => C(l.limits, "max_active", i))
          }
        )
      ] }),
      /* @__PURE__ */ g("div", { className: "aq-field", children: [
        /* @__PURE__ */ r("span", { className: "field-label", children: e("triggers") }),
        oa.map((i) => /* @__PURE__ */ g("label", { className: "aq-check", children: [
          /* @__PURE__ */ r(
            "input",
            {
              type: "checkbox",
              checked: o.includes(i),
              onChange: (l) => t((d) => {
                const u = Array.isArray(d.distribution.triggers) ? d.distribution.triggers : [], c = l.target.checked ? [...u, i] : u.filter((p) => p !== i);
                C(d.distribution, "triggers", c.length ? c : void 0);
              })
            }
          ),
          e(`trigger.${i}`)
        ] }, i))
      ] })
    ] }),
    /* @__PURE__ */ r(
      H,
      {
        label: e("questsPerPeriod"),
        placeholder: e("noLimit"),
        value: n.limits.max_per_period,
        onChange: (i) => t((l) => C(l.limits, "max_per_period", i))
      }
    ),
    !s && /* @__PURE__ */ g("div", { className: "aq-row", children: [
      /* @__PURE__ */ g("label", { className: "aq-check", children: [
        /* @__PURE__ */ r(
          "input",
          {
            type: "checkbox",
            checked: n.rotation.enabled === !0,
            onChange: (i) => t((l) => C(l.rotation, "enabled", i.target.checked ? !0 : void 0))
          }
        ),
        e("rotationEnabled")
      ] }),
      n.rotation.enabled === !0 ? /* @__PURE__ */ r(
        H,
        {
          label: e("rotationsPerPeriod"),
          placeholder: e("noLimit"),
          value: n.rotation.max_per_period,
          onChange: (i) => t((l) => C(l.rotation, "max_per_period", i))
        }
      ) : null
    ] })
  ] });
}
const ra = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "";
  }
})();
function la(e, t) {
  const n = Vn(e, /* @__PURE__ */ new Date());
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
function ca({ ctx: e, group: t }) {
  const { t: n, edit: a } = e, s = Be(), o = typeof t.reset.cron == "string" ? t.reset.cron : "", i = Jn(o), [l, d] = O(!1), u = l && o !== "" ? { kind: "custom" } : i, c = typeof t.reset.timezone == "string" ? t.reset.timezone : "", p = o && ve(o) ? la(o, s) : null, h = (y) => {
    const f = Yn(y);
    f !== null && a((b) => C(b.reset, "cron", f));
  }, v = "time" in u ? u.time : "04:00", k = (y) => {
    d(y === "custom"), y === "never" ? h({ kind: y }) : y === "daily" ? h({ kind: y, time: v }) : y === "weekly" ? h({ kind: y, time: v, day: 1 }) : y === "monthly" ? h({ kind: y, time: v, day: 1 }) : o === "" && a((f) => C(f.reset, "cron", "0 4 * * *"));
  };
  return /* @__PURE__ */ g(L, { children: [
    /* @__PURE__ */ r(
      pe,
      {
        label: n("reset"),
        value: u.kind,
        options: ["never", "daily", "weekly", "monthly", "custom"].map((y) => ({
          value: y,
          label: n(`reset.${y}`)
        })),
        onChange: k
      }
    ),
    u.kind !== "never" && /* @__PURE__ */ g("div", { className: "aq-row aq-reset", children: [
      u.kind === "weekly" && /* @__PURE__ */ r(A, { label: n("resetDay"), children: /* @__PURE__ */ r(
        "select",
        {
          className: "select",
          value: u.day,
          onChange: (y) => h({ ...u, day: Number(y.target.value) }),
          children: [1, 2, 3, 4, 5, 6, 0].map((y) => /* @__PURE__ */ r("option", { value: y, children: Xn(s)[y] }, y))
        }
      ) }),
      u.kind === "monthly" && /* @__PURE__ */ r(
        H,
        {
          label: n("resetDayOfMonth"),
          value: u.day,
          onChange: (y) => h({ ...u, day: y ?? 1 })
        }
      ),
      u.kind === "custom" ? /* @__PURE__ */ r(
        A,
        {
          label: n("cron"),
          hint: ve(o) ? void 0 : /* @__PURE__ */ r("span", { className: "aq-err", children: n("cronInvalid") }),
          children: /* @__PURE__ */ r(
            "input",
            {
              className: "input aq-mono",
              value: o,
              placeholder: "0 4 * * *",
              onChange: (y) => a((f) => C(f.reset, "cron", y.target.value))
            }
          )
        }
      ) : /* @__PURE__ */ r(A, { label: n("resetTime"), children: /* @__PURE__ */ r(
        "input",
        {
          className: "input",
          type: "time",
          value: u.time,
          onChange: (y) => y.target.value && h({ ...u, time: y.target.value })
        }
      ) })
    ] }),
    o && ve(o) && (c || p) && /* @__PURE__ */ r("span", { className: "aq-ok", children: c && c !== ra ? c : p ? n("nextRun", { when: p }) : "" })
  ] });
}
function da({ ctx: e, group: t }) {
  const { t: n, edit: a } = e, s = le(t.distribution) === "ordered", o = t.distribution.tiers ?? {};
  return /* @__PURE__ */ g("div", { className: "aq-block", children: [
    /* @__PURE__ */ g("div", { className: "aq-block-head", children: [
      /* @__PURE__ */ r("span", { className: "aq-eyebrow", children: n("tiers") }),
      /* @__PURE__ */ g(
        G,
        {
          size: "sm",
          variant: "ghost",
          onClick: () => a((i) => {
            i.tiers.push({
              key: Y(
                "tier",
                i.tiers.map((l) => l.key)
              ),
              title: { key: Q() },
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
    t.tiers.map((i, l) => /* @__PURE__ */ g("div", { className: "aq-tier", children: [
      /* @__PURE__ */ r(F, { ctx: e, label: n("title"), node: i.title }),
      /* @__PURE__ */ r(A, { label: n("tierKey"), children: /* @__PURE__ */ r(
        "input",
        {
          className: "input aq-mono",
          defaultValue: i.key,
          onBlur: (d) => {
            const u = ce(d.target.value);
            u !== i.key && a((c) => {
              const p = Y(
                u,
                c.tiers.map((v) => v.key)
              );
              c.tiers[l].key = p;
              for (const v of c.quests) v.tier === i.key && (v.tier = p);
              const h = c.distribution.tiers;
              h && i.key in h && (h[p] = h[i.key], delete h[i.key]);
            });
          }
        }
      ) }),
      !s && /* @__PURE__ */ r(
        H,
        {
          label: n("perTier"),
          value: o[i.key],
          onChange: (d) => a((u) => {
            const c = { ...u.distribution.tiers ?? {} };
            C(c, i.key, d), C(u.distribution, "tiers", Object.keys(c).length ? c : void 0);
          })
        }
      ),
      /* @__PURE__ */ r(
        Ae,
        {
          t: n,
          label: n("remove"),
          sure: !t.quests.some((d) => d.tier === i.key),
          onRemove: () => a((d) => {
            d.tiers.splice(l, 1);
          })
        }
      )
    ] }, i.key)),
    t.tiers.length === 0 && /* @__PURE__ */ r("span", { className: "aq-mut", children: n("noTier") })
  ] });
}
function ua({ ctx: e, group: t }) {
  const { t: n, edit: a, project: s } = e, o = Wt(ta)?.map((d) => d.value), i = Un(s, t.actorType, o), l = !!o?.length && !!t.actorType && !o.includes(t.actorType);
  return /* @__PURE__ */ g("div", { className: "aq-settings", children: [
    /* @__PURE__ */ g("div", { className: "aq-block", children: [
      /* @__PURE__ */ r("span", { className: "aq-eyebrow", children: n("identity") }),
      /* @__PURE__ */ r(F, { ctx: e, label: n("title"), node: t.title }),
      /* @__PURE__ */ r(F, { ctx: e, label: n("description"), node: t.description, multiline: !0 }),
      /* @__PURE__ */ g("div", { className: "aq-field", children: [
        /* @__PURE__ */ r("span", { className: "field-label", children: n("actorType") }),
        /* @__PURE__ */ r(
          pe,
          {
            label: n("actorType"),
            value: t.actorType,
            options: i.map((d) => ({ value: d, label: St(n, d) })),
            onChange: (d) => a((u) => {
              u.actorType = d;
            })
          }
        ),
        l && /* @__PURE__ */ r("span", { className: "aq-warn", children: n("actorUnknown", { type: t.actorType }) })
      ] })
    ] }),
    /* @__PURE__ */ r(ia, { ctx: e, group: t }),
    /* @__PURE__ */ g("div", { className: "aq-block", children: [
      /* @__PURE__ */ r("span", { className: "aq-eyebrow", children: n("reset") }),
      /* @__PURE__ */ r(ca, { ctx: e, group: t })
    ] }),
    /* @__PURE__ */ r(da, { ctx: e, group: t }),
    /* @__PURE__ */ r("div", { className: "aq-block is-wide", children: /* @__PURE__ */ r(
      Et,
      {
        ctx: e,
        title: n("hooks"),
        hooks: bn,
        label: (d) => n(`hook.${d}`),
        value: t.rest.actions,
        onChange: (d, u) => a((c) => {
          const p = { ...E(c.rest.actions) };
          C(p, d, u), C(c.rest, "actions", Object.keys(p).length ? p : void 0);
        })
      },
      t.id
    ) })
  ] });
}
function pa({
  ctx: e,
  group: t,
  onOpen: n
}) {
  const { t: a, edit: s, project: o, lang: i } = e, [l, d] = O(t.quests.length === 0), [u, c] = O(null), p = Ee(t), h = Object.keys(t.rest).filter((y) => y !== "actions"), v = () => {
    const y = Q(), f = ut();
    s(
      (b) => {
        b.quests.push({
          key: Y(
            "quest",
            b.quests.map((q) => q.key)
          ),
          uid: f,
          oldKeys: [],
          oldPlaces: [],
          tier: "",
          title: { key: y },
          description: { key: Q() },
          duration: "",
          stages: [kt(1)],
          rest: {}
        });
      },
      [{ key: y, lang: i, value: a("newQuestTitle") }]
    ), n(f);
  }, k = (y) => {
    const f = [], b = (q) => {
      const w = Q();
      for (const [N, _] of Object.entries(Ye(o, q.key)))
        _ !== "" && f.push({ key: w, lang: N, value: _ });
      return { key: w };
    };
    s((q) => {
      q.quests.splice(
        y + 1,
        0,
        Gn(
          q.quests[y],
          q.quests.map((w) => w.key),
          b
        )
      );
    }, f);
  };
  return /* @__PURE__ */ g(L, { children: [
    /* @__PURE__ */ g("section", { className: "aq-card", children: [
      /* @__PURE__ */ g(
        "button",
        {
          type: "button",
          className: "aq-fold-head",
          "aria-expanded": l,
          onClick: () => d(!l),
          children: [
            /* @__PURE__ */ r(X, { open: l }),
            /* @__PURE__ */ r("span", { className: "aq-h", children: a("groupSettings") }),
            !l && /* @__PURE__ */ r(na, { ctx: e, group: t })
          ]
        }
      ),
      l && /* @__PURE__ */ r(ua, { ctx: e, group: t })
    ] }),
    /* @__PURE__ */ g("section", { className: "aq-card", children: [
      /* @__PURE__ */ g("div", { className: "aq-card-head", children: [
        /* @__PURE__ */ r("span", { className: "aq-h", children: a("quests") }),
        /* @__PURE__ */ r("span", { className: "aq-count", children: t.quests.length }),
        /* @__PURE__ */ r("span", { className: "aq-grow" }),
        /* @__PURE__ */ g(G, { size: "sm", variant: "primary", onClick: v, children: [
          "+ ",
          a("addQuest")
        ] })
      ] }),
      t.quests.length === 0 && /* @__PURE__ */ r("div", { className: "aq-empty", children: a("noQuests") }),
      /* @__PURE__ */ r(
        je,
        {
          ids: t.quests.map((y) => y.uid),
          onMove: (y, f) => s((b) => Ne(b.quests, y, f)),
          className: "aq-quests",
          itemClassName: "aq-quest",
          children: (y, f) => {
            const b = t.quests[y], q = I(T(o, b.title.key, i)) || b.key, w = xt(b), N = Ct(b.rest), _ = t.tiers.find((m) => m.key === b.tier), R = Wn(b);
            return /* @__PURE__ */ g(L, { children: [
              f,
              p && /* @__PURE__ */ r("span", { className: "aq-n", children: y + 1 }),
              /* @__PURE__ */ g("button", { type: "button", className: "aq-quest-main", onClick: () => n(b.uid), children: [
                /* @__PURE__ */ r("span", { className: "aq-quest-title", children: q }),
                /* @__PURE__ */ r("span", { className: "aq-quest-sub", children: w.length === 0 ? a("noObjectivesShort") : w.map((m) => Qn(a, m)).join("  ·  ") })
              ] }),
              u === b.uid ? /* @__PURE__ */ g("span", { className: "aq-confirm", children: [
                /* @__PURE__ */ r("span", { children: a("removeConfirm", { name: q }) }),
                /* @__PURE__ */ r(G, { size: "sm", variant: "ghost", onClick: () => c(null), children: a("cancel") }),
                /* @__PURE__ */ r(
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
              ] }) : /* @__PURE__ */ g(L, { children: [
                /* @__PURE__ */ g("span", { className: "aq-chips", children: [
                  In(b) && /* @__PURE__ */ r(z, { tone: "warn", children: a("toComplete") }),
                  p && N.length > 0 && /* @__PURE__ */ g(z, { title: a("completedWhenHint"), children: [
                    a("completedWhen"),
                    " ",
                    $e(N) !== null ? /* @__PURE__ */ r("span", { className: "aq-mono", children: $e(N) }) : a("conditionCount", { count: N.length })
                  ] }),
                  b.tier && /* @__PURE__ */ r(z, { children: _ && I(T(o, _.title.key, i)) || b.tier }),
                  b.duration && /* @__PURE__ */ r(z, { children: b.duration }),
                  R > 0 && /* @__PURE__ */ r(z, { children: R === 1 ? a("actionCountOne") : a("actionCount", { count: R }) })
                ] }),
                /* @__PURE__ */ r(On, { label: a("moreActions"), children: (m) => /* @__PURE__ */ g(L, { children: [
                  /* @__PURE__ */ r(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      onClick: () => {
                        m(), k(y);
                      },
                      children: a("duplicate")
                    }
                  ),
                  /* @__PURE__ */ g(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      className: "is-danger",
                      onClick: () => {
                        m(), c(b.uid);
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
      h.length > 0 && /* @__PURE__ */ r("div", { className: "aq-empty", children: a("kept", { fields: h.join(", ") }) })
    ] })
  ] });
}
const ma = 170, Me = { color: "#aaaaaa", italic: !1 }, He = { color: "#ffffff", italic: !1 };
function ga({ ctx: e, quest: t }) {
  const { t: n, project: a, lang: s } = e, o = (u) => u.split(`
`).flatMap((c) => c === "" ? [""] : Gt(c, ma)), i = T(a, t.title.key, s) || t.key, l = T(a, t.description.key, s), d = t.stages.length > 1;
  return /* @__PURE__ */ r("div", { className: "aq-preview", children: /* @__PURE__ */ g("div", { className: "aq-preview-frame", children: [
    /* @__PURE__ */ r(ae, { source: o(i).join(`
`), defaults: He, scale: 2 }),
    l && /* @__PURE__ */ r(ae, { source: o(l).join(`
`), defaults: Me, scale: 2 }),
    t.stages.map((u, c) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: stages are listed in order
      /* @__PURE__ */ g("div", { className: "aq-preview-stage", children: [
        d && /* @__PURE__ */ r(
          ae,
          {
            source: o(T(a, u.title.key, s) || n("stage", { n: c + 1 })).join(`
`),
            defaults: He,
            scale: 2
          }
        ),
        u.objectives.length > 0 && /* @__PURE__ */ r(
          ae,
          {
            source: u.objectives.flatMap((p) => o(`• ${re(n, p)}`)).join(`
`),
            defaults: Me,
            scale: 2
          }
        )
      ] }, c)
    ))
  ] }) });
}
function At({
  ctx: e,
  label: t,
  value: n,
  onChange: a
}) {
  const s = Ze(e.project), o = s[0] ?? e.lang;
  return /* @__PURE__ */ r("span", { title: e.t("lineHint"), className: "aq-grow", children: /* @__PURE__ */ r(
    Ve,
    {
      className: "aq-field",
      label: t,
      langs: s,
      activeLang: e.lang,
      defaultLang: o,
      values: Nt(n, o),
      onChange: (i, l) => a(Fn(n, o, i, l)),
      renderEditor: (i) => /* @__PURE__ */ r(
        Je,
        {
          value: i.value,
          onChange: i.onChange,
          placeholder: i.fallback,
          "aria-label": i.label
        }
      )
    }
  ) });
}
function Tt(e) {
  return e.rest.giver && typeof e.rest.giver == "object" ? e.rest.giver : {};
}
function Pt(e) {
  const t = Tt(e);
  return typeof t.npc == "string" ? t.npc : "";
}
function ha({
  ctx: e,
  group: t,
  quest: n,
  editQuest: a
}) {
  const { t: s } = e, o = Tt(n), i = (u, c) => a((p) => {
    const h = { ...o };
    C(h, u, c.trim()), typeof h.npc == "string" && h.npc !== "" ? p.rest.giver = h : delete p.rest.giver;
  }), l = Pt(n), d = ea(t.distribution);
  return /* @__PURE__ */ g(L, { children: [
    /* @__PURE__ */ g("div", { className: "aq-row aq-top aq-wrap", children: [
      /* @__PURE__ */ r(A, { label: s("giverNpc"), children: /* @__PURE__ */ r(
        "input",
        {
          className: "input aq-mono",
          value: l,
          onChange: (u) => i("npc", u.target.value)
        }
      ) }),
      l && /* @__PURE__ */ r(A, { label: s("giverConversation"), children: /* @__PURE__ */ r(
        "input",
        {
          className: "input aq-mono",
          value: typeof o.conversation == "string" ? o.conversation : "",
          onChange: (u) => i("conversation", u.target.value)
        }
      ) })
    ] }),
    l && /* @__PURE__ */ r(
      At,
      {
        ctx: e,
        label: s("giverLine"),
        value: o.line,
        onChange: (u) => a((c) => {
          const p = { ...o };
          C(p, "line", u), c.rest.giver = p;
        })
      }
    ),
    l && d && /* @__PURE__ */ r("span", { className: "aq-warn", children: s("giverDistributed") })
  ] });
}
function ya({
  ctx: { t: e },
  group: t,
  quest: n,
  keyTaken: a,
  editQuest: s
}) {
  const o = Xe(n.key), i = a ? null : cn(n), l = yt(n, new Set(t.quests.map((d) => d.key)));
  return /* @__PURE__ */ r(
    A,
    {
      label: e("key"),
      hint: a ? /* @__PURE__ */ r("span", { className: "aq-err", children: e("keyTaken") }) : i ? /* @__PURE__ */ g("span", { className: "aq-keychange", role: "group", "aria-label": e("keyChangeAsk"), children: [
        /* @__PURE__ */ g("span", { className: "aq-warn", children: [
          e("keyChanged", { from: i, to: n.key }),
          " ",
          e("keyChangeAsk")
        ] }),
        /* @__PURE__ */ g("span", { className: "aq-row aq-wrap", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: "btn btn-sm",
              title: e("keyChangeKeepHint", { from: i }),
              onClick: () => s((d) => he(d, "keep")),
              children: e("keyChangeKeep")
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: "btn btn-sm",
              title: e("keyChangeResetHint", { from: i }),
              onClick: () => s((d) => he(d, "reset")),
              children: e("keyChangeReset")
            }
          )
        ] }),
        /* @__PURE__ */ r("span", { children: e("keyChangeUnanswered") })
      ] }) : l.length > 0 ? /* @__PURE__ */ g("span", { children: [
        e("formerKeys", { keys: l.join(", ") }),
        " ",
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            className: "aq-forget",
            title: e("keyChangeResetHint", { from: l.join(", ") }),
            onClick: () => s((d) => he(d, "reset")),
            children: e("forgetFormerKeys")
          }
        )
      ] }) : void 0,
      children: /* @__PURE__ */ r(
        "input",
        {
          className: "input aq-mono",
          value: n.key,
          onFocus: () => {
            o.current = n.key;
          },
          onChange: (d) => s((u) => {
            u.key = pt(d.target.value);
          }),
          onBlur: () => {
            const d = ce(n.key), u = o.current;
            (d !== n.key || u !== d) && s((c) => {
              c.key = d, u !== c.savedKey && ht(c, u);
            });
          }
        }
      )
    }
  );
}
const fa = /^(\d+|(\d+[dhms])+)$/;
function va({
  ctx: e,
  group: t,
  index: n,
  editQuest: a
}) {
  const { t: s, project: o, lang: i } = e, l = t.quests[n], d = t.quests.some((y, f) => f !== n && y.key === l.key), u = l.duration !== "" && !fa.test(l.duration.replace(/\s/g, "").toLowerCase()), c = Pt(l), p = t.tiers.find((y) => y.key === l.tier), [h, v] = O(!1), k = h || d || u;
  return /* @__PURE__ */ g(L, { children: [
    /* @__PURE__ */ g(
      "button",
      {
        type: "button",
        className: "aq-fold-head is-inner",
        "aria-expanded": k,
        onClick: () => v(!k),
        children: [
          /* @__PURE__ */ r(X, { open: k }),
          /* @__PURE__ */ r("span", { className: "aq-fold-title", children: s("questSettings") }),
          !k && /* @__PURE__ */ g("span", { className: "aq-chips", children: [
            l.tier && /* @__PURE__ */ r(z, { children: p && I(T(o, p.title.key, i)) || l.tier }),
            /* @__PURE__ */ r(z, { children: l.duration || s("noTimeLimit") }),
            c && /* @__PURE__ */ r(z, { children: s("givenBy", { npc: c }) }),
            /* @__PURE__ */ r(z, { children: /* @__PURE__ */ r("span", { className: "aq-mono", children: l.key }) })
          ] })
        ]
      }
    ),
    k && /* @__PURE__ */ g("div", { className: "aq-fold-body", children: [
      /* @__PURE__ */ g("div", { className: "aq-row aq-top aq-wrap", children: [
        t.tiers.length > 0 || l.tier ? /* @__PURE__ */ r(A, { label: s("tier"), children: /* @__PURE__ */ g(
          "select",
          {
            className: "select",
            value: l.tier,
            onChange: (y) => a((f) => {
              f.tier = y.target.value;
            }),
            children: [
              /* @__PURE__ */ r("option", { value: "", children: s("noTier") }),
              t.tiers.map((y) => /* @__PURE__ */ r("option", { value: y.key, children: I(T(o, y.title.key, i)) || y.key }, y.key)),
              l.tier && !p && /* @__PURE__ */ r("option", { value: l.tier, children: l.tier })
            ]
          }
        ) }) : null,
        /* @__PURE__ */ r(
          A,
          {
            label: s("duration"),
            hint: u ? /* @__PURE__ */ r("span", { className: "aq-err", children: s("durationInvalid") }) : void 0,
            children: /* @__PURE__ */ r(
              "input",
              {
                className: "input",
                value: l.duration,
                placeholder: "24h",
                onChange: (y) => a((f) => {
                  f.duration = y.target.value.trim();
                })
              }
            )
          }
        ),
        /* @__PURE__ */ r(ya, { ctx: e, group: t, quest: l, keyTaken: d, editQuest: a })
      ] }),
      /* @__PURE__ */ r(ha, { ctx: e, group: t, quest: l, editQuest: a })
    ] })
  ] });
}
function ba({
  t: e,
  projectId: t,
  spec: n,
  params: a,
  onChange: s
}) {
  const o = ze(a, n), i = Array.isArray(a.match) ? a.match : void 0, l = (d, u) => s((c) => Dn(c, n, d, u));
  return /* @__PURE__ */ r(A, { label: e(`param.${n.name}`), children: /* @__PURE__ */ r(
    Ut,
    {
      projectId: t,
      value: o,
      match: i,
      onChange: (d) => l(d, i),
      onMatchChange: (d) => l(o, d)
    }
  ) });
}
function ka({
  t: e,
  spec: t,
  value: n,
  onChange: a
}) {
  const s = e(`param.${t.name}`), o = typeof n == "string" || typeof n == "number" ? String(n) : "";
  if (t.kind === "int")
    return /* @__PURE__ */ r(H, { label: s, value: n, onChange: a });
  if (t.kind === "material")
    return /* @__PURE__ */ r(A, { label: s, children: /* @__PURE__ */ r(
      Ft,
      {
        value: o,
        placeholder: e("any"),
        "aria-label": s,
        onChange: (l) => a(l.toUpperCase().replace(/\s+/g, "_"))
      }
    ) });
  const i = t.kind === "entity";
  return /* @__PURE__ */ g(A, { label: s, children: [
    /* @__PURE__ */ r(
      "input",
      {
        className: `input${i ? " aq-mono" : ""}`,
        list: i ? "aq-entities" : void 0,
        value: o,
        placeholder: i ? e("any") : "",
        onChange: (l) => a(i ? l.target.value.toUpperCase().replace(/\s+/g, "_") : l.target.value)
      }
    ),
    i && /* @__PURE__ */ r("datalist", { id: "aq-entities", children: Rn.map((l) => /* @__PURE__ */ r("option", { value: l }, l)) })
  ] });
}
function qa({
  ctx: e,
  t,
  projectId: n,
  n: a,
  objective: s,
  open: o,
  onToggle: i,
  keyTaken: l,
  handle: d,
  onChange: u,
  onRename: c,
  onRemove: p
}) {
  const h = B(s.type), v = h ? h.params : Object.keys(s.params).map((m) => ({ name: m, kind: "text" })), k = ue(s.params), y = Se(s.type, s.params), f = wt(s.type, s.params), b = l || f.length > 0, q = v.filter((m) => m.advanced), [w, N] = O(!1), _ = w || l, R = (m) => m.kind === "item" ? /* @__PURE__ */ r(
    ba,
    {
      t,
      projectId: n,
      spec: m,
      params: s.params,
      onChange: (j) => u((x) => j(x.params))
    },
    m.name
  ) : m.kind === "line" ? /* @__PURE__ */ r(
    At,
    {
      ctx: e,
      label: t(`param.${m.name}`),
      value: s.params[m.name],
      onChange: (j) => u((x) => C(x.params, m.name, j))
    },
    m.name
  ) : /* @__PURE__ */ r(
    ka,
    {
      t,
      spec: m,
      value: s.params[m.name],
      onChange: (j) => u((x) => C(x.params, m.name, j))
    },
    m.name
  );
  return /* @__PURE__ */ g("div", { className: `aq-obj${o ? " is-open" : ""}${b ? " has-problem" : ""}`, children: [
    /* @__PURE__ */ g("div", { className: "aq-obj-line", children: [
      d,
      /* @__PURE__ */ g("button", { type: "button", className: "aq-obj-main", onClick: i, "aria-expanded": o, children: [
        a && /* @__PURE__ */ r("span", { className: "aq-obj-n", children: a }),
        /* @__PURE__ */ r("span", { className: "aq-obj-icon", "aria-hidden": !0, children: h?.icon ?? "?" }),
        /* @__PURE__ */ g("span", { className: "aq-obj-text", children: [
          ie(t, s.type),
          k !== void 0 && /* @__PURE__ */ g("strong", { children: [
            " · ",
            String(k)
          ] }),
          y ? ` × ${y}` : k !== void 0 && h ? ` × ${t("any")}` : ""
        ] }),
        b && /* @__PURE__ */ r(z, { tone: "warn", children: l ? t("objectiveKeyTaken") : t("missing", {
          fields: f.map((m) => t(`param.${m}`)).join(", ")
        }) }),
        /* @__PURE__ */ r(X, { open: o })
      ] }),
      /* @__PURE__ */ r(de, { label: t("remove"), onClick: p, children: "×" })
    ] }),
    o && /* @__PURE__ */ g("div", { className: "aq-obj-form", children: [
      /* @__PURE__ */ g("div", { className: "aq-row aq-top aq-wrap", children: [
        /* @__PURE__ */ r(A, { label: t("type"), children: /* @__PURE__ */ g(
          "select",
          {
            className: "select",
            value: s.type,
            onChange: (m) => u((j) => {
              j.type = m.target.value, j.params = qt(j.type);
            }),
            children: [
              _e.map((m) => /* @__PURE__ */ g("option", { value: m.type, children: [
                m.icon,
                " ",
                t(`objective.${m.type}`)
              ] }, m.type)),
              !h && /* @__PURE__ */ r("option", { value: s.type, children: s.type })
            ]
          }
        ) }),
        v.filter((m) => !m.advanced).map(R)
      ] }),
      /* @__PURE__ */ g(
        "button",
        {
          type: "button",
          className: "aq-fold-head is-inner",
          "aria-expanded": _,
          onClick: () => N(!_),
          children: [
            /* @__PURE__ */ r(X, { open: _ }),
            /* @__PURE__ */ r("span", { className: "aq-fold-title", children: t("more") }),
            !_ && /* @__PURE__ */ r(z, { children: /* @__PURE__ */ r("span", { className: "aq-mono", children: s.key }) })
          ]
        }
      ),
      _ && /* @__PURE__ */ g("div", { className: "aq-row aq-top aq-wrap", children: [
        q.map(R),
        /* @__PURE__ */ r(
          A,
          {
            label: t("key"),
            title: t("objectiveKeyHint"),
            hint: l ? /* @__PURE__ */ r("span", { className: "aq-err", children: t("objectiveKeyTaken") }) : void 0,
            children: /* @__PURE__ */ r(
              "input",
              {
                className: "input aq-mono",
                value: s.key,
                onChange: (m) => {
                  const j = pt(m.target.value);
                  u((x) => {
                    x.key = j;
                  }), c(j);
                },
                onBlur: () => {
                  const m = ce(s.key);
                  m !== s.key && (u((j) => {
                    j.key = m;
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
function ja({
  ctx: e,
  quest: t,
  stage: n,
  si: a,
  handle: s,
  editQuest: o
}) {
  const { t: i } = e, [l, d] = O(null), [u, c] = O(!1), p = (f) => o((b) => f(b.stages[a])), h = n.flow || "parallel", v = t.stages.flatMap((f) => f.objectives.map((b) => b.key)), k = u || n.objectives.length === 0, y = (f) => {
    const b = sn(f, v);
    o((q) => {
      q.stages[a].objectives.push({ key: b, type: f, params: qt(f) });
    }), d(b), c(!1);
  };
  return /* @__PURE__ */ g("div", { className: "aq-card aq-stage", children: [
    /* @__PURE__ */ g("div", { className: "aq-stage-head", children: [
      s,
      /* @__PURE__ */ r("span", { className: "aq-eyebrow aq-stage-label", children: i("stage", { n: a + 1 }) }),
      /* @__PURE__ */ r("div", { className: "aq-stage-title", children: /* @__PURE__ */ r(
        F,
        {
          ctx: e,
          bare: !0,
          label: i("stageName"),
          node: n.title,
          placeholder: i("stageNameDefault", { n: a + 1 })
        }
      ) }),
      n.objectives.length > 1 && /* @__PURE__ */ r(
        pe,
        {
          label: i("flow"),
          value: h,
          options: ["parallel", "sequential"].map((f) => ({
            value: f,
            label: i(`flow.${f}`)
          })),
          onChange: (f) => p((b) => {
            b.flow = f;
          })
        }
      ),
      /* @__PURE__ */ r(
        Ae,
        {
          t: i,
          label: i("remove"),
          sure: n.objectives.length === 0,
          onRemove: () => o((f) => {
            f.stages.splice(a, 1);
          })
        }
      )
    ] }),
    /* @__PURE__ */ g("span", { className: "aq-eyebrow", children: [
      i("objectives"),
      " ",
      /* @__PURE__ */ r("span", { className: "aq-count", children: n.objectives.length })
    ] }),
    /* @__PURE__ */ r(
      je,
      {
        ids: bt(n.objectives.map((f) => f.key)),
        onMove: (f, b) => p((q) => Ne(q.objectives, f, b)),
        className: "aq-objectives",
        children: (f, b) => {
          const q = n.objectives[f];
          return /* @__PURE__ */ r(
            qa,
            {
              ctx: e,
              t: i,
              projectId: e.projectId,
              n: h === "sequential" ? `${a + 1}.${f + 1}` : "",
              objective: q,
              open: l === q.key,
              onToggle: () => d(l === q.key ? null : q.key),
              keyTaken: v.filter((w) => w === q.key).length > 1,
              handle: b,
              onChange: (w) => p((N) => w(N.objectives[f])),
              onRename: (w) => {
                l === q.key && d(w);
              },
              onRemove: () => p((w) => {
                w.objectives.splice(f, 1);
              })
            }
          );
        }
      }
    ),
    k ? /* @__PURE__ */ g("div", { className: "aq-types", children: [
      /* @__PURE__ */ r("span", { className: "aq-eyebrow", children: i("addObjective") }),
      /* @__PURE__ */ r("div", { className: "aq-seg", children: _e.map((f) => /* @__PURE__ */ g("button", { type: "button", className: "aq-opt", onClick: () => y(f.type), children: [
        /* @__PURE__ */ r("span", { "aria-hidden": !0, children: f.icon }),
        " ",
        i(`objective.${f.type}`)
      ] }, f.type)) })
    ] }) : /* @__PURE__ */ g(G, { size: "sm", variant: "ghost", className: "aq-add", onClick: () => c(!0), children: [
      "+ ",
      i("addObjective")
    ] })
  ] });
}
function wa(e) {
  we(() => {
    const t = (n) => {
      n.key !== "Escape" || n.defaultPrevented || n.target?.closest("input, textarea, select, [contenteditable='true']") || window.document.querySelector('[role="dialog"], [role="menu"], [role="listbox"]') || (n.preventDefault(), e());
    };
    return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
  }, [e]);
}
function xa({
  ctx: e,
  group: t,
  index: n,
  onLeave: a
}) {
  const { t: s, edit: o } = e, i = t.quests[n], l = (c, p) => o((h) => c(h.quests[n]), p), d = Object.keys(i.rest).filter(
    (c) => c !== "actions" && c !== "giver" && c !== "completed_when"
  ), u = Ee(t);
  return wa(a), /* @__PURE__ */ g("div", { className: "aq-quest-page", children: [
    /* @__PURE__ */ g("div", { className: "aq-quest-col", children: [
      /* @__PURE__ */ g("section", { className: "aq-card", children: [
        /* @__PURE__ */ g("div", { className: "aq-quest-head", children: [
          /* @__PURE__ */ r("div", { className: "aq-quest-name", children: /* @__PURE__ */ r(F, { ctx: e, label: s("questName"), node: i.title }) }),
          /* @__PURE__ */ r(
            F,
            {
              ctx: e,
              multiline: !0,
              rows: 2,
              label: s("questDescription"),
              node: i.description
            }
          )
        ] }),
        /* @__PURE__ */ r(va, { ctx: e, group: t, index: n, editQuest: l })
      ] }),
      /* @__PURE__ */ r(
        je,
        {
          ids: bt(i.stages.map((c) => c.key)),
          onMove: (c, p) => l((h) => Ne(h.stages, c, p)),
          className: "aq-stages",
          children: (c, p) => /* @__PURE__ */ r(
            ja,
            {
              ctx: e,
              quest: i,
              stage: i.stages[c],
              si: c,
              handle: p,
              editQuest: l
            }
          )
        }
      ),
      /* @__PURE__ */ g(
        G,
        {
          size: "sm",
          variant: "ghost",
          className: "aq-add",
          onClick: () => l((c) => {
            const p = Y(
              `stage_${c.stages.length + 1}`,
              c.stages.map((h) => h.key)
            );
            c.stages.push({ ...kt(c.stages.length + 1), key: p });
          }),
          children: [
            "+ ",
            s("addStage")
          ]
        }
      ),
      u && /* @__PURE__ */ g("section", { className: "aq-card aq-pad", children: [
        /* @__PURE__ */ g("span", { className: "aq-h aq-h-row", children: [
          s("completedWhen"),
          /* @__PURE__ */ r("span", { className: "aq-help", tabIndex: 0, role: "note", "aria-label": s("completedWhenHint"), "data-tip": s("completedWhenHint"), children: "?" })
        ] }),
        /* @__PURE__ */ r(
          Bt,
          {
            projectId: e.projectId,
            value: Ct(i.rest),
            emptyHint: s("completedWhenEmpty"),
            onChange: (c) => l((p) => C(p.rest, "completed_when", c.length > 0 ? c : void 0))
          },
          i.uid
        )
      ] }),
      /* @__PURE__ */ g("section", { className: "aq-card aq-pad", children: [
        /* @__PURE__ */ r(
          Et,
          {
            ctx: e,
            title: s("questEvents"),
            hooks: kn,
            label: (c) => s(`questHook.${c}`),
            value: i.rest.actions,
            onChange: (c, p) => l((h) => {
              const v = { ...E(h.rest.actions) };
              C(v, c, p), C(h.rest, "actions", Object.keys(v).length > 0 ? v : void 0);
            })
          },
          i.uid
        ),
        d.length > 0 && /* @__PURE__ */ r("span", { className: "aq-mut", children: s("kept", { fields: d.join(", ") }) })
      ] })
    ] }),
    /* @__PURE__ */ g("aside", { className: "aq-card aq-pad aq-aside", children: [
      /* @__PURE__ */ r("span", { className: "aq-eyebrow", children: s("preview") }),
      /* @__PURE__ */ r(ga, { ctx: e, quest: i })
    ] })
  ] });
}
function Ca({ projectId: e, documentId: t, document: n, item: a }) {
  Fe("msquests", vt);
  const s = n, o = Zt(e), i = Vt(), l = xe(), [d, u] = O(a ?? null);
  we(() => {
    u(a ?? null);
  }, [a]);
  const c = (k) => {
    u(k), Yt({ documentId: t, item: k });
  }, h = { projectId: e, project: o, lang: i, t: l, edit: (k, y) => {
    const f = structuredClone(s);
    k(f), Jt({ projectId: e, kind: ee, id: t, doc: f, texts: y });
  } }, v = d ? s.quests.findIndex((k) => k.uid === d) : -1;
  return /* @__PURE__ */ r("div", { className: "aq", children: v >= 0 ? /* @__PURE__ */ r(xa, { ctx: h, group: s, index: v, onLeave: () => c(null) }, d) : /* @__PURE__ */ r(pa, { ctx: h, group: s, onOpen: c }) });
}
function Na({ className: e }) {
  return /* @__PURE__ */ g(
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
        /* @__PURE__ */ r("path", { d: "M15 12h-5" }),
        /* @__PURE__ */ r("path", { d: "M15 8h-5" }),
        /* @__PURE__ */ r("path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }),
        /* @__PURE__ */ r("path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" })
      ]
    }
  );
}
const _a = {
  kind: ee,
  dir: dt,
  schemaVersion: Ce,
  // Created in the module's folder only (SDK 1.8); a group already elsewhere still loads.
  projects: [nn],
  // Data with no links: one "Quests" entry and page instead of a node per group (SDK 1.9).
  collection: { labels: en },
  // A group's id is its key on the server (`quest_group_key`): typed by hand, no prefix.
  label: Oe.en,
  labels: Oe,
  icon: Na,
  component: Ca,
  // The view is a page of its own: its cards, and the quest beside what the player sees.
  ownHeader: !0,
  wide: !0,
  title: (e, { project: t, lang: n }) => I(T(t, e.title.key, n)),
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
  parse: (e, t) => on(e, t),
  serialize: (e, t) => hn(e, t),
  ltextSites: (e) => yn(e),
  textKeys: !0,
  board: {
    size: { width: 300, height: 48 },
    accent: Ln,
    // The group's quests, one selectable row each: the Properties panel opens the one clicked.
    items: (e, { project: t, lang: n }) => $n(e, t, n),
    summary: (e, { lang: t }) => Hn(e, t)
  }
}, Qe = "quests:groups", Ie = "quests:quests", za = "quests:active";
function Sa(e) {
  return e.startsWith("msquests:") ? `quests:${e.slice(9)}` : e;
}
const We = {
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
}, Ge = { en: "Available", fr: "Disponible" };
function Ea(e, t, n) {
  const a = Sa(t);
  if (a !== Qe && a !== Ie && a !== za) return null;
  const s = e.documents?.[ee];
  if (!s || s.length === 0) return null;
  const o = e.defaultLang ?? "en", i = n?.serverRows, l = n?.params?.group || void 0, d = [...s].sort((c, p) => c.id < p.id ? -1 : c.id > p.id ? 1 : 0);
  if (a === Qe) {
    const c = ke(i, "key");
    return d.map((p) => Aa(p, c.get(p.id), o));
  }
  if (a === Ie) {
    const c = ke(i, "id");
    return d.filter((p) => !l || p.id === l).flatMap((p) => p.quests.map((h) => Ot(p, h, c.get(`${p.id}:${h.key}`), o)));
  }
  if (!i) return null;
  const u = new Map(s.map((c) => [c.id, c]));
  return i.flatMap((c) => {
    const p = u.get(D(c.group));
    if (!p) return [c];
    const h = p.quests.find((v) => v.key === D(c.quest_key));
    return h ? [La(h, c, o)] : [];
  });
}
function Aa(e, t, n) {
  const a = ke(J(t?.quests), "key");
  return {
    key: e.id,
    name: e.title,
    description: e.description,
    actor_type: e.actorType,
    max_active: qe(e.limits.max_active, 1),
    max_per_period: qe(e.limits.max_per_period, 0),
    rotatable: e.rotation.enabled === !0,
    // The period follows the server's clock and zone: its value stands until a deploy.
    period_end: t?.period_end ?? 0,
    active_count: t?.active_count ?? 0,
    completed_count: t?.completed_count ?? 0,
    can_rotate: t?.can_rotate ?? !1,
    quests: e.quests.map((s) => Ot(e, s, a.get(s.key), n))
  };
}
function Ot(e, t, n, a) {
  const s = e.tiers.find((o) => o.key === t.tier);
  return {
    id: `${e.id}:${t.key}`,
    group: e.id,
    key: t.key,
    name: t.title,
    description: t.description,
    duration: Ha(t.duration),
    tier: t.tier,
    tier_name: s ? s.title : "",
    assigned: n?.assigned ?? !1,
    status_key: n?.status_key ?? "NOT_STARTED",
    status: n?.status ?? Ge[a.slice(0, 2)] ?? Ge.en,
    can_start: n?.can_start ?? !1,
    start_blocker: n?.start_blocker ?? "",
    start_blocker_label: n?.start_blocker_label ?? "",
    // `reference` in `QuestRows.questRow`: the attempt the server holds for this player.
    ...Dt(t, n?.assigned === !0 ? n : void 0, a)
  };
}
function Dt(e, t, n) {
  const a = t ? Ta(t) : void 0, s = Oa(e, a, t ? Pa(t) : "", n), o = s.find((l) => l.active === !0), i = o ? o.objectives.find((l) => l.done !== !0) : void 0;
  return {
    objective_name: i?.name ?? "",
    objective_progress: i?.progress ?? 0,
    objective_target: i?.target ?? 0,
    progress_ratio: a ? Rt(s.map((l) => l.progress_ratio)) : 0,
    stage_index: s.filter((l) => l.completed === !0).length,
    stage_name: o?.name ?? "",
    stage_flow: o?.flow ?? "",
    stages: s.map((l) => ({ ...l, objectives: l.objectives.map(({ done: d, ...u }) => u) }))
  };
}
function Ta(e) {
  const t = /* @__PURE__ */ new Map(), n = [
    ...J(e.objectives),
    ...J(e.stages).flatMap((a) => J(a.objectives))
  ];
  for (const a of n) {
    const s = D(a.status_key);
    t.set(D(a.key), {
      progress: qe(a.progress, 0),
      flag: s === "COMPLETED" || s === "FAILED" ? s : "",
      row: a
    });
  }
  return t;
}
function Pa(e) {
  return D(J(e.stages).find((t) => t.active === !0)?.key);
}
function Oa(e, t, n, a) {
  const s = t && n ? e.stages.findIndex((l) => l.key === n) : -1, o = e.stages.map((l, d) => {
    const u = d < s, c = l.objectives.map((p) => {
      const h = Ra(p, Da(p, t), a);
      return u && h.status_key !== "FAILED" && (h.status_key = "COMPLETED"), h;
    });
    return {
      key: l.key,
      name: l.title,
      flow: Ma(l),
      index: d,
      // `QuestStage.isCompleted`: passed, or all objectives done, so an empty stage is.
      completed: t !== void 0 && (u || c.every((p) => p.done)),
      active: !1,
      progress_ratio: t ? u ? 1 : Rt(c.map((p) => p.progress_ratio)) : 0,
      objectives: c
    };
  });
  if (!t) return o;
  const i = o.find((l) => l.completed !== !0);
  if (i) {
    i.active = !0;
    const l = i.objectives, d = l.find((u) => u.done !== !0);
    for (const u of l)
      u.status_key === "PENDING" && (i.flow !== "SEQUENTIAL" || u === d) && (u.status_key = "IN_PROGRESS");
  }
  return o;
}
function Da(e, t) {
  if (!t) return;
  const n = e.params.old_key, a = [...Array.isArray(n) ? n : n == null ? [] : [n], e.savedKey];
  let s = t.get(e.key);
  for (const i of a) {
    if (s) break;
    typeof i == "string" && (s = t.get(i));
  }
  if (!s) return;
  const o = D(s.row.type);
  return o === "" || o === e.type ? s : void 0;
}
function Ra(e, t, n) {
  const a = Ka(e), s = t?.progress ?? 0, o = t?.row, i = o && o.type === e.type && o.target === a, l = t !== void 0 && (t.flag === "COMPLETED" || s >= a);
  return {
    key: e.key,
    name: i && typeof o.name == "string" ? o.name : $a(e, n),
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
function La(e, t, n) {
  const a = Dt(e, t, n), s = a.stages;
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
    objectives: s.flatMap((o) => o.objectives),
    stages: s
  };
}
function $a(e, t) {
  const a = (We[t.slice(0, 2)] ?? We.en)[e.type];
  if (!a) return e.type;
  const s = e.params, o = {
    amount: String(s.amount ?? ""),
    distance: String(s.distance ?? ""),
    command: D(s.command),
    value: D(s.value),
    // Bukkit's translation keys, as the objective configs write them (`<lang:…>`).
    crop: oe("block", s.crop),
    entity_type: oe("entity", s.entity_type),
    material: e.type === "block_break" ? oe("block", s.material) : Ue(e),
    fish_type: Ue(e)
  };
  return a.replace(/%([a-z_]+)%/g, (i, l) => o[l] ?? "");
}
function oe(e, t) {
  const n = D(t).toLowerCase().replace(/^minecraft:/, "");
  return n === "" ? "" : `<lang:${e}.minecraft.${n}>`;
}
function Ue(e) {
  const t = B(e.type)?.params.find((o) => o.kind === "item");
  if (!t) return "";
  const n = ze(e.params, t), a = n.title;
  if (typeof a == "string" && a.trim() !== "") return a;
  const s = D(n.material);
  return /^(minecraft:)?[a-z_0-9]+$/i.test(s) && !s.includes(":") ? oe("item", s) : s || jt(n);
}
function Ka(e) {
  const t = ue(e.params);
  if (t === void 0) return 1;
  const n = Number(t);
  return Number.isFinite(n) ? n : 1;
}
function Ma(e) {
  return e.flow === "" ? "PARALLEL" : e.flow.toUpperCase();
}
function Ha(e) {
  const t = e.trim().toLowerCase().replace(/ /g, "");
  if (t === "") return 0;
  if (/^\d+$/.test(t)) return Number(t);
  const n = /^(?:(\d+)d)?(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
  if (!n) return 0;
  const [, a, s, o, i] = n;
  return Number(a ?? 0) * 86400 + Number(s ?? 0) * 3600 + Number(o ?? 0) * 60 + Number(i ?? 0);
}
function ke(e, t) {
  return new Map((e ?? []).map((n) => [D(n[t]), n]));
}
function J(e) {
  return Array.isArray(e) ? e.filter((t) => t && typeof t == "object") : [];
}
function Rt(e) {
  return e.length === 0 ? 0 : e.reduce((t, n) => t + n, 0) / e.length;
}
function qe(e, t) {
  return typeof e == "number" && Number.isFinite(e) ? e : t;
}
function D(e) {
  return typeof e == "string" ? e : "";
}
const Qa = {
  id: "msquests",
  displayName: "Quests",
  schemaVersion: "quest_group/v1",
  sdk: Xt,
  sidebar: { icon: () => null, label: "Quests", to: "/m/msquests" },
  // Quests are Documents: they are edited from the project, no screen of their own.
  routes: [],
  // The groups. The tracked quest is a HUD element of Artisan's (`hud_elements/quest_tracking.yaml`).
  documents: [_a],
  // The quest sources previewed from the draft, joined to the player's state on the server.
  localPreviewRows: Ea,
  // The Quests tab of the server's Statistics space (SDK 1.23).
  stats: { label: { en: "Quests", fr: "Quêtes" }, component: En }
}, Ua = { ...Qa, sdk: "1.29.0" };
export {
  Ua as default
};
