# Halaqa : guide d'utilisation

🌐 **Français** · [English](../en/README.md) · [Bahasa Indonesia](../id/README.md) · [العربية](../ar/README.md)

Halaqa (حلقة, « cercle d'étude ») est une intégration Home Assistant pour
**lire, mémoriser et réviser le Coran** à la maison, chacun à son rythme.

- [1. Installation](#1-installation)
- [2. Ajouter un équipement par personne et par module](#2-ajouter-un-équipement-par-personne-et-par-module)
- [3. Khatm : lire le Coran en entier](#3-khatm--lire-le-coran-en-entier)
- [4. Hifz : mémoriser et réviser](#4-hifz--mémoriser-et-réviser)
- [5. Écoute en boucle](#5-écoute-en-boucle)
- [6. Couleurs du tajwid](#6-couleurs-du-tajwid)
- [7. Traduction du sens des versets](#7-traduction-du-sens-des-versets)
- [8. Hadith : Nawawi, Ibn Rajab, Bulugh al-Maram](#8-hadith--nawawi-ibn-rajab-bulugh-al-maram)
- [9. Fiqh : étudier un matn chafiite](#9-fiqh--étudier-un-matn-chafiite)
- [10. Enregistrer, télécharger, partager (toutes les cartes)](#10-enregistrer-télécharger-partager-toutes-les-cartes)
- [11. Exemples d'automatisations](#11-exemples-dautomatisations)
- [12. Demander à Assist](#12-demander-à-assist)
- [13. Faire valider les contenus par un enseignant](#13-faire-valider-les-contenus-par-un-enseignant)
- [14. Quiz : tester ce que l'on sait](#14-quiz--tester-ce-que-lon-sait)
- [15. Anbiya : les histoires des prophètes](#15-anbiya--les-histoires-des-prophètes)
- [16. Sira : la vie du Prophète ﷺ](#16-sira--la-vie-du-prophète-)
- [17. Questions fréquentes](#17-questions-fréquentes)

---

## 1. Installation

Halaqa demande **Home Assistant 2026.11** ou plus récent.

1. Ouvrez **HACS** → menu ⋮ → **Dépôts personnalisés**.
2. Ajoutez `https://github.com/lunarok/ha-halaqa` avec le type **Intégration**.
3. Cherchez **Halaqa**, cliquez sur **Télécharger**, puis **redémarrez Home Assistant**.
4. **Paramètres → Appareils et services → Ajouter une intégration → Halaqa**.

Halaqa ne s'installe qu'une fois. Le texte du Coran est fourni avec
l'intégration : il s'affiche sans internet. Les cartes Lovelace sont chargées
automatiquement, **aucune ressource à ajouter à la main**.

## 2. Ajouter un équipement par personne et par module

Toute la progression est **personnelle** : chaque utilisateur Home Assistant
a la sienne. Sur la page de l'intégration, cliquez sur **Ajouter un
équipement**, puis choisissez :

1. le **module** :
   - **Khatm** : lecture complète du Coran ;
   - **Hifz** : mémorisation du Coran ;
   - **Hadith** : un recueil de hadiths (Nawawi, Ibn Rajab, Bulugh al-Maram) ;
   - **Fiqh** : un matn de fiqh chafiite (Safina, Abu Shuja', Hadramiyya) ;
   - **Anbiya** : les histoires des prophètes d'Ibn Kathir ;
   - **Sira** : la vie du Prophète Muḥammad ﷺ par Ibn Kathir ;
2. l'**utilisateur** Home Assistant concerné ;
3. les réglages du module (voir plus bas).

Chaque équipement regroupe les entités d'un module pour une personne, par
exemple « Khatm Aïcha » ou « Hifz Youssef ». Les réglages se modifient
ensuite avec **⋮ → Reconfigurer** sur l'équipement. La progression est
conservée, même si l'on supprime puis recrée l'équipement.

> 💡 Les noms d'entités dépendent du nom de l'équipement et de la langue de
> Home Assistant au moment de leur création (par exemple
> `sensor.khatm_aicha_portion_du_jour`). Retrouvez-les sur la page de
> l'équipement avant de les utiliser dans une automatisation.

### Proposer la portion après une prière

Avec l'intégration [Muslim Calendar](https://github.com/lunarok/muslim_calendar),
chaque équipement (khatm, hifz, hadith, fiqh, anbiya, sira) peut proposer le travail du
jour après une prière. Les réglages sont dans **⋮ → Reconfigurer** :

| Réglage | Rôle |
|---|---|
| Rappel après la prière | L'horaire à suivre, par exemple Fajr. Vide : pas de rappel |
| Délai après la prière | Minutes après l'adhan, 30 par défaut |
| Notifier | Téléphones ou discussions (entités `notify`) qui reçoivent le message |

Le message dit ce qui reste à faire, par exemple « Portion du jour : pages 22
à 42 ». Rien n'est envoyé si tout est déjà fait.

- L'entité « Rappel après la prière » de l'équipement change au même moment :
  elle peut déclencher une automatisation (lumière, enceinte…). Son attribut
  `message` contient le texte.
- Un délai qui dépasse minuit est ramené à 23 h 59, pour rester sur la
  portion du jour.
- Si Home Assistant est arrêté au moment du rappel, il n'est pas rattrapé.
- Sans Muslim Calendar, ces réglages n'apparaissent pas et le reste de Halaqa
  fonctionne normalement.

## 3. Khatm : lire le Coran en entier

### Réglages

| Réglage | Choix |
|---|---|
| Unité | **Page** (mushaf de Médine, 604 pages), **Hizb** (60 dans le Coran) ou **Juz** (30) ; en hizb ou en juz, chaque portion finit à la fin d'un hizb ou d'un juz |
| Plan | **En N jours** (ex. 30 jours), **Avant une date** (ex. la fin du Ramadan) ou **Quantité fixe par jour** |
| Couleurs du tajwid | thème de couleurs de la carte, voir [§ 6](#6-couleurs-du-tajwid) |
| Numéro WhatsApp, conservation des enregistrements | voir le [§ 10](#10-enregistrer-télécharger-partager-toutes-les-cartes) |

**Lire par hizb.** Un hizb ne commence pas toujours en haut d'une page. La carte
donne donc les versets exacts (« hizb 2, de 2:75 (page 11) à 2:141 (page 21) »)
et marque dans la page l'endroit où le hizb commence. Quand deux hizb se
partagent une page, elle est proposée deux fois : à la fin du premier et au
début du suivant. L'avance, le retard et la progression restent comptés en
pages. Pour deux hizb par jour, soit un khatm en 30 jours, choisissez
**Quantité fixe par jour** et 2 ; changer d'unité ne remet pas votre lecture à
zéro.

### Entités

| Entité | Rôle |
|---|---|
| Portion du jour | pages à lire aujourd'hui (attributs `from_page`, `to_page`, et par hizb `from_verse`, `to_verse`) |
| Portion du jour lue | `on` quand la portion du jour est lue |
| Progression du khatm | en % |
| Prochaine page | page où reprendre |
| Date de fin visée / estimée | selon le plan / selon le rythme réel |
| Avance ou retard | en pages (négatif = en retard) |
| Khatms terminés | compteur |
| Bouton **Marquer comme lu** | termine la portion du jour |

### Carte « Halaqa Khatm »

Modifier un tableau de bord → **Ajouter une carte** → onglet **Par carte** →
**Halaqa Khatm**. La carte affiche une page du mushaf, ouverte sur votre
prochaine page, avec :

- le texte coloré selon votre thème de tajwid et sa légende ;
- les menus sourate, juz et page pour se déplacer ;
- votre portion du jour et le bouton **Marquer comme lu**, qui enregistre la
  lecture jusqu'à la page affichée et tourne la page ;
- « Ma page » pour revenir où vous en êtes.
- en haut, le nom et la progression : sourates lues et % du Coran, comme sur
  les autres cartes.

En YAML (tout est facultatif) :

```yaml
type: custom:halaqa-khatm-card
learner: <id du lecteur>   # par défaut : l'utilisateur connecté
theme: nuraniyah           # par défaut : le thème du lecteur
font_size: 28              # taille du texte arabe (px)
height: 700                # hauteur de la page (px)
show_legend: true
translation: french_rashid # traduction sous chaque verset, voir § 7
tafsir: jalalayn           # tafsir sous les versets : jalalayn ou ibn_kathir, voir § 7
tafsir_lang: fr            # ar, fr, en ou id (par défaut : la langue de Home Assistant)
tafsir_display: collapsed  # collapsed (replié, par défaut) ou expanded (déplié)
header: full               # full, title (sans le nom), progress ou none
recording: true                  # enregistrer, télécharger, partager (par défaut : oui)
```

L'**en-tête** (`header`) de chaque carte se règle : **titre, nom et progression**
(par défaut), **titre et progression** sans le nom, **progression seule** ou
**aucun**. L'ancienne option `show_name: false` vaut « titre et progression ».

Sur une tablette partagée, choisissez le **lecteur** dans l'éditeur de la
carte : la lecture lui sera attribuée quel que soit le compte connecté.

### Actions

| Action | Effet |
|---|---|
| `halaqa.mark_read` | sans option : termine la portion du jour ; `pages: 2` ajoute 2 pages (négatif pour corriger) ; `to_page: 250` fixe la dernière page lue |
| `halaqa.start_khatm` | recommence un khatm à la page 1 (le khatm en cours est abandonné) |

Les deux acceptent `device_id` (l'équipement khatm). Sans lui, elles
s'appliquent à l'utilisateur qui lance l'action : dans une automatisation,
**précisez toujours `device_id`**.

## 4. Hifz : mémoriser et réviser

Le hifz fait apprendre le Coran **passage par passage** et fait réviser ce qui
est déjà su par **répétition espacée** : un passage bien su revient de plus
en plus tard, un passage oublié revient dès le lendemain.

### Réglages

| Réglage | Choix |
|---|---|
| Taille d'un passage | **Débutant : quelques versets** (5 par défaut), **une page** ou **une sourate entière** |
| Ordre | d'An-Nas vers Al-Baqara (juz 'Amma d'abord) ou d'Al-Fatiha vers An-Nas |
| Nouveaux passages par jour | `0` pour seulement réviser |
| Écart maximal entre deux révisions | 30 jours par défaut |
| Sourates déjà mémorisées | ajoutées aux révisions, réparties sur deux semaines ; aussi en **⋮ → Reconfigurer** (seules les sourates pas encore entièrement mémorisées sont proposées, rien n'est retiré) |
| Récitateur, enceinte, répétitions, répéter | pour l'[écoute en boucle](#5-écoute-en-boucle) |
| Numéro WhatsApp pour le partage | facultatif, format international (`+33 6…`) : sert seulement au lien « Ouvrir WhatsApp » quand le téléphone ne sait pas partager le fichier |
| Conservation des enregistrements | 90 jours par défaut, `0` pour tout garder ; suppression chaque nuit |

Changer la taille des passages ou l'ordre ne fait **rien perdre** : ce qui est
mémorisé reste dans les révisions.

### Noter une récitation

Après chaque récitation, l'apprenant (ou l'enseignant) note :

- **Bien su** : prochaine révision dans 1 jour, puis 3, puis l'écart grandit
  (environ × 2,5) ;
- **Hésitant** : l'écart grandit peu ;
- **Oublié** : à revoir demain.

### Entités

| Entité | Rôle |
|---|---|
| Nouveaux passages du jour | nombre restant (attribut `passages`) |
| Révisions dues | nombre, la plus en retard d'abord (attribut `passages`) |
| Sourates mémorisées | nombre |
| Coran mémorisé | % des versets |
| Prochaine révision | date |
| Hifz du jour terminé | `on` quand tout est fait pour aujourd'hui |

### Carte « Halaqa Hifz »

Elle liste les révisions et les nouveaux passages du jour :

- une **révision** commence texte masqué, avec seulement les premiers mots
  comme amorce : récitez de mémoire, puis **Afficher le texte** pour vérifier,
  et notez **Bien su**, **Hésitant** ou **Oublié** ;
- un **nouveau passage** s'affiche en entier, avec **Mémorisé** et
  **Hésitant** ;
- **▶ Écouter** lance le passage en boucle sur l'enceinte (voir § 5).
- **🎧 Écouter ici** lit le passage dans le navigateur (téléphone, tablette,
  ordinateur), avec le même récitateur et les mêmes répétitions que sur
  l'enceinte ; **■ Arrêter** indique le verset en cours (3/12…).
- **Lire une sourate** : les mêmes menus sourate, juz et page que la carte
  Khatm ouvrent n'importe quelle page pour la lire (✓ devant les sourates
  mémorisées) ; « Revenir au programme du jour » ramène aux révisions. **▶ Écouter** et **🎧 Écouter ici** y lisent les versets
  de la sourate choisie présents sur la page.

```yaml
type: custom:halaqa-hifz-card
learner: <id du hifz>            # par défaut : l'utilisateur connecté
theme: nuraniyah
font_size: 28
hide_text: true                  # réviser de mémoire
translation: french_rashid       # traduction sous le passage
media_player: media_player.salon # enceinte pour « Écouter »
header: full               # full, title (sans le nom), progress ou none
recording: true                  # bouton « Enregistrer » (par défaut : oui)
quiz: true                       # bouton « Quiz » (par défaut : oui)
```

### Enregistrer sa récitation

Sous chaque passage, **🎙️ Enregistrer** enregistre la récitation pour la
réécouter ou la partager (par exemple pour la faire corriger). Tout est
expliqué au [§ 10](#10-enregistrer-télécharger-partager-toutes-les-cartes),
commun aux quatre cartes. Un enregistrement fait avant de noter le passage
reçoit la note ; une fois le hifz du jour terminé, la carte propose
l'enregistrement libre et liste tous les enregistrements.

### Actions

| Action | Effet |
|---|---|
| `halaqa.review` | note une récitation : `grade` = `good`, `hesitant` ou `forgotten` ; `item` facultatif (par défaut : la révision la plus en retard, puis le prochain nouveau passage) |
| `halaqa.mark_memorized` | ajoute des sourates déjà sues : `surahs: [112, 113, 114]` |
| `halaqa.remove_review` | retire un passage des révisions (`item`) |
| `halaqa.play` / `halaqa.stop` | écoute en boucle, voir § 5 |

Un passage se désigne par une clé, par exemple `quran:surah:67` (sourate
entière) ou `quran:range:67:1-67:5` (versets 1 à 5 de la sourate 67). Les
clés figurent dans l'attribut `passages` des capteurs.

## 5. Écoute en boucle

Pour mémoriser, rien ne vaut l'écoute répétée. Halaqa fait réciter un passage
**en boucle sur une enceinte** de la maison (Sonos, Google Cast, Music
Assistant… toute enceinte Home Assistant), avec l'audio verset par verset
d'[EveryAyah.com](https://everyayah.com).

### Mise en place

1. Sur l'équipement **Hifz** : **⋮ → Reconfigurer**, puis réglez :
   - **Récitateur** : Al-Husary par défaut ; Al-Husary *muʿallim* et
     Al-Minshawi *enseignement* récitent lentement, pour apprendre ;
   - **Enceinte** : l'enceinte par défaut ;
   - **Répétitions** : nombre de lectures (3 par défaut) ;
   - **Répéter** : **le passage entier** (1-2-3-4-5, 1-2-3-4-5…) ou
     **chaque verset** (1-1-1, 2-2-2…), plus adapté au début.
2. Dans la carte **Halaqa Hifz**, appuyez sur **▶ Écouter** sous un passage.
   **■ Arrêter** l'interrompt.

Ou par une action, par exemple depuis un script ou un bouton :

```yaml
action: halaqa.play
data:
  device_id: <équipement hifz>       # facultatif hors automatisation
  item: quran:range:67:1-67:5        # facultatif : la révision la plus en retard, puis le prochain nouveau passage
  media_player: media_player.salon   # facultatif : l'enceinte du hifz
  reciter: Husary_Muallim_128kbps    # facultatif
  repeat: 5                          # facultatif
  play_mode: verse                   # passage ou verse
```

```yaml
action: halaqa.stop
data:
  media_player: media_player.salon   # vide : toutes les boucles Halaqa
```

### Bon à savoir

- La basmala précède le verset 1 de chaque sourate (sauf Al-Fatiha et
  At-Tawba).
- La boucle s'arrête si l'on met l'enceinte en pause, avec `halaqa.stop`, ou
  quand une autre boucle démarre sur la même enceinte.
- L'enceinte télécharge elle-même les fichiers : elle doit avoir accès à
  internet.
- L'enceinte doit passer par les états `playing` puis `idle` entre deux
  versets ; c'est le cas de la plupart des enceintes. Si la boucle s'arrête
  après le premier verset, essayez avec une autre enceinte et
  [signalez-le](https://github.com/lunarok/ha-halaqa/issues).

Pour lancer l'écoute automatiquement chaque matin, voir
[§ 9](#écouter-le-passage-du-jour-après-fajr).

## 6. Couleurs du tajwid

Chaque lecteur choisit un **thème** de couleurs (modifiable aussi par carte) :

| Thème | Origine |
|---|---|
| `quran_com` | les couleurs de Quran.com |
| `nuraniyah` | la légende de la Qaida Nuraniyah, avec le tafkhim des lettres emphatiques |
| `indonesia` | la légende d'un mushaf indonésien (fond crème, madd 4-5 en blanc) |

La légende de la carte liste les règles colorées dans la langue de Home
Assistant.

> ⚠️ **La coloration est générée par programme.** Avant tout usage en cours,
> qu'un enseignant compare quelques pages au mushaf papier.

## 7. Traduction du sens des versets

Dans l'éditeur des cartes Khatm et Hifz, choisissez une **traduction** pour
l'afficher sous chaque verset, avec ses notes. Les traductions viennent de
[QuranEnc.com](https://quranenc.com) (français, anglais, indonésien…). Elle
est téléchargée la première fois (quelques secondes), conservée dans Home
Assistant, puis vérifiée chaque semaine. Sans internet, la copie conservée
continue de fonctionner.

### Tafsir sous les versets

La carte Khatm peut afficher un **tafsir** sous les versets, avec ou sans
traduction. Dans l'éditeur de la carte :

- **Tafsir affiché sous les versets** : *Tafsir al-Jalalayn* (al-Mahalli et
  as-Suyuti, bref et verset par verset, la référence de la tradition chafiite)
  ou *Tafsir Ibn Kathir* (détaillé, avec hadiths et avis des salaf) ;
- **Langue du tafsir** : arabe, français, anglais ou indonésien (par défaut,
  la langue de Home Assistant) ;
- **Affichage du tafsir** : **replié** sous chaque verset (toucher pour
  l'ouvrir, par défaut) ou **déplié**.

Quand Ibn Kathir commente plusieurs versets ensemble, son commentaire
s'affiche une seule fois, après le dernier de ces versets.

> ⚠️ Le texte arabe est l'original. Les versions **française, anglaise et
> indonésienne sont des traductions automatiques faites pour Halaqa** : la
> carte les marque « Traduction automatique » tant qu'un enseignant ne les a
> pas relues. Elles arrivent **sourate par sourate**, en commençant par la
> Fatiha et le Juz 'Amma ; ce qui n'est pas encore traduit (une sourate, ou la
> suite d'une longue sourate en cours) s'affiche en arabe, avec un avis. Les nouvelles sourates arrivent sans mise à jour de
> l'intégration (vérification chaque semaine).

Sources : Jalalayn d'après [Tanzil](https://tanzil.net/trans/) (usage non
commercial) ; Ibn Kathir d'après le [Tafsir Center for Quranic
Studies](https://tafsir.net) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)),
sans les notes de l'éditeur sur les manuscrits. Chaque sourate est téléchargée
la première fois qu'elle est lue, puis conservée dans Home Assistant.

## 8. Hadith : Nawawi, Ibn Rajab, Bulugh al-Maram

Le module Hadith fait apprendre un **recueil de hadiths**, un par un et dans
l'ordre, puis le fait réviser comme le hifz. Chaque hadith s'affiche **en arabe avec sa traduction**
(français, anglais ou indonésien), son explication et ses enseignements.

### Les recueils

| Recueil | Compilateur | Hadiths |
|---|---|---|
| **Les 40 hadiths de Nawawi** (al-Arba'un an-Nawawiyya) | l'imam An-Nawawi (chafiite, m. 676 H) | 42 (le titre arrondit le nombre) |
| **Les 8 hadiths ajoutés par Ibn Rajab** | Ibn Rajab al-Hanbali (m. 795 H), dans *Jami' al-'Ulum wa-l-Hikam* | 43 à 50, numérotés à la suite de Nawawi |
| **Bulugh al-Maram : le Livre général** (Kitab al-Jami') | Ibn Hajar al-'Asqalani (chafiite, m. 852 H) | 106 : bienséances, liens de parenté, détachement et scrupule, mauvais caractère à fuir, bon caractère, invocations |

Chaque recueil est un **équipement à part** (« Hadith Cédric », « Hadith Cédric
(Ibn Rajab) »…), avec sa progression, son rythme et sa langue. Un utilisateur
peut en suivre plusieurs : ajoutez un équipement Hadith par recueil. Les 8
hadiths d'Ibn Rajab ne modifient pas les 42 de Nawawi : c'est un recueil
séparé, à suivre une fois Nawawi appris par exemple.

Pour le **Kitab al-Jami'**, les numéros sont la place du hadith dans le livre
(1 à 133, dans l'ordre de sunnah.com), suivis de la référence dans le Bulugh
(« Bulugh al-Maram 1437 »). Certains numéros manquent : les variantes et
renvois (« dans une autre version… »), deux hadiths répétés dans le livre, et
16 hadiths absents de HadeethEnc, pour la plupart déclarés faibles dans les
notes du livre. Quelques hadiths du livre figurent aussi dans les 40 de
Nawawi (par exemple « Ne te mets pas en colère ») : ils sont révisés dans
chacun des recueils suivis.

La correspondance avec HadeethEnc a été faite hadith par hadith ; pour huit
hadiths du Kitab al-Jami', HadeethEnc donne le même hadith dans une autre
version (autre Compagnon ou formulation proche). Le texte affiché est alors
celui de HadeethEnc, avec sa propre référence.

### Réglages

| Réglage | Choix |
|---|---|
| Recueil | Nawawi, Ibn Rajab ou Bulugh al-Maram (choisi à l'ajout, puis fixe) |
| Langue de la traduction | français, anglais, indonésien, ou **arabe seul** |
| Jours par hadith | 7 par défaut (un hadith par semaine) ; `0` pour seulement réviser |
| Écart maximal entre deux révisions | 60 jours par défaut |
| Hadiths déjà appris | choisis par numéro et titre ; ils entrent directement dans les révisions ; aussi en **⋮ → Reconfigurer** (seuls ceux pas encore en révision sont proposés) |
| Numéro WhatsApp, conservation des enregistrements | voir le [§ 10](#10-enregistrer-télécharger-partager-toutes-les-cartes) |

Chaque hadith a un **titre court**, par exemple « 1. Les actes ne valent que
par les intentions », dans les réglages et dans la carte, même avant le
téléchargement des textes. Ces titres sont propres à Halaqa (en français,
anglais et indonésien ; en arabe, les premiers mots connus du hadith).

Après un retard, Halaqa ne propose **qu'un nouveau hadith à la fois** : il
n'accumule pas les hadiths en attente.

### D'où viennent les textes

Les textes, traductions et explications viennent de
[HadeethEnc.com](https://hadeethenc.com) (Encyclopédie des hadiths traduits).
Halaqa ne les contient pas : il les **télécharge à l'ajout de l'équipement**,
seulement dans les langues choisies (une requête par hadith, quelques secondes), puis les
garde dans Home Assistant. Ensuite tout fonctionne **hors ligne** ; une mise à
jour est téléchargée une fois par mois. Les textes sont affichés **sans
aucune modification** et la source est citée dans la carte, comme le demandent
les conditions de HadeethEnc.

HadeethEnc n'a pas encore traduit tous les hadiths dans toutes les langues
(surtout en indonésien). Un hadith pas encore traduit s'affiche **en anglais**,
avec une mention dans la carte, jusqu'à la mise à jour mensuelle qui suit sa
traduction.

### Entités

| Entité | Rôle |
|---|---|
| Hadith à apprendre | numéro du hadith du jour (vide s'il n'y en a pas) |
| Révisions de hadiths dues | nombre (attribut `hadiths`) |
| Hadiths appris | nombre (attribut `hadiths` : la liste) |
| Progression du recueil | % du recueil |
| Prochaine révision de hadith | date |
| Hadiths du jour terminés | `on` quand tout est fait pour aujourd'hui |

### Carte « Halaqa Hadith »

- en haut, le **programme du jour** : le nouveau hadith et les révisions ;
- une **révision** commence texte masqué, avec seulement le titre du hadith :
  récitez de mémoire, puis **Afficher le texte** et notez **Bien su**,
  **Hésitant** ou **Oublié** ;
- **Explication** déplie le commentaire et les enseignements du hadith ;
- **Lire un hadith** ouvre n'importe quel hadith du recueil, pour le relire.

La carte affiche le recueil de l'équipement choisi (`learner`) ; sans
`learner`, le premier recueil de l'utilisateur connecté. Pour plusieurs
recueils, mettez une carte par équipement.

```yaml
type: custom:halaqa-hadith-card
learner: <id de l'équipement>  # par défaut : l'utilisateur connecté
language: fr                   # fr, en, id ou ar (arabe seul)
font_size: 24
hide_text: true                # réviser de mémoire
display: both                 # both (arabe + traduction), arabic ou translation
header: full               # full, title (sans le nom), progress ou none
recording: true                  # enregistrer, télécharger, partager (par défaut : oui)
quiz: true                       # bouton « Quiz » (par défaut : oui)
```

« Texte affiché » (`display`) choisit **arabe et traduction**, **arabe seul** ou
**traduction seule** ; le titre de la carte suit ce choix (titre arabe en arabe
seul, titre traduit en traduction seule).

### Actions

Les actions du hifz servent aussi aux hadiths : `halaqa.review` avec
`item: hadith:nawawi40:3` (ou sans `item` pour quelqu'un qui ne suit que les
hadiths), `halaqa.mark_memorized` avec `hadiths: [1, 2, 3]`,
`halaqa.remove_review` avec `item: hadith:nawawi40:3`.

L'identifiant contient le recueil : `hadith:ibn_rajab:44`,
`hadith:bulugh_jami:12`. Avec un tel `item`, l'action vise le bon équipement
sans `device_id`. Pour `mark_memorized`, donnez le `device_id` de
l'équipement du recueil (sans lui, c'est le recueil de Nawawi).

## 9. Fiqh : étudier un matn chafiite

Le module Fiqh fait étudier un **matn de fiqh chafiite** fasl par fasl (un
fasl est une courte section du livre), dans l'ordre du livre, puis le fait
réviser avec le même moteur que le hifz et les hadiths. Chaque fasl s'affiche
**en arabe avec sa traduction** (français, anglais ou indonésien).

Livres fournis :

| Livre | Contenu | Fasl |
|---|---|---|
| **Safînat an-Najâ** (par défaut) | d'après le livret de l'institut : foi, pureté, prière, funérailles, zakat, jeûne | 26 |
| **Matn Abi Shuja'** | 'ibadat, héritage, mariage | 71 |
| **Al-Muqaddima al-Hadramiyya** | 'ibadat, livre entier | 126 |

> ⚠️ **Brouillons à faire relire.** Le texte arabe vient de sources du
> domaine public, et certaines coquilles restent à vérifier sur la copie de
> l'institut. Les traductions ont été faites par une IA : **aucune n'a encore
> été relue par un enseignant**. La carte l'indique sous chaque fasl, tant qu'il
> n'est pas validé (voir le [§ 13](#13-faire-valider-les-contenus-par-un-enseignant)).

Le texte arabe est dans le domaine public ; les traductions sont sous licence
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

### Réglages

| Réglage | Choix |
|---|---|
| Livre | un des livres ci-dessus, ou un livret de l'institut (voir plus bas) |
| Langue de la traduction | français, anglais, indonésien, ou **arabe seul** |
| Jours par fasl | 3 par défaut ; `0` pour seulement réviser |
| Écart maximal entre deux révisions | 60 jours par défaut |
| Passages à laisser de côté | « historiques » (esclavage) et/ou « sensibles » : ils restent lisibles mais ne sont ni proposés ni révisés |
| Kitab à étudier | 2e écran : les parties du livre (pureté, prière…) ; toutes par défaut |
| Kitab déjà étudiés | leurs fasl entrent directement dans les révisions ; aussi en **⋮ → Reconfigurer** |
| Numéro WhatsApp, conservation des enregistrements | voir le [§ 10](#10-enregistrer-télécharger-partager-toutes-les-cartes) |

Changer de livre ne perd rien : chaque livre garde sa progression.

### Ajouter le livret de l'institut

Un livre est un dossier de fichiers YAML (format `halaqa-fiqh/1`, un fichier
par kitab, comme dans `custom_components/halaqa/data/fiqh/`). Déposez-le dans
`/config/halaqa/fiqh/<identifiant>/` puis redémarrez Home Assistant : il
apparaît dans la liste des livres. Un dossier qui porte le nom d'un livre
fourni (`safina`…) le remplace, par exemple par une version relue. Le champ
`validation` de chaque fasl (`draft`, `reviewed`, `validated`) fait
disparaître l'avertissement de la carte une fois le fasl validé.

### Entités

| Entité | Rôle |
|---|---|
| Fasl à étudier | titre du fasl du jour (attributs `item`, `unit`, `kitab`) |
| Révisions de fiqh dues | nombre (attribut `units`) |
| Fasl étudiés | nombre (attributs `book`, `total`) |
| Livre de fiqh étudié | % du programme choisi |
| Prochaine révision de fiqh | date |
| Fiqh du jour terminé | `on` quand tout est fait pour aujourd'hui |

### Carte « Halaqa Fiqh »

- en haut, le **programme du jour** : le nouveau fasl et les révisions ;
- une **révision** commence texte masqué, avec seulement le titre du fasl :
  rappelez-vous son contenu, puis **Afficher le texte** et notez **Bien su**,
  **Hésitant** ou **Oublié** ;
- les avertissements (« texte arabe à vérifier », « traduction en
  brouillon ») et les étiquettes du fasl s'affichent au-dessus du texte ;
- **Lire un fasl** ouvre n'importe quel fasl du livre, classé par kitab ;
- **Sources** donne l'origine du texte arabe et de la traduction.

```yaml
type: custom:halaqa-fiqh-card
learner: <id de l'équipement>  # par défaut : l'utilisateur connecté
language: fr                   # fr, en, id ou ar (arabe seul)
font_size: 22
hide_text: true                # réviser de mémoire
display: both                 # both (arabe + traduction), arabic ou translation
header: full               # full, title (sans le nom), progress ou none
recording: true                  # enregistrer, télécharger, partager (par défaut : oui)
quiz: true                       # bouton « Quiz » (par défaut : oui)
```

« Texte affiché » (`display`) choisit **arabe et traduction**, **arabe seul** ou
**traduction seule** ; le titre de la carte suit ce choix (titre arabe en arabe
seul, titre traduit en traduction seule).

### Actions

`halaqa.review` avec `item: fiqh:safina.tahara.01` (ou sans `item` pour
quelqu'un qui ne suit que le fiqh), `halaqa.mark_memorized` avec
`fiqh_units: [tahara, safina.salat.01]` (un kitab entier ou des fasl),
`halaqa.remove_review` avec `item: fiqh:safina.tahara.01`.

## 10. Enregistrer, télécharger, partager (toutes les cartes)

Les quatre cartes (Khatm, Hifz, Hadith, Fiqh) ont la même zone
d'enregistrement, sous le texte affiché. Elle sert à l'élève qui récite pour
se faire corriger, comme à l'enseignant qui enregistre un modèle de lecture,
un tafsir ou un cours pour ses élèves.

- **🎙️ Enregistrer** enregistre ce que la carte affiche : le passage du hifz,
  la page du khatm, le hadith ou la section de fiqh ouverts. **⏹ Arrêter**,
  puis réécoutez : **↺ Recommencer** efface, **✓ Garder** l'enregistre dans
  Home Assistant.
- **Enregistrement libre (cours, tafsir…)** enregistre sans lien avec le
  texte, avec un titre facultatif (« Tafsir d'Al-Mulk », « Cours du jeudi »).
  **Revenir au texte** ramène à l'enregistrement du texte affiché.
- **📤 Partager** ouvre le menu de partage du téléphone : choisissez
  WhatsApp (ou une autre appli), puis le destinataire. Le message part **de
  votre propre compte WhatsApp** : Home Assistant n'envoie rien et n'a aucun
  accès à WhatsApp. Le texte joint donne le prénom, ce qui a été enregistré
  (sourate et versets, page, hadith, section ou titre) et la date.
- Si le partage de fichier n'est pas possible (c'est souvent le cas dans
  **l'appli Home Assistant**), la carte propose **⬇ Télécharger** (puis
  partager depuis l'appli Fichiers) et, si un numéro WhatsApp est réglé,
  **Ouvrir WhatsApp** avec le texte seul. Le plus simple sur Android : ouvrir
  le tableau de bord dans **Chrome** (ou l'ajouter à l'écran d'accueil depuis
  Chrome), où le partage fonctionne.
- **Enregistrements de ce texte** liste ce qui a été enregistré sur le texte
  affiché, pour réécouter et entendre ses progrès. Un enregistrement fait
  avant de noter un passage, un hadith ou une section reçoit la note (Bien
  su, Hésitant, Oublié). En enregistrement libre, ou quand rien n'est ouvert,
  la carte liste **tous** les enregistrements faits depuis cette carte.
  🗑 supprime (deux appuis).

**Masquer la fonction** : dans les options de chaque carte, décochez
**Enregistrement (enregistrer, écouter, télécharger, partager)**, ou en YAML
`recording: false`. Chaque carte se règle séparément : par exemple garder
l'enregistrement sur le Hifz et le masquer sur le Khatm.

**Réglages** (⋮ → Reconfigurer sur l'équipement de chaque module) :

| Réglage | Effet |
|---|---|
| Numéro WhatsApp pour le partage | facultatif, format international (`+33 6…`) : sert seulement au lien « Ouvrir WhatsApp » quand le téléphone ne sait pas partager le fichier. La carte prend celui de l'équipement affiché, sinon celui d'un autre module de la même personne |
| Conservation des enregistrements | 90 jours par défaut, `0` pour tout garder ; suppression chaque nuit. Les enregistrements sont rangés **par personne** : si ses modules indiquent des durées différentes, la plus longue s'applique |

**Qui peut écouter** : ce sont souvent des voix d'enfants. Les fichiers
restent sur Home Assistant, dans `/config/halaqa/recordings/<utilisateur>/`,
et ne sont jamais servis par une adresse publique : seule une personne
connectée à Home Assistant les lit, et seulement la personne elle-même ou un
administrateur. Une carte réglée sur l'équipement de quelqu'un d'autre
(option « Apprenant ») n'enregistre pour lui que si l'utilisateur connecté
est administrateur. Un enseignant qui n'a aucun module dans Halaqa peut
quand même enregistrer : ses enregistrements vont dans son propre dossier.
Pensez à exclure ce dossier des sauvegardes partagées si besoin.

**Format** : Chrome enregistre en WebM/Opus ; l'intégration le convertit sans
perte en **Ogg/Opus** (le format des vocaux WhatsApp) avec `ffmpeg`, présent
dans Home Assistant. Safari (iPhone) enregistre en AAC, réencodé en Opus. Sans
`ffmpeg`, le fichier est gardé tel quel. WhatsApp affiche en principe un
fichier audio partagé comme un **audio lisible dans la conversation**, pas
forcément comme un « message vocal » (micro vert).

L'enregistrement demande une connexion **HTTPS** et l'autorisation du micro
(dans l'appli Android : Paramètres Android → Applis → Home Assistant →
Autorisations → Micro). Durée maximale : 15 minutes.

## 11. Exemples d'automatisations

Remplacez les identifiants par les vôtres (page de l'équipement).
Les exemples avec Fajr utilisent l'intégration
[Muslim Calendar](https://github.com/lunarok/muslim_calendar).

### Rappel le soir si la portion n'est pas lue

```yaml
alias: "Halaqa : rappel de lecture"
triggers:
  - trigger: time
    at: "20:30:00"
conditions:
  - condition: state
    entity_id: binary_sensor.khatm_aicha_portion_du_jour_lue
    state: "off"
actions:
  - action: notify.mobile_app_telephone_aicha
    data:
      message: >-
        Portion du jour : {{ states('sensor.khatm_aicha_portion_du_jour') }}
```

### Écouter le passage du jour après Fajr

```yaml
alias: "Halaqa : écoute après Fajr"
triggers:
  - trigger: time
    at: sensor.salat_maison_fajr
    offset: "00:20:00"
actions:
  - action: halaqa.play
    data:
      device_id: <équipement hifz>
      media_player: media_player.chambre
      repeat: 5
      play_mode: verse
```

Sans `item`, Halaqa prend la révision la plus en retard, puis le prochain
nouveau passage.

### Enchaîner les khatms

Un khatm terminé reste terminé jusqu'à ce qu'on en commence un nouveau.
Pour recommencer automatiquement :

```yaml
alias: "Halaqa : nouveau khatm"
triggers:
  - trigger: state
    entity_id: sensor.khatm_aicha_khatms_termines
conditions:
  - "{{ trigger.to_state.state | int(0) > trigger.from_state.state | int(0) }}"
actions:
  - action: halaqa.start_khatm
    data:
      device_id: <équipement khatm>
```

### Marquer la portion lue avec un bouton physique

```yaml
alias: "Halaqa : bouton du salon"
triggers:
  - trigger: state
    entity_id: event.bouton_salon
actions:
  - action: halaqa.mark_read
    data:
      device_id: <équipement khatm>
```

## 12. Demander à Assist

Parlez à Halaqa depuis Assist, sur le téléphone, l'ordinateur ou une enceinte
vocale :

- « Où en suis-je de mon hifz ? », « Que dois-je réviser aujourd'hui ? »
- « Récite-moi Al-Mulk », « Récite-moi Ayat al-Kursi par Al-Husary dans le salon »
- « Récite-moi mon passage du jour »
- « Arrête la récitation »

### Avec un agent IA (Claude, ChatGPT, Gemini…)

Rien à installer : l'agent reçoit les outils de Halaqa si **Assist** est coché
dans ses réglages (**Paramètres → Appareils et services →** votre agent, option
« Contrôler Home Assistant »). Vous parlez librement, dans votre langue.
Chaque agent qui a cette option reçoit ces outils, y compris celui des enfants.

### Avec l'agent intégré de Home Assistant

Cet agent ne comprend que des phrases prévues. Copiez
[halaqa.yaml](../assist/custom_sentences/fr/halaqa.yaml) dans
`/config/custom_sentences/fr/`, puis redémarrez Home Assistant. Vous pouvez y
ajouter vos propres phrases.

### Qui parle ?

- Depuis l'application ou le navigateur, Halaqa répond pour **l'utilisateur
  connecté**.
- Une **enceinte vocale** ne sait pas qui parle. Si une seule personne suit le
  module, c'est elle ; sinon Halaqa demande « Pour qui ? ». Le plus simple est
  de le dire : « Où en est Aïcha de son hifz ? ».
- Tout le monde à la maison peut donc demander la progression de chacun, déjà
  visible dans les capteurs. Rien ne peut être noté ni modifié par Assist.

### Quelle enceinte ?

Dans l'ordre : l'enceinte ou la pièce nommée, celle de la pièce de l'enceinte
vocale, puis l'**Enceinte** réglée sur l'équipement Hifz (**⋮ → Reconfigurer**).
En cas de doute, Halaqa demande. Pour être nommée, une enceinte doit être
**exposée à Assist** ; si plusieurs portent le même nom, dites la pièce, ou
donnez-leur un alias.

### Bon à savoir

- Une sourate demandée est récitée **une fois** ; ajoutez « trois fois » pour la
  répéter. Le passage du jour suit les répétitions réglées pour le hifz.
- Le récitateur est celui du hifz, sauf si vous en nommez un.
- Le nom d'une sourate mal compris n'en lance jamais une autre au hasard :
  Halaqa le redemande. Son numéro marche aussi (« la sourate 67 »).
- Pour arrêter, dites « arrête la récitation » ou mettez l'enceinte en pause.

## 13. Faire valider les contenus par un enseignant

Les traductions du fiqh, des tafsirs et des histoires des prophètes ont été faites par une IA, et les
couleurs du tajwid sont calculées. Halaqa garde donc, pour chaque texte et
chaque langue, **qui l'a vérifié et quand**.

| Statut | Sens |
|---|---|
| **Brouillon** | pas encore vérifié, ou « à corriger » avec une remarque |
| **Relu** | lu en entier par quelqu'un |
| **Validé** | approuvé par un enseignant, dont le nom est affiché |
| **Texte de l'éditeur** | publié tel quel par HadeethEnc, ou texte arabe d'origine d'un tafsir |

**Si le texte change, sa validation tombe** : il redevient un brouillon, et la
personne qui valide voit que le texte a changé. Corriger l'arabe d'un fasl ou
d'un hadith concerne aussi ses traductions.

Le texte du Coran n'est pas concerné : il n'est jamais modifié.

### Qui peut valider ?

Les **administrateurs** de Home Assistant, et les personnes choisies dans
**Paramètres → Appareils et services → Halaqa → Configurer**. Les autres voient
seulement les noms et les dates.

### Carte « Halaqa Validation »

C'est la carte de l'enseignant. Elle montre l'avancement de chaque livre,
recueil, tafsir et jeu de couleurs. Touchez-en un : les textes à vérifier
défilent un par un, l'arabe avec la traduction. Écrivez le nom de la personne
qui a vérifié (il est retenu sur l'appareil), puis touchez **Validé**, **Relu**
ou **À corriger**.

- Pour les couleurs du tajwid, on valide une **page**, pour un jeu de couleurs.
- Un tafsir se vérifie **sourate par sourate** ; la carte compte les passages
  vérifiés, sans total.
- Les hadiths apparaissent une fois téléchargés dans la langue choisie.

```yaml
type: custom:halaqa-validation-card
language: fr # facultatif : langue vérifiée en premier
```

Dans les autres cartes, « Validé par … » s'affiche sous le texte, et les
personnes autorisées ont en plus un volet **Valider ce contenu**.

### Actions

- `halaqa.validate` valide un ensemble d'un coup, par exemple les pages déjà
  comparées au mushaf de l'institut :

```yaml
action: halaqa.validate
data:
  items: ["tajweed:nuraniyah:1-10"]
  languages: [ar]
  status: validated
  by: Ustadh Karim
```

  Autres exemples d'éléments : `fiqh:safina`, `fiqh:safina.tahara`,
  `fiqh:safina.aqida.01`, `hadith:nawawi40:1-10`, `tafsir:jalalayn:112`,
  `anbiya:nuh`, `anbiya:nuh.01`.
- `halaqa.validation_report` renvoie l'avancement, les remarques et toutes les
  validations enregistrées chez vous. Ces données peuvent être ajoutées à
  Halaqa pour que tout le monde en profite.

## 14. Quiz : tester ce que l'on sait

Les cartes **Hifz**, **Hadith**, **Fiqh**, **Anbiya** et **Sira** ont un bouton **🎯 Quiz**. Il pose
5, 10 ou 20 questions sur ce que vous avez **déjà appris**, en donnant plus de
chances à vos points faibles (oubliés, hésitants).

| Module | Questions |
|---|---|
| Hifz | le verset suivant, le mot manquant, la sourate d'un verset |
| Hadith | la suite du hadith, le titre d'un hadith lu en arabe |
| Fiqh | citer de mémoire les éléments d'une liste (« les obligations du wudû' sont six »), dire combien il y en a, ou réciter le fasl quand il n'a pas de liste |
| Anbiya, Sira | ce que dit le récit, sur les épisodes lus |

- Les questions à choix sont corrigées par la carte. Pour une liste ou un
  texte à réciter, c'est vous qui dites ce que vous aviez trouvé, après avoir
  affiché la réponse.
- En hifz, hadith et fiqh, les questions sont tirées des textes eux-mêmes,
  sans IA. Pour **Anbiya** et **Sira**, elles ont été écrites à l'avance par une IA, comme
  les traductions : elles sont à faire relire, et la carte de validation les
  montre avec l'épisode. Une liste de fiqh
  n'est posée que si le nombre d'éléments trouvés est celui que le texte
  annonce.
- **Le quiz ne change pas les dates de vos révisions** : reconnaître une
  réponse est plus facile que réciter. À la fin, **Les réviser aujourd'hui**
  ajoute ce que vous avez manqué au programme du jour.
- Un texte de fiqh ou un récit **en brouillon** est signalé à chaque question et au
  résultat : en cas de doute, demandez à votre enseignant avant de retenir la
  réponse.
- Un quiz quitté avant la fin n'est pas enregistré. La carte rappelle le
  résultat du dernier quiz terminé.

Pour masquer le bouton : décochez **Quiz** dans les options de la carte, ou en
YAML `quiz: false`.

## 15. Anbiya : les histoires des prophètes

Le module Anbiya (أنبياء, « prophètes ») fait lire, épisode par épisode, les
histoires des prophètes d'**Ibn Kathir**, tirées de *al-Bidaya wa-n-Nihaya*,
en arabe avec une traduction. **Le texte est complet** : le récit est visible,
et les passages secondaires (séries de versets, chaînes de transmission,
variantes, discussions, récits des gens du Livre) sont repliés. Touchez-les pour
les ouvrir.

Le module contient les histoires de ces prophètes : **Ādam** (17 épisodes),
**Idrīs** (1 épisode), **Nūḥ** (12 épisodes), **Hūd** (9 épisodes), **Ṣāliḥ** (9
épisodes), **Ibrāhīm** (29 épisodes), **Lūṭ** (10 épisodes), **Shuʿayb** (8
épisodes), **Ismāʿīl** (3 épisodes), **Isḥāq** (5 épisodes), **Yūsuf** (21
épisodes), **Ayyūb** (5 épisodes), **Dhū l-Kifl** (2 épisodes), **Les peuples
détruits** (2 épisodes), **Les gens de Yā-Sīn** (3 épisodes), **Yūnus** (7
épisodes), **Mūsā** (52 épisodes), **Yūshaʿ** (5 épisodes), **al-Khaḍir** (4
épisodes), **Ilyās** (3 épisodes), **Ḥizqīl** (2 épisodes), **al-Yasaʿ** (2
épisodes), **Shamwīl** (5 épisodes), **Dāwūd** (11 épisodes), **Sulaymān** (16
épisodes), **Shaʿyā** (2 épisodes), **Irmiyā** (7 épisodes), **Dānyāl** (3
épisodes), **ʿUzayr** (5 épisodes), **Zakariyyā et Yaḥyā** (8 épisodes) et
**ʿĪsā** (42 épisodes). La série est complète, d'Ādam à ʿĪsā. La vie du Prophète
Muḥammad ﷺ a son propre module, [Sira](#16-sira--la-vie-du-prophète-).

> ⚠️ Les traductions sont des **brouillons** faits par une IA, à faire relire par
> un enseignant. La carte l'indique sous chaque épisode, et la
> [validation](#13-faire-valider-les-contenus-par-un-enseignant) fonctionne comme
> pour les autres textes.

| Réglage | Rôle |
|---|---|
| Langue de la traduction | Français, anglais, indonésien ou arabe seul |
| Jours par épisode | Un nouvel épisode tous les N jours, 1 par défaut |

C'est une **simple lecture** : un épisode lu ne revient pas en révision. Lisez en
avance ou relisez quand vous voulez. Après une pause, un seul épisode est
proposé, sans retard à rattraper.

| Entité | Contenu |
|---|---|
| Épisode à lire | l'épisode du jour |
| Épisodes lus | nombre |
| Histoires des prophètes lues | % |
| Lecture Anbiya du jour terminée | `on` quand il ne reste rien à lire aujourd'hui |
| Marquer l'épisode comme lu | bouton |

### Carte « Halaqa Anbiya »

```yaml
type: custom:halaqa-anbiya-card
language: fr # facultatif : fr, en, id ou ar
display: both # both, arabic ou translation
font_size: 28
expand: false # true ouvre aussi les passages secondaires
quiz: true
```

Le **🎯 Quiz** pose des questions à choix sur les épisodes marqués comme lus.
Pendant le quiz, le texte est masqué. La réponse est donnée avec le passage qui
la contient, et les épisodes manqués sont listés à la fin pour être relus.

## 16. Sira : la vie du Prophète ﷺ

Le module Sira (سيرة) fait lire la vie du Prophète Muḥammad ﷺ par **Ibn Kathir**.
C'est la suite du même livre, *al-Bidaya wa-n-Nihaya*, et le module se lit **comme
[Anbiya](#15-anbiya--les-histoires-des-prophètes)** : un épisode tous les N jours,
en arabe avec une traduction, passages secondaires repliés, quiz sur les épisodes
lus. Les réglages et les entités sont les mêmes, et la progression est séparée.

La sira est longue : elle arrive **chapitre par chapitre**, au fil des mises à
jour. Les nouveaux épisodes s'ajoutent à la suite, sans rien changer à ce que
vous avez lu. Chapitres disponibles :

1. **Sa noble lignée ﷺ** (6 épisodes) : ses noms, ses aïeux, sa lignée jusqu'à
   ʿAdnān.
2. **Sa naissance ﷺ** (7 épisodes) : le jour, l'année de l'Éléphant, ses parents,
   la lumière, son nom, les signes de cette nuit.
3. **Son allaitement et son enfance ﷺ** (9 épisodes) : Ḥalīma, l'ouverture de la
   poitrine, la mort de sa mère, son grand-père, son oncle, le moine Baḥīrā.
4. **Sa jeunesse ﷺ** (9 épisodes) : la guerre d'al-Fijār, le pacte d'al-Fuḍūl, son
   mariage avec Khadīja, la reconstruction de la Kaʿba.
5. **Les annonces de sa venue ﷺ** (16 épisodes) : les prophètes, les moines et les rabbins,
   Salmān al-Fārisī, Sayf ibn Dhī Yazan, les voix des djinns.
6. **Le début de la révélation** (11 épisodes) : la grotte de Ḥirāʾ, Khadīja et Waraqa,
   l'interruption, la façon dont la révélation venait, la première prière.
7. **Les premiers musulmans** (14 épisodes) : ʿAlī, Abū Bakr, Bilāl, Ibn Masʿūd, Ḥamza,
   Abū Dharr et les autres.
8. **L'appel public** (11 épisodes) : le mont aṣ-Ṣafā, Abū Lahab et Abū Jahl, la protection
   d'Abū Ṭālib.
9. **Les épreuves des plus faibles** (10 épisodes) : les offres de Quraysh, les trois questions,
   Bilāl, la famille de Yāsir, Khabbāb.
10. **Les débats avec les associateurs** (7 épisodes) : al-Walīd et ʿUtba devant le Coran,
    les trois nuits d'écoute, l'aveu d'Abū Jahl.
11. **L'émigration en Abyssinie** (10 épisodes) : le départ, Jaʿfar devant le Négus, l'histoire
    du Négus et sa mort.
12. **ʿUmar embrasse l'islam** (6 épisodes) : chez sa sœur, près de la Kaʿba, l'annonce à Quraysh.
13. **Le pacte et le ravin** (9 épisodes) : la lettre au Négus, le boycott, les termites, les
    railleurs.
14. **Le pacte annulé** (8 épisodes) : le retour d'Abyssinie, Abū Bakr et Ibn ad-Dughunna, la
    feuille déchirée.
15. **Aṭ-Ṭufayl, les railleurs et l'année de famine** (10 épisodes) : aṭ-Ṭufayl et Daws,
    Rukāna, la fin des railleurs, le pari sur les Byzantins.
16. **Le voyage nocturne et l'ascension** (10 épisodes) : al-Burāq, Jérusalem, les cieux,
    les cinq prières, l'annonce à Quraysh.
17. **La lune fendue** (4 épisodes) : les récits des Compagnons, les voyageurs interrogés.
18. **La mort d'Abū Ṭālib et de Khadīja** (7 épisodes) : les derniers mots d'Abū Ṭālib, son
    enterrement, le souvenir de Khadīja.
19. **ʿĀʾisha, Sawda et le voyage à aṭ-Ṭāʾif** (8 épisodes) : les deux mariages, le refus de
    Thaqīf, ʿAddās, l'ange des montagnes, la protection d'al-Muṭʿim.
20. **L'appel aux tribus** (7 épisodes) : les foires du pèlerinage, les refus, Abū Bakr et le jeune
    généalogiste, les Banū Shaybān, le regret de Maysara.
21. **Les premiers Anṣār** (8 épisodes) : Suwayd et Iyās, les six hommes des Khazraj, la première
    ʿAqaba, Muṣʿab à Médine, l'islam d'Usayd et de Saʿd ibn Muʿādh, l'hésitation d'Abū Qays.
22. **La seconde allégeance d'al-ʿAqaba** (9 épisodes) : la qibla d'al-Barāʾ, la nuit du ravin, les
    douze naqībs, la capture de Saʿd ibn ʿUbāda, l'idole de ʿAmr ibn al-Jamūḥ.
23. **Le début de l'émigration** (7 épisodes) : Umm Salama, la maison des Banū Jaḥsh, ʿUmar et ʿAyyāsh,
    Ṣuhayb, l'assemblée de Dār an-Nadwa, la nuit du complot.
24. **La grotte de Thawr** (6 épisodes) : la compagnie d'Abū Bakr, Asmāʾ, la toile de l'araignée,
    « deux dont Allah est le troisième ».
25. **La route vers Médine** (7 épisodes) : Surāqa, l'attente à la Ḥarra, l'ombre du rocher, Umm Maʿbad
    et son portrait du Prophète ﷺ, les bergers.
26. **L'entrée à Médine** (8 épisodes) : l'attente des Anṣār, « La pleine lune s'est levée sur nous »,
    Qubāʾ, la chamelle, la maison d'Abū Ayyūb, le mérite des Anṣār et de Médine.
27. **Les débuts de la première année** (8 épisodes) : le calendrier de l'hégire, la mosquée de Qubāʾ,
    l'islam de ʿAbd Allāh ibn Salām, Ḥuyayy ibn Akhṭab, les premiers sermons.
28. **La mosquée du Prophète ﷺ** (8 épisodes) : le terrain, les briques de ʿAmmār, le tronc qui gémit,
    les demeures, l'arrivée de la famille, la fièvre de Médine.
29. **Le pacte, la fraternité et l'adhān** (8 épisodes) : le pacte de Médine, les frères deux à deux,
    la générosité des Anṣār, la naissance d'Ibn az-Zubayr, l'appel à la prière, les premières expéditions.
30. **La deuxième année, les premières sorties** (9 épisodes) : Mukhayrīq, les hypocrites de Médine,
    al-Abwāʾ, Ḥamza au bord de la mer, Buwāṭ, al-ʿUshayra, la première Badr.
31. **Le mois sacré, la qibla et le jeûne** (8 épisodes) : la lettre de ʿAbd Allāh ibn Jaḥsh, le changement de qibla,
    le jeûne de Ramaḍān, la première ʿĪd.
32. **La route de Badr** (13 épisodes) : la caravane d'Abū Sufyān, le rêve de ʿĀtika, la consultation des Anṣār,
    la pluie, le conseil d'al-Ḥubāb.
33. **Badr, les rangs et l'invocation** (10 épisodes) : l'abri, ʿUtba et Abū Jahl, Sawād, le combat singulier,
    les anges, ʿUmayr ibn al-Ḥumām.
34. **Badr, le combat et les anges** (9 épisodes) : le récit de ʿAlī, « En avant, Ḥayzūm ! », Iblīs et Surāqa,
    la poignée de cailloux, ceux qu'il ne fallait pas tuer.
35. **Badr, la mort d'Abū Jahl et des chefs** (10 épisodes) : Abū al-Bakhtarī, Umayya et Bilāl, les deux jeunes Anṣār,
    Ibn Masʿūd, le bâton de ʿUkkāsha, l'œil de Qatāda.
36. **Le puits de Badr et les prisonniers** (9 épisodes) : « Ô gens du puits », la peine d'Abū Ḥudhayfa,
    la consultation sur les prisonniers, la rançon d'al-ʿAbbās, l'histoire de Qubāth.
37. **Le butin et le retour à Médine** (11 épisodes) : le partage du butin, Zayd porteur de la bonne nouvelle,
    an-Naḍr et ʿUqba, « Traitez-les bien », la joie du Négus, la fin d'Abū Lahab.
38. **La rançon des prisonniers** (8 épisodes) : Suhayl l'orateur, Abū al-ʿĀṣ et le collier de Khadīja,
    le poète gracié, le complot et l'islam de ʿUmayr ibn Wahb.
39. **Les gens de Badr et leur mérite** (8 épisodes) : leurs noms et leur nombre, les quatorze martyrs,
    les prisonniers qui enseignent l'écriture, Ḥāritha dans al-Firdaws.
40. **L'émigration de Zaynab et les poèmes de Badr** (6 épisodes) : la sortie de La Mecque, la bague confiée au berger,
    l'islam d'Abū al-ʿĀṣ.
41. **La fin de l'an 2** (5 épisodes) : l'expédition du sawīq, les deux chamelles de ʿAlī, le mariage de ʿAlī et Fāṭima.
42. **Le début de l'an 3** (9 épisodes) : Dhū Amarr, les Banū Qaynuqāʿ, le détachement de Zayd, Kaʿb ibn al-Ashraf.
43. **La sortie vers Uḥud** (8 épisodes) : la vision du Prophète ﷺ, la consultation, les archers, le sabre d'Abū Dujāna.
44. **Ḥamza, Muṣʿab et Ḥanẓala** (5 épisodes) : la mort de Ḥamza, l'islam de Waḥshī, l'étendard, le Lavé par les anges.
45. **Le revers d'Uḥud** (7 épisodes) : les archers quittent leur poste, les blessures, Abū Sufyān et ʿUmar, Ṭalḥa, Saʿd.
46. **Les épreuves d'Uḥud** (8 épisodes) : Abū ʿUbayda, Anas ibn an-Naḍr, la fin d'Ubayy ibn Khalaf, Umm ʿUmāra.
47. **La fin du jour d'Uḥud** (9 épisodes) : Quzmān, al-Uṣayrim, ʿAmr ibn al-Jamūḥ, l'invocation, Saʿd ibn ar-Rabīʿ.
48. **Les martyrs d'Uḥud** (8 épisodes) : la prière, Ṣafiyya, l'enterrement, le père de Jābir, les oiseaux verts.
49. **Le retour à Médine et Ḥamrāʾ al-Asad** (7 épisodes) : Ḥamna, les pleurs sur Ḥamza, les blessés qui repartent, Maʿbad.
50. **Les poèmes d'Uḥud et la fin de l'an 3** (6 épisodes) : Ḥassān, Kaʿb ibn Mālik, ʿAbd Allāh ibn Rawāḥa, Ṣafiyya.
51. **L'an 4 : Abū Salama et ar-Rajīʿ** (8 épisodes) : ʿĀṣim protégé par les guêpes, Zayd ibn ad-Dathina, les deux rakʿas de Khubayb.
52. **ʿAmr ibn Umayya et Biʾr Maʿūna** (7 épisodes) : le Bédouin au poignard, les soixante-dix récitateurs, ʿĀmir ibn Fuhayra.
53. **Les Banū an-Naḍīr** (6 épisodes) : le rocher, le siège, la sourate al-Ḥashr, ʿAmr ibn Suʿdā.
54. **Les Banū Liḥyān et Dhāt ar-Riqāʿ** (5 épisodes) : la prière de la peur, Ghawrath, les deux veilleurs, le chameau de Jābir.
55. **Badr du rendez-vous et la fin de l'an 4** (3 épisodes) : Abū Sufyān ne vient pas, la naissance d'al-Ḥusayn, Umm Salama.
56. **Le Fossé, on creuse** (7 épisodes) : Dūmat al-Jandal, la coalition, les chants, le repas de Jābir, le rocher et les trois éclairs.
57. **Le siège du Fossé et la défaite des Coalisés** (10 épisodes) : les Banū Qurayẓa rompent le pacte, ʿAlī et ʿAmr, Nuʿaym, Ḥudhayfa.
58. **Les Banū Qurayẓa** (5 épisodes) : l'ordre de Gabriel, le siège, le repentir d'Abū Lubāba, le jugement de Saʿd.
59. **La mort de Saʿd ibn Muʿādh** (3 épisodes) : le martyre, le Trône qui s'ébranle, les élégies.
60. **Les poèmes du Fossé et de Qurayẓa** (4 épisodes) : Ḍirār, Kaʿb ibn Mālik, Ḥassān ibn Thābit.
61. **Abū Rāfiʿ et Khālid ibn Sufyān** (3 épisodes) : les deux missions, le bâton de ʿAbd Allāh ibn Unays.
62. **ʿAmr chez le Négus, le mariage d'Umm Ḥabība** (3 épisodes) : l'islam de ʿAmr ibn al-ʿĀṣ, le Négus célèbre le mariage.
63. **Le mariage de Zaynab bint Jaḥsh et le voile** (3 épisodes) : Zayd et Zaynab, la descente du voile, le mérite de Zaynab.
64. **Le début de l'an 6 et Dhū Qarad** (4 épisodes) : les Banū Liḥyān, Salama ibn al-Akwaʿ, les vers.
65. **L'expédition des Banū al-Muṣṭaliq** (4 épisodes) : al-Muraysīʿ, la parole d'Ibn Ubayy et son fils, Juwayriya.
66. **La calomnie contre ʿĀʾisha** (4 épisodes) : le collier, la rumeur, son innocence, Ḥassān et Ṣafwān.
67. **Al-Ḥudaybiya** (8 épisodes) : le départ, la chamelle, les émissaires, le serment sous l'arbre, le traité, Abū Jandal, la victoire, les gens de l'arbre.
68. **Al-Ḥudaybiya chez al-Bukhārī et la fin de l'an 6** (7 épisodes) : ʿUrwa, l'écrit, Umm Salama, Abū Baṣīr, la sourate al-Fatḥ, les détachements, les lettres aux rois.
69. **Khaybar : la conquête** (7 épisodes) : le départ, le chant de ʿĀmir, l'arrivée à l'aube, l'étendard, ʿAlī et Marḥab, les combattants.
70. **Khaybar : Ṣafiyya, les forteresses et le partage** (8 épisodes) : les interdits, la faim, le mariage avec Ṣafiyya, l'accord, Ibn Rawāḥa, les parts, Fadak et l'héritage.
71. **Khaybar : Jaʿfar, la brebis empoisonnée et le retour** (8 épisodes) : les femmes, les gens du bateau, Abān, Bishr, Abū Ayyūb, le sommeil avant l'aube, les martyrs.
72. **Al-Ḥajjāj ibn ʿIlāṭ, Wādī al-Qurā et les détachements** (8 épisodes) : la ruse à La Mecque, Taymāʾ, les gens de Khaybar après la conquête, Usāma, le guetteur d'al-Kadīd, Abū Ḥadrad, Muḥallim, le feu.
73. **La ʿumra de l'accomplissement** (9 épisodes) : les noms, le pas pressé, les vers d'Ibn Rawāḥa, trois nuits à La Mecque, les armes laissées à Yaʾjaj, Maymūna, la fille de Ḥamza, la fin de l'an sept.
74. **L'islam de ʿAmr ibn al-ʿĀṣ et de Khālid ibn al-Walīd** (5 épisodes) : ʿAmr chez le Négus, la route de Médine, la lettre et le songe de Khālid, son allégeance, Shujāʿ et Kaʿb.
75. **L'expédition de Muʾta** (12 épisodes) : les trois chefs, Maʿān, la bataille, Khālid, le récit du Prophète ﷺ sur la chaire, le retour, les orphelins de Jaʿfar.
76. **Les chefs et les martyrs de Muʾta** (10 épisodes) : Zayd, Jaʿfar, ʿAbd Allāh ibn Rawāḥa, les martyrs, les poèmes de Ḥassān et de Kaʿb.
77. **Les lettres du Messager d'Allah ﷺ aux rois** (14 épisodes) : Héraclius et Abū Sufyān, Chosroès, Bādhām, al-Muqawqis.
78. **Dhāt as-Salāsil et le rivage de la mer** (7 épisodes) : ʿAmr et Abū ʿUbayda, la nuit froide, l'armée du khabaṭ, la mort du Négus.
79. **La Conquête : le pacte rompu** (7 épisodes) : la nuit d'al-Watīr, Abū Sufyān à Médine, la lettre de Ḥāṭib.
80. **La marche vers La Mecque** (7 épisodes) : le jeûne en route, le cousin pardonné, l'islam d'Abū Sufyān, le défilé des tribus.
81. **L'entrée à La Mecque** (6 épisodes) : la tête baissée, le père d'Abū Bakr, l'étendard de Saʿd, al-Khandama, les graciés, Umm Hāniʾ.
82. **La Kaaba et le pardon** (8 épisodes) : « Allez, vous êtes libres », les idoles, l'appel de Bilāl, la cité sacrée, les Anṣār, Faḍāla et Ṣafwān, Ibn az-Zibaʿrā.
83. **Khālid et les Banū Jadhīma** (6 épisodes) : le poème de Ḥassān, l'idole de ʿAbbās ibn Mirdās, le désaveu du Prophète ﷺ, Ibn ʿUmar et son captif, Ḥubaysh, al-ʿUzzā.
84. **Le séjour à La Mecque et le serment** (6 épisodes) : la durée du séjour, les jugements, le serment et Hind, plus d'émigration après la Conquête, la sourate du secours, le petit imam.
85. **En marche vers Ḥunayn** (5 épisodes) : Hawāzin se rassemble, l'avis du vieux Durayd, les cuirasses de Ṣafwān, l'arbre aux armes suspendues, le gardien de la nuit.
86. **La bataille de Ḥunayn** (9 épisodes) : l'embuscade, Umm Sulaym, « Je suis le Prophète, sans mensonge », Abū Qatāda, l'appel d'al-ʿAbbās, la poignée de terre, Shayba, Thaqīf, après la déroute.
87. **L'expédition d'Awṭās** (5 épisodes) : la mort de Durayd, Abū ʿĀmir et les dix frères, l'invocation du Prophète ﷺ, les martyrs, les poèmes de ʿAbbās ibn Mirdās.
88. **Le siège d'aṭ-Ṭāʾif** (8 épisodes) : les portes fermées, la tombe d'Abū Righāl, le siège, les esclaves affranchis, le mangonneau, le départ, les martyrs, Ṣakhr al-Aḥmasī.
89. **Le partage du butin de Hawāzin** (7 épisodes) : la délégation, le manteau, quatre-vingts brebis pour un coup, le reproche et les larmes des Anṣār, ʿAbbās ibn Mirdās, les dons.
90. **À al-Jiʿrāna** (4 épisodes) : Mālik ibn ʿAwf, celui qui contesta le partage, ash-Shaymāʾ, an-Nuḍayr.
91. **La ʿumra d'al-Jiʿrāna et Kaʿb ibn Zuhayr** (10 épisodes) : la ʿumra de nuit, l'homme au parfum, ʿAttāb à La Mecque, la lettre de Bujayr, Kaʿb à Médine, « Suʿād s'en est allée », le manteau, l'éloge des Anṣār, l'an huit, Dhū al-Khalaṣa.
92. **L'expédition de Tabūk : de Médine à Tabūk** (13 épisodes) : l'ordre de marcher, les préparatifs, ʿUthmān, ceux qui pleurèrent, Abū Mūsā, le départ, Abū Khaythama, Abū Dharr, la soif, les provisions, al-Ḥijr, le vent, la source.
93. **Le séjour à Tabūk et le retour** (9 épisodes) : le sermon au palmier, la prière sur un absent, l'envoyé d'Héraclius, Ayla, Ukaydir, l'eau de Wādī al-Mushaqqaq, Dhū al-Bijādayn, Abū Ruhm, le complot du défilé.
94. **La mosquée du Dommage et Kaʿb ibn Mālik** (8 épisodes) : la mosquée brûlée, l'arrivée à Médine, les cinquante nuits de Kaʿb et son repentir, Abū Lubāba et les piliers, le poème d'al-ʿAbbās.
95. **La délégation de Thaqīf et la démolition d'al-Lāt** (8 épisodes) : le martyre de ʿUrwa ibn Masʿūd, « pas de bien dans une religion sans prière », ʿUthmān ibn Abī al-ʿĀṣ, al-Mughīra et la pioche, l'écrit pour Thaqīf.
96. **La mort d'Ibn Ubayy et le hajj d'Abū Bakr** (6 épisodes) : la prière sur Ibn Ubayy, les journées des Anṣār par Ḥassān, la sourate Barāʾa, les hérauts de Minā, les événements de l'année neuf.
97. **Les délégations : Muzayna, Tamīm et ʿAbd al-Qays** (8 épisodes) : l'année des délégations, l'orateur et le poète de Tamīm, « il y a, dans l'éloquence, de la magie », al-Ashajj, al-Jārūd.
98. **Thumāma, Musaylima et la délégation de Najrān** (9 épisodes) : Thumāma attaché dans la mosquée, le rêve des deux bracelets, la lettre de Musaylima, l'évêque de Najrān, l'échange de malédictions évité.
99. **ʿĀmir ibn aṭ-Ṭufayl, Arbad et Ḍimām** (6 épisodes) : le complot de ʿĀmir et d'Arbad, la main desséchée sur l'épée, la foudre, les questions de Ḍimām ibn Thaʿlaba.
100. **Zayd al-Khayl et ʿAdī ibn Ḥātim** (7 épisodes) : la fuite de ʿAdī au Shām, la fille de Ḥātim, le coussin de cuir, la moitié de datte, la voyageuse d'al-Ḥīra.
101. **Daws, les Ashʿarites, Murād, Zubayd et Kinda** (6 épisodes) : « Ô Allah, guide Daws », « la foi est yéménite », la promesse tenue par Abū Bakr, Farwa ibn Musayk, ʿAmr ibn Maʿdīkarib, al-Ashʿath.
102. **Les lettres au Yémen, Jarīr et Wāʾil ibn Ḥujr** (7 épisodes) : al-Aʿshā des Banū Māzin, les gens de Jurash, la lettre aux rois de Ḥimyar, la lettre de ʿAmr ibn Ḥazm, Jarīr ibn ʿAbd Allāh.
103. **Laqīṭ, Ziyād aṣ-Ṣudāʾī et Tamīm ad-Dārī** (8 épisodes) : les cinq clés de l'invisible, le puits de Ṣudāʾ, la vieille femme de Tamīm, Ṭāriq et le chameau roux, Farwa al-Judhāmī, la Jassāsa.
104. **Les dernières délégations, d'Asad au loup** (11 épisodes) : Asad, ʿAbs, Fazāra et la pluie, Muḥārib, Kilāb, ʿUqayl, Sulaym, Hilāl, Taghlib, Khawlān, les vingt qualités d'al-Azd, le délégué des fauves, les djinns.
105. **L'an 10 : Khālid, Abū Mūsā et Muʿādh au Yémen** (8 épisodes) : les Banū al-Ḥārith ibn Kaʿb, « facilitez », l'adieu à Muʿādh et ses recommandations, la zakat des vaches, sa dette, le juge.
106. **ʿAlī au Yémen** (6 épisodes) : Burayda, l'islam de Hamdān, les chameaux de l'aumône, l'or partagé, le jeune juge, la fosse au lion.
107. **Le hajj d'adieu : le départ** (8 épisodes) : les noms de ce hajj, les quatre ʿumras, le départ de Médine, la selle usée, le chameau perdu, la vallée d'al-ʿAqīq, le parfum, les offrandes.
108. **Le hajj d'adieu : l'entrée en sacralisation** (8 épisodes) : le lieu de la talbiya, la monture qui se dresse, hajj séparé, avec intervalle ou joint, les témoignages d'Anas, de Ḥafṣa et de ʿĀʾisha, la conciliation des récits.
109. **Le hajj d'adieu : la talbiya et le récit de Jābir** (10 épisodes) : les mots de la talbiya, le long récit de Jābir, aṣ-Ṣafā et al-Marwa, Fāṭima et les offrandes, le discours de ʿArafa, de ʿArafa à Zamzam, l'entrée à La Mecque.
110. **Le hajj d'adieu : le tour de la Maison et la course** (7 épisodes) : ʿUmar et la Pierre noire, les angles du Yémen, le trot, à pied ou monté, aṣ-Ṣafā et al-Marwa, la foule, les larmes de ʿĀʾisha.
111. **Le hajj d'adieu : d'al-Abṭaḥ à ʿArafa** (10 épisodes) : la désacralisation, ʿAlī arrive du Yémen, la tente rouge, vers Minā, le discours, la station, la coupe de lait, la meilleure invocation, le pardon et le verset.
112. **Le hajj d'adieu : la nuit d'al-Muzdalifa** (7 épisodes) : « Le calme, le calme ! », « La prière est devant toi », la piété n'est pas dans la hâte, les prières de Jamʿ, les faibles partent dans la nuit, avant le lever du soleil, la vallée de Muḥassir.
113. **Le hajj d'adieu : le jour du sacrifice** (8 épisodes) : sept petits cailloux, « Prenez vos rites », les bêtes d'offrande, la tête rasée, le parfum, une longue journée, l'eau de Zamzam, le retour à Minā.
114. **Le hajj d'adieu : les jours de Minā et l'adieu à la Maison** (11 épisodes) : « Quel jour est-ce ? », les discours de Minā, « Que le présent transmette à l'absent », les trois stèles, la sourate du secours, la halte à al-Muḥaṣṣab, le tour d'adieu, le départ de La Mecque.
115. **Ghadīr Khumm** (5 épisodes) : la plainte contre ʿAlī, le discours sur la route du retour, « Celui dont je suis le mawlā », les témoins d'al-Kūfa, ce qui est sûr et ce qui est rejeté.
116. **L'an onze : le compte des expéditions** (7 épisodes) : l'année s'ouvre à Médine, vingt-sept expéditions, trente-huit détachements, « As-tu fendu son cœur ? », le turban de ʿAbd ar-Raḥmān, l'armée d'Usāma.
117. **Les signes annonciateurs et le début de la maladie** (9 épisodes) : « Tu mourras », la nuit à al-Baqīʿ, « Oh, ma tête ! », la maison de ʿĀʾisha, le jeudi, l'écrit, le dernier discours, la porte d'Abū Bakr, « Voici mon dos ».
118. **Abū Bakr dirige la prière** (6 épisodes) : « Où est Abū Bakr ? », les compagnes de Yūsuf, « Les gens ont-ils prié ? », qui priait derrière qui, le rideau levé, le dernier regard.
119. **Les derniers instants et la mort du Prophète ﷺ** (8 épisodes) : la fièvre, la prière recommandée, le siwāk, « la plus haute compagnie », ʿUmar ne peut y croire, Abū Bakr à son chevet, « Allah est vivant et ne meurt pas ».
120. **L'allégeance à Abū Bakr et le jour de la Saqīfa** (9 épisodes) : entre la mort et l'enterrement, ʿUmar raconte, « un chef de chez nous », « Je ne suis pas le meilleur d'entre vous », ʿAlī et az-Zubayr, la question du testament.
121. **L'heure de sa mort, son âge, son lavage et son linceul** (5 épisodes) : un lundi de Rabīʿ al-awwal, soixante-trois ans, lavé dans sa tunique, l'eau du puits de Ghars, trois étoffes blanches.
122. **La prière sur lui, son enterrement et le deuil** (9 épisodes) : groupe après groupe, sans imam, enterré là où il a été pris, le songe de ʿĀʾisha, l'anneau d'al-Mughīra, sa tombe, les larmes d'Umm Ayman.
123. **Les condoléances, les élégies et ce qu'il laissa** (6 épisodes) : « En Allah est une consolation », Suhayl à La Mecque, l'élégie de Ḥassān, ni dinar ni dirham, le cavalier sous l'arbre.
124. **« On n'hérite pas de nous »** (4 épisodes) : une aumône et non un héritage, Fadak, ʿAlī renouvelle son allégeance, ʿUmar prend les Compagnons à témoin, Abū Bakr au chevet de Fāṭima.
125. **Ses épouses, les mères des croyants** (8 épisodes) : Khadīja et ses filles, les neuf épouses qu'il laissa, l'ordre de ses mariages, Māriya et Rayḥāna.
126. **Ses enfants** (4 épisodes) : leur nombre et leur ordre, ses quatre filles, son fils Ibrāhīm, « l'œil verse des larmes et le cœur s'attriste ».
127. **Ses affranchis** (9 épisodes) : Usāma et Zayd, Abū Rāfiʿ, Thawbān, Safīna et le lion, Salmān, Shuqrān, Abū Bakra, Abū Muwayhiba.
128. **Ses servantes** (4 épisodes) : Umm Ayman « ma mère après ma mère », Khulaysa, Razīna, Salmā, Shīrīn, Maymūna, Umm ʿAyyāsh.
129. **Ses serviteurs parmi les Compagnons** (6 épisodes) : Anas ibn Mālik, Bilāl, Dhū Mikhmar, Rabīʿa ibn Kaʿb, Ibn Masʿūd, ʿUqba, Qays, al-Mughīra, al-Miqdād et le lait béni.
130. **Ses scribes et ses hommes de confiance** (10 épisodes) : Ubayy ibn Kaʿb, Khālid ibn al-Walīd, az-Zubayr, Zayd ibn Thābit, ʿĀmir ibn Fuhayra, les quatre califes, Muʿāwiya, l'anneau, le nombre des Compagnons.
131. **Ses objets : anneau, armes et montures** (7 épisodes) : l'anneau, le sabre Dhū al-Faqār, les sandales, la coupe, le khôl, le manteau, les chevaux, la mule et l'âne.
132. **Shamāʾil : sa beauté éclatante** (9 épisodes) : son visage, son teint, ʿAlī et le rabbin, ses yeux, sa démarche, ses cheveux.
133. **Shamāʾil : son corps, son parfum et le sceau** (6 épisodes) : ses mains, sa taille, son odeur, Umm Sulaym, le sceau de la prophétie.
134. **Shamāʾil : décrit par ʿAlī, Umm Maʿbad et Hind** (7 épisodes) : trois longues descriptions, sa parole, sa vie chez lui, son assemblée, al-Ḥasan et al-Ḥusayn.
135. **Shamāʾil : son caractère** (8 épisodes) : « Son caractère était le Coran », le pardon, la bravoure, Anas, Abū ʿUmayr, l'humilité, la parole, le sourire.
136. **Shamāʾil : sa générosité, sa modestie, son humour** (6 épisodes) : le vent envoyé, l'argent d'al-Baḥrayn, le travail à la maison, la feuille de Sahl, le petit de la chamelle, Zāhir.
137. **Shamāʾil : son ascétisme** (11 épisodes) : serviteur et prophète, la natte, le cavalier et l'arbre, le pain d'orge, les deux noires, le lit, les sept dinars, Bilāl et les dettes, assis avec les faibles.
138. **Shamāʾil : son adoration, son courage et les livres anciens** (10 épisodes) : le serviteur reconnaissant, les larmes, Badr et Ḥunayn, sa description dans la Torah, la communauté d'Aḥmad, les images des prophètes, le salut de Zayd ibn ʿAmr.
139. **Preuves de la prophétie : le Coran et sa vie** (9 épisodes) : le défi, le Prophète illettré, les récits du passé, les signes dans les horizons, « une révélation », Ibn Taymiyya sur sa vie, sa Loi, sa communauté et sa véracité.
140. **Preuves de la prophétie : la lune fendue et le hadith du soleil** (11 épisodes) : les Compagnons qui l'ont vue, pourquoi toute la terre ne l'a pas su, et le hadith du retour du soleil, examiné voie par voie et jugé forgé.
141. **Preuves de la prophétie : les prières pour la pluie** (8 épisodes) : le vers d'Abū Ṭālib, « autour de nous, et non sur nous », le bédouin et le Kinānī, les Banū Fazāra, Abū Lubāba, Tabūk, al-ʿAbbās.
142. **Preuves de la prophétie : l'eau multipliée** (9 épisodes) : l'eau sourdant sous ses doigts, le puits d'al-Ḥudaybiya, les deux arbres, la jatte de Jābir, la femme aux deux outres, Abū Qatāda et son vase, les sept cailloux.
143. **Preuves de la prophétie : le lait, le beurre et le repas d'Abū Ṭalḥa** (11 épisodes) : Abū Hurayra et les gens de la Ṣuffa, le jeune berger Ibn Masʿūd, l'outre d'Umm Sulaym, « mangez et ne mesurez pas », la galette d'Anas, la brebis de Jābir, les noces de Zaynab.
144. **Preuves de la prophétie : les repas partagés et les vivres de voyage** (9 épisodes) : le repas d'Abū Ayyūb, la jatte de Fāṭima, l'écuelle du Ṣiddīq, les cent trente et le foie de la brebis, les restes de vivres à Tabūk, les dattes du Fossé.
145. **Preuves de la prophétie : les dattes de Jābir, la besace d'Abū Hurayra et l'épaule** (10 épisodes) : la dette du père de Jābir, les sept dattes d'al-ʿIrbāḍ, l'orge mesurée, le moulin qui tourne seul, les hôtes du Prophète ﷺ, la chambre de ʿUmar.
146. **Preuves de la prophétie : les arbres qui obéissent et le tronc qui gémit** (11 épisodes) : les deux arbres de la vallée, la grappe qui descend du palmier, l'arbre témoin, les neuf hadiths du tronc.
147. **Preuves de la prophétie : les cailloux qui glorifient et le chameau qui se plaint** (11 épisodes) : les cailloux dans la paume, les pierres qui saluent, les chameaux qui se prosternent, le voyage de Yaʿlā, le chameau qui demande refuge.
148. **Preuves de la prophétie : le loup, le lion et la gazelle** (7 épisodes) : le loup qui parle au berger, le délégué des loups, le lion de Safīna, la gazelle qui revient.
149. **Preuves de la prophétie : le lézard, l'oiseau et les bâtons lumineux** (5 épisodes) : le bédouin et le lézard, l'oiseau privé de ses petits, les bâtons qui éclairent, Tamīm ad-Dārī et le feu.
150. **Preuves de la prophétie : les prodiges des saints et la parole des morts** (8 épisodes) : l'âne ressuscité, la mère qui invoque Allah, al-ʿAlāʾ et la mer, Zayd ibn Khārija, le nouveau-né qui répond.
151. **Preuves de la prophétie : les guérisons et les montures bénies** (6 épisodes) : la femme qui choisit le Paradis, la fièvre qui demande la permission, l'aveugle, les yeux et les montures.
152. **Preuves de la prophétie : les invocations exaucées** (9 épisodes) : Ibn ʿAbbās, Anas, la mère d'Abū Hurayra, Saʿd, les époux réconciliés, le poète, l'homme que la terre rejeta.
153. **Preuves de la prophétie : les questions des gens du Livre** (11 épisodes) : l'esprit, le rabbin, les quatre questions, le jeune malade, les annonces dans les Livres antérieurs, Wābiṣa.
154. **Preuves de la prophétie : ce qu'il annonça et qui arriva** (9 épisodes) : les annonces du Coran, Badr, les Byzantins, la feuille rongée, Saʿd et Umayya, ʿAdī et al-Ḥīra, Thābit ibn Qays.
155. **Preuves de la prophétie : l'avenir de la communauté et les califes** (10 épisodes) : Ḥudhayfa et le mal à venir, les pays ouverts, les bracelets de Chosroès, Ibn Ḥawāla, le califat de trente ans, Abū Bakr, ʿUmar et ʿUthmān, ʿUkāsha, Fāṭima.
156. **Preuves de la prophétie : ʿUmar, ʿUthmān et la porte des discordes** (8 épisodes) : la main la plus longue, Uways, Umm Waraqa, l'épidémie d'ʿAmwās, le puits d'Arīs, la meule de l'islam, Abū Dharr.
157. **Preuves de la prophétie : les discordes et ʿAlī ibn Abī Ṭālib** (8 épisodes) : le sabre de bois, al-Ḥawʾab, ʿAlī et az-Zubayr, ʿAmmār, les Khārijites, le meurtre de ʿAlī.
158. **Preuves de la prophétie : al-Ḥasan, la mer et les Turcs** (8 épisodes) : la paix d'al-Ḥasan, le Shām, Umm Ḥarām, l'Inde, les Turcs, ʿAbd Allāh ibn Salām, Ḥujr.
159. **Preuves de la prophétie : al-Ḥusayn, al-Ḥarra et al-Ḥajjāj** (8 épisodes) : la terre rouge, Karbalāʾ, al-Ḥarra, Ibn ʿAbbās, les trente imposteurs, al-Ḥajjāj.
160. **Preuves de la prophétie : les Banū Umayya et les Banū al-ʿAbbās** (7 épisodes) : ʿUmar ibn ʿAbd al-ʿAzīz, le djinn Surraq, « dans cent ans », les mille mois, les étendards noirs.
161. **Preuves de la prophétie : les douze califes et le feu du Ḥijāz** (7 épisodes) : Bagdad, Mālik et ash-Shāfiʿī, la meilleure génération, le demi-jour, le renouveau de chaque siècle.
162. **Preuves de la prophétie : face à Nūḥ, Hūd et Ṣāliḥ** (12 épisodes) : le Coran qui demeure, marcher sur l'eau, l'ange des montagnes, une eau de miséricorde, le vent d'est.
163. **Preuves de la prophétie : face à Ibrāhīm** (11 épisodes) : le feu qui ne brûle pas, l'ami intime et le bien-aimé, les voiles, les idoles, le Voyage nocturne.
164. **Preuves de la prophétie : face à Mūsā, et le soleil retenu** (15 épisodes) : les neuf signes, le tronc qui gémit, la lune fendue, l'eau des doigts, le soleil retenu.
165. **Preuves de la prophétie : face à Idrīs, Dāwūd et Sulaymān** (11 épisodes) : le renom élevé, les louanges des prophètes, le fer amolli, le vent, l'ʿifrīt, le langage des oiseaux.
166. **Preuves de la prophétie : face à ʿĪsā** (17 épisodes) : l'épaule qui parla, l'œil de Qatāda, l'aveugle guéri, la Table, le renoncement, le poème d'aṣ-Ṣarṣarī.

Les longs passages secondaires (chaînes de transmission, versions parallèles,
discussions des savants) restent à leur place, repliés et traduits. Trois passages
sensibles, dans deux épisodes (chapitres 3 et 103), sont laissés en arabe seul, sous
« Approfondir ».

> ⚠️ Les traductions et les questions sont des **brouillons** faits par une IA, à
> faire relire par un enseignant.

```yaml
type: custom:halaqa-sira-card
language: fr # mêmes options que la carte Anbiya
```

## 17. Questions fréquentes

**La carte dit « Vous n'êtes pas encore lecteur Halaqa ».**
Ajoutez un équipement du module voulu pour cet utilisateur (§ 2), ou
choisissez un lecteur dans l'éditeur de la carte.

**Une action échoue avec « Aucun lecteur Halaqa n'est lié à cet utilisateur ».**
Dans une automatisation, l'action n'a pas d'utilisateur : ajoutez `device_id`.

**Je ne trouve pas la carte.**
Elle est dans l'onglet **Par carte** du sélecteur. Videz le cache du
navigateur après une mise à jour.

**Avec le plan par hizb, « Prochaine page » reste sur une page déjà lue.**
C'est voulu : le hizb suivant commence au milieu de cette page. Lisez-la à
partir de la marque « Hizb », puis continuez.

**Où sont mes données ?**
Dans `.storage/halaqa` de Home Assistant, par utilisateur : elles sont
incluses dans les sauvegardes.

---

Sources des données et licences : voir le [README](../../README.md#data-sources).
Un problème, une idée ? [Ouvrez un ticket](https://github.com/lunarok/ha-halaqa/issues).
