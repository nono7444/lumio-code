// Définitions de types officielles, réunies en un seul texte.
import l0 from '../../node_modules/typescript/lib/lib.es5.d.ts?raw'
import l1 from '../../node_modules/typescript/lib/lib.es2015.core.d.ts?raw'
import l2 from '../../node_modules/typescript/lib/lib.es2015.collection.d.ts?raw'
import l3 from '../../node_modules/typescript/lib/lib.es2015.symbol.d.ts?raw'
import l4 from '../../node_modules/typescript/lib/lib.es2015.iterable.d.ts?raw'
import l5 from '../../node_modules/typescript/lib/lib.es2015.generator.d.ts?raw'
import l6 from '../../node_modules/typescript/lib/lib.es2015.promise.d.ts?raw'
import l7 from '../../node_modules/typescript/lib/lib.es2015.proxy.d.ts?raw'
import l8 from '../../node_modules/typescript/lib/lib.es2015.reflect.d.ts?raw'
import l9 from '../../node_modules/typescript/lib/lib.es2015.symbol.wellknown.d.ts?raw'
import l10 from '../../node_modules/typescript/lib/lib.es2016.array.include.d.ts?raw'
import l11 from '../../node_modules/typescript/lib/lib.es2017.object.d.ts?raw'
import l12 from '../../node_modules/typescript/lib/lib.es2017.string.d.ts?raw'
import l13 from '../../node_modules/typescript/lib/lib.es2018.asynciterable.d.ts?raw'
import l14 from '../../node_modules/typescript/lib/lib.es2018.asyncgenerator.d.ts?raw'
import l15 from '../../node_modules/typescript/lib/lib.es2018.promise.d.ts?raw'
import l16 from '../../node_modules/typescript/lib/lib.es2019.array.d.ts?raw'
import l17 from '../../node_modules/typescript/lib/lib.es2019.object.d.ts?raw'
import l18 from '../../node_modules/typescript/lib/lib.es2019.string.d.ts?raw'
import l19 from '../../node_modules/typescript/lib/lib.es2020.promise.d.ts?raw'
import l20 from '../../node_modules/typescript/lib/lib.es2020.string.d.ts?raw'
import l21 from '../../node_modules/typescript/lib/lib.es2020.symbol.wellknown.d.ts?raw'
import l22 from '../../node_modules/typescript/lib/lib.es2022.array.d.ts?raw'
import l23 from '../../node_modules/typescript/lib/lib.es2022.error.d.ts?raw'
import l24 from '../../node_modules/typescript/lib/lib.es2022.object.d.ts?raw'
// Une page et zod, en plus petit : seulement ce que les leçons utilisent.
const PAGE = `
interface Event{readonly type:string;readonly target:EventTarget|null;preventDefault():void}
interface KeyboardEvent extends Event{readonly key:string}
interface EventTarget{addEventListener(type:'keydown',f:(e:KeyboardEvent)=>void):void;addEventListener(type:string,f:(e:Event)=>void):void}
interface HTMLElement extends EventTarget{id:string;textContent:string|null;click():void}
interface HTMLInputElement extends HTMLElement{value:string;checked:boolean}
interface HTMLButtonElement extends HTMLElement{disabled:boolean}
declare var HTMLElement:{prototype:HTMLElement;new():HTMLElement};declare var HTMLInputElement:{prototype:HTMLInputElement;new():HTMLInputElement};declare var HTMLButtonElement:{prototype:HTMLButtonElement;new():HTMLButtonElement};
declare const document:{querySelector<T extends HTMLElement=HTMLElement>(s:string):T|null};`
const ZOD = `
declare module 'zod'{
interface Schema<T>{parse(x:unknown):T;safeParse(x:unknown):{success:true;data:T}|{success:false;error:{issues:{path:(string|number)[];message:string}[]}};optional():Schema<T|undefined>;nullable():Schema<T|null>}
interface Texte extends Schema<string>{min(n:number,m?:string):Texte;max(n:number,m?:string):Texte}
interface Nombre extends Schema<number>{min(n:number,m?:string):Nombre;max(n:number,m?:string):Nombre;int():Nombre}
type Sortie<S>=S extends Schema<infer T>?T:never;
type Objet<O>={[K in keyof O as undefined extends Sortie<O[K]>?never:K]:Sortie<O[K]>}&{[K in keyof O as undefined extends Sortie<O[K]>?K:never]?:Sortie<O[K]>};
export const z:{string():Texte;number():Nombre;boolean():Schema<boolean>;array<T>(s:Schema<T>):Schema<T[]>;object<O extends Record<string,Schema<any>>>(o:O):Schema<{[K in keyof Objet<O>]:Objet<O>[K]}>;enum<T extends string>(l:T[]):Schema<T>};
export namespace z{type infer<S>=Sortie<S>}
}`
export default [l0, l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12, l13, l14, l15, l16, l17, l18, l19, l20, l21, l22, l23, l24].map((s) => s.replace(/\/\/\/ <reference[^\n]+/g, '')).join('\n') +
  '\ndeclare const console:{log(...a:any[]):void;error(...a:any[]):void;warn(...a:any[]):void};declare function setTimeout(f:()=>void,ms?:number):number;declare function clearTimeout(id?:number):void;declare function fetch(url:string,o?:object):Promise<{ok:boolean;status:number;json():Promise<unknown>;text():Promise<string>}>;'
  + PAGE + ZOD
