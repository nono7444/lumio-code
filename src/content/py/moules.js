import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Des moules à objets ».
export default [
  L('py-10', 'class', 'Un moule', ['class', 'self'], [
    N('Fabriquer à partir d’un moule', 'class crée un moule. Avec le moule, tu fabriques autant d’objets que tu veux.', 'Un moule à gâteaux : il ne se mange pas, mais il sert à en faire plein.', 'class Robot:\n    jambes = 2\n\nr = Robot()\nprint(r.jambes)', '2', '`class Robot:` : le moule.', '`Robot()` : fabrique un robot.', '`r.jambes` : lis une de ses informations.'),
    N('Moi-même', 'self veut dire « moi-même » : l’objet dont on parle.', 'Dans une équipe, chacun porte un maillot « moi ». Quand Rex dit « moi », c’est Rex.\n\nChaque machine du moule reçoit `self` en premier.', 'class Robot:\n    jambes = 2\n    def parler(self):\n        print("J’ai", self.jambes, "jambes")\n\nr = Robot()\nr.parler()', 'J’ai 2 jambes', '`def parler(self):` : une machine qui appartient au robot.', '`self.jambes` : mes jambes à moi.', '`r.parler()` : on ne donne pas self, Python s’en charge.'),
    F('Complète pour faire sonner le réveil.', '[[class]] Reveil:\n    son = "Dring"\n    def sonner(self):\n        print([[self]].son)\nReveil().sonner()', ['def', 'son'], 'class fait le moule, self désigne ce réveil.'),
    E('Écris le moule Chat avec une machine crier, qui affiche « Miaou ». Fabrique un chat et fais-le crier.', ['Écris `class Chat:`.', 'Ajoute `def crier(self):`.', 'Fabrique avec `Chat()`, puis lance `.crier()`.'], '', 'class Chat:\n    def crier(self):\n        print("Miaou")\n\nc = Chat()\nc.crier()', 'def crier(self):', ['Miaou', ['Le moule s’appelle Chat', /class\s+Chat/]]),
  ]),
  L('py-10b', '__init__', 'Préparer l’objet', ['__init__'], [
    N('Au moment de la fabrication', '__init__ est lancé tout seul quand on fabrique l’objet.', 'À la naissance, on donne un prénom. Chaque chien a le sien, même s’ils sortent du même moule.\n\nLes deux tirets bas de chaque côté veulent dire « mot réservé à Python ».', 'class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\na = Chien("Rex")\nb = Chien("Milou")\nprint(a.nom, b.nom)', 'Rex Milou', '`Chien("Rex")` : lance `__init__` avec Rex.', '`self.nom = nom` : je garde mon nom.', 'Chacun a le sien.'),
    'py-10#1', 'py-10#2',
    B('b.nom provoque une erreur. Quelle ligne corriger ?', 'class Bateau:\n    def __init__(self, nom):\n        self.nom = nom\nb = Bateau("Vague")\nprint(b.nom)', 'self.nom = nom', 'nom = nom', 'Sans self, le nom n’est pas gardé dans l’objet.'),
    'py-10#y0', 'py-10#y2',
  ], [
    E('Écris le moule Film(titre, note). La machine bon() rend vrai si la note dépasse 7.', ['Garde titre et note dans `__init__`.', 'Dans bon, compare `self.note` à 7.'], '', 'class Film:\n    def __init__(self, titre, note):\n        self.titre = titre\n        self.note = note\n    def bon(self):\n        return self.note > 7\n\nprint(Film("Sintel", 8).bon())', 'return self.note > 7', ['True', ['Une note de 5 n’est pas bonne', 'Film("x", 5).bon() == False'], ['Le titre est gardé', 'Film("Cosmos", 9).titre == "Cosmos"']]),
  ]),
  L('py-10c', '@property', 'Afficher et calculer', ['__str__', '@property'], [
    NA('Dire comment s’afficher', '__str__ rend la phrase affichée par print.', 'Quand on te demande de te présenter, tu dis ton nom, pas ton numéro de dossier.', ['class Prix:\n    def __init__(self, euros):\n        self.euros = euros\n\np = Prix(12)\nprint(p.euros)', '12'], 'class Prix:\n    def __init__(self, euros):\n        self.euros = euros\n    def __str__(self):\n        return f"{self.euros} €"\n\nprint(Prix(12))', '12 €', 'Avant, il fallait aller chercher `p.euros`.', 'Maintenant, `print(Prix(12))` sait quoi écrire.'),
    X('py-10#y4', { q: 'Écris une classe Poids (kilos) qui s’affiche toute seule comme « 12 kg ».', plan: ['Range `kilos` dans `__init__`.', 'Écris `__str__`, qui rend le texte.'], start: '', sol: 'class Poids:\n    def __init__(self, kilos):\n        self.kilos = kilos\n    def __str__(self):\n        return f"{self.kilos} kg"\n\nprint(Poids(12))', hint: 'def __str__(self): rend le texte avec un f.', tests: [{ say: 'Affiche 12 kg', out: '12 kg' }, { say: 'Marche avec 80', py: 'str(Poids(80)) == "80 kg"' }] }),
    N('Une info calculée', '@property se lit sans parenthèses, comme une information.', 'La vitesse sur un tableau de bord : elle est calculée sans arrêt, mais toi, tu te contentes de la lire.', 'class Disque:\n    def __init__(self, total, pris):\n        self.total = total\n        self.pris = pris\n    @property\n    def libre(self):\n        return self.total - self.pris\n\nprint(Disque(2000, 1200).libre)', '800', '`@property` : s’écrit juste au-dessus de la machine.', '`.libre` : pas de parenthèses.'),
    Q('Sans @property, comment lire la place libre ?', ['d.libre()', 'd.libre', 'libre(d)'], 0, 'C’est une machine : il faudrait des parenthèses pour la lancer.'),
    'py-10#y1', 'py-10#x0',
  ]),
  L('py-10d', 'B(A)', 'Partir d’un autre moule', ['class B(A)', '.pop'], [
    N('Reprendre un moule', 'class Chat(Animal) reprend tout du moule Animal.', 'Une recette de gâteau au chocolat qui dit : « comme le gâteau nature, mais ajoute du chocolat ».', 'class Animal:\n    def dormir(self):\n        return "Zzz"\n    def crier(self):\n        return "..."\n\nclass Chat(Animal):\n    def crier(self):\n        return "Miaou"\n\nc = Chat()\nprint(c.dormir(), c.crier())', 'Zzz Miaou', '`Chat(Animal)` : un chat est un animal.', 'dormir vient d’Animal.', 'crier est réécrit pour le chat.'),
    'py-10#3', 'py-10#y3',
    N('Enlever de la liste', '.pop(0) enlève la première chose et te la donne.', 'Au guichet : le premier de la file s’avance, et il n’est plus dans la file.', 'file = ["Ana", "Tom"]\npremier = file.pop(0)\nprint(premier)\nprint(file)', "Ana\n['Tom']", '`file.pop(0)` : Ana sort de la liste.', 'Il ne reste que Tom.'),
    F('Complète pour prendre la dernière assiette de la pile.', 'pile = ["bleue", "verte", "rouge"]\nprint(pile.[[pop]]([[-1]]))\nprint(len(pile))', ['append', '0'], 'pop enlève et donne. -1 désigne la dernière.'),
    'py-10#4',
  ]),
]
