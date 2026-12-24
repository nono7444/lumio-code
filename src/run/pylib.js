// Ce que le petit Python de l'appli n'a pas : quelques modules connus, en plus petit, avec les mêmes noms et les mêmes réponses.
// Il ne garde pas les étiquettes (nom: str). `preparer` les relit dans le code et les donne aux outils qui en ont besoin.
const champs = (bloc) => {
  const r = []
  for (const l of bloc) { if (!l.trim()) continue; if (!/^\s/.test(l)) break; const m = l.match(/^\s+(\w+)\s*:\s*([^=#]+?)\s*(=.*)?$/); if (m && !/^\s+(def|class|return|if|for|while|else|try|with)\b/.test(l)) r.push([m[1], m[2], !!m[3]]) }
  return `(${r.map(([n, t, d]) => `(${JSON.stringify(n)},${JSON.stringify(t)},${d ? 'True' : 'False'}),`).join('')})`
}
export function preparer(code) {
  const l = code.split('\n')
  return l.map((x, i) => {
    if (/^@dataclass\s*$/.test(x)) return `@dataclass(champs=${champs(l.slice(i + 2))})`
    let m = x.match(/^class (\w+)\(BaseModel\):/)
    if (m) return `class ${m[1]}(BaseModel.modele("${m[1]}",${champs(l.slice(i + 1))})):`
    m = x.match(/^@(\w+)\.(get|post|put|delete)\((.*)\)\s*$/)
    if (m) { const d = l.slice(i + 1).find((y) => /def \w+\(/.test(y))?.match(/def \w+\((.*)\)\s*(?:->.*)?:/); if (d) return `@${m[1]}.${m[2]}(${m[3]}, entrees=(${d[1].split(/,(?![^[]*\])/).map((p) => p.match(/^\s*(\w+)\s*(?::\s*([^=]+?))?\s*(=.*)?$/)).filter(Boolean).map((p) => `("${p[1]}","${p[2] || 'str'}",${p[3] ? 'True' : 'False'}),`).join('')}))` }
    return x
  }).join('\n')
}
const VILLES = '[{"id":1,"nom":"Brest","temps":"Pluie","degres":12},{"id":2,"nom":"Nice","temps":"Soleil","degres":19},{"id":3,"nom":"Lille","temps":"Nuages","degres":9}]'
export const MODULES = {
  'dataclasses.py': `
def dataclass(cls=None, champs=()):
    def faire(c):
        noms = [n for n, t, d in champs]
        def __init__(self, *a, **k):
            if len(a) > len(noms):
                raise TypeError("trop d'infos pour " + c.__name__)
            for n, t, d in champs:
                i = noms.index(n)
                if i < len(a):
                    v = a[i]
                elif n in k:
                    v = k.pop(n)
                elif d:
                    v = getattr(c, n)
                    if isinstance(v, _Champ):
                        v = v.usine()
                else:
                    raise TypeError("il manque " + n)
                setattr(self, n, v)
            for n in k:
                if n not in noms:
                    raise TypeError(n + " n'existe pas dans " + c.__name__)
        c.__init__ = __init__
        c.__repr__ = lambda self: c.__name__ + "(" + ", ".join(n + "=" + repr(getattr(self, n)) for n in noms) + ")"
        c.__eq__ = lambda a, b: type(a) is type(b) and all(getattr(a, n) == getattr(b, n) for n in noms)
        c.__champs__ = noms
        return c
    return faire(cls) if cls else faire
class _Champ:
    def __init__(self, usine):
        self.usine = usine
def field(default_factory=None):
    return _Champ(default_factory)
def asdict(x):
    return {n: getattr(x, n) for n in x.__champs__}
`,
  'pytest.py': `
class raises:
    def __init__(self, sorte):
        self.sorte = sorte
    def __enter__(self):
        return self
    def __exit__(self, t, v, tb):
        if t is None:
            raise AssertionError("aucune erreur " + self.sorte.__name__)
        return issubclass(t, self.sorte)
`,
  'pathlib.py': `
import os
def _sorte(p):
    try:
        return os.stat(p)[0] & 0xf000
    except OSError:
        return 0
class Path:
    def __init__(self, *l):
        self._p = "/".join(str(x).rstrip("/") if len(str(x)) > 1 else str(x) for x in l) or "."
        self.parts = tuple(x for x in self._p.split("/") if x)
        self.name = self.parts[-1] if self.parts else ""
        i = self.name.rfind(".")
        self.stem, self.suffix = (self.name[:i], self.name[i:]) if i > 0 else (self.name, "")
    @property
    def parent(self):
        return Path(self._p.rsplit("/", 1)[0] if "/" in self._p else ".")
    def __truediv__(self, x):
        return Path(str(x)) if self._p == "." else Path(self._p, x)
    def __str__(self):
        return self._p
    def __repr__(self):
        return "Path('" + self._p + "')"
    def __eq__(self, x):
        return isinstance(x, Path) and self._p == x._p
    def __lt__(self, x):
        return self._p < x._p
    def __hash__(self):
        return hash(self._p)
    def exists(self):
        return _sorte(self._p) != 0
    def is_dir(self):
        return _sorte(self._p) == 0x4000
    def is_file(self):
        return _sorte(self._p) == 0x8000
    def read_text(self):
        with open(self._p) as f:
            return f.read()
    def write_text(self, t):
        with open(self._p, "w") as f:
            return f.write(t)
    def mkdir(self, exist_ok=False, parents=False):
        if self.exists():
            if not exist_ok:
                raise FileExistsError(self._p + " existe déjà")
        else:
            if parents and not self.parent.exists():
                self.parent.mkdir(parents=True)
            os.mkdir(self._p)
    def iterdir(self):
        for n in sorted(os.listdir(self._p)):
            yield self / n
    def glob(self, m):
        def va(n, m):
            if "*" not in m:
                return n == m
            a, b = m.split("*", 1)
            return n.startswith(a) and any(va(n[i:], b) for i in range(len(a), len(n) + 1))
        for p in self.iterdir():
            if va(p.name, m):
                yield p
    def rename(self, x):
        os.rename(self._p, str(x))
        return Path(str(x))
    def unlink(self):
        os.remove(self._p)
`,
  'csv.py': `
def _couper(l):
    r, mot, dans = [], "", False
    for c in l.rstrip("\\r\\n"):
        if c == '"':
            dans = not dans
        elif c == "," and not dans:
            r.append(mot)
            mot = ""
        else:
            mot += c
    r.append(mot)
    return r
def reader(f):
    for l in f:
        if l.strip():
            yield _couper(l)
def DictReader(f):
    noms = None
    for l in reader(f):
        if noms is None:
            noms = l
        else:
            yield dict(zip(noms, l))
class writer:
    def __init__(self, f):
        self.f = f
    def writerow(self, l):
        self.f.write(",".join('"' + str(x) + '"' if "," in str(x) else str(x) for x in l) + "\\n")
`,
  'asyncio.py': `
def sleep(s):
    yield s
class Task:
    def __init__(self, c):
        self.c, self.fini, self.r, self.e = c, False, None, None
_file = []
_t = 0
_n = 0
def _poser(quand, t):
    global _n
    _n += 1
    _file.append((quand, _n, t))
def create_task(c):
    t = Task(c)
    _poser(_t, t)
    return t
def gather(*l):
    ts = [create_task(c) for c in l]
    while not all(t.fini for t in ts):
        yield 0.0001
    for t in ts:
        if t.e:
            raise t.e
    return [t.r for t in ts]
def run(c):
    global _t
    chef = create_task(c)
    while not chef.fini:
        _file.sort(key=lambda x: (x[0], x[1]))
        _t, _, t = _file.pop(0)
        try:
            _poser(_t + (t.c.send(None) or 0), t)
        except StopIteration as e:
            t.fini, t.r = True, e.value
        except Exception as e:
            t.fini, t.e = True, e
    _file.clear()
    if chef.e:
        raise chef.e
    return chef.r
`,
  'requests.py': `
import json as _j
_villes = _j.loads('${VILLES}')
class RequestException(OSError):
    pass
class HTTPError(RequestException):
    pass
class ConnectionError(RequestException):
    pass
class Timeout(RequestException):
    pass
class Response:
    def __init__(self, code, x):
        self.status_code, self.text, self.ok = code, _j.dumps(x), code < 400
    def json(self):
        return _j.loads(self.text)
    def raise_for_status(self):
        if not self.ok:
            raise HTTPError("Refusé : " + str(self.status_code))
def _aller(m, url, params, corps, headers):
    if not url.startswith("https://api.test"):
        raise ConnectionError("Serveur injoignable. Ici, seul https://api.test répond.")
    p = url[16:]
    if p == "/villes":
        q = (params or {}).get("temps")
        return Response(200, [v for v in _villes if not q or v["temps"] == q])
    if p == "/lent":
        raise Timeout("Le serveur met trop de temps")
    if p == "/prive":
        return Response(200, {"message": "Bienvenue"}) if (headers or {}).get("Authorization") == "Bearer cle-demo" else Response(401, {"erreur": "Clé refusée"})
    if p.startswith("/villes/"):
        for v in _villes:
            if str(v["id"]) == p[8:]:
                return Response(200, v)
        return Response(404, {"erreur": "Ville inconnue"})
    if p == "/messages" and m == "POST":
        return Response(201, {"id": 1, "texte": corps["texte"]}) if corps and corps.get("texte") else Response(400, {"erreur": "Il manque le texte"})
    return Response(404, {"erreur": "Adresse inconnue"})
def get(url, params=None, timeout=None, headers=None):
    return _aller("GET", url, params, None, headers)
def post(url, json=None, timeout=None, headers=None):
    return _aller("POST", url, None, json, headers)
`,
  'pydantic.py': `
class ValidationError(ValueError):
    pass
_modeles = {}
_sortes = {"str": str, "int": int, "float": (int, float), "bool": bool}
def _bon(t, v):
    if t.endswith("| None") and v is None:
        return True
    t = t.replace("| None", "").strip()
    if t.startswith("list"):
        return isinstance(v, list)
    if t == "int" and isinstance(v, bool):
        return False
    return isinstance(v, _sortes[t]) if t in _sortes else True
class BaseModel:
    @staticmethod
    def modele(nom, champs):
        class M(BaseModel):
            _c = champs
            def __init__(self, **k):
                for n, t, d in champs:
                    if n in k:
                        if not _bon(t, k[n]):
                            raise ValidationError(n + " : " + t + " attendu")
                        setattr(self, n, k[n])
                    elif not d:
                        raise ValidationError(n + " : info manquante")
            def model_dump(self):
                return {n: getattr(self, n) for n, t, d in champs}
        return M
`,
  'fastapi/__init__.py': `
from pydantic import BaseModel as _B, ValidationError as _V
class HTTPException(Exception):
    def __init__(self, status_code, detail=""):
        super().__init__(detail)
        self.status_code, self.detail = status_code, detail
class FastAPI:
    def __init__(self, title=""):
        self.routes = []
    def _voie(self, m, chemin, code, entrees):
        def poser(f):
            self.routes.append((m, chemin.split("/"), code, entrees, f))
            return f
        return poser
    def get(self, chemin, status_code=200, entrees=()):
        return self._voie("GET", chemin, status_code, entrees)
    def post(self, chemin, status_code=200, entrees=()):
        return self._voie("POST", chemin, status_code, entrees)
    def put(self, chemin, status_code=200, entrees=()):
        return self._voie("PUT", chemin, status_code, entrees)
    def delete(self, chemin, status_code=200, entrees=()):
        return self._voie("DELETE", chemin, status_code, entrees)
    def _aller(self, m, url, q, corps, espace):
        import asyncio
        if "?" in url:
            url, r = url.split("?")
            q = dict(x.split("=") for x in r.split("&"))
        morceaux, ailleurs = url.split("/"), False
        for methode, c, code, entrees, f in self.routes:
            if len(c) != len(morceaux) or not all(a[:1] == "{" or a == b for a, b in zip(c, morceaux)):
                continue
            if methode != m:
                ailleurs = True
                continue
            infos = dict(q or {})
            infos.update({a[1:-1]: b for a, b in zip(c, morceaux) if a[:1] == "{"})
            k = {}
            for n, t, d in entrees:
                if t in espace and isinstance(espace[t], type) and issubclass(espace[t], _B):
                    try:
                        k[n] = espace[t](**(corps or {}))
                    except _V as e:
                        return 422, {"detail": str(e)}
                elif n in infos:
                    try:
                        k[n] = int(infos[n]) if t.startswith("int") else infos[n]
                    except ValueError:
                        return 422, {"detail": n + " : int attendu"}
                elif not d:
                    return 422, {"detail": n + " : info manquante"}
            try:
                r = f(**k)
                if type(r).__name__ == "generator":
                    r = asyncio.run(r)
            except HTTPException as e:
                return e.status_code, {"detail": e.detail}
            return code, r.model_dump() if isinstance(r, _B) else [x.model_dump() if isinstance(x, _B) else x for x in r] if isinstance(r, list) else r
        return (405, {"detail": "Method Not Allowed"}) if ailleurs else (404, {"detail": "Not Found"})
`,
  'fastapi/testclient.py': `
import os, json as _j
class _R:
    def __init__(self, code, x):
        self.status_code, self.text = code, _j.dumps(x)
    def json(self):
        return _j.loads(self.text)
class TestClient:
    def __init__(self, app):
        self.app = app
    def _aller(self, m, url, q=None, corps=None):
        return _R(*self.app._aller(m, url, q, corps, os.espace))
    def get(self, url, params=None):
        return self._aller("GET", url, params)
    def post(self, url, json=None):
        return self._aller("POST", url, None, json)
    def put(self, url, json=None):
        return self._aller("PUT", url, None, json)
    def delete(self, url):
        return self._aller("DELETE", url)
`,
}
// Au départ : où trouver ces modules, et les réglages gardés hors du code.
export const DEBUT = `import sys as __s, os as __o
__s.path.insert(0, "/.lib")
__o.environ = {"CLE_METEO": "cle-demo", "HOME": "/home/lumio"}
__o.espace = globals()
import builtins as __b2
if not hasattr(__b2, "FileExistsError"):
    __b2.FileExistsError = OSError
import datetime as __d, collections as __c
def __ecrire(d, f):
    for a, b in (("%d", "{:02d}".format(d.day)), ("%m", "{:02d}".format(d.month)), ("%Y", str(d.year)), ("%H", "{:02d}".format(getattr(d, "hour", 0))), ("%M", "{:02d}".format(getattr(d, "minute", 0)))):
        f = f.replace(a, b)
    return f
__d.date.strftime = __ecrire
__d.datetime.strftime = __ecrire
class __Compte(dict):
    def __init__(self, l=()):
        super().__init__()
        for x in l:
            self[x] = self.get(x, 0) + 1
    def __missing__(self, x):
        return 0
    def most_common(self, n=None):
        return sorted(self.items(), key=lambda p: -p[1])[:n]
__c.Counter = __Compte
`
// Comme la commande pytest : lance chaque def test_… et dit lesquels passent.
export const ESSAIS = `
def __essais(e):
    for n in e:
        try:
            globals()[n]()
            print("✔ " + n)
        except AssertionError as x:
            print("✖ " + n + (" : " + str(x) if str(x) else ""))
        except Exception as x:
            print("✖ " + n + " : " + type(x).__name__ + " " + str(x))
`
