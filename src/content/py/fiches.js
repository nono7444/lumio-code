import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Fiches et JSON ».
export default [
  L('py-4', '{ }', 'Une fiche', ['{ }', 'film["titre"]'], [
    N('Des mots et des valeurs', 'Une fiche s’écrit entre accolades : un mot, deux-points, une valeur.', 'Une carte d’identité : à gauche « nom », à droite « Ana ». En Python, ça s’appelle un dictionnaire.', 'film = {"titre": "Sintel", "note": 8}\nprint(len(film))', '2', '`"titre": "Sintel"` : une ligne de la fiche.', 'Une virgule sépare les lignes. Il y en a deux.'),
    N('Lire et écrire une ligne', 'film["titre"] lit ce qui est en face de titre.', 'Tu cherches le mot dans le dictionnaire, puis tu lis en face. Avec un signe =, tu écris à la place.', 'film = {"titre": "Sintel", "note": 8}\nprint(film["titre"])\nfilm["note"] = 9\nfilm["vu"] = True\nprint(film["note"], film["vu"])', 'Sintel\n9 True', '`film["titre"]` : lis cette ligne.', '`film["note"] = 9` : change la note.', '`film["vu"] = True` : la ligne n’existait pas, elle est ajoutée.'),
    F('Complète pour afficher Paris.', 'ami = [[{]]"nom": "Tom", "ville": "Paris"}\nprint(ami[ [["ville"]] ])', ['[', '"Paris"'], 'La fiche commence par une accolade. On lit avec le mot de gauche.'),
    'py-4#3', 'py-4#y0', 'py-4#y1',
  ]),
  L('py-4b', '.get', 'Lire sans risque', ['.get'], [
    N('Avec une réponse de secours', '.get(mot, secours) ne plante pas si le mot manque.', 'Tu demandes un plat au serveur : « et s’il n’y en a plus, une salade ». Tu n’es jamais sans rien.', 'film = {"titre": "Sintel"}\nprint(film.get("titre", "?"))\nprint(film.get("genre", "?"))', 'Sintel\n?', 'titre existe : on le lit.', 'genre n’existe pas : on reçoit « ? ».'),
    'py-4#1',
    F('Complète pour afficher 0 si personne n’a voté.', 'votes = {"Ana": 3}\nprint(votes.[[get]]("Tom", [[0]]))', ['append', '3'], 'Tom n’est pas dans la fiche : on reçoit 0.'),
    'py-4#y3', 'py-4#4',
  ]),
  L('py-4c', '.items', 'Parcourir une fiche', ['.items', '.values'], [
    N('Ligne par ligne', '.items() donne chaque mot avec sa valeur.', 'Tu lis une addition au restaurant : à chaque ligne, le plat et son prix, ensemble.', 'menu = {"melon": 5, "riz": 2}\nfor plat, prix in menu.items():\n    print(f"{plat} : {prix} €")', 'melon : 5 €\nriz : 2 €', '`plat, prix` : deux boîtes, remplies à chaque tour.', '`menu.items()` : toutes les lignes.'),
    'py-4#2', 'py-4#x0',
    N('Seulement les valeurs', '.values() donne ce qui est à droite.', 'Pour le total de l’addition, les noms des plats ne servent à rien : seuls les prix comptent.', 'menu = {"café": 2, "tarte": 5}\ntotal = 0\nfor prix in menu.values():\n    total += prix\nprint(total)', '7', '`menu.values()` : 2 et 5.', 'On les ajoute.'),
    Q('Tu veux afficher « Dark a 3 saisons ». Que prendre ?', ['.values()', '.items()'], 1, 'Il faut le nom et le nombre : les deux colonnes.'),
    'py-4#y2',
  ], ['py-4#y4']),
  L('py-5', 'json', 'Lire la réponse d’un serveur', ['import', 'json.loads'], [
    N('Sortir un outil de sa boîte', 'import va chercher des outils déjà prêts.', 'La perceuse est au garage. Tu ne la portes pas toujours sur toi : tu vas la chercher quand tu en as besoin.', 'import math\nprint(math.sqrt(9))', '3.0', '`import math` : sors la boîte à outils de calcul.', '`math.sqrt(9)` : utilise un de ses outils, la racine carrée.'),
    Q('Où écrit-on import ?', ['Tout en haut du code', 'À la fin', 'Dans chaque ligne'], 0, 'On sort les outils avant de commencer.'),
    N('Déplier une réponse', 'json.loads transforme un texte reçu en fiche.', 'Un serveur ne peut envoyer que du texte. La fiche voyage pliée dans une enveloppe : c’est le JSON. `json.loads` ouvre l’enveloppe.', 'import json\nrecu = \'{"titre": "Sintel", "note": 8}\'\nfilm = json.loads(recu)\nprint(film["titre"])', 'Sintel', '`recu` n’est qu’un long texte.', '`json.loads(recu)` : maintenant, c’est une vraie fiche.'),
    F('Complète pour lire l’âge.', '[[import]] json\nrecu = \'{"nom": "Ana", "age": 12}\'\nami = json.[[loads]](recu)\nprint(ami["age"])', ['for', 'get'], 'On sort l’outil json, puis on déplie le texte.'),
    'py-5#y0',
  ], ['py-5#y1', 'py-5#y4', 'py-5#4']),
  L('py-5b', 'dumps', 'Rien, et renvoyer', ['None', 'json.dumps'], [
    N('Rien du tout', 'None veut dire « rien ».', 'Une case laissée vide sur un formulaire. Ce n’est pas zéro, et ce n’est pas un texte vide : il n’y a pas de réponse.', 'fin = None\nprint(fin)\nif not fin:\n    print("Pas encore fini")', 'None\nPas encore fini', '`None` : rien.', '`not fin` : comme il n’y a rien, c’est vrai.'),
    'py-5#1',
    N('Plier une fiche', 'json.dumps fait l’inverse : la fiche devient du texte.', 'Tu remets la lettre dans l’enveloppe avant de la poster.', 'import json\nfilm = {"vu": True}\ntexte = json.dumps(film)\nprint(texte)\nprint(len(texte))', '{"vu": true}\n12', '`json.dumps(film)` : un texte prêt à partir.', 'True est devenu true, comme on l’écrit en JSON.', 'C’est bien du texte : il a 12 lettres.'),
    Q('Tu veux envoyer une fiche à un serveur. Que faire ?', ['json.loads', 'json.dumps'], 1, 'On plie avant d’envoyer.'),
    'py-5#y2',
  ]),
  L('py-5c', '["a"]["b"]', 'Une fiche dans une fiche', ['descendre d’un étage'], [
    N('Descendre étage par étage', 'd["disque"]["libre"] ouvre disque, puis lit libre.', 'Dans l’armoire, il y a un tiroir. Dans le tiroir, une boîte. Tu ouvres dans l’ordre.', 'maison = {"salon": {"lampes": 3}, "pieces": ["salon", "cave"]}\nprint(maison["salon"]["lampes"])\nprint(maison["pieces"][1])', '3\ncave', '`maison["salon"]` : une fiche. On y lit lampes.', '`maison["pieces"]` : une liste. On prend le numéro 1.'),
    'py-5#3', 'py-5#2', 'py-5#y3', 'py-5#x0',
  ]),
]
