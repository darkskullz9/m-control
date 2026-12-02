# M-Control

**M-Control** est une application Android transformant un smartphone en surface de contrôle MIDI personnalisable.

Le projet vise à fournir une interface tactile permettant de contrôler un logiciel de production musicale (DAW), avec une intégration initialement orientée vers **FL Studio**.

L'application est développée avec React et TypeScript, puis intégrée à Android grâce à Capacitor.

---

## Fonctionnalités prévues

### Pads

- Plusieurs dispositions : 8, 12 ou 16 pads.
- Détection de la vélocité tactile.
- Configuration des notes MIDI et des canaux.
- Retour visuel et haptique.

### Mixer

- Synchronisation bidirectionnelle avec le mixer de FL Studio.
- Reproduction de l'ordre, des noms et des couleurs des pistes.
- Contrôle du volume, du panoramique, du mute et du solo.
- Contrôle mono/stéréo.
- Retour des modifications effectuées directement dans FL Studio.
- Fader Master permanent.

### Jog Wheel

- Contrôle rotatif tactile.
- Modes Jog, Scratch et Seek.
- Sensibilité configurable.
- Retour visuel et haptique.

### Paramètres et configurations

- Paramètres MIDI et haptiques.
- Réglages de sensibilité.
- Personnalisation des contrôles.
- Sauvegarde des configurations et préférences.

---

## Stack technique

| Technologie | Utilisation |
| --- | --- |
| React | Interface utilisateur |
| TypeScript | Typage et logique applicative |
| Vite | Environnement de développement et build |
| CSS Modules | Styles isolés par composant |
| Lucide React | Icônes |
| Capacitor | Intégration Android |
| Kotlin | Modules Android natifs si nécessaires |

### Architecture technique

L'interface est développée en React, HTML et CSS. Capacitor permet de l'intégrer dans une application Android.

Les fonctionnalités nécessitant un accès natif au matériel, notamment le MIDI USB et les vibrations haptiques, pourront être prises en charge par des modules Kotlin.

Cette séparation permet de conserver une interface facile à maintenir tout en gardant un accès aux fonctionnalités Android de bas niveau.

---

## Organisation du projet

```text
src/
├── app/
│   ├── components/       # Composants de l'application
│   └── pages/            # Pages et surfaces de contrôle
├── features/
│   ├── pads/             # Logique métier des pads
│   ├── mixer/            # Logique métier du mixer
│   ├── jog-wheel/        # Logique métier du Jog Wheel
│   └── settings/         # Logique des paramètres
├── platform/
│   ├── midi/             # Communication MIDI
│   ├── haptics/          # Retour haptique
│   └── storage/          # Stockage local
├── shared/
│   └── components/       # Composants partagés
├── styles/               # Styles globaux et tokens
├── types/                # Types TypeScript
└── utils/                # Fonctions utilitaires
```

Les fonctionnalités sont organisées par domaine. Les accès au matériel et aux services Android sont isolés dans `platform/` afin de limiter les dépendances entre l'interface et les modules natifs.

---

## Environnement de développement

### Prérequis

- Node.js
- npm
- Java JDK 21
- Android Studio et Android SDK
- Visual Studio Code
- Un appareil Android compatible pour les tests

### Installation

```bash
npm install
```

### Commandes

```bash
# Serveur de développement
npm run dev

# Vérification TypeScript et build de production
npm run build

# Analyse ESLint
npm run lint

# Prévisualisation du build
npm run preview
```

### Compilation Android

Après avoir généré le build Web :

```bash
npx cap sync android
```

Pour installer la version de développement sur un appareil Android connecté :

```powershell
cd android
.\gradlew.bat :app:installDebug
```

Java JDK 21 doit être accessible dans l'environnement système via `JAVA_HOME`.

---

## Décisions techniques importantes

- **React plutôt que Flutter :** l'interface est construite avec des composants React et du CSS, pour conserver une séparation claire entre structure, logique et présentation.
- **Capacitor :** permet de réutiliser cette interface Web dans une application Android et de communiquer avec les fonctionnalités natives.
- **Kotlin :** réservé aux fonctionnalités qui nécessitent un accès Android natif, plutôt que de déplacer toute la logique de l'application en Kotlin.
- **CSS Modules :** évite la pollution globale des styles et facilite la maintenance des composants.
- **Architecture modulaire :** chaque surface de contrôle est indépendante, tandis que les services matériels sont centralisés.
- **Affichage Edge-to-Edge :** l'application utilise toute la surface disponible de l'écran, y compris les zones de découpe. Cette configuration repose sur les API Android `WindowInsetsControllerCompat`, `LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS` et le paramètre HTML `viewport-fit=cover`.
- **Plein écran :** les barres système Android sont masquées pour maximiser l'espace utilisable. La découpe physique de la caméra reste naturellement visible.

Ces choix pourront être réévalués après les premiers tests sur l'appareil Android cible, notamment pour les performances et la communication MIDI.

---

## État du projet

**Phase actuelle : Fondations de l'application**

- [x] Dépôt GitHub créé
- [x] Projet React + TypeScript + Vite initialisé
- [x] Lucide React installé
- [x] Structure initiale des dossiers créée
- [x] Documentation initiale
- [x] Interface de navigation
- [x] Intégration Capacitor
- [x] Projet Android natif généré
- [x] Configuration plein écran et Edge-to-Edge
- [ ] Communication MIDI
- [ ] Modules haptiques
- [ ] Synchronisation avec FL Studio

---

## Dépôt

[GitHub - darkskullz9/m-control](https://github.com/darkskullz9/m-control)
