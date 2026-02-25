export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
  faqs: { question: string; answer: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "meilleurs-manga-2025-selection-dijon",
    title: "Les 15 Meilleurs Mangas de 2025 : Notre Sélection de Passionnés à Dijon",
    description:
      "Découvrez notre sélection des 15 meilleurs mangas de 2025 par les experts du Coin des Héros à Dijon. Shonen, seinen, shojo : les incontournables de l'année.",
    date: "2025-12-15",
    readTime: "12 min",
    category: "Manga",
    content: `## Les mangas qui ont marqué 2025

L'année 2025 a été exceptionnelle pour le manga. Entre les fins de séries cultes, les nouvelles pépites et les retours inattendus, les étagères du **Coin des Héros à Dijon** n'ont jamais été aussi sollicitées. Voici notre sélection des 15 mangas qui ont fait vibrer notre communauté cette année.

## Shonen : L'énergie pure

### 1. Jujutsu Kaisen — La conclusion magistrale

La série de Gege Akutami a conclu son arc final avec une intensité rare. Les derniers tomes ont provoqué des files d'attente mémorables chez nous, **en plein cœur de Dijon**. Si vous n'avez pas encore lu la fin, passez nous voir — on ne spoile jamais, mais on débat volontiers !

### 2. Sakamoto Days — Le shonen surprise

Suzuki continue de nous surprendre avec un humour décalé et des scènes d'action qui rivalisent avec les meilleurs du genre. C'est frais, c'est fun, et c'est devenu un des mangas les plus recommandés par notre équipe aux nouveaux lecteurs qui poussent la porte de **notre librairie dijonnaise**.

### 3. Blue Box — La romance shonen parfaite

Kouji Miura réussit l'exploit de mêler sport et romance avec une délicatesse rare dans le Jump. Nos clients adorent, et c'est systématiquement dans nos recommandations pour ceux qui cherchent quelque chose de différent du shonen classique.

### 4. Undead Unluck — Le bijou sous-estimé

Yoshifumi Tozuka livre un manga d'une créativité folle qui mérite bien plus de reconnaissance. À **Dijon**, on est fiers d'être parmi les libraires qui le mettent en avant depuis le tome 1.

### 5. Dandadan — L'OVNI phénoménal

Yukinobu Tatsu crée un manga inclassable : action, horreur, comédie, romance, le tout avec un dessin spectaculaire. C'est notre manga le plus vendu de 2025 toutes catégories confondues.

## Seinen : La profondeur

### 6. Chainsaw Man — Partie 2 toujours aussi dérangée

Tatsuki Fujimoto continue de repousser les limites du média. Chaque nouveau chapitre génère des discussions passionnées dans notre boutique. Les fans dijonnais sont au rendez-vous.

### 7. Berserk — L'héritage continue

Sous la direction de Kouji Mori et du Studio Gaga, l'œuvre de Kentaro Miura continue avec un respect remarquable. Les éditions deluxe sont systématiquement en rupture — pensez à réserver chez nous !

### 8. Vinland Saga — Le final

Makoto Yukimura conclut 19 ans de saga avec une finesse émotionnelle qui laisse sans voix. Un manga que toute **l'équipe du Coin des Héros** considère comme un chef-d'œuvre absolu.

### 9. Frieren — Le manga zen

Kanehito Yamada et Tsukasa Abe signent un manga contemplatif qui prend son temps et touche en plein cœur. Parfait pour les lecteurs qui cherchent de la profondeur sans violence gratuite.

### 10. Kaiju n°8 — Action spectaculaire

Naoya Matsumoto livre un seinen d'action pur qui plaît autant aux fans de shonen qu'aux lecteurs plus matures. L'anime a boosté les ventes de façon spectaculaire dans **notre boutique de Dijon**.

## Shojo & Josei : Les pépites

### 11. Skip and Loafer — La douceur incarnée

Misaki Takamatsu nous offre un manga scolaire d'une bienveillance rare. C'est devenu notre recommandation n°1 pour les lecteurs qui découvrent le shojo.

### 12. My Dress-Up Darling — Toujours aussi charmant

Shinichi Fukuda continue de nous régaler avec Marin et Gojo. Les figurines se vendent aussi bien que les tomes chez nous !

## Découvertes de l'année

### 13. Gachiakuta — Le nouveau hit

Kei Urana signe un shonen post-apocalyptique visuellement époustouflant. Notre coup de cœur de l'année au Coin des Héros.

### 14. Rooster Fighter — Le manga WTF

Un coq qui combat des kaiju. Oui, vraiment. Et c'est génial. Le genre de manga qu'on recommande avec un sourire en coin.

### 15. Choujin X — Le retour de Sui Ishida

Le créateur de Tokyo Ghoul revient avec une œuvre plus expérimentale et visuellement fascinante. Pour les amateurs de seinen atypique.

## Où trouver ces mangas à Dijon ?

Tous ces titres sont disponibles au **Coin des Héros**, votre librairie spécialisée manga au cœur de Dijon. Nous proposons :

- **Conseil personnalisé** : pas sûr par où commencer ? On vous guide.
- **Réservation** : réservez vos tomes pour ne rien manquer.
- **Alertes nouveautés** : soyez prévenu dès la sortie d'un nouveau tome.
- **Éditions collector** : coffrets, éditions deluxe et imports disponibles.

Passez nous voir au **12 Rue de la Liberté, 21000 Dijon** ou contactez-nous pour toute question !`,
    faqs: [
      {
        question: "Où acheter des mangas à Dijon ?",
        answer:
          "Le Coin des Héros est la librairie de référence pour acheter des mangas à Dijon. Située au 12 Rue de la Liberté, elle propose plus de 5000 références avec des conseils d'experts passionnés.",
      },
      {
        question: "Quels sont les meilleurs mangas de 2025 ?",
        answer:
          "Parmi les meilleurs mangas de 2025 : Dandadan, Jujutsu Kaisen (final), Sakamoto Days, Chainsaw Man partie 2, Frieren, Vinland Saga (final), et Kaiju n°8. Tous disponibles au Coin des Héros à Dijon.",
      },
      {
        question: "Peut-on réserver des mangas au Coin des Héros ?",
        answer:
          "Oui ! Le Coin des Héros propose un service de réservation et de pré-commande. Vous pouvez réserver vos mangas en boutique ou via notre formulaire de contact en ligne.",
      },
    ],
  },
  {
    slug: "guide-pokemon-tcg-debuter-dijon",
    title: "Guide Complet Pokémon TCG : Débuter et Progresser à Dijon en 2025",
    description:
      "Le guide ultime pour débuter ou progresser au Pokémon TCG à Dijon. Règles, decks, tournois au Coin des Héros et conseils pour devenir compétitif.",
    date: "2025-11-20",
    readTime: "15 min",
    category: "Pokémon",
    content: `## Le Pokémon TCG à Dijon : tout ce qu'il faut savoir

Le jeu de cartes Pokémon connaît un engouement sans précédent. Que vous soyez un collectionneur fasciné par les illustrations, un joueur compétitif qui vise les championnats, ou un parent cherchant une activité pour son enfant, **Le Coin des Héros à Dijon** est votre point de départ idéal.

## Pourquoi le Pokémon TCG cartonne en 2025

Le Pokémon TCG vit son âge d'or. Les raisons sont multiples :

- **La nostalgie** : la génération qui a grandi avec Pokémon dans les années 2000 revient en force
- **L'investissement** : certaines cartes rares prennent une valeur considérable
- **Le jeu compétitif** : le format Standard est plus équilibré et stratégique que jamais
- **La communauté** : les tournois et events créent des liens forts entre joueurs

À **Dijon**, cette tendance se ressent chaque semaine dans notre boutique. Nos tournois du samedi accueillent entre 20 et 40 joueurs régulièrement.

## Les bases du Pokémon TCG

### Les types de cartes

1. **Cartes Pokémon** : vos combattants. Chaque Pokémon a des PV (points de vie), des attaques et parfois une capacité spéciale.
2. **Cartes Énergie** : le carburant de vos attaques. Sans énergie, pas de combat.
3. **Cartes Dresseur** : objets, supporters et stades qui renforcent votre stratégie.

### Comment gagner ?

Trois façons de remporter la victoire :
- **Récupérer 6 cartes Récompense** en mettant KO les Pokémon adverses
- **L'adversaire n'a plus de Pokémon** en jeu
- **L'adversaire ne peut plus piocher** au début de son tour

### Construire son premier deck

Pour débuter, nous recommandons les **Decks de Combat** pré-construits. Ils contiennent 60 cartes prêtes à jouer et sont parfaits pour apprendre les mécaniques. À **Dijon**, notre équipe vous aide à choisir le deck qui correspond le mieux à votre style.

## Guide de collection : comprendre les raretés

### Les niveaux de rareté (2025)

- **Commune / Peu commune** : la base de chaque extension
- **Rare** : le premier palier intéressant pour les collectionneurs
- **Double Rare** : les Pokémon-ex avec illustration standard
- **Ultra Rare** : les full-art, supporters full-art
- **Illustration Rare** : les fameuses "alt art", illustrations étendues magnifiques
- **Rare Spéciale Illustration** : le Graal, les cartes les plus recherchées
- **Hyper Rare** : les gold cards, extrêmement rares

### Comment protéger ses cartes

**Au Coin des Héros**, nous vendons tout le nécessaire :
- **Sleeves (protège-cartes)** : obligatoires, même pour les cartes communes
- **Toploaders** : pour les cartes de valeur
- **Classeurs et pages** : pour organiser votre collection
- **Boîtes de rangement** : pour stocker les doubles

## Les tournois Pokémon à Dijon

### Nos tournois hebdomadaires

Chaque **samedi à 14h**, Le Coin des Héros organise un tournoi Pokémon TCG ouvert à tous :

- **Format** : Standard (les dernières extensions uniquement)
- **Inscription** : 5€ (100% reversé en lots)
- **Lots** : boosters, promos exclusives, bons d'achat
- **Ambiance** : conviviale, bienveillante, tous niveaux
- **Durée** : 3-4 rondes selon le nombre de joueurs

### Les règles de notre communauté

1. **Respect** : courtoisie envers tous les joueurs, quel que soit leur niveau
2. **Fair-play** : jeu honnête, pas de triche, shuffle correct
3. **Inclusivité** : tout le monde est bienvenu, de 7 à 77 ans
4. **Fun** : on joue pour le plaisir avant tout

## Conseils pour progresser

### Débutant → Intermédiaire

- Jouez beaucoup avec votre deck pré-construit pour comprendre les mécaniques
- Regardez des vidéos de gameplay sur YouTube
- Venez à nos tournois ! Même en perdant, on apprend énormément
- Demandez des conseils aux joueurs expérimentés (ils adorent aider)

### Intermédiaire → Compétitif

- Étudiez le méta-game (les decks les plus joués en tournoi)
- Construisez un deck compétitif avec l'aide de notre équipe
- Entraînez-vous sur Pokémon TCG Live (le jeu en ligne gratuit)
- Participez à des League Cups et des Regional Championships

## Où jouer au Pokémon TCG à Dijon ?

**Le Coin des Héros** est LE point de rendez-vous des joueurs Pokémon TCG à Dijon :

- **Adresse** : 12 Rue de la Liberté, 21000 Dijon
- **Tournois** : Chaque samedi à 14h
- **Play-test** : Espace de jeu libre disponible aux horaires d'ouverture
- **Achat de cartes** : Boosters, displays, decks, cartes à l'unité

Nous sommes également **point de vente officiel Pokémon TCG** et recevons toutes les extensions dès leur sortie.

## Les produits Pokémon disponibles

Au Coin des Héros, vous trouverez :

- **Boosters et displays** de toutes les extensions en cours
- **Elite Trainer Box (ETB)** : les coffrets parfaits pour les collectionneurs
- **Decks de combat** : pour débuter ou tester de nouvelles stratégies
- **Cartes à l'unité** : rares, ultra-rares, alt art dans notre vitrine
- **Accessoires** : sleeves, deck box, tapis de jeu, classeurs

Passez nous voir en boutique ou contactez-nous pour toute question sur le Pokémon TCG à Dijon !`,
    faqs: [
      {
        question: "Où jouer au Pokémon TCG à Dijon ?",
        answer:
          "Le Coin des Héros organise des tournois Pokémon TCG chaque samedi à 14h au 12 Rue de la Liberté à Dijon. L'espace de jeu est aussi accessible aux horaires d'ouverture pour le play-test libre.",
      },
      {
        question: "Comment débuter au Pokémon TCG ?",
        answer:
          "Pour débuter au Pokémon TCG, commencez par un Deck de Combat pré-construit. Au Coin des Héros à Dijon, notre équipe vous guide dans le choix de votre premier deck et vous explique les règles.",
      },
      {
        question: "Où acheter des cartes Pokémon à Dijon ?",
        answer:
          "Le Coin des Héros est la boutique de référence pour les cartes Pokémon à Dijon. Boosters, displays, ETB, decks et cartes à l'unité (rares, alt art, gradées) sont disponibles au 12 Rue de la Liberté.",
      },
      {
        question: "Quels sont les horaires des tournois Pokémon à Dijon ?",
        answer:
          "Les tournois Pokémon TCG au Coin des Héros ont lieu chaque samedi à 14h. Format Standard, inscription 5€, lots pour tous. Tous niveaux bienvenus, de débutant à compétiteur.",
      },
    ],
  },
  {
    slug: "comics-incontournables-debuter-collection",
    title: "Comics : 10 Séries Incontournables pour Débuter sa Collection en 2025",
    description:
      "Vous voulez vous lancer dans les comics ? Voici les 10 séries incontournables pour débuter votre collection en 2025, sélectionnées par les experts du Coin des Héros à Dijon.",
    date: "2025-10-30",
    readTime: "14 min",
    category: "Comics",
    content: `## Débuter les comics : par où commencer ?

Les comics américains peuvent sembler intimidants quand on démarre. Des décennies de continuité, des événements croisés, des reboots... Comment s'y retrouver ? Pas de panique. **L'équipe du Coin des Héros à Dijon** a sélectionné 10 séries parfaites pour débuter, accessibles et captivantes.

## Marvel : les incontournables

### 1. Spider-Man : Life Story (Chip Zdarsky)

**Pourquoi c'est parfait pour débuter** : Cette mini-série raconte toute la vie de Spider-Man comme si le temps s'était écoulé en temps réel depuis les années 60. Pas besoin de connaître la continuité, c'est une histoire complète et magistrale en 6 volumes.

*Disponible en intégrale chez **Le Coin des Héros à Dijon**.*

### 2. X-Men : Reign of X (Jonathan Hickman)

**Pourquoi c'est parfait pour débuter** : L'ère Hickman des X-Men est un vrai reboot narratif. "House of X / Powers of X" est le point d'entrée idéal : tout est réexpliqué, et la vision de Hickman est révolutionnaire.

### 3. Daredevil (Chip Zdarsky, 2019)

**Pourquoi c'est parfait pour débuter** : Le run de Zdarsky sur Daredevil est considéré comme l'un des meilleurs de l'histoire du personnage. Sombre, mature, parfaitement écrit. Pas besoin de background, tout est contextualisé.

### 4. Moon Knight (Jeff Lemire)

**Pourquoi c'est parfait pour débuter** : Un run court (14 numéros), auto-contenu, et visuellement époustouflant. Moon Knight est un personnage fascinant, et ce run est devenu un classique instantané.

## DC Comics : les essentiels

### 5. Batman : Année Un (Frank Miller)

**Pourquoi c'est parfait pour débuter** : L'origin story définitive de Batman. 4 chapitres, un ton noir et réaliste qui a influencé tous les Batman modernes. C'est LE comic pour découvrir le Chevalier Noir.

*Un classique toujours en stock au **Coin des Héros**.*

### 6. Superman : Kryptonien (Jason Aaron)

**Pourquoi c'est parfait pour débuter** : Un Superman moderne, accessible, avec des enjeux clairs. Jason Aaron réinvente l'homme d'acier avec une sensibilité qui touche même ceux qui pensaient ne pas aimer Superman.

### 7. Swamp Thing (Ram V, 2021)

**Pourquoi c'est parfait pour débuter** : Un run auto-contenu, poétique et visuellement sublime. Ram V livre un récit d'horreur et de nature qui fonctionne même sans connaître le personnage.

## Image Comics & Indés : les pépites

### 8. Saga (Brian K. Vaughan & Fiona Staples)

**Pourquoi c'est parfait pour débuter** : Saga est universellement considéré comme l'un des meilleurs comics de la dernière décennie. Space opera, romance, drame familial : c'est accessible, émouvant et addictif. Notre équipe **dijonnaise** le recommande à 100% des lecteurs qui découvrent les comics.

### 9. Invincible (Robert Kirkman)

**Pourquoi c'est parfait pour débuter** : Une saga super-héroïque complète en 144 numéros. Le début semble classique, puis ça bascule dans quelque chose de totalement inattendu. L'adaptation animée a ramené beaucoup de nouveaux lecteurs en boutique.

### 10. Sandman (Neil Gaiman)

**Pourquoi c'est parfait pour débuter** : L'œuvre magistrale de Neil Gaiman mêle mythologie, littérature et comics. C'est un chef-d'œuvre qui transcende le medium. Parfait pour les lecteurs littéraires qui veulent découvrir les comics.

## Comment organiser sa collection de comics

### Les formats

- **Single issues** : les numéros individuels, pour les collectionneurs
- **TPB (Trade Paperback)** : compilations de 5-6 numéros, le format le plus courant
- **Hardcover** : éditions reliées de qualité
- **Omnibus** : grosses intégrales de 30-50 numéros, parfait pour les fans

### Notre conseil

Pour débuter, partez sur les **TPB (Trade Paperbacks)**. C'est le format le plus accessible en prix et en contenu. Au **Coin des Héros à Dijon**, on vous guide vers le bon volume 1 de chaque série.

## VO ou VF ?

### Lire en version originale

- **Avantage** : vous lisez l'œuvre telle que l'auteur l'a écrite
- **Avantage** : les sorties sont plus rapides qu'en VF
- **Au Coin des Héros** : nous importons régulièrement des comics en VO des USA

### Lire en version française

- **Avantage** : accessibilité pour tous
- **Avantage** : les traductions françaises sont généralement de très bonne qualité
- **Éditeurs** : Panini Comics (Marvel), Urban Comics (DC), Delcourt (Image)

## Où acheter des comics à Dijon ?

**Le Coin des Héros** est la référence pour les comics à Dijon :

- **+1000 références** en comics VF et VO
- **Conseil expert** : on connaît chaque run, chaque auteur
- **Import VO** : commandez vos comics en version originale
- **Variant covers** : éditions spéciales et couvertures alternatives
- **Adresse** : 12 Rue de la Liberté, 21000 Dijon

Que vous soyez team Marvel, team DC ou team Indé, venez discuter avec nous. On adore débattre (surtout sur Batman vs Spider-Man).`,
    faqs: [
      {
        question: "Par quel comic commencer quand on est débutant ?",
        answer:
          "Pour débuter les comics, nous recommandons Batman Année Un (DC), Spider-Man Life Story (Marvel) ou Saga (Image Comics). Ce sont des séries accessibles qui ne nécessitent aucune connaissance préalable. Disponibles au Coin des Héros à Dijon.",
      },
      {
        question: "Où acheter des comics à Dijon ?",
        answer:
          "Le Coin des Héros est la librairie de référence pour acheter des comics à Dijon. Plus de 1000 références en VF et VO, au 12 Rue de la Liberté. Conseil expert et import VO disponibles.",
      },
      {
        question: "Quelle est la différence entre TPB et omnibus ?",
        answer:
          "Un TPB (Trade Paperback) compile 5-6 numéros en format souple, c'est le format le plus courant et accessible. Un omnibus compile 30-50 numéros en format relié, parfait pour les fans qui veulent tout d'une série. Les deux formats sont disponibles au Coin des Héros à Dijon.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
