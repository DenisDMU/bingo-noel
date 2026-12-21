// Les grands classiques de Noël.
//
// Droits d'auteur : seuls les chants du domaine public ont leurs paroles
// (`lyrics`) et leur mélodie (`tune`) dans l'app. Les chansons protégées ont à
// la place leur histoire (`story`, texte original) et un lien pour l'écouter.
//
// Mélodie : "note:durée" en temps, séparés par des espaces ("-" = silence).

const DECK_LINE = "G4:1.5 F4:0.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:0.5 E4:0.5 F4:0.5 D4:0.5 E4:1.5 D4:0.5 C4:1 B3:1 C4:2";

const SILENT_NIGHT = {
  bpm: 170,
  melody:
    "G4:1.5 A4:0.5 G4:1 E4:3 G4:1.5 A4:0.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:0.5 A4:1 G4:1.5 A4:0.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:0.5 A4:1 G4:1.5 A4:0.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:0.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1 C4:6",
};

export const SONGS = [
  { title: "Petit Papa Noël", story: "Chantée par Tino Rossi en 1946 pour le film « Destins », sur des paroles de Raymond Vincy et une musique d’Henri Martinet. C’est l’un des disques les plus vendus de l’histoire en France, et une chanson que presque tous les enfants connaissent par cœur.", artist: "Tino Rossi", year: 1946, lang: "fr", emoji: "🎅" },
  { title: "Vive le vent", story: "C’est la version française de « Jingle Bells », écrite par Francis Blanche en 1948. Au lieu d’une course en traîneau, elle raconte un vieux monsieur qui souhaite une bonne année à tout le monde, au milieu du vent d’hiver.", artist: "Traditionnel", lang: "fr", emoji: "🔔" },
  {
    title: "Douce nuit", story: "« Stille Nacht » a été écrit en allemand par le prêtre Joseph Mohr et mis en musique par l’instituteur Franz Xaver Gruber. Il a été chanté pour la première fois la nuit du 24 décembre 1818 à Oberndorf, en Autriche, accompagné… d’une simple guitare. Les paroles en anglais (« Silent Night ») sont dans l’app.",
    artist: "Franz Gruber",
    year: 1818,
    lang: "fr",
    emoji: "🌙",
    tune: SILENT_NIGHT,
  },
  { title: "Mon beau sapin", story: "Adapté de la chanson allemande « O Tannenbaum ». La version la plus connue a été écrite en 1824 par Ernst Anschütz, un instituteur de Leipzig. Le sapin y est admiré parce qu’il reste vert même en plein hiver.", artist: "Traditionnel", lang: "fr", emoji: "🎄" },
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
  { title: "Le Petit Renne au nez rouge", story: "Rudolph est né en 1939 dans un livret offert aux clients des magasins Montgomery Ward, écrit par Robert L. May. En 1949, Johnny Marks en fait une chanson, et la version de Gene Autry devient un énorme succès. C’est lui, notre mascotte !", artist: "Adaptation française", lang: "fr", emoji: "🦌" },
  { title: "All I Want for Christmas Is You", story: "Écrite par Mariah Carey et Walter Afanasieff, sortie en 1994. Depuis, elle revient chaque mois de décembre dans les classements du monde entier, et elle a atteint pour la première fois la 1re place aux États-Unis… en 2019, vingt-cinq ans après sa sortie.", artist: "Mariah Carey", year: 1994, lang: "en", emoji: "💖" },
  { title: "Last Christmas", story: "Écrite et produite par George Michael pour Wham! en 1984. Bloquée à la 2e place au Royaume-Uni derrière « Do They Know It’s Christmas? », à laquelle George Michael avait d’ailleurs participé, elle n’a atteint la 1re place qu’en 2021.", artist: "Wham!", year: 1984, lang: "en", emoji: "💔" },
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
  { title: "Jingle Bell Rock", story: "Enregistrée par Bobby Helms en 1957, c’est l’une des premières chansons à mélanger Noël et rock’n’roll, avec sa guitare électrique et ses clochettes.", artist: "Bobby Helms", year: 1957, lang: "en", emoji: "🎸" },
  { title: "Rockin' Around the Christmas Tree", story: "Brenda Lee l’a enregistrée en 1958, à seulement 13 ans. Soixante-cinq ans plus tard, en 2023, la chanson s’est hissée à la 1re place des classements américains.", artist: "Brenda Lee", year: 1958, lang: "en", emoji: "💃" },
  { title: "White Christmas", story: "Écrite par Irving Berlin et chantée par Bing Crosby dans le film « L’Amour chante et danse » (1942). Sa version est souvent citée comme le single le plus vendu de tous les temps.", artist: "Bing Crosby", year: 1942, lang: "en", emoji: "❄️" },
  { title: "Feliz Navidad", story: "Écrite et chantée par José Feliciano en 1970. Le refrain en espagnol et le couplet en anglais en ont fait un classique dans le monde entier, facile à chanter même sans parler espagnol.", artist: "José Feliciano", year: 1970, lang: "en", emoji: "🎉" },
  { title: "Let It Snow! Let It Snow! Let It Snow!", story: "Écrite en 1945 par Sammy Cahn et Jule Styne… pendant une canicule en Californie ! Elle ne parle jamais de Noël, mais de l’envie de rester au chaud pendant qu’il neige dehors.", artist: "Dean Martin", lang: "en", emoji: "☃️" },
  { title: "It's Beginning to Look a Lot Like Christmas", story: "Écrite par Meredith Willson en 1951, elle décrit les vitrines et les rues qui se préparent pour Noël. La reprise de Michael Bublé en 2011 lui a donné une seconde jeunesse.", artist: "Michael Bublé", year: 2011, lang: "en", emoji: "🎁" },
  { title: "Santa Tell Me", story: "Sortie en 2014 par Ariana Grande : une chanson pop où l’on demande au Père Noël si l’amour de cette année sera le bon.", artist: "Ariana Grande", year: 2014, lang: "en", emoji: "💌" },
  { title: "Underneath the Tree", story: "Coécrite par Kelly Clarkson et Greg Kurstin en 2013, avec cloches, cuivres et chœurs dans le style des grands disques de Noël des années 1960.", artist: "Kelly Clarkson", year: 2013, lang: "en", emoji: "🎀" },
  { title: "Happy Xmas (War Is Over)", story: "Sortie en 1971 par John Lennon et Yoko Ono avec la chorale d’enfants de Harlem. C’est à la fois une chanson de Noël et un message pour la paix, écrit pendant la guerre du Viêt Nam.", artist: "John Lennon & Yoko Ono", year: 1971, lang: "en", emoji: "🕊️" },
  { title: "Do They Know It's Christmas?", story: "Enregistrée en 1984 par Band Aid, un groupe de stars réunies par Bob Geldof et Midge Ure pour lutter contre la famine en Éthiopie. Elle a été réenregistrée plusieurs fois depuis, toujours pour la bonne cause.", artist: "Band Aid", year: 1984, lang: "en", emoji: "🌍" },
  {
    title: "Entre le bœuf et l'âne gris",
    artist: "Traditionnel",
    lang: "fr",
    emoji: "🐂",
    lyrics: `Entre le bœuf et l'âne gris,
Dort, dort, dort le petit fils.
Mille anges divins,
Mille séraphins,
Volent à l'entour
De ce grand Dieu d'amour.

Entre les roses et les lys,
Dort, dort, dort le petit fils.
Mille anges divins,
Mille séraphins,
Volent à l'entour
De ce grand Dieu d'amour.`,
  },
  {
    title: "Silent Night",
    artist: "Franz Gruber",
    year: 1818,
    lang: "en",
    emoji: "🌙",
    tune: SILENT_NIGHT,
    lyrics: `Silent night, holy night,
All is calm, all is bright
Round yon Virgin Mother and Child.
Holy Infant so tender and mild,
Sleep in heavenly peace,
Sleep in heavenly peace.

Silent night, holy night!
Shepherds quake at the sight;
Glories stream from heaven afar,
Heavenly hosts sing Alleluia!
Christ the Saviour is born,
Christ the Saviour is born!`,
  },
  {
    title: "Joy to the World",
    artist: "Isaac Watts",
    year: 1719,
    lang: "en",
    emoji: "🌍",
    tune: { bpm: 110, melody: "C5:1 B4:0.75 A4:0.25 G4:1.5 F4:0.5 E4:1 D4:1 C4:1.5 G4:0.5 A4:1.5 A4:0.5 B4:1.5 B4:0.5 C5:3" },
    lyrics: `Joy to the world, the Lord is come!
Let earth receive her King;
Let every heart prepare Him room,
And heaven and nature sing,
And heaven and nature sing,
And heaven, and heaven, and nature sing.

Joy to the earth, the Saviour reigns!
Let men their songs employ;
While fields and floods, rocks, hills and plains
Repeat the sounding joy,
Repeat the sounding joy,
Repeat, repeat, the sounding joy.`,
  },
  {
    title: "O Come, All Ye Faithful",
    artist: "Traditionnel",
    year: 1841,
    lang: "en",
    emoji: "🎺",
    lyrics: `O come, all ye faithful,
Joyful and triumphant,
O come ye, O come ye to Bethlehem;
Come and behold Him,
Born the King of Angels:

O come, let us adore Him,
O come, let us adore Him,
O come, let us adore Him,
Christ the Lord.`,
  },
  {
    title: "Hark! The Herald Angels Sing",
    artist: "Charles Wesley",
    year: 1739,
    lang: "en",
    emoji: "📯",
    lyrics: `Hark! The herald angels sing,
"Glory to the newborn King;
Peace on earth, and mercy mild,
God and sinners reconciled!"
Joyful, all ye nations rise,
Join the triumph of the skies;
With th'angelic host proclaim,
"Christ is born in Bethlehem!"
Hark! The herald angels sing,
"Glory to the newborn King!"`,
  },
  {
    title: "The First Noel",
    artist: "Traditionnel",
    year: 1823,
    lang: "en",
    emoji: "✨",
    lyrics: `The first Noel the angel did say
Was to certain poor shepherds in fields as they lay;
In fields where they lay keeping their sheep,
On a cold winter's night that was so deep.

Noel, Noel, Noel, Noel,
Born is the King of Israel.`,
  },
];
