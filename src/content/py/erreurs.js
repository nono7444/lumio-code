import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Quand ça casse ».
export default [
  L('py-7', 'try', 'Prévoir la panne', ['try … except'], [
    N('Essayer sans tout casser', 'try veut dire « essaie ». except veut dire « si ça rate, fais ça ».', 'Un trapéziste avec un filet : s’il tombe, le spectacle continue.\n\n« 80a » n’est pas un nombre. Au lieu de s’arrêter, le programme prend 8080.', 'try:\n    port = int("80a")\nexcept ValueError:\n    port = 8080\nprint(port)', '8080', '`int("80a")` : essaie d’en faire un nombre. Ça rate.', '`except ValueError:` : la valeur ne convient pas, on arrive ici.', '`port = 8080` : la valeur de secours.'),
    Q('Et si int( ) réussit ?', ['except est fait quand même', 'except est ignoré', 'Python s’arrête'], 1, 'Le filet ne sert que si on tombe.'),
    'py-7#3',
    F('Complète pour ne pas s’arrêter.', '[[try]]:\n    age = int("dix")\n[[except]] ValueError:\n    age = 0\nprint(age)', ['if', 'else'], 'On essaie, et on prévoit la chute.'),
    'py-7#y0',
  ]),
  L('py-7b', 'erreurs', 'Chaque erreur a un nom', ['le nom de l’erreur', 'pass'], [
    N('Viser la bonne erreur', 'Python donne un nom à chaque problème.', 'Au garage, on ne répare pas un pneu crevé comme une batterie vide. Tu prépares la réponse au bon problème.', 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("On ne divise pas par zéro")\ntry:\n    print([4, 7][9])\nexcept IndexError:\n    print("Pas de numéro 9")', 'On ne divise pas par zéro\nPas de numéro 9', '`ZeroDivisionError` : division par zéro.', '`IndexError` : numéro trop grand pour la liste.'),
    'py-7#1', 'py-7#x0', 'py-7#y1',
    N('Ne rien faire', 'pass veut dire « rien à faire, on continue ».', 'Un courrier publicitaire : tu le vois, tu le laisses, tu passes au suivant.', 'try:\n    int("abc")\nexcept ValueError:\n    pass\nprint("On continue")', 'On continue', 'int rate, on arrive dans except.', '`pass` : on ne fait rien.'),
    Q('Pourquoi écrire pass, et pas une ligne vide ?', ['C’est plus joli', 'Python veut au moins une ligne décalée', 'Pour arrêter le programme'], 1, 'Un bloc vide est refusé. pass le remplit.'),
    'py-7#y4',
  ], ['py-7#y3']),
  L('py-7c', 'raise', 'Dire stop', ['raise', 'as e'], [
    N('Tirer la sonnette d’alarme', 'raise veut dire « stop, il y a un problème ».', 'Au passage à niveau, la barrière tombe. On n’avance plus.\n\nMieux vaut une alarme tout de suite qu’un résultat faux plus tard.', 'def reserver(places):\n    if places <= 0:\n        raise ValueError("Nombre impossible")\n    return "Réservé"\n\ntry:\n    print(reserver(-5))\nexcept ValueError:\n    print("Refusé")', 'Refusé', '-5 est impossible.', '`raise ValueError(…)` : on arrête tout, avec un message.', 'Le filet attrape l’alarme.'),
    'py-7#y2',
    N('Lire le message', 'except ValueError as e range l’erreur dans e.', 'Le pompier demande « que se passe-t-il ? ». `e` contient la réponse.', 'try:\n    raise ValueError("Disque plein")\nexcept ValueError as e:\n    print("Oups :", e)', 'Oups : Disque plein', '`as e` : l’erreur s’appelle e.', '`print("Oups :", e)` : on lit son message.'),
    F('Complète pour afficher « Trop lourd ».', 'try:\n    [[raise]] ValueError("Trop lourd")\nexcept ValueError as [[e]]:\n    print(e)', ['return', 'pass'], 'raise lance l’erreur, e la reçoit.'),
    'py-7#4',
  ]),
  L('py-7d', 'finally', 'Dans tous les cas', ['finally'], [
    N('À la fin, quoi qu’il arrive', 'finally est fait à la fin, que ça marche ou non.', 'Que ton gâteau soit réussi ou brûlé, tu éteins le four.', 'def cuire(ok):\n    try:\n        if not ok:\n            raise ValueError("Brûlé")\n        print("Réussi")\n    except ValueError as e:\n        print(e)\n    finally:\n        print("Four éteint")\n\ncuire(True)\ncuire(False)', 'Réussi\nFour éteint\nBrûlé\nFour éteint', 'Première fois : tout va bien.', 'Deuxième fois : c’est brûlé.', '`finally` : le four est éteint les deux fois.'),
    Q('Quand le bloc finally est-il fait ?', ['Seulement en cas d’erreur', 'Seulement si tout va bien', 'Toujours'], 2, 'C’est son rôle : toujours.'),
    O('Range le code : essaie, rattrape, puis dis « Fin » dans tous les cas.', 'try:\n    print(int("x"))\nexcept ValueError:\n    print("Raté")\nfinally:\n    print("Fin")', 'try, except, puis finally en dernier.', 'Raté\nFin'),
    E('Écris lire(texte) : elle rend le nombre, ou 0 si ça rate. Dans tous les cas, elle affiche « Lu ». Essaie avec "7", puis avec "x".', ['Rends `int(texte)` dans `try`.', 'Rends 0 dans `except ValueError`.', 'Affiche Lu dans `finally`.'], '', 'def lire(texte):\n    try:\n        return int(texte)\n    except ValueError:\n        return 0\n    finally:\n        print("Lu")\n\nprint(lire("7"))\nprint(lire("x"))', 'finally:', ['Lu\n7\nLu\n0', ['Avec finally', /finally:/]]),
  ]),
]
