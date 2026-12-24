import { L, Q, M, X, T, TN, YN, YNA, YB, YO, YF, YE, YR, yml, compose } from './outils.js'
const DEUX = 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n  site:\n    image: nginx\n'
const marche = (n) => (s) => JSON.parse(s.fs['/.docker'] || '{}')[n]?.up === true
// Chapitre « Docker, des boîtes prêtes ».
export default [
  L('data-5', 'services:', 'Ta première boîte', ['services:', 'image:'], [
    YN('La liste des boîtes', 'Docker fait tourner chaque programme dans sa boîte. services: ouvre la liste.', 'Chaque programme a sa boîte et ne dérange pas les autres. Si la boîte s’abîme, tu en prends une neuve.\n\nTu décris tout dans un fichier nommé compose.yaml. Ce qui est décalé de deux espaces est rangé dans la ligne du dessus.', 'services:\n  site:\n    image: nginx', 'Une boîte : site', '`services:` : voici mes boîtes.', '`site:` : le nom de la boîte. C’est toi qui le choisis.'),
    YN('Le plat tout prêt', 'image: dit quel programme mettre dans la boîte.', 'Comme un plat tout prêt : tout est dedans, tu n’as qu’à le réchauffer. D’autres l’ont préparé pour toi.', 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n  site:\n    image: nginx', 'Deux boîtes : jellyfin et site', '`image: jellyfin/jellyfin` : le programme Jellyfin.', 'Les deux noms sont au même décalage.'),
    Q('Dans quelle partie écris-tu le nom de ta boîte ?', ['Sous services:, décalé de deux espaces', 'Tout à gauche', 'Après image:'], 0, 'Le décalage veut dire « rangé dedans ».'),
    YF('Complète pour décrire la boîte cache.', '[[services:]]\n  cache:\n    [[image:]] redis', ['site:', 'cache:'], 'La liste des boîtes, puis le programme de la boîte.'),
    'data-5#y3',
    YE('Décris la boîte radio : image icecast.', ['Écris `radio:` sous services, avec deux espaces.', 'Écris l’image, avec quatre espaces.'], 'services:\n', '  radio:\n    image: icecast\n', 'Deux espaces par étage.', [yml('La boîte radio', (d) => d.services.radio), yml('La bonne image', (d) => /^icecast/.test(d.services.radio.image))]),
  ], [
    YE('Ajoute la boîte base (image postgres) à côté de site.', ['`base:` est au même décalage que `site:`.'], 'services:\n  site:\n    image: nginx\n', '  base:\n    image: postgres\n', 'Même forme que site.', [yml('Deux boîtes', (d) => Object.keys(d.services).length === 2), yml('La bonne image', (d) => /^postgres/.test(d.services.base.image))]),
  ]),
  L('data-5b', 'ports:', 'Ouvrir une porte', ['ports:', 'la liste -'], [
    YNA('Pouvoir entrer', 'ports: ouvre une porte entre ton ordinateur et la boîte.', 'La boîte est fermée. Sans porte, ton navigateur ne peut pas entrer.', ['services:\n  site:\n    image: nginx', 'http://localhost:8080 : rien'], 'services:\n  site:\n    image: nginx\n    ports:\n      - "8080:80"', 'http://localhost:8080 : le site s’affiche', '`"8080:80"` : à gauche, la porte chez toi. À droite, celle de la boîte.'),
    YN('Un tiret par élément', 'Le tiret - commence chaque élément d’une liste.', 'Comme une liste de courses : un tiret, une chose. Tu peux donc ouvrir plusieurs portes.', 'services:\n  site:\n    image: nginx\n    ports:\n      - "8080:80"\n      - "8443:443"', 'Deux portes : 8080 et 8443', '`- "8080:80"` : première porte.', '`- "8443:443"` : deuxième porte.'),
    'data-5#2',
    YB('Le navigateur doit entrer par 9000. La boîte écoute sur 80. Quelle ligne corriger ?', 'services:\n  site:\n    image: nginx\n    ports:\n      - "9000:80"', '- "9000:80"', '- "80:9000"', 'Chez toi d’abord, dans la boîte ensuite.'),
    'data-5#y0',
  ], [
    YE('Ouvre le port 6379 de la boîte cache, avec le même numéro des deux côtés.', ['Ajoute `ports:`.', 'Puis un tiret et `"6379:6379"`.'], 'services:\n  cache:\n    image: redis\n    ', 'ports:\n      - "6379:6379"\n', '"6379:6379"', [yml('La bonne porte', (d) => d.services.cache.ports.map(String).includes('6379:6379'))]),
  ]),
  L('data-5c', 'volumes:', 'Garder ses fichiers', ['volumes:', ':ro'], [
    YNA('Un dossier gardé dehors', 'volumes: relie un dossier de ton disque à la boîte.', 'Quand tu jettes la boîte, tout ce qui est dedans part avec. Ce qui est rangé dehors reste.', ['services:\n  jellyfin:\n    image: jellyfin/jellyfin', 'Boîte jetée : réglages perdus'], 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n    volumes:\n      - ./config:/config', 'Boîte jetée : réglages gardés dans ./config', '`./config` : le dossier chez toi.', '`:/config` : là où la boîte le voit.'),
    YN('Regarder sans toucher', ':ro à la fin : la boîte peut lire, mais pas modifier.', 'Au musée, tu regardes, tu ne touches pas. ro vient de « read only », lecture seule.', 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n    volumes:\n      - /films:/films:ro', 'Jellyfin lit tes films, sans pouvoir les effacer', '`:ro` : lecture seule.'),
    'data-6#3',
    YF('Complète : photos garde ses réglages dans ./reglages, et lit /images sans y toucher.', 'services:\n  photos:\n    image: photoprism/photoprism\n    [[volumes:]]\n      - ./reglages:/config\n      - /images:/data[[:ro]]', ['ports:', ':80'], 'Les dossiers sous volumes, et :ro pour la lecture seule.'),
    'data-5#y1', 'data-5#x0',
  ]),
  L('data-5d', 'restart:', 'Redémarrer tout seul', ['restart:'], [
    YNA('Si ça plante', 'restart: dit à Docker de relancer la boîte toute seule.', 'Une lampe qui se rallume après une coupure de courant.\n\n`unless-stopped` : relance toujours, sauf si je l’ai arrêtée moi-même. `always` : relance toujours.', ['services:\n  site:\n    image: nginx', 'Coupure de courant : le site reste éteint'], 'services:\n  site:\n    image: nginx\n    restart: unless-stopped', 'Coupure de courant : le site revient tout seul', '`restart: unless-stopped` : le réglage le plus courant.'),
    Q('Tu arrêtes toi-même une boîte pour réfléchir. Quel réglage la laisse tranquille ?', ['always', 'unless-stopped'], 1, 'unless-stopped veut dire « sauf si arrêtée ».'),
    'data-5#y2', 'data-5#4',
  ]),
  L('data-5e', 'docker compose up', 'Allumer les boîtes', ['docker compose up', 'docker ps'], [
    TN('Tout allumer', 'docker compose up -d allume toutes les boîtes du fichier.', 'Un seul interrupteur pour toute la maison. `-d` rend la main : les boîtes tournent en fond, et tu peux continuer à taper.\n\nTape-le dans le dossier de compose.yaml.', compose(DEUX), 'docker compose up -d', 'Conteneur jellyfin  démarré\nConteneur site  démarré', 'Docker lit compose.yaml, puis allume chaque boîte.'),
    TN('Voir ce qui tourne', 'docker ps montre les boîtes allumées.', 'Tu regardes par la fenêtre quelles lampes sont allumées.', { ...compose(DEUX), setup: ['docker compose up -d'] }, 'docker ps', 'NOM          IMAGE                    ÉTAT\njellyfin     jellyfin/jellyfin        en marche\nsite         nginx                    en marche', 'Une ligne par boîte : son nom, son image, son état.'),
    Q('Pourquoi ajouter -d ?', ['Pour garder le terminal libre', 'Pour effacer les boîtes', 'Pour aller plus vite'], 0, 'Les boîtes tournent en fond.'),
    T('Allume toutes les boîtes, puis vérifie qu’elles tournent.', ['Allume avec `docker compose up -d`.', 'Regarde avec `docker ps`.'], compose(DEUX), ['docker compose up -d', 'docker ps'], 'docker compose up -d, puis docker ps', [['jellyfin tourne', marche('jellyfin')], ['site tourne', marche('site')], ['Tu as regardé', (s) => /docker (compose )?ps/.test(s.hist)]]),
  ], [
    T('Allume seulement la boîte site, puis regarde.', ['Ajoute le nom de la boîte à la fin.', 'Regarde avec `docker ps`.'], compose(DEUX), ['docker compose up -d site', 'docker ps'], 'docker compose up -d site', [['site tourne', marche('site')], ['jellyfin est éteinte', (s) => !marche('jellyfin')(s)], ['Tu as regardé', (s) => /docker (compose )?ps/.test(s.hist)]]),
  ]),
  L('data-5f', 'docker logs', 'Dépanner une boîte', ['docker logs', 'docker restart'], [
    TN('Lire son journal', 'docker logs montre ce que la boîte raconte.', 'Ta voiture affiche un voyant. Le journal, c’est pareil : la boîte dit ce qui ne va pas. C’est le premier endroit où regarder.', { ...compose(DEUX), setup: ['docker compose up -d'] }, 'docker logs jellyfin', 'jellyfin | démarré\njellyfin | prêt', '`docker logs`, puis le nom de la boîte.'),
    TN('Éteindre et rallumer', 'docker restart relance une seule boîte.', 'Le vieux truc qui marche souvent : éteindre, rallumer. Les autres boîtes ne bougent pas.', { ...compose(DEUX), setup: ['docker compose up -d'] }, 'docker restart site', 'site', 'Docker répond avec le nom de la boîte relancée.'),
    'data-5#1',
    Q('Jellyfin ne répond plus. Que fais-tu en premier ?', ['docker logs jellyfin', 'Tout effacer', 'Changer d’ordinateur'], 0, 'On lit d’abord ce qui ne va pas.'),
    'data-5#3', 'data-6#y3',
  ]),
]
