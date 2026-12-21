// Les grands classiques de Noël.
//
// Droits d'auteur : seuls les chants du domaine public ont leurs paroles
// (`lyrics`) et leur mélodie (`tune`) dans l'app. Pour les autres, la page de
// la chanson renvoie vers YouTube, Spotify et une recherche de paroles.
//
// Mélodie : "note:durée" en temps, séparés par des espaces ("-" = silence).

const DECK_LINE = "G4:1.5 F4:0.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:0.5 E4:0.5 F4:0.5 D4:0.5 E4:1.5 D4:0.5 C4:1 B3:1 C4:2";

export const SONGS = [
  { title: "Petit Papa Noël", artist: "Tino Rossi", year: 1946, lang: "fr", emoji: "🎅" },
  { title: "Vive le vent", artist: "Traditionnel", lang: "fr", emoji: "🔔" },
  {
    title: "Douce nuit",
    artist: "Franz Gruber",
    year: 1818,
    lang: "fr",
    emoji: "🌙",
    tune: {
      bpm: 170,
      melody:
        "G4:1.5 A4:0.5 G4:1 E4:3 G4:1.5 A4:0.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:0.5 A4:1 G4:1.5 A4:0.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:0.5 A4:1 G4:1.5 A4:0.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:0.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1 C4:6",
    },
  },
  { title: "Mon beau sapin", artist: "Traditionnel", lang: "fr", emoji: "🎄" },
  {
    title: "Il est né le divin enfant",
    artist: "Traditionnel",
    lang: "fr",
    emoji: "⭐",
    lyrics: `Il est né le divin enfant,
Jouez hautbois, résonnez musettes !
Il est né le divin enfant,
Chantons tous son avènement !

Depuis plus de quatre mille ans,
Nous le promettaient les prophètes,
Depuis plus de quatre mille ans,
Nous attendions cet heureux temps.

Il est né le divin enfant,
Jouez hautbois, résonnez musettes !
Il est né le divin enfant,
Chantons tous son avènement !

Ah ! qu'il est beau, qu'il est charmant !
Ah ! que ses grâces sont parfaites !
Ah ! qu'il est beau, qu'il est charmant !
Qu'il est doux ce divin enfant !`,
  },
  {
    title: "Les anges dans nos campagnes",
    artist: "Traditionnel",
    lang: "fr",
    emoji: "👼",
    lyrics: `Les anges dans nos campagnes
Ont entonné l'hymne des cieux,
Et l'écho de nos montagnes
Redit ce chant mélodieux :

Gloria in excelsis Deo !
Gloria in excelsis Deo !

Bergers, pour qui cette fête ?
Quel est l'objet de tous ces chants ?
Quel vainqueur, quelle conquête
Mérite ces cris triomphants ?

Gloria in excelsis Deo !
Gloria in excelsis Deo !`,
  },
  {
    title: "Minuit, chrétiens",
    artist: "Adolphe Adam",
    year: 1847,
    lang: "fr",
    emoji: "🕯️",
    lyrics: `Minuit, chrétiens, c'est l'heure solennelle
Où l'Homme-Dieu descendit jusqu'à nous,
Pour effacer la tache originelle
Et de son Père arrêter le courroux.
Le monde entier tressaille d'espérance
En cette nuit qui lui donne un Sauveur.

Peuple, à genoux, attends ta délivrance !
Noël ! Noël ! Voici le Rédempteur !
Noël ! Noël ! Voici le Rédempteur !`,
  },
  {
    title: "La Marche des Rois",
    artist: "Traditionnel",
    lang: "fr",
    emoji: "👑",
    lyrics: `De bon matin,
J'ai rencontré le train
De trois grands Rois
Qui allaient en voyage,
De bon matin,
J'ai rencontré le train
De trois grands Rois
Dessus le grand chemin.`,
  },
  { title: "Le Petit Renne au nez rouge", artist: "Adaptation française", lang: "fr", emoji: "🦌" },
  { title: "All I Want for Christmas Is You", artist: "Mariah Carey", year: 1994, lang: "en", emoji: "💖" },
  { title: "Last Christmas", artist: "Wham!", year: 1984, lang: "en", emoji: "💔" },
  {
    title: "Jingle Bells",
    artist: "James Lord Pierpont",
    year: 1857,
    lang: "en",
    emoji: "🛷",
    lyrics: `Dashing through the snow
In a one-horse open sleigh,
O'er the fields we go,
Laughing all the way;
Bells on bobtail ring,
Making spirits bright,
What fun it is to ride and sing
A sleighing song tonight!

Jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh!
Jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh!`,
    tune: {
      bpm: 200,
      melody:
        "E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4 F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4 F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 G4:1 G4:1 F4:1 D4:1 C4:4",
    },
  },
  {
    title: "Deck the Halls",
    artist: "Traditionnel",
    lang: "en",
    emoji: "🌿",
    lyrics: `Deck the halls with boughs of holly,
Fa la la la la, la la la la.
'Tis the season to be jolly,
Fa la la la la, la la la la.
Don we now our gay apparel,
Fa la la, la la la, la la la.
Troll the ancient Yuletide carol,
Fa la la la la, la la la la.`,
    tune: {
      bpm: 190,
      melody: `${DECK_LINE} ${DECK_LINE} D4:1.5 E4:0.5 F4:1 D4:1 E4:1.5 F4:0.5 G4:1 D4:1 E4:0.5 F#4:0.5 G4:1 A4:0.5 B4:0.5 C5:1 B4:1 A4:1 G4:2 ${DECK_LINE}`,
    },
  },
  {
    title: "We Wish You a Merry Christmas",
    artist: "Traditionnel",
    lang: "en",
    emoji: "🥂",
    lyrics: `We wish you a merry Christmas,
We wish you a merry Christmas,
We wish you a merry Christmas
And a happy New Year!

Good tidings we bring
To you and your kin;
Good tidings for Christmas
And a happy New Year!

Oh, bring us a figgy pudding,
Oh, bring us a figgy pudding,
Oh, bring us a figgy pudding
And a cup of good cheer!`,
    tune: {
      bpm: 170,
      melody:
        "D4:1 G4:1 G4:0.5 A4:0.5 G4:0.5 F#4:0.5 E4:1 E4:1 E4:1 A4:1 A4:0.5 B4:0.5 A4:0.5 G4:0.5 F#4:1 D4:1 D4:1 B4:1 B4:0.5 C5:0.5 B4:0.5 A4:0.5 G4:1 E4:1 D4:0.5 D4:0.5 E4:1 A4:1 F#4:1 G4:2",
    },
  },
  { title: "Jingle Bell Rock", artist: "Bobby Helms", year: 1957, lang: "en", emoji: "🎸" },
  { title: "Rockin' Around the Christmas Tree", artist: "Brenda Lee", year: 1958, lang: "en", emoji: "💃" },
  { title: "White Christmas", artist: "Bing Crosby", year: 1942, lang: "en", emoji: "❄️" },
  { title: "Feliz Navidad", artist: "José Feliciano", year: 1970, lang: "en", emoji: "🎉" },
  { title: "Let It Snow! Let It Snow! Let It Snow!", artist: "Dean Martin", lang: "en", emoji: "☃️" },
  { title: "It's Beginning to Look a Lot Like Christmas", artist: "Michael Bublé", year: 2011, lang: "en", emoji: "🎁" },
  { title: "Santa Tell Me", artist: "Ariana Grande", year: 2014, lang: "en", emoji: "💌" },
  { title: "Underneath the Tree", artist: "Kelly Clarkson", year: 2013, lang: "en", emoji: "🎀" },
  { title: "Happy Xmas (War Is Over)", artist: "John Lennon & Yoko Ono", year: 1971, lang: "en", emoji: "🕊️" },
  { title: "Do They Know It's Christmas?", artist: "Band Aid", year: 1984, lang: "en", emoji: "🌍" },
];
