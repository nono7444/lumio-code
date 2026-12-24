import { L, Q, M, X, T, TN, YN, YNA, YB, YF, YE, DN, DO, DF, DB, DR, yml, compose } from './outils.js'
const DEUX = 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n  lumio:\n    build: .\n'
// Chapitre « Ta propre boîte ».
export default [
  L('data-6', 'Dockerfile', 'Ta première recette', ['FROM (Docker)', 'CMD'], [
    DN('La boîte de départ', 'FROM choisit une boîte toute prête, pour partir de là.', 'Pour faire un gâteau, tu pars d’une pâte déjà prête. Ici, une boîte qui sait déjà lancer Node.\n\nLa recette s’écrit dans un fichier nommé Dockerfile.', 'FROM node:24-alpine', 'Une boîte avec Node 24', '`node` : le programme.', '`:24-alpine` : la version 24, en petite taille.'),
    DN('Ce qu’on lance', 'CMD dit quoi lancer quand la boîte s’allume.', 'Le bouton « marche » de la boîte. Chaque mot est entre guillemets, séparé par une virgule.', 'FROM node:24-alpine\nCMD ["node", "--version"]', 'v24', '`CMD ["node", "--version"]` : la commande node --version.'),
    Q('Comment écrire la commande python main.py ?', ['CMD ["python", "main.py"]', 'CMD "python main.py" ;', 'FROM python main.py'], 0, 'Un mot par guillemet, avec des virgules.'),
    DF('Complète la recette d’une boîte Python.', '[[FROM]] python:3.13-slim\n[[CMD]] ["python", "--version"]', ['RUNNER', 'START'], 'Le départ, puis le lancement.'),
    DR('Écris une recette : départ node:24-alpine, lancement de node index.js.', ['`FROM` pour le départ.', '`CMD` pour lancer.'], '', 'FROM node:24-alpine\nCMD ["node", "index.js"]\n', 'Deux lignes : FROM, puis CMD.', [['La boîte de départ', /^\s*FROM\s+node:24-alpine/], ['Le lancement', /CMD\s+(\["node",\s*"index\.js"\]|node index\.js)/]]),
  ]),
  L('data-6b', 'COPY', 'Mettre ton code dedans', ['WORKDIR', 'COPY'], [
    DN('Choisir le dossier', 'WORKDIR choisit le dossier où l’on travaille, dans la boîte.', 'Tu choisis un tiroir. Tout ce qui suit se passe dans ce tiroir.', 'FROM node:24-alpine\nWORKDIR /app', 'On est dans /app', '`WORKDIR /app` : crée le dossier /app et entre dedans.'),
    DN('Ajouter tes fichiers', 'COPY copie tes fichiers dans la boîte.', 'La boîte ne voit pas ton ordinateur. Il faut lui donner ton code.\n\n`COPY . .` : le premier point, c’est ton dossier. Le deuxième, le dossier de la boîte.', 'FROM node:24-alpine\nWORKDIR /app\nCOPY . .\nCMD ["node", "index.js"]', '/app contient index.js', '`COPY . .` : copie tout, d’ici vers la boîte.', '`CMD` : maintenant, index.js existe dans la boîte.'),
    DO('Range cette recette.', 'FROM node:24-alpine\nWORKDIR /app\nCOPY . .\nCMD ["node", "index.js"]', 'Le départ, le dossier, le code, puis le lancement.'),
    Q('Que veut dire le premier point dans COPY . . ?', ['Ton dossier, sur ton ordinateur', 'Le dossier de la boîte'], 0, 'D’où, puis vers où.'),
    'data-6#y2',
  ]),
  L('data-6c', 'RUN', 'Installer les outils', ['RUN', 'package*.json'], [
    DN('Lancer une commande pendant la fabrication', 'RUN lance une commande quand on fabrique la boîte.', 'CMD, c’est quand tu allumes la boîte. RUN, c’est avant, à l’usine.\n\n`npm ci` installe les outils de ton projet, comme Express.', 'FROM node:24-alpine\nWORKDIR /app\nCOPY . .\nRUN npm ci\nCMD ["node", "index.js"]', 'Express est installé dans la boîte', '`RUN npm ci` : installe, une seule fois.'),
    DN('La liste d’abord', 'On copie la liste des outils avant le code, pour aller plus vite.', 'Docker garde chaque étape en mémoire. Si tu changes une ligne de code, il ne réinstalle pas tout : la liste n’a pas bougé.\n\n`package*.json` : package.json et package-lock.json.', 'FROM node:24-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD ["node", "index.js"]', 'La deuxième fabrication est bien plus rapide', '`COPY package*.json ./` : seulement la liste des outils.', '`RUN npm ci` : on installe.', '`COPY . .` : le code, en dernier.'),
    X('data-6#1', { lines: ['FROM node:24-alpine', 'WORKDIR /app', 'COPY package*.json ./', 'RUN npm ci', 'COPY . .', 'CMD ["node", "index.js"]'], why: 'Les outils avant le code : la fabrication devient bien plus rapide.' }),
    M('Associe chaque mot à son moment.', ['RUN', 'À la fabrication'], ['CMD', 'À l’allumage']),
    DR('Écris la recette d’un robot Node : dossier /robot, outils installés avant de copier le code, lancement de node robot.js.', ['Départ : `node:24-alpine`.', 'Copie la liste, installe, puis copie le code.', 'Lance `robot.js`.'], 'FROM node:24-alpine\n', 'FROM node:24-alpine\nWORKDIR /robot\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD ["node", "robot.js"]\n', 'COPY, RUN, COPY, dans cet ordre.', [['Dans /robot', /WORKDIR\s+\/robot/], ['La liste avant npm ci, le code après', /COPY\s+package[\s\S]*RUN\s+npm\s+(ci|install)[\s\S]*COPY\s+\.\s+\.\/?/], ['Lance robot.js', /CMD\s+(\["node",\s*"robot\.js"\]|node robot\.js)/]]),
  ]),
  L('data-6d', 'USER', 'Une boîte plus sûre', ['USER', '--omit=dev'], [
    DN('Ne pas être administrateur', 'USER choisit qui lance le programme dans la boîte.', 'Tu ne donnes pas les clés de toute la maison au livreur. Si quelqu’un entre par ton programme, il ne pourra pas tout casser.', 'FROM node:24-alpine\nWORKDIR /app\nCOPY . .\nUSER node\nCMD ["node", "index.js"]', 'Le programme tourne avec le compte node', '`USER node` : un compte simple, déjà prêt dans cette boîte.'),
    DN('Seulement le nécessaire', '--omit=dev n’installe pas les outils qui servent seulement à écrire le code.', 'Tu livres le gâteau, pas le fouet ni le saladier. La boîte est plus petite.', 'FROM node:24-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev', 'Une boîte plus légère', '`--omit=dev` : laisse de côté les outils de travail.'),
    Q('Où placer USER node ?', ['Avant CMD', 'Avant FROM'], 0, 'On installe tout, on change de compte, puis on lance.'),
    DF('Complète la fin de la recette.', 'RUN npm ci [[--omit=dev]]\nCOPY . .\n[[USER]] node\nCMD ["node", "index.js"]', ['--version', 'WORKDIR'], 'Sans les outils de travail, puis avec un compte simple.'),
    X('data-6#4', { plan: ['Boîte de départ : FROM node:24-alpine', 'Dossier : WORKDIR /app', 'Liste des outils : COPY package*.json ./', 'Installation : RUN npm ci --omit=dev', 'Ton code : COPY . .', 'Qui le lance : USER node', 'Lancement : CMD ["node", "index.js"]'] }),
  ]),
  L('data-6e', 'build:', 'Fabriquer et régler', ['build:', 'environment:'], [
    YN('Fabriquer sa boîte', 'build: fabrique la boîte avec ta recette, au lieu de prendre un plat tout prêt.', 'image: va au magasin. build: cuisine à la maison, avec le Dockerfile du dossier indiqué.', 'services:\n  lumio:\n    build: ./lumio', 'La boîte lumio est fabriquée avec ./lumio/Dockerfile', '`./lumio` : le dossier où se trouve la recette.', '`build: .` : la recette est ici même.'),
    YN('Donner des réglages', 'environment: donne des réglages à la boîte.', 'Comme les boutons d’un four : même four, mais tu choisis la température.\n\nTon code les lit avec process.env.', 'services:\n  lumio:\n    build: .\n    environment:\n      PORT: 3456', 'Dans la boîte, PORT vaut 3456', '`PORT: 3456` : un nom, deux points, une valeur.'),
    Q('Tu as écrit ton propre serveur, avec un Dockerfile. Quel mot ?', ['image:', 'build:'], 1, 'C’est ta recette, donc build.'),
    YF('Complète pour fabriquer la boîte robot et lui donner un réglage.', 'services:\n  robot:\n    [[build:]] ./robot\n    [[environment:]]\n      LANGUE: fr', ['image:', 'ports:'], 'La recette, puis les réglages.'),
    'data-6#y0',
  ], [
    YE('Décris la boîte meteo : fabriquée depuis ./meteo, avec le réglage VILLE qui vaut Lyon.', ['`build:` avec le dossier.', '`environment:`, puis `VILLE: Lyon` dessous.'], 'services:\n  meteo:\n    ', 'build: ./meteo\n    environment:\n      VILLE: Lyon\n', 'Six espaces devant VILLE.', [yml('Fabriquée depuis ./meteo', (d) => /meteo/.test(d.services.meteo.build.context || d.services.meteo.build)), yml('VILLE vaut Lyon', (d) => /VILLE["=:]+Lyon/.test(JSON.stringify(d.services.meteo.environment)))]),
  ]),
  L('data-6f', 'depends_on:', 'Des boîtes qui se parlent', ['depends_on:', 'le nom de la boîte'], [
    YN('Qui démarre en premier', 'depends_on: dit quelles boîtes allumer avant.', 'Tu mets la table avant de servir. lumio a besoin de jellyfin, donc jellyfin s’allume d’abord.', 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n  lumio:\n    build: .\n    depends_on:\n      - jellyfin', 'jellyfin démarre, puis lumio', '`depends_on:` : une liste, avec des tirets.'),
    YN('S’appeler par son nom', 'Entre elles, les boîtes s’appellent par leur nom.', 'Dans une boîte, localhost veut dire « moi-même ». Pour parler à la voisine, tu utilises son nom.', 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n  lumio:\n    build: .\n    environment:\n      JELLYFIN_URL: http://jellyfin:8096', 'lumio parle à jellyfin', '`http://jellyfin:8096` : le nom de la boîte, puis sa porte.'),
    'data-6#2',
    Q('La boîte base écoute sur 5432. Quelle adresse utilise la boîte api ?', ['base:5432', 'localhost:5432'], 0, 'Le nom de la boîte, puis la porte.'),
    'data-6#x0', 'data-6#y1',
  ]),
  L('data-6g', 'env_file:', 'Les clés à l’abri', ['env_file:', 'docker compose restart'], [
    YNA('Les clés à part', 'env_file: prend les réglages dans un fichier à part.', 'Tu ne scotches pas ta clé sur la porte. Les mots de passe vont dans `.env`, un fichier que Git ignore.', ['services:\n  lumio:\n    build: .\n    environment:\n      CLE: secret-123', 'La clé est visible par tous ceux qui lisent ce fichier'], 'services:\n  lumio:\n    build: .\n    env_file: .env', 'La clé reste dans .env, chez toi', '`env_file: .env` : lis les réglages dans ce fichier.'),
    TN('Relancer après un changement', 'docker compose restart lumio relance cette boîte du fichier.', 'Tu changes l’ampoule d’une seule lampe : pas besoin de couper toute la maison.\n\nSans nom à la fin, toutes les boîtes redémarrent.', { ...compose(DEUX), setup: ['docker compose up -d'] }, 'docker compose restart lumio', 'lumio', '`lumio` : seulement cette boîte.'),
    Q('Où écris-tu un mot de passe ?', ['Dans compose.yaml', 'Dans .env, ignoré par Git', 'Dans le Dockerfile'], 1, 'compose.yaml et le Dockerfile sont souvent partagés.'),
    YE('La boîte bot est fabriquée ici (.) et lit ses clés dans .env.', ['`build: .`', '`env_file: .env`'], 'services:\n  bot:\n    ', 'build: .\n    env_file: .env\n', 'Deux lignes au même décalage.', [yml('Fabriquée ici', (d) => d.services.bot.build), yml('Les clés viennent de .env', (d) => [].concat(d.services.bot.env_file).includes('.env'))]),
    T('Allume tout, puis redémarre seulement jellyfin.', ['Allume avec `docker compose up -d`.', 'Redémarre avec `docker compose restart`, et le nom.'], compose(DEUX), ['docker compose up -d', 'docker compose restart jellyfin'], 'docker compose restart jellyfin', [['Tout est allumé', (s) => ((s.fs['/.docker'] || '').match(/"up":true/g) || []).length === 2], ['jellyfin seule a redémarré', (s) => /docker (compose )?restart jellyfin\s*$/m.test(s.hist)]]),
  ]),
]
