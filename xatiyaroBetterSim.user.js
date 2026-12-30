// ==UserScript==
// @name         XatiyaRO - BetterSim
// @author       Cavi and xatiyaRO Devs&Modding
// @namespace    https://www.xatiyaro.net/
// @version      0.8.0
// @description  XatiyaRO BetterSim: monstruos, equipo, costumes y encantamientos Aegir.
// @match        https://www.xatiyaro.net/sim/*
// @match        https://xatiyaro.net/sim/*
// @updateURL    https://raw.githubusercontent.com/xatiyaRO-Devs-Modding/bettersim/main/xatiyaroBetterSim.user.js
// @downloadURL  https://raw.githubusercontent.com/xatiyaRO-Devs-Modding/bettersim/main/xatiyaroBetterSim.user.js
// @run-at       document-start
// @grant        none
// @license      CC-BY-NC-SA-4.0
// @copyright    2026 Cavi. Conservar los créditos de Cavi, ROratorio, Doddler, Gandi, Triper, Kurimet y XatiyaRO.
// ==/UserScript==

// SPDX-License-Identifier: CC-BY-NC-SA-4.0
// Copyright (c) 2026 Cavi — mejoras de XatiyaRO BetterSim.
// Licencia CC BY-NC-SA 4.0: se puede usar, copiar y modificar sin uso
// comercial. Hay que conservar estos créditos y enlazar la licencia.
// https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es

// Cambios documentados:
// 1. Monstruos: añade regiones Exor F1, Exor F2, Halloween, Izlude y Malaya,
//    con siete monstruos nuevos en Malaya. Halloween añade "(halloween)";
//    Izlude conserva HIT/FLEE y usa Baby Kraken para Kraken Baby.
// 2. Corrección set Exor: activa los UNDERWORLD BONUS de los escudos Exorcist
//    #28048/#28028 al seleccionar monstruos Exor F1/F2 con las piezas de set
//    requeridas.
// 3. Encantamientos Aegir: añade selectores compactos para encantamientos
//    normales y celestiales; oculta el enchant genérico de armadura con
//    Aegir's Armor, etiqueta los selectores "Enchant"/"Celestial Enchant" y
//    conserva presets/URLs. Good Luck suma LUK por pieza y aplica una vez sus
//    bonos usando la LUK total final (stats, clase y equipo). Water Piercing
//    sustituye el nombre Water Rune of Piercing. La penetración elemental del
//    10% del celestial es solo PvP y no entra en el daño. Aqua Shield aplica
//    una reducción aislada del 10% al daño recibido final desde Additional
//    Effects. Al cambiar un
//    encantamiento se muestra la referencia de la pieza; cada anillo Aegir
//    tiene su propio selector Irythea's Blessing, con sus bonos por slot.
//    Los celestiales incluyen sus descripciones y aplican sus bonos de set.
//    Se agrupan según el orden solicitado y por nivel; incluye Good Luck 4,
//    ATK+4% y MATK+4% en las piezas donde faltaban. Good Luck recalcula ATK,
//    MATK, HIT y FLEE al cambiar el LUK total. El panel conserva su tamaño; la
//    columna izquierda reserva siempre 250px y los encantamientos se ajustan
//    con wrap. Celestial reserva su espacio aunque no tenga encantamiento.
// 4. Equipo: incorpora headgears ausentes y slots Costume medio, inferior y
//    garment. Black Magician Hat habilita Darkness Soul Strike de elemento
//    Shadow, aplica el daño extra contra objetivos Cursed y reduce el after-cast
//    delay de ambas habilidades. Recalcula el daño al cambiar el refine de las
//    piezas. Los costumes aplican sus bonos compatibles con el simulador;
//    Gerhard Von Devi Bag depende de pet elegible en lealtad Loyal.
//    Retira Headgear Hidden Slot Enchant y coloca costumes junto a sus slots,
//    sin etiquetas adicionales. Al seleccionarlos, muestra su referencia;
//    Scratching Cat solo aparece en el slot medio y bloquea lower costume.
//    Wavelength Visor añade 5% de daño (físico y mágico) solo cuando el ataque
//    usa su elemento; la nota del costume lo documenta. Azure Mage's Scarf
//    da +5% de daño mágico con cualquier elemento (multiplica con Wavelength,
//    ver punto 85). Food +20 se excluye; Witch's Candy aparece en Custom Added.
// 5. Interfaz: agrupa Cavi y el changelog original en la columna izquierda,
//    deja configuración en la derecha, mantiene ambos changelogs visibles/
//    expandibles y añade el crédito "Mejorado por Cavi".
// 6. Objetos: añade Incarnation Of Morocc Doll #28022, los anillos Deathlord
//    y Witch's Candy. Calcula los bonos de set y limita Witch's Blessing a
//    +10 STR/INT/DEX al combinarse con Blessing.
// 7. Monstruos MVP: configura isMVP por región y por monstruo en Exor, Malaya
//    e Izlude; incluye Buwaya y Abyssal Kraken.
// 8. Resistencias (Player Resistance): fórmula natural Hercules (sin +3%
//    legacy) y duración base reducida igual que status_get_sc_def. Muestra
//    chance % y duración restante por estado; bResEff solo afecta la chance.
// 9. Instance Difficulty (bajo Environment): Normal / Hard / Inferno.
//    Hard e Inferno solo aplican con Environment = PvM / PvP. Penalizan al
//    jugador (MaxSP, Def/Mdef, Crit, Perfect Dodge, resistencias) y multiplican
//    HP/daño del monstruo; Hard x2 EXP/x3 drop; Inferno x4 EXP/x6 drop.
// 10. URL/Save: slots XRO desde 999 hacia atrás (fuera del rango vanilla) para
//     Aegir/celestial, costumes, Aqua Shield, Witch's Candy, Instance
//     Difficulty, Hypothermia, Bayani y lealtad de pet. Sin migrar saves viejos.
// 11. Aqua Shield bajo Set CRIT to 0% (checkbox a la derecha). Hypothermia
//     bajo Quagmire: Lv1-5 resta 4 AGI y 4 DEX por nivel.
// 12. Encantamientos Bayani (Malaya): selectores al equipar Kalasag(Bayani),
//     Bakonawa Scale Armor(Bayani), Buwaya Sack Cloth(Bayani) y Bangungot
//     Boots(Bayani); nombres como en el post (Water Resistance 4, etc.).
// 13. Fórmulas Hercules (pre-re) alineadas en BetterSim: Asura (cap SP 5910,
//     floor(SP/10), Overthrust, sin size/ATK%/refine, +stars/spheres), Shield
//     Boom/Chain (star crumbs, refine tras elemento ×hits), Sonic Blow
//     400+40·lv%, star crumbs ×|div| en multi-hit negativo, Bull's Eye sin ×5
//     a bosses, Phantasmic Neutral, Envenom sin doble elemento, Soul Destroyer
//     sin restar DEF al flat, Musical/ThrowArrow 125+25·lv%, Magical Bullet
//     +MATK, Spiral sin +10+1.5·refine SRV, Issen sin DEF ni −Meditation,
//     Backstab arco: ratio 200+20·lv (Hercules 06aed58 / Xatiya; b2b7cff 2023
//     pasa a 150+20·lv y NO cuadra con empírico). ATK como melee (watk plano,
//     sin fórmula arco watk²/100 ni ATK de flecha): Burning +5 queda plano;
//     Orc Archer +8 solo varia por over-refine; Steel=Poison en Neutral.
//     RefineATK post-DEF del sim se mantiene. Shield Charge Neutral.
// 14. Pets: añade Menblatt (#2363, egg #9114): Shy Flee+5; Neutral Flee+10;
//     Cordial AGI+1 Flee+15 PD+1; Loyal AGI+4 Flee+20 PD+2. Awkward no da
//     bono. Kyrie no se simula. Selector Loyalty bajo Pets (default Loyal);
//     getpetinfo usa ese valor. Devi Bag solo con pet elegible Loyal. Sin
//     pet, sin bonos.
// 15. ATK mostrado (A_ATK2 / A_RealATK): el sim con SRV<50 resta LUK/5 al
//     ATK de la izquierda; el cliente Xatiya lo incluye (como Hercules batk).
//     BetterSim lo corrige (+floor(LUK/5)) para cuadrar con el juego (p.ej.
//     328+25 vs 327+25; sin arma 32 vs 31).
// 16. Soul Linker: skills de combo Estin + Esma y Estun + Esma. Simulan el
//     ciclo intercalado (cast+delay de cada una); el daño y el DPS suman
//     ambas. Lv de Estin/Estun en el selector de skill; Lv de Esma en
//     SkillSubNum (AASkill).
// 17. Additional Effects: junto a "% Casting time reduction" (tok[73], var+fix)
//     añade "% Variable casting reduction" (solo VCT vía tok[88]).
//     +% Resistance elemental manual usa tok[51] (bSubEle, p.ej. Giant Hornet),
//     no tok[52] (resistencia vs elemento del monstruo).
//     Katar (Assassin Cross) Basic Attack: el JS minificado reusa la variable
//     del bonus de Katar Mastery y muestra NaN (dmg+undefined); BetterSim lo
//     recalcula (1%+2%·Lv Katar Mastery).
// 18. Soul Linker fórmulas Hercules: Estin = (100+10·lv)% en Small / 1% resto;
//     Estun = (100+5·lv)% en Small/Medium / 1% Large (el sim olvidaba el +100%
//     base y no miraba tamaño en Estun). Esma ya era 40%+BaseLV%. Los combos
//     Estin+Esma / Estun+Esma heredan estas correcciones.
// 19. Aqua Shield: la etiqueta del checkbox queda solo "Aqua Shield"
//     (sin el texto de la reducción del 10%).
// 20. Licencia CC BY-NC-SA 4.0: uso, copia y modificación libres en
//     contextos no comerciales. Hay que conservar el crédito de Cavi y el
//     de ROratorio, Doddler, Gandi, Triper, Kurimet y XatiyaRO.
// 21. Menblatt: lealtad Awkward ya no aplica Flee+5 (solo desde Shy).
// 22. Sonic Blow (y Soul Linked) con el orden pre-re de Hercules: ATK% sobre
//     la suma arma (con size) + batk + overrefine; ratio, EDP, Soul Link y
//     Sonic Acceleration antes de DEF; refine; +5% del Wavelength Visor antes
//     de Katar Mastery y Advanced Katar Mastery; suelo elemental sumado al
//     ratio de elemento; cartas en base 1000. Sin redondeo a múltiplo de 8
//     ni daño EDP aparte. Cuadra 4864 exacto in-game (Valorous Carnage Katar
//     vs Ant Egg). Si la build usa algo no replicado, vuelve al ajuste viejo.
// 23. Saves locales: "Delete selected save" borra el slot de verdad (antes
//     guardaba 0 y al cargarlo el formulario quedaba vacío con TypeError).
//     Al arrancar se limpian los slots que ya tenían ese 0.
// 24. Sonic Blow (corrige el 22): el +5% del Wavelength Visor va dentro del
//     cardfix (tras Advanced Katar Mastery y elemento), no antes de Katar
//     Mastery. Min/Average/Maximum Damage muestran el daño real del servidor,
//     sin truncar a múltiplo de hits (así viene en los replays). Nueva fila
//     "Maximum Damage (screen)": lo que enseña el cliente, floor(máx/8)×8,
//     p. ej. "4864 (608 × 8)". Ant Egg: real 4866 / pantalla 4864 con visor,
//     4635 / 4632 sin visor. Cuadra los 24 golpes de Rojito del replay.
// 25. Celestial (Irythea's Might / Wisdom / Sight): el 10% de penetración
//     elemental no se calcula. En Xatiya solo aplica en PvP. Se quedan el
//     STR/INT/daño a distancia, VIT, HP y el ignorar 10% de DEF.
// 26. Ignorar % de DEF, en pre-re, también recorta la DEF de VIT con la misma
//     cuenta entera (def2 -= def2 * % / 100). Deniro con Irythea's Might:
//     VIT 30 → 27 y el máximo de Sonic pasa de 4016 a 4020.
// 27. Raw ATK, encima del ATK y dentro de sus celdas (sin fila nueva): el
//     mismo panel sin el %ATK (bAtkRate). En el cliente pre-re ese número
//     es SP_ATK1. Con Irythea's Might cuadra 453+25; el ATK del sim sigue
//     siendo 475+25. Va en su propia columna, así que no estira SP Regen
//     ni Critical Shield.
// 28. Enlarge Weight Limit R (0–10, +200 de peso por nivel) queda debajo de
//     Critical Wounds. Nivel, stats y el panel de combate son tres columnas
//     independientes, alineadas arriba: una puede ser más alta sin abrir
//     huecos en las otras. El peso muestra el % y el tooltip es actual/máximo.
//     Weight to 50% es lo que aún cabe antes de la mitad. Cast Time y Cast
//     Delay van en la columna de Perfect Dodge.
// 29. Orden de monstruos como rocalc (agosto 2025): By size, By DEF, By MDEF
//     y By Type, en el mismo orden del desplegable. El valor guardado de los
//     ordenados que ya existían no cambia.
// 30. Sigrun's Wings #29544 (headgear medio, 1 slot, DEF 1). Espadachín,
//     mercader, ladrón y taekwon (sin Soul Linker): STR +1. Mago, acólito,
//     Soul Linker y ninja: INT +1. Arquero y gunslinger: daño físico a
//     distancia +1%. Novice y Super Novice: HP +60 y SP +30.
// 31. Costume de cabeza superior (slot 978): retirado en el punto 87.
// 32. Darkness Soul Strike: deja de ser scroll 5xxx (rompía ClickActiveSkill
//     y se iba al final). Skill custom 947 (&lt;2000), debajo del Soul Strike
//     de job (47). Usa la fórmula de SS con elemento Shadow (Ele_Dark);
//     el arma/ataque queda en Shadow durante el calc.
// 33. Cavi Changelog de pantalla agrupado en monstruos, equipo, encantamientos,
//     skills, estados y pantalla. Sin una línea por skill o por debuff.
// 34. El changelog de pantalla no incluye la licencia ni la penetración celestial.
// 35. Versión 0.2.0. Tampermonkey actualiza el script solo desde el raw de
//     main de este repositorio.
// 36. Secciones al abrir un enlace: el sim llama a URLIN antes de que existan
//     las piezas de BetterSim. Si la cabeza (p. ej. Sigrun's Wings #29544) no
//     está en el desplegable, el valor queda vacío, restrictEquipslot revienta
//     dentro de LoadDataFromArray y refreshFields no llega a poner el clic.
//     Solo Music and Dance se engancha, porque Buf3SW corre antes de ese fallo.
//     Al restaurar el enlace se vuelve a llamar a refreshFields.
// 37. Auto Berserk en Shield Boomerang, Shield Boomerang linkeado y Shield
//     Chain. El +32% ya está dentro de n_A_ATK_wo_atkRateBonus cuando la
//     pasiva está activa (444 → 586 en la build de Nekita). Volver a
//     multiplicar en la base del escudo lo aplicaba otra vez: linkeado
//     contra Demon Pungus salía 9144 en vez de ~7300. La base del escudo
//     usa ese ATK tal cual.
// 38. Picky leal: bonus bStr,1 entra en el batk del escudo; bonus bAtk,5 no.
//     En Hercules pre-re Shield Boomerang hace wd.damage = sstatus->batk
//     (más el peso del escudo). bAtk se suma al ATK del arma (rhw.atk), no
//     al batk. El sim mete ese +5 en n_A_ATK y el escudo lo arrastraba.
//     El golpe de arma sigue llevando los 5.
// 39. Peso del escudo en el enlace (slot 977). El sim vanilla no guarda
//     SkillSubNum para Shield Boomerang. Al abrir el enlace se escribe en
//     el campo y se recalcula. Shield Boomerang, el linkeado y Shield Chain.
// 40. Cardfix de ataque a escala 1000, como battle_calc_cardfix pre-re.
//     ApplyModifiers hacía floor(daño*(100+p)/100) en cada bono. El servidor
//     acumula cardfix = cardfix*(100+p)/100 y aplica un solo
//     daño = daño*cardfix/1000. Raza, elemento, tamaño, boss, long, crítico,
//     subraza y class. EDP y los bonos de montura siguen fuera de ese
//     producto. Si el enlace no trae peso de escudo, se usa el del ítem.
// 41. Tope del vit def de monstruo. El sim hacía VIT+(VIT/20)^2-1 (55→58).
//     En el server el azar llega hasta (VIT/20)^2 incluido (55→59). Ese
//     punto extra, pasado por el cardfix 2139, no baja el escudazo de 7299
//     a 7298: 3374*2139/1000 trunca a 7216 y con el +80 del refine sale 7296.
// 42. Comida del replay. El enlace guarda el bono visible de STR, AGI, VIT,
//     INT, DEX y LUK (slots 976–971, con 970 a 1). Tras calcular, si el
//     simulador se queda entre 1 y 10 puntos por debajo en un stat y esa
//     comida está a 0, se elige ese +N. El endow no va aquí: lo escribe el
//     analizador en el elemento del arma. Si el id de un monstruo de Exor
//     no tiene ese nombre, se selecciona el que sí lo tiene.
// 43. Retirado en el punto 112: Enchant Deadly Poison sumaba el +20% de ASPD
//     de la Berserk Potion.
// 44. Katar: el ASPD mostrado es el del cliente. floor(valor + 0,1), así
//     179,9 a 180,8 se ve como 180. El retraso entre golpes usa ese entero.
// 45. Exor F2 Mago: VIT 10. El 150 inflaba la DEF de VIT y no es el stat
//     del monstruo.
// 46. Comida de Battle Grounds: Military Abrasive (CRIT +30), Military
//     Coating (PD +20) y Military Ration A (MAX HP +5%). Rune Strawberry
//     Cake deja el 5% y pasa a ATK +5 y MATK +5 planos. Ese plano no se
//     suma al Tasty Pink/White ni a Box of Resentment/Drowsiness: queda
//     el más alto de ese grupo. Rainbow Cake sigue sumándose aparte.
// 47. Esos tres consumibles van en Custom Added, encima de Witch's Candy.
// 48. Custom Added no añade filas. Va en la celda izquierda de debajo de
//     Lucky Rice Cake, encima del desplegable que ya estaba ahí.
// 49. Custom Added pasa a la columna derecha (EN741), sin filas nuevas.
// 50. Custom Added sustituye a Stat+20 Food: el título y una casilla por
//     fila, en las mismas celdas.
// 51. El enlace de la URL no se aplica hasta que los slots de BetterSim
//     están creados. Si el sim carga el equipo antes, las piezas nuevas
//     se quedan fuera.
// 52. El hash no se quita de la barra. Se guarda una copia y se aplaza
//     la llamada a URLIN de rocalc hasta que los slots existen. Si URLIN
//     ya corrió, se vuelve a aplicar esa misma URL.
// 53. Esa aplicación ocurre en cuanto rocalc termina, no un temporizador
//     después. Si el jugador cambia Lex en ese hueco, el cálculo de la
//     página y el del script se pisan: se pierde la soft DEF y el daño
//     de pantalla no se refresca.
// 54. La primera pintada espera a que las celdas del sim existan, BetterSim
//     las sobrescriba y el equipo de la URL esté puesto. Hasta entonces la
//     página no se muestra. El hash sigue en la barra.
// 55. Los controles de Debuffs on Enemy llaman al calc del sim, que no pasa
//     por la fórmula nueva: Lex deja la soft DEF sin recorte y el daño de
//     pantalla viejo. Cualquier cambio ahí vuelve a lanzar el calc de
//     BetterSim.
// 56. La traza de carga se iba en el cálculo del personaje vacío (el StCalc
//     de arranque y tres calc más) y en esperar al resto de scripts. Con
//     enlace solo se calcula la build, y rocalc entra en cuanto el
//     formulario está en el DOM. La página sigue oculta hasta esa pintada.
// 57. El changelog y el crédito se montan en cuanto existen sus nodos, antes
//     de la primera pintada. No esperan al DOM completo, al hash ni al resto
//     de la calculadora.
// 58. La lealtad del pet vuelve a verse: fila propia bajo Pets, no dentro
//     de la celda del desplegable.
// 59. Pets queda como en 0.2.0: el desplegable y, debajo, Loyalty dentro
//     de la misma celda.
// 60. Versión 0.3.0. Desde 0.2.0: fórmulas, enlace de la URL, Lex, créditos
//     en la primera pintada y la lealtad del pet.
// 61. El enlace se aplaza sin descargar rocalc. Al declararse, URLIN queda
//     guardada y la llamada de arranque no carga la build.
// 62. Additional Effects → Temporary Card/Item active Effects: Pet Skill
//     Bonus (petskillbonus Hercules pre-re) en los cuatro desplegables
//     nativos (A8_Skill8–11 / n_TempEffects). ChonChon AGI+4, Steel
//     ChonChon AGI/VIT+4, Picky STR+3, Rocker All Stats+1, Lunatic LUK+3,
//     Deviruchi STR/AGI/DEX+6, Savage Babe VIT+4. Sin PecoPeco (movement)
//     ni Smokie (Perfect Hide). Solo aparece la opción del pet seleccionado
//     en Pets; se guarda con Buf8 como el resto de temporary effects.
// 63. Al cambiar de pet, CalcAutobonuses ya no llama a Buf8SW completo (eso
//     reconstruía Pets y Loyalty). Solo se refrescan A8_Skill8–11.
// 64. HIT y FLEE del enemigo (B_21/B_22) ya no se pintan en rojo ni azul,
//     esté o no definido el valor en el monstruo. El sim compara n_B (con
//     +20/+75) contra n_B2 (valor crudo) y marcaba como "subido" algo que no
//     es un debuff ni un buff.
// 65. Versión 0.3.6. Load de una build guardada ya no deja todo a 1 cuando el
//     filtro de región de enemigos excluye el monstruo 144 (ResetState/Bskill).
// 66. Versión 0.4.1. Monstruos: añade Brasilis (Dungeon y Field) y Dewata
//     (Field, Cave y Volcano), con los MVP Boitata y Leak. Son 13 monstruos
//     nuevos y 5 que el sim ya tenía.
// 67. Sharp Shooting (272, "Focused Arrow Strike" en el servidor): el crítico
//     partía del ATK normal (tirada del arma y flecha-1). En Hercules pre-re
//     (battle_calc_base_damage2, flag&1) el crítico usa el ATK máximo del arma
//     y la flecha entera; solo varía el over-refine. Replay snip1.rrf: los tres
//     críticos hacen 1798 y el sim daba 1685~1793.
// 68. Arcos: base de daño como battle_calc_base_damage2. Impositio va dentro
//     del ATK del arma (que se multiplica por sí mismo pasado 100), el crítico
//     también usa ese máximo, y True Sight se aplica tras redondear el ratio.
//     Replays snip8, snip9 y snip10.rrf: críticos 3142, 2246 y 2218 (el sim
//     daba 2967, 2219 y 2192) y los 71 golpes normales caen en valores posibles.
// 69. Versión 0.5.0. El título del Cavi Changelog muestra la versión del script. Con @grant
//     none se repite en VERSION_DEL_SCRIPT, que tiene que ser igual que
//     @version (lo comprueban el CI y tests/version-changelog.spec.mjs).
// 70. Asura Strike: la base sale de battle_calc_base_damage2. Entran el ATK%
//     (sobre batk + arma + over-refine), el over-refine como tirada y
//     Impositio en el arma, con el mínimo por DEX. Se suma Demon Bane y se
//     quitan las esferas y el segundo Provoke. Corrige el punto 13. El sim daba
//     un único valor, entre un 9% y un 17% corto. Replays asuraNavidad.rrf y
//     "Satan compe MVP 2025-2-23.rrf": 49 de 50 golpes caen en el mín/máx; el
//     otro es la mitad exacta de uno posible (Assumptio puesto fuera de vista).
// 71. Asura Strike suma Iron Hand (+3 por nivel) sin arma o con knuckle.
//     Hercules lo mete en battle_calc_masteryfix antes de salir para Asura.
//     Replay asura1.rrf, sin arma: 26782 y el sim daba 26752.
// 72. Monstruos: los cuatro Slave Incarnation (Angel, Golem, Human y Spirit) en
//     Dimensional Crack, con los datos de @mi 1922 a 1925. Son los que invoca
//     Satan Morroc: 1.200.000 HP y ATK 16000. Los Incarnation of Morroc que ya
//     traía el sim (491 a 494) son los normales y siguen en la región.
// 73. Quve (325 en el sim, 1508 en el servidor) con los datos de @mi: nivel
//     40, HP 4559, Small y el resto de stats. El sim traía los antiguos (nivel
//     24, Medium) y Estin, que solo pega completo en Small, daba 1.
// 74. Parche 121 del cliente (Christmas 2026 Headgear Box): Azure Oath, Cat Ear
//     Receivers y su set con los Wavelength Visors, Horns of Aries, Surveyor's
//     Binoculars, Appraiser's Shades, Little Fox Guardian y cinco costumes
//     estéticos. Los efectos salen del texto del ítem y no están medidos en el
//     servidor. Supuestos: los % de daño de estos ítems y de los visores se
//     suman entre sí y van al final; los tramos se redondean hacia abajo; el
//     Crit de Azure Oath es 1 + LUK/3 + equipo; la resistencia de Cat Ear
//     Receivers es solo la del equipo, incluida la de su set.
// 75. Versión 0.5.1. Monstruos: región Thanatos Tower (navidad) con los 22
//     monstruos del evento de Navidad, con los datos de @mi. Región Navidad con Santa Poring,
//     Christmas Jakk, Goblin, Cookie y Orc, Violent Myst Case, Enhanced Anubis y
//     Antonio, y Merry Christmas (los Crystal). "Christmas Gobin" pasa a Christmas Goblin, con LUK y EXP nuevos.
// 76. Versión 0.6.0. Los golpes para matar (mínimo, media y máximo), la
//     duración del combate, el DPS y la EXP por golpe salen del daño final. El
//     sim los escribe dentro de BattleCalc999, antes de que BetterSim corrija
//     el daño: Sonic Blow enseñaba 3 golpes de máximo con 208752 de mínimo
//     contra 410000 de HP.
// 77. Con "Delay (Forced Motion)" aparecen, debajo de Damage Per Second,
//     "Delay (refresh)" y "Damage Per Second (refresh)": el refresh anula esa
//     animación y quedan los demás límites (motion de ASPD, input limit y cast
//     con su delay).
// 78. Los monstruos de Halloween se llaman como los de Niflheim con
//     "(halloween)" detrás: "Halloween Queve" pasa a "Quve (halloween)" y
//     "Halloween Lord of Death" a "Lord of the Dead (halloween)". Los ids no
//     cambian. Disguise (halloween) lleva 45258 HP, como en los replays. El
//     Quve del punto 73 es el normal; los golpes de los replays son al de
//     Halloween (27354 HP, INT 241).
// 79. Accesorio Maya's Heirloom Pendant #55635: DEX +2. Solo contra los
//     monstruos de la región Malaya suma 5% de daño físico y mágico, 5% menos
//     de daño recibido y 5% más de experiencia. El daño multiplica aparte,
//     como addrace2 en battle_calc_cardfix.
// 80. Fighting Chant (Kihop, TK_POWER) sube el daño 2% por nivel y por miembro
//     de la party en el mapa, una sola vez. El sim lo metía en el ATK del
//     jugador y del arma y otra vez en ATKbai02, sobre el daño ya sin DEF.
//     Replay kihop1.rrf, nivel 5 y dos miembros: 129 y 143, y el sim daba 135
//     y 152.
// 81. Los bolts de Hindsight (540, 541 y 542) reciben los bonos por skill y
//     por elemento del bolt normal: Imp Card, Twinkling Star, Harpy Card...
//     Buwaya's Egg y Buwaya's Slave con los datos de @mi: MDEF 90 el Egg; AGI
//     140 y ATK 15000~16183 el Slave; flee y hit con el +20 y +75 del sim.
// 82. Keris #13067: dos encantamientos debajo de las cartas, en la mano
//     derecha y en la izquierda. STR, DEX, INT, AGI, VIT y LUK +1/2/3, MATK y
//     ATK +1/2/3%, DEF +3, MDEF +2/4, MaxHP +100 a +500, MaxSP +50/100/150,
//     CRIT +5/7 y Flee +6/12. Cada mano suma solo los suyos. Con la Keris solo
//     queda el primer slot de carta: los otros tres se ocultan y se vacían.
// 83 (provisional). El enlace carga aunque el simulador tarde en bajar. BetterSim se rendía a
//     los 10 s desde document-start y sin él no existen sus monstruos (Comodo):
//     el enlace se quedaba en Abysmal Knight. Ahora los 100 reintentos empiezan
//     a contar cuando la página ha terminado de cargar.
// 84 (provisional). Aion Staff: el MATK por Mystical Amplification (24 por nivel) va con el
//     nivel aprendido, que se supone 10, y no con el bufo activo. Sin el bufo
//     faltaban 240 de MATK. Replay comodo2.rrf: 419 golpes entre 3221 y 4538 y
//     el sim daba 2197~3517.
// 85 (provisional). Azure Mage's Scarf no se suma al Wavelength Visor. Van
//     como cardfix pre-re, en milésimas y truncando: 1000 → 1050 → 1102.
// 86 (provisional). MATK + 1 en las skills mágicas: en Hercules pre-re
//     battle_calc_magic_attack parte de damage = 1 y le suma la tirada, que no
//     llega al máximo (min + rnd % (max - min)). Se trunca tras el ratio y tras
//     el bono de la skill, como el servidor. Con 85 y 86, los 3242 golpes
//     de Storm Gust de comodo2, 4, 6, 8 y 9.rrf son valores que salen de la
//     fórmula. Sin contrastar con otras skills mágicas.
// 87. Fuera el desplegable Upper Costume y sus trece costumes: ninguno tiene
//     efecto. El slot 978 de la URL queda reservado, vale 0 y no se reutiliza;
//     un enlace antiguo que lo lleve carga igual y lo ignora.
// 88. Versión 0.6.1. Arcos: el ATK% del equipo multiplica también la flecha y
//     el over-refine. En Hercules pre-re va al final, sobre toda la base
//     (ATK_ADDRATE(atk_rate) tras battle_calc_base_damage2), y el sim dejaba
//     fuera la flecha.
// 89. Arcos: el bono de daño crítico va justo después del ATK%, antes del ratio,
//     como en Hercules. El sim lo metía en el cardfix y multiplicaba también el
//     refine y Beast Bane. Replay Dewata.rrf, Sharp Shooting con +21% de ATK y
//     +10% de crítico: los 193 golpes son valores posibles. Los críticos a
//     Comodo van de 11051 a 11232 y el sim daba 10956~11115. Con otras armas el
//     crítico sigue como estaba, sin contrastar.
// 90. "Buwaya's Slave" pasa a llamarse "Buwaya's Slave (dragoncito)". El id no
//     cambia, así que los enlaces siguen valiendo.
// 91. Double Strafe y Beast Strafing: el refine y Beast Bane entran una sola
//     vez, no en cada flecha. En Hercules pre-re el ×2 (damage_div_fix) va tras
//     la DEF y antes de los dos, y el elemento y las cartas después, así que el
//     total puede ser impar. Replay cornus1.rrf: 29695 y 30406 de Beast
//     Strafing contra Cornus, y el Double Strafe de 6541 a 6801, que el sim
//     daba entre 6780 y 7652.
// 92. Versión 0.7.0. Botón "Auto adjust stats", en su sección (punto 96):
//     reparte los puntos del nivel actual para el mayor DPS con la skill, el
//     equipo y el monstruo elegidos, sin cambiar el nivel. Mide cada
//     stat valor a valor con el propio calc(), así que ve los escalones de
//     cada 3, 5 o 10 puntos, HIT, crítico, ASPD, cast y bonos por stat; con
//     esas curvas calcula los mejores repartos y comprueba los primeros.
//     AGI y DEX se suman en el ASPD sin redondear, que con katar solo baja el
//     tiempo en cada punto entero.
//     Con delay "Special" compara el daño medio. Adoptado: 80
//     por stat como mucho. Los puntos que no dan daño vuelven a los stats que
//     se bajaron; si sobra alguno, queda sin gastar. Un candado junto a cada
//     stat lo fija: el reparto no lo toca y cambiarlo a mano no mueve el nivel,
//     aunque "Auto adjust Base Level" esté marcado. No se guarda en la build.
// 93. Casilla del Greater Agimat of Ancient Spirit (12775) en el panel de
//     comidas: +10 % de daño físico contra Demon (SC_PHI_DEMON en Hercules,
//     que suma como un bAddRace). Se guarda en el slot 962. Replay
//     beelzeArrow.rrf: con él puesto, los Arrow Vulcan contra Beelzebub van
//     de 58037 a 81176, un 10 % sobre lo que daba el sim.
// 94. En Custom Added, el Greater Agimat va encima de Witch's Candy: el Agimat
//     ocupa EN749 y Witch's Candy pasa a EN750. Ambos siguen en la columna
//     derecha, una casilla por fila.
// 95. Good Luck en Buwaya Sack Cloth(Bayani): solo sumaba LUK. Es el mismo
//     encantamiento que en Aegir (55503-55506) y también da ATK y HIT +1 cada
//     3 de LUK total, MATK +1 por punto y Flee +1 cada 5, una sola vez aunque
//     haya varios (xatiyaro.net/db/item/55503).
// 96. Sección "Auto adjust stats" bajo "Manual Edits on Enemy": se elige qué
//     maximizar (DPS, daño, ASPD, HIT, HP... o en qué stat gastar lo que
//     sobre) y mínimos de daño, DPS, ASPD, HIT, Flee, HP, SP... (el cast, como
//     máximo). Lleva el botón y los candados. Primero se cumplen los mínimos y con el
//     resto se maximiza; si no caben, deja el reparto más cercano (la menor
//     suma de lo que falta, en proporción a lo pedido) y dice cuáles fallan.
//     Los valores son los que enseña la página. Avisa si baja el Hit Ratio: el
//     daño por golpe no cuenta los fallos. No se guarda en la build. Ejemplo:
//     Minimum Damage 300k, ASPD 184 y lo demás a INT.
// 97. En esa sección, lista de piezas para probar: tipo, ítem, refine, cartas y
//     encantamientos, tantas como se quiera. El botón busca a la vez equipo y
//     stats: afina los stats con lo puesto, mide cada combinación con un ajuste
//     corto y afina del todo las mejores. Hasta 48 combinaciones las mira
//     todas; con más, avanza cambiando una o dos piezas y no garantiza la
//     mejor. En los accesorios, cada pieza de la lista cuenta como una y vale
//     para los dos lados. Descarta las que no se pueden llevar juntas o quitan
//     la skill; en un empate se queda lo puesto. Lo que se quita pasa a la
//     lista y "Undo" devuelve equipo y stats. La lista se guarda en el
//     navegador (localStorage), no en la build.
// 98. Al guardar una build venida de un replay, los bonos de stats son los de
//     ahora y no los del replay: al cambiar un equipo con LUK o STR y recargar,
//     la diferencia se tomaba por una comida y subía el daño.
// 99. Skill "Double Strafe + Beast Strafing" (976): un golpe de cada una y el
//     DPS del ciclo, para poder optimizarlas juntas. En Hercules Double Strafe
//     abre 2 s para Beast Strafing y ninguna tiene delay propio, así que cada
//     una espera una animación. Replay cornus1.rrf: 0,756 y 0,753 s entre
//     golpes, y el sim da 0,751. Lex Aeterna solo dobla Double Strafe, que va
//     primero. Beast Strafing solo se lanza a Brute e Insect: contra el resto
//     cuenta Double Strafe sola.
// 100. Pet Skill Bonus promediado: segunda opción de cada mascota en Temporary
//     Card/Item active Effects (id 900000 + mascota). Calcula la build con el
//     bono y sin él y mezcla según el ciclo de petskillbonus en Hercules
//     pre-re: Deviruchi y Steel ChonChon, 20 s sí y 40 no; las demás, 10 y 50.
//     Con el Deviruchi, cuatro replays (beast2, beast3 y dos de halloween) dan
//     ese mismo ciclo. Mínimo: el de sin bono; máximo: el de con bono; media:
//     por los golpes que se dan en cada parte. El DPS es la media en el tiempo,
//     con el ASPD de cada parte. Stats, ASPD, HIT y daño recibido quedan sin el
//     bono. Además, cambiar de equipo ya no quita los efectos temporales que
//     siguen existiendo.
// 101. Double Strafe y Beast Strafing juntan las dos flechas antes de la
//     defensa: la DEF se aplica al total, con un solo redondeo, y la VIT se
//     resta una vez, no en cada flecha. Hercules pre-re dobla después
//     (damage_div_fix tras calc_defense), pero el servidor no. Replays
//     renacerHunter2 a 6, 8 y 9: 74 casos y 793 golpes de Double Strafe; el sim
//     acertaba 27 casos y así, los 74. Contra Ant Egg y Gargoyle, sin azar en
//     la VIT, los 34 golpes son valores posibles. En Beast Strafing solo lo
//     distingue un caso de beast2.rrf.
// 102. El Cavi Changelog abierto es el de la versión actual; los de la
//     0.7.0 y la 0.6.0 quedan plegados debajo.
// 103. Beast Bane con el espíritu de Hunter suma la STR base, no la total
//     (sd->status.str en Hercules). Replays cornus1, beast2 y beast3: de los 12
//     casos de ataque básico y Charge Arrow, el sim acertaba 3 y así, los 12;
//     con el punto 101 encajan también los 24 de Double Strafe y los 25 de
//     Beast Strafing.
// 104. Las comidas de Splendide y Manuk (daño, daño mágico y daño recibido)
//     solo cuentan con sus monstruos. Las listas del sim traen ids que allí no
//     existen y que BetterSim da a Buwaya, Bakonawa, Halloween y otros. El
//     +10 % sale en beast2.rrf, con y sin la mermelada de Pinguicula.
// 105. "Equipment to try" admite también la pet (tipo "Pet"). Se prueba con la
//     Loyalty elegida, y si hay un Pet Skill Bonus puesto (entero o
//     promediado), la pet nueva entra con el suyo del mismo modo.
// 106. La DEX de Witch's Candy no cuenta para Improve Concentration, igual que
//     la de Blessing. Replay cornus4.rrf: con el caramelo, la DEX del servidor
//     es la misma que con Blessing y el sim daba 1 más, que al cruzar una
//     decena son 28 de ATK. De los 83 casos con el caramelo que no son ataque
//     básico acertaba 75 y así, los 83; el crítico de 2336 sale exacto.
// 107. Double Strafe y Beast Strafing doblan justo después del ratio, antes de
//     True Sight y del bono de daño de la skill (afina el punto 101). Replays
//     cornus3 y cornus4, contra Luciola Vespa y con el Earth Bow: valores
//     posibles en 116 de 119 y 98 de 100 golpes, donde antes eran 64 y 64. Los
//     cinco que faltan son de otro arco o con el monstruo en Stone.
// 108. Stone y Frozen dejan la DEF en la mitad hacia abajo (29 pasa a 14, no a
//     15) y no tocan la defensa por VIT, como status_calc_def y
//     status_calc_def2 en Hercules pre-re. En los mismos replays, los 12 golpes
//     contra Luciola en Stone son valores posibles; antes, uno. De Frozen no
//     hay replay: es la misma línea de Hercules.
// 109. El tipo de "Equipment to try" arranca vacío ("(No Equipment)") y no
//     muestra la pieza puesta hasta que se elige uno.
// 110. Si la conexión corta un archivo del sim, la calculadora se quedaba vacía
//     y sin regiones. Se recarga hasta tres veces y, si sigue igual, se avisa.
// 111. "Auto adjust stats" se quedaba corto con Estun + Esma, Estin + Esma y
//     las skills con cast y bono de mascota promediado: tomaba toda la espera
//     por animación, como si dependiera solo del ASPD, y no veía el cast que
//     quita la DEX.
// 112. Versión 0.7.1. Enchant Deadly Poison ya no cuenta como Berserk Potion
//     (quita el punto 43): no da ASPD. La poción solo suma si se elige en su
//     desplegable. El ASPD de katar del punto 44 sigue igual.
// 113. Panel "Potions": consumibles y Potion Pitcher / Slim Potion Pitcher que
//     recibe el personaje, y los HP y SP por segundo gastándolos sin parar. Cura
//     como pc_itemheal, AM_POTIONPITCHER y CR_SLIMPITCHER de Hercules pre-re.
//     Los 0,3 s entre usos salen de los replays (Hercules permite 0,1 s) y se
//     pueden cambiar. Debajo, el daño recibido, el neto y cuántos enemigos
//     iguales se aguantan, con la pérdida de DEF y FLEE por atacante.
// 114. El sim activa PvP para el monstruo 586, que aquí es Bangungot, y no para
//     el Custom Player (550). Ahora el PvP lo activa el Custom Player y
//     Bangungot cuenta como monstruo.
// 115. El Custom Player admite su propia build (casilla bajo el enemigo): se
//     carga un momento en el motor del sim, se lee y se copian sus tablas, y se
//     repone la página del usuario. Se puede copiar la propia, cargar una
//     guardada o pegar su URL. De ahí salen sus HP, DEF, FLEE, HIT, ATK y
//     las resistencias que bajan el daño. Se guarda en la build (959-961).
// 116. Milisegundos entre ataques de cada monstruo: el mayor entre AttackDelay y
//     AttackMotion de mob_db, que es lo que se mide en los replays (Satan Morroc,
//     76 y 540: pega cada 542). Los que no están en Hercules salen de los
//     replays o cuentan 1 s, y el panel lo dice.
// 117. Al reabrir la sección de comidas se acumulaban casillas ocultas con el
//     mismo nombre.
// 118. Versión 0.8.0.
// 119. "Enemies attacking you": al daño recibido se le suman otros enemigos,
//     cada uno con cuántos son y sus segundos por golpe. Con un MVP o jefe hay
//     botones con sus esclavos (mob_skill_db de Hercules). La DEF y el FLEE
//     bajan por el total. Van en las posiciones 1100-1199 de la build, cuatro
//     por enemigo, y solo si hay alguno; 1000-1099 quedan libres.
// 120. El daño recibido cuenta las skills de los monstruos: cuántas veces lanzan
//     cada una según la vida que les queda. Los usos salen de simular
//     mob_use_skill con mob_skill_db (contrastado: Hell Fly, Wind Attack cada
//     8,1 s y 8,3 en replays); los monstruos propios de XatiyaRO, de 302
//     replays; y de los que no hay datos, la mediana de ocho parecidos. Con poca
//     vida pegan más por Power Up (ATK x3) y Two-Hand Quicken; Agility Up solo
//     les sube el FLEE y la velocidad al andar. La magia no se esquiva.
//     Las tablas las escribe tools/skills-monstruos/generar.py (fuera de este
//     repositorio): no editarlas a mano.
// 121. Azure Oath (corrige el 74), medido con once Sonic Blow de Azure Oath.rrf:
//     la LUK que cuenta es la de base, job y equipo, sin comida, Gloria ni
//     Fortune's Kiss, y el bono entra tras el ratio y antes de la DEF, no al
//     final con el cardfix. A +9: 6% (3778 pasa a 4004 y, con Gloria, a 4071);
//     el sim daba 4042 y 4264. En ataques básicos y otras skills se supone el
//     mismo sitio.
// Agentes IA: documentad aquí cualquier cambio futuro que no esté explicado
// en los puntos anteriores.

(() => {
  "use strict";

  // Cambiar junto con @version.
  const VERSION_DEL_SCRIPT = "0.8.0";

  // El sim aplica el hash en URLIN, antes de que existan los slots nuevos.
  // La barra no se toca: se guarda una copia y se aplaza esa llamada.
  let enlaceRetenido = "";

  function mostrarCalculadora() {
    const raiz = document.documentElement;
    if (!raiz) {
      return;
    }
    addCaviChangelogAndCredit();
    raiz.style.visibility = "";
    if (window.performance && !mostrarCalculadora.marca) {
      mostrarCalculadora.marca = true;
      performance.mark("xro-visible");
    }
  }

  function ocultarHastaLaPrimeraPintada() {
    const raiz = document.documentElement;
    if (!raiz || document.readyState !== "loading" || raiz.dataset.xroEspera) {
      return;
    }
    raiz.dataset.xroEspera = "1";
    raiz.style.visibility = "hidden";
    window.setTimeout(mostrarCalculadora, 8000);
  }

  function recordarEnlace() {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      enlaceRetenido = hash;
    }
  }

  function enlaceCodificado() {
    recordarEnlace();
    const hash = enlaceRetenido || window.location.hash || "";
    return hash.startsWith("#") ? hash.slice(1) : hash;
  }

  function aplazarLlamadaDeUrlIn() {
    if (typeof window.URLIN === "function") {
      window.XRO_urlInOriginal = window.URLIN;
      return;
    }
    let real = null;
    const hueca = function () {
      window.setTimeout(() => {
        if (typeof addMonsters === "function") {
          addMonsters();
        }
      }, 0);
    };
    Object.defineProperty(window, "URLIN", {
      configurable: true,
      enumerable: true,
      get() {
        if (aplazarLlamadaDeUrlIn.espera || typeof real !== "function") {
          return hueca;
        }
        return real;
      },
      set(fn) {
        if (typeof fn === "function") {
          real = fn;
          window.XRO_urlInOriginal = fn;
        }
      },
    });
    aplazarLlamadaDeUrlIn.espera = true;
  }

  function soltarUrlIn() {
    const fn = window.XRO_urlInOriginal;
    if (!aplazarLlamadaDeUrlIn.espera || typeof fn !== "function") {
      return typeof fn === "function" ? fn : window.URLIN;
    }
    aplazarLlamadaDeUrlIn.espera = false;
    delete window.URLIN;
    window.URLIN = fn;
    return fn;
  }

  ocultarHastaLaPrimeraPintada();
  vigilarCreditos();
  if (window.performance) {
    performance.mark("xro-oculta");
  }
  recordarEnlace();
  aplazarLlamadaDeUrlIn();

  // Slots XRO en SaveDataToArray / URL: 999 → atrás (evita choques si el sim
  // vanilla crece). Un índice = un dato. No se migran saves antiguos.
  const SAVE_SLOT = {
    aegirHead: 999,
    aegirArmor: 998,
    aegirCelestial: 997,
    aegirManteau: 996,
    aegirShoes: 995,
    aegirRingLeft: 994,
    aegirRingRight: 993,
    costumeMiddle: 992,
    costumeLower: 991,
    costumeGarment: 990,
    aquaShield: 989,
    witchsCandy: 988,
    instanceDifficulty: 987,
    hypothermia: 986,
    bayaniShield: 985,
    bayaniArmor: 984,
    bayaniGarment: 983,
    bayaniShoes: 982,
    petLoyalty: 981,
    variableCastReduction: 980,
    enlargeWeightLimitR: 979,
    costumeUpper: 978, // Reservado: hoy no se lee ni se escribe (punto 87).
    shieldWeight: 977,
    statBonusStr: 976,
    statBonusAgi: 975,
    statBonusVit: 974,
    statBonusInt: 973,
    statBonusDex: 972,
    statBonusLuk: 971,
    statBonusKnown: 970,
    militaryAbrasive: 969,
    militaryCoating: 968,
    militaryRationA: 967,
    kerisRight1: 966,
    kerisRight2: 965,
    kerisLeft1: 964,
    kerisLeft2: 963,
    agimatDemon: 962,
    poteo: 961,
    rivalBuild: 960,
    rivalPoteo: 959,
    sinSkills: 1000, // 120
    vidaEnemiga: 1001, // 120
    // 1002-1099: libres para datos sueltos.
    atacantes: 1100, // 119. Hasta 1199: ATACANTES_MAXIMOS x 4.
  };
  const SAVE_SLOT_MIN_LENGTH = 1000;

  // Valores del parser del sim (main.sim.js ip={...LOYAL:900}).
  const PET_INTIMACY = {
    awkward: 1,
    shy: 100,
    neutral: 250,
    cordial: 750,
    loyal: 900,
  };
  let petLoyaltyIntimacy = PET_INTIMACY.loyal;

  // Lo asigna el módulo de costumes; Sonic Blow lo usa en su cálculo Hercules.
  let costumePhysicalDamagePercent = () => 0;
  // Igual, para el bono que entra tras el ratio y antes de la DEF (punto 121).
  let applyAzureOath = (damage) => damage;

  function getPetLoyaltyIntimacy() {
    return petLoyaltyIntimacy;
  }

  function isPetLoyal() {
    return petLoyaltyIntimacy >= PET_INTIMACY.loyal;
  }

  function ensureSaveSlots(data) {
    if (!Array.isArray(data)) {
      return data;
    }
    while (data.length < SAVE_SLOT_MIN_LENGTH) {
      data.push(0);
    }
    return data;
  }

  function readSaveSlot(data, key) {
    if (!Array.isArray(data) || SAVE_SLOT[key] === undefined) {
      return 0;
    }
    return Number(data[SAVE_SLOT[key]]) || 0;
  }

  const regionDefinitions = [
    {
      name: "Exor F2",
      isMVP: true,
      element: 83,
      race: 7,
      size: 1,
      monsters: [
        {
          name: "Exor F2 Plasma",
          level: 91,
          hp: 130000,
          vit: 1,
          agi: 1,
          int: 250,
          dex: 100,
          luk: 1,
          minAtk: 5000,
          maxAtk: 5200,
          def: 0,
          mdef: 80,
          baseExp: 1400010,
          jobExp: 1010020,
          hit: 191,
          flee: 92,
          race: 0,
        },
        {
          name: "Exor F2 Mago",
          level: 98,
          hp: 520000,
          vit: 10,
          agi: 10,
          int: 250,
          dex: 180,
          luk: 120,
          minAtk: 2700,
          maxAtk: 3830,
          def: 22,
          mdef: 75,
          hit: 278,
          flee: 108,
          baseExp: 4008000,
          jobExp: 3808000,
        },
        {
          name: "Exor F2 Masquerade",
          level: 98,
          hp: 410000,
          vit: 90,
          agi: 90,
          int: 130,
          dex: 160,
          luk: 90,
          minAtk: 6005,
          maxAtk: 7000,
          def: 43,
          mdef: 50,
          hit: 258,
          flee: 188,
          baseExp: 2002000,
          jobExp: 3571000,
        },
        {
          name: "Exor F2 Tiyanak",
          level: 95,
          hp: 200100,
          vit: 20,
          agi: 120,
          int: 1,
          dex: 175,
          luk: 90,
          minAtk: 7990,
          maxAtk: 8190,
          def: 29,
          mdef: 38,
          hit: 270,
          flee: 215,
          baseExp: 1601000,
          jobExp: 923000,
        },
        {
          name: "Exor F2 Rojito",
          level: 96,
          hp: 300000,
          vit: 1,
          agi: 1,
          int: 250,
          dex: 60,
          luk: 90,
          minAtk: 4000,
          maxAtk: 4400,
          def: 32,
          mdef: 41,
          hit: 156,
          flee: 97,
          baseExp: 2100010,
          jobExp: 2100200,
        },
      ],
    },
    {
      name: "Exor F1",
      isMVP: true,
      element: 93,
      race: 7,
      size: 1,
      monsters: [
        {
          name: "Exor F1 Raydric",
          level: 93,
          hp: 98000,
          vit: 54,
          agi: 62,
          int: 65,
          dex: 135,
          luk: 65,
          minAtk: 2590,
          maxAtk: 5140,
          def: 68,
          mdef: 46,
          baseExp: 1000000,
          jobExp: 523000,
        },
        {
          name: "Exor F1 Archer",
          level: 93,
          hp: 83000,
          vit: 33,
          agi: 80,
          int: 90,
          dex: 175,
          luk: 55,
          minAtk: 2340,
          maxAtk: 2820,
          def: 10,
          mdef: 78,
          baseExp: 1014900,
          jobExp: 1230060,
        },
        {
          name: "Exor F1 Mago",
          level: 93,
          hp: 123000,
          vit: 10,
          agi: 60,
          int: 220,
          dex: 120,
          luk: 20,
          minAtk: 3000,
          maxAtk: 4025,
          def: 20,
          mdef: 68,
          baseExp: 1910000,
          jobExp: 1700000,
        },
        {
          name: "Exor F1 Caballo",
          level: 93,
          hp: 322000,
          vit: 54,
          agi: 40,
          int: 390,
          dex: 146,
          luk: 65,
          minAtk: 7590,
          maxAtk: 10140,
          def: 80,
          mdef: 40,
          baseExp: 2500000,
          jobExp: 3923000,
        },
        {
          name: "Exor F1 Muerte",
          level: 93,
          hp: 200000,
          vit: 31,
          agi: 125,
          int: 1,
          dex: 205,
          luk: 65,
          minAtk: 5590,
          maxAtk: 7140,
          def: 60,
          mdef: 60,
          baseExp: 2001010,
          jobExp: 1923000,
        },
      ],
    },
    {
      name: "Izlude",
      isMVP: true,
      race: 5,
      monsters: [
        {
          name: "King Dramoh",
          level: 102,
          hp: 300001,
          vit: 76,
          agi: 59,
          int: 150,
          dex: 210,
          luk: 55,
          minAtk: 5860,
          maxAtk: 7460,
          def: 70,
          mdef: 22,
          baseExp: 1560000,
          jobExp: 390000,
          hit: 312,
          flee: 161,
          element: 12,
          size: 2,
        },
        {
          name: "Solid King Dramoh",
          level: 102,
          hp: 1200001,
          vit: 76,
          agi: 88,
          int: 186,
          dex: 315,
          luk: 55,
          minAtk: 8730,
          maxAtk: 11190,
          def: 70,
          mdef: 22,
          baseExp: 2340000,
          jobExp: 585000,
          hit: 417,
          flee: 190,
          element: 12,
          size: 2,
        },
        {
          name: "Sedora",
          isMVP: false,
          level: 101,
          hp: 187521,
          vit: 71,
          agi: 127,
          int: 165,
          dex: 165,
          luk: 84,
          minAtk: 1665,
          maxAtk: 1915,
          def: 40,
          mdef: 22,
          baseExp: 787580,
          jobExp: 525050,
          hit: 266,
          flee: 228,
          element: 12,
          size: 1,
        },
        {
          name: "Poisonous Sedora",
          isMVP: false,
          level: 101,
          hp: 750084,
          vit: 38,
          agi: 190,
          int: 204,
          dex: 247,
          luk: 84,
          minAtk: 3330,
          maxAtk: 3830,
          def: 40,
          mdef: 22,
          baseExp: 1181370,
          jobExp: 787570,
          hit: 348,
          flee: 291,
          element: 12,
          size: 1,
        },
        {
          name: "Sropho",
          isMVP: false,
          level: 100,
          hp: 110028,
          vit: 33,
          agi: 112,
          int: 210,
          dex: 98,
          luk: 61,
          minAtk: 1100,
          maxAtk: 1250,
          def: 20,
          mdef: 55,
          baseExp: 308000,
          jobExp: 462120,
          hit: 198,
          flee: 212,
          element: 12,
          size: 1,
        },
        {
          name: "Swift Sropho",
          isMVP: false,
          level: 100,
          hp: 440112,
          vit: 65,
          agi: 224,
          int: 260,
          dex: 196,
          luk: 145,
          minAtk: 2200,
          maxAtk: 2500,
          def: 20,
          mdef: 55,
          baseExp: 462120,
          jobExp: 693180,
          hit: 296,
          flee: 324,
          element: 12,
          size: 1,
        },
        {
          name: "Pot Dofle",
          isMVP: false,
          level: 100,
          hp: 75303,
          vit: 98,
          agi: 45,
          int: 140,
          dex: 81,
          luk: 26,
          minAtk: 700,
          maxAtk: 950,
          def: 68,
          mdef: 20,
          baseExp: 269210,
          jobExp: 220260,
          hit: 181,
          flee: 145,
          element: 12,
          size: 0,
        },
        {
          name: "Kraken Tentacle",
          level: 128,
          hp: 1025630,
          vit: 53,
          agi: 102,
          int: 90,
          dex: 189,
          luk: 116,
          minAtk: 10000,
          maxAtk: 13794,
          def: 70,
          mdef: 55,
          baseExp: 1237210,
          jobExp: 501920,
          hit: 317,
          flee: 230,
          element: 13,
          size: 2,
        },
        {
          name: "Kraken",
          level: 130,
          hp: 8000100,
          vit: 28,
          agi: 55,
          int: 175,
          dex: 427,
          luk: 99,
          minAtk: 47950,
          maxAtk: 64000,
          def: 35,
          mdef: 25,
          baseExp: 23100130,
          jobExp: 18900160,
          hit: 557,
          flee: 185,
          element: 14,
          size: 2,
        },
        {
          name: "Abyssal Kraken",
          isMVP: true,
          level: 130,
          hp: 8000001,
          vit: 28,
          agi: 105,
          int: 175,
          dex: 427,
          luk: 99,
          minAtk: 47950,
          maxAtk: 64000,
          def: 35,
          mdef: 25,
          baseExp: 23100190,
          jobExp: 18900160,
          hit: 557,
          flee: 235,
          element: 14,
          size: 2,
        },
        {
          name: "Abyssal Kraken Tentacle",
          level: 128,
          hp: 1538445,
          vit: 53,
          agi: 102,
          int: 90,
          dex: 189,
          luk: 116,
          minAtk: 10000,
          maxAtk: 13794,
          def: 70,
          mdef: 55,
          baseExp: 1237210,
          jobExp: 391920,
          hit: 317,
          flee: 230,
          element: 13,
          size: 2,
        },
        {
          name: "Poseidon",
          level: 112,
          hp: 1775001,
          vit: 34,
          agi: 100,
          int: 280,
          dex: 188,
          luk: 20,
          minAtk: 4295,
          maxAtk: 5070,
          def: 52,
          mdef: 51,
          baseExp: 3905000,
          jobExp: 3195000,
          hit: 300,
          flee: 212,
          element: 14,
          size: 2,
        },
        {
          name: "Abyssal Merman",
          level: 110,
          hp: 2500251,
          vit: 44,
          agi: 132,
          int: 44,
          dex: 235,
          luk: 65,
          minAtk: 6145,
          maxAtk: 7020,
          def: 70,
          mdef: 40,
          baseExp: 6000600,
          jobExp: 4000400,
          hit: 345,
          flee: 242,
          element: 14,
          size: 1,
        },
        {
          name: "Siren",
          level: 113,
          hp: 1750100,
          vit: 20,
          agi: 20,
          int: 210,
          dex: 235,
          luk: 155,
          minAtk: 2001,
          maxAtk: 2101,
          def: 30,
          mdef: 55,
          baseExp: 3850220,
          jobExp: 3150180,
          hit: 348,
          flee: 133,
          element: 14,
          size: 1,
        },
        {
          name: "Ankaa",
          level: 115,
          hp: 1000400,
          vit: 20,
          agi: 20,
          int: 200,
          dex: 235,
          luk: 155,
          minAtk: 1501,
          maxAtk: 1903,
          def: 30,
          mdef: 60,
          baseExp: 2200880,
          jobExp: 1800720,
          hit: 350,
          flee: 135,
          element: 14,
          size: 2,
        },
        {
          name: "Takun",
          level: 116,
          hp: 2400251,
          vit: 54,
          agi: 132,
          int: 60,
          dex: 235,
          luk: 65,
          minAtk: 5045,
          maxAtk: 6020,
          def: 70,
          mdef: 20,
          baseExp: 5280550,
          jobExp: 4320450,
          hit: 351,
          flee: 248,
          element: 14,
          size: 2,
        },
        {
          name: "Baby Kraken",
          level: 114,
          hp: 2001400,
          vit: 28,
          agi: 133,
          int: 185,
          dex: 134,
          luk: 166,
          minAtk: 3400,
          maxAtk: 6000,
          def: 20,
          mdef: 55,
          baseExp: 4403080,
          jobExp: 3602520,
          hit: 248,
          flee: 247,
          element: 13,
          size: 0,
        },
      ],
    },
    {
      name: "Malaya",
      isMVP: true,
      monsters: [
        {
          name: "Tiyanak",
          level: 101,
          hp: 71460,
          vit: 20,
          agi: 120,
          int: 10,
          dex: 176,
          luk: 70,
          minAtk: 8398,
          maxAtk: 9001,
          def: 31,
          mdef: 10,
          baseExp: 840150,
          jobExp: 360070,
          race: 6,
          element: 72,
          size: 0,
        },
        {
          name: "Tikbalang",
          level: 103,
          hp: 321310,
          vit: 40,
          agi: 92,
          int: 10,
          dex: 100,
          luk: 96,
          minAtk: 12000,
          maxAtk: 20789,
          def: 68,
          mdef: 68,
          baseExp: 1574420,
          jobExp: 674750,
          race: 7,
          element: 43,
          size: 2,
        },
        {
          name: "Jejeling",
          isMVP: false,
          level: 95,
          hp: 102470,
          vit: 10,
          agi: 71,
          int: 180,
          dex: 80,
          luk: 204,
          minAtk: 3000,
          maxAtk: 4150,
          def: 45,
          mdef: 30,
          baseExp: 450870,
          jobExp: 268890,
          race: 3,
          element: 22,
          size: 2,
        },
        {
          name: "Engkanto",
          level: 103,
          hp: 339480,
          vit: 10,
          agi: 1,
          int: 357,
          dex: 200,
          luk: 100,
          minAtk: 2175,
          maxAtk: 2324,
          def: 53,
          mdef: 40,
          baseExp: 814750,
          jobExp: 1901090,
          race: 7,
          element: 2,
          size: 1,
        },
        {
          name: "Wakwak",
          level: 102,
          hp: 200120,
          vit: 9,
          agi: 75,
          int: 290,
          dex: 189,
          luk: 8,
          minAtk: 3555,
          maxAtk: 4998,
          def: 15,
          mdef: 59,
          baseExp: 640380,
          jobExp: 960580,
          race: 6,
          element: 72,
          size: 0,
        },
        {
          name: "Bungisngis",
          level: 103,
          hp: 355130,
          vit: 70,
          agi: 66,
          int: 1,
          dex: 98,
          luk: 86,
          minAtk: 25000,
          maxAtk: 40000,
          def: 78,
          mdef: 20,
          baseExp: 1988730,
          jobExp: 852310,
          race: 7,
          element: 22,
          size: 2,
        },
        {
          name: "Mangkukulam",
          level: 102,
          hp: 301510,
          vit: 10,
          agi: 10,
          int: 500,
          dex: 84,
          luk: 152,
          minAtk: 8527,
          maxAtk: 8996,
          def: 25,
          mdef: 40,
          baseExp: 1320640,
          jobExp: 1085440,
          race: 6,
          element: 2,
          size: 1,
        },
        {
          name: "Manananggal",
          level: 103,
          hp: 304510,
          vit: 30,
          agi: 125,
          int: 71,
          dex: 201,
          luk: 96,
          minAtk: 5001,
          maxAtk: 5002,
          def: 44,
          mdef: 24,
          baseExp: 1461650,
          jobExp: 974430,
          race: 6,
          element: 72,
          size: 1,
        },
        {
          name: "Bangungot",
          level: 105,
          hp: 12000102,
          vit: 60,
          agi: 82,
          int: 55,
          dex: 251,
          luk: 157,
          minAtk: 37500,
          maxAtk: 41256,
          def: 10,
          mdef: 0,
          baseExp: 0,
          jobExp: 0,
          race: 6,
          element: 72,
          size: 1,
        },
        {
          name: "Bangungot Tronco",
          level: 108,
          hp: 300,
          vit: 110,
          agi: 192,
          int: 112,
          dex: 251,
          luk: 57,
          minAtk: 1504,
          maxAtk: 2561,
          def: 99,
          mdef: 99,
          baseExp: 0,
          jobExp: 0,
          hit: 300,
          flee: 300,
          race: 6,
          element: 72,
          size: 1,
        },
        {
          name: "Buwaya",
          isMVP: true,
          level: 108,
          hp: 10950303,
          vit: 90,
          agi: 201,
          int: 346,
          dex: 310,
          luk: 66,
          minAtk: 60841,
          maxAtk: 62256,
          def: 80,
          mdef: 10,
          baseExp: 30362030,
          jobExp: 24841650,
          race: 9,
          element: 14,
          size: 2,
        },
        {
          name: "Buwaya's Slave (dragoncito)",
          level: 100,
          hp: 300157,
          vit: 110,
          agi: 140,
          int: 128,
          dex: 153,
          luk: 61,
          minAtk: 15000,
          maxAtk: 16183,
          def: 60,
          mdef: 0,
          baseExp: 0,
          jobExp: 0,
          race: 9,
          element: 21,
          size: 0,
        },
        {
          name: "Buwaya's Egg",
          level: 100,
          hp: 200000,
          vit: 1,
          agi: 1,
          int: 1,
          dex: 1,
          luk: 1,
          minAtk: 1,
          maxAtk: 1,
          def: 90,
          mdef: 90,
          baseExp: 0,
          jobExp: 0,
          race: 0,
          element: 3,
          size: 0,
        },
        {
          name: "Planta Buwaya",
          level: 100,
          hp: 20,
          vit: 1,
          agi: 1,
          int: 1,
          dex: 1,
          luk: 1,
          minAtk: 1,
          maxAtk: 1,
          def: 1,
          mdef: 1,
          baseExp: 0,
          jobExp: 0,
          hit: 101,
          flee: 101,
          race: 5,
          element: 11,
          size: 0,
        },
        {
          name: "Copia Buwaya",
          level: 108,
          hp: 300000,
          vit: 174,
          agi: 248,
          int: 174,
          dex: 371,
          luk: 57,
          minAtk: 12000,
          maxAtk: 16290,
          def: 80,
          mdef: 10,
          baseExp: 0,
          jobExp: 0,
          hit: 479,
          flee: 356,
          race: 3,
          element: 14,
          size: 0,
        },
        {
          name: "Buwaya's Weakness",
          level: 100,
          hp: 30,
          vit: 1,
          agi: 1,
          int: 1,
          dex: 1,
          luk: 1,
          minAtk: 0,
          maxAtk: 0,
          def: 99,
          mdef: 99,
          baseExp: 0,
          jobExp: 0,
          hit: 101,
          flee: 101,
          race: 3,
          element: 14,
          size: 0,
        },
        {
          name: "Bakonawa",
          level: 120,
          hp: 14853154,
          vit: 194,
          agi: 134,
          int: 500,
          dex: 237,
          luk: 66,
          minAtk: 305000,
          maxAtk: 325000,
          def: 90,
          mdef: 10,
          baseExp: 0,
          jobExp: 0,
          race: 9,
          element: 14,
          size: 2,
        },
        {
          name: "Bakonawa Tambor",
          isMVP: false,
          level: 1,
          hp: 300,
          vit: 1,
          agi: 1,
          int: 1,
          dex: 1,
          luk: 1,
          minAtk: 1,
          maxAtk: 1,
          def: 99,
          mdef: 99,
          baseExp: 0,
          jobExp: 0,
          hit: 2,
          flee: 2,
          race: 0,
          element: 1,
          size: 0,
        },
      ],
    },
    {
      name: "Halloween",
      monsters: [
        {
          name: "Lord of the Dead (halloween)",
          level: 94,
          hp: 1810149,
          vit: 30,
          agi: 119,
          int: 109,
          dex: 188,
          luk: 306,
          minAtk: 4430,
          maxAtk: 5232,
          def: 77,
          mdef: 73,
          baseExp: 3940290,
          jobExp: 1300350,
          hit: 282,
          flee: 213,
          race: 6,
          element: 73,
          size: 2,
        },
        {
          name: "Loli Ruri (halloween)",
          level: 94,
          hp: 140820,
          vit: 54,
          agi: 66,
          int: 242,
          dex: 173,
          luk: 86,
          minAtk: 3476,
          maxAtk: 4317,
          def: 39,
          mdef: 44,
          baseExp: 531280,
          jobExp: 345120,
          hit: 267,
          flee: 160,
          race: 6,
          element: 74,
          size: 2,
        },
        {
          name: "Quve (halloween)",
          level: 85,
          hp: 27354,
          vit: 24,
          agi: 88,
          int: 241,
          dex: 133,
          luk: 48,
          minAtk: 1299,
          maxAtk: 1469,
          def: 12,
          mdef: 12,
          baseExp: 33120,
          jobExp: 24480,
          hit: 216,
          flee: 173,
          race: 1,
          element: 91,
          size: 0,
        },
        {
          name: "Lude (halloween)",
          level: 36,
          hp: 19284,
          vit: 21,
          agi: 79,
          int: 268,
          dex: 136,
          luk: 42,
          minAtk: 1287,
          maxAtk: 1451,
          def: 14,
          mdef: 10,
          baseExp: 31360,
          jobExp: 19760,
          hit: 172,
          flee: 115,
          race: 1,
          element: 91,
          size: 0,
        },
        {
          name: "Disguise (halloween)",
          level: 86,
          hp: 45258,
          vit: 45,
          agi: 102,
          int: 35,
          dex: 184,
          luk: 130,
          minAtk: 1279,
          maxAtk: 1546,
          def: 18,
          mdef: 29,
          baseExp: 225200,
          jobExp: 153520,
          hit: 270,
          flee: 188,
          race: 6,
          element: 24,
          size: 1,
        },
        {
          name: "Dullahan (halloween)",
          level: 92,
          hp: 74622,
          vit: 5,
          agi: 99,
          int: 45,
          dex: 186,
          luk: 44,
          minAtk: 2647,
          maxAtk: 3065,
          def: 67,
          mdef: 38,
          baseExp: 271020,
          jobExp: 177780,
          hit: 278,
          flee: 191,
          race: 1,
          element: 92,
          size: 1,
        },
        {
          name: "Bloody Murderer (halloween)",
          level: 72,
          hp: 165126,
          vit: 90,
          agi: 60,
          int: 15,
          dex: 152,
          luk: 24,
          minAtk: 3864,
          maxAtk: 4081,
          def: 37,
          mdef: 41,
          baseExp: 779360,
          jobExp: 284720,
          hit: 224,
          flee: 132,
          race: 7,
          element: 73,
          size: 2,
        },
        {
          name: "Hylozoist (halloween)",
          level: 87,
          hp: 43116,
          vit: 26,
          agi: 56,
          int: 177,
          dex: 132,
          luk: 28,
          minAtk: 1317,
          maxAtk: 1498,
          def: 16,
          mdef: 51,
          baseExp: 185120,
          jobExp: 103760,
          hit: 219,
          flee: 143,
          race: 6,
          element: 72,
          size: 0,
        },
        {
          name: "Gibbet (halloween)",
          level: 88,
          hp: 41046,
          vit: 42,
          agi: 69,
          int: 141,
          dex: 166,
          luk: 86,
          minAtk: 2418,
          maxAtk: 2656,
          def: 48,
          mdef: 31,
          baseExp: 240660,
          jobExp: 109440,
          hit: 254,
          flee: 157,
          race: 6,
          element: 71,
          size: 2,
        },
      ],
    },
    {
      name: "Brasilis Dungeon",
      monsters: [
        {
          name: "Piranha",
          level: 75,
          hp: 4522,
          vit: 30,
          agi: 45,
          int: 30,
          dex: 66,
          luk: 35,
          minAtk: 182,
          maxAtk: 223,
          def: 2,
          mdef: 10,
          baseExp: 8990,
          jobExp: 10230,
          hit: 141,
          flee: 120,
          race: 5,
          element: 13,
          size: 1,
        },
        {
          name: "Iara",
          level: 79,
          hp: 5890,
          vit: 31,
          agi: 14,
          int: 60,
          dex: 69,
          luk: 20,
          minAtk: 171,
          maxAtk: 270,
          def: 0,
          mdef: 39,
          baseExp: 10700,
          jobExp: 8300,
          hit: 148,
          flee: 93,
          race: 5,
          element: 13,
          size: 1,
        },
        {
          name: "Boitata",
          isMVP: true,
          level: 93,
          hp: 1283990,
          vit: 30,
          agi: 99,
          int: 109,
          dex: 100,
          luk: 90,
          minAtk: 1060,
          maxAtk: 2022,
          def: 32,
          mdef: 66,
          baseExp: 742880,
          jobExp: 779500,
          hit: 193,
          flee: 192,
          race: 2,
          element: 33,
          size: 2,
        },
      ],
    },
    {
      name: "Brasilis Field",
      monsters: [
        {
          name: "Headless Mule",
          level: 90,
          hp: 6620,
          vit: 50,
          agi: 51,
          int: 35,
          dex: 67,
          luk: 20,
          minAtk: 210,
          maxAtk: 267,
          def: 7,
          mdef: 27,
          baseExp: 10110,
          jobExp: 11200,
          hit: 147,
          flee: 131,
          race: 6,
          element: 33,
          size: 2,
        },
        {
          name: "Jaguar",
          level: 71,
          hp: 3914,
          vit: 40,
          agi: 40,
          int: 5,
          dex: 59,
          luk: 5,
          minAtk: 192,
          maxAtk: 234,
          def: 9,
          mdef: 12,
          baseExp: 7200,
          jobExp: 5120,
          hit: 130,
          flee: 101,
          race: 2,
          element: 22,
          size: 1,
        },
        {
          name: "Toucan",
          level: 70,
          hp: 3640,
          vit: 40,
          agi: 14,
          int: 35,
          dex: 44,
          luk: 10,
          minAtk: 166,
          maxAtk: 201,
          def: 3,
          mdef: 10,
          baseExp: 6590,
          jobExp: 5440,
          hit: 114,
          flee: 84,
          race: 2,
          element: 43,
          size: 0,
        },
        {
          name: "Curupira",
          level: 68,
          hp: 3096,
          vit: 38,
          agi: 23,
          int: 20,
          dex: 45,
          luk: 10,
          minAtk: 140,
          maxAtk: 175,
          def: 9,
          mdef: 10,
          baseExp: 6220,
          jobExp: 4500,
          hit: 113,
          flee: 91,
          race: 6,
          element: 21,
          size: 1,
        },
      ],
    },
    {
      name: "Dewata Field",
      monsters: [
        {
          name: "Alnoldi",
          level: 80,
          hp: 15200,
          vit: 34,
          agi: 32,
          int: 61,
          dex: 115,
          luk: 30,
          minAtk: 1500,
          maxAtk: 2044,
          def: 48,
          mdef: 14,
          baseExp: 87800,
          jobExp: 63530,
          hit: 195,
          flee: 112,
          race: 3,
          element: 21,
          size: 1,
        },
        {
          name: "Cendrawasih",
          level: 84,
          hp: 18220,
          vit: 51,
          agi: 77,
          int: 58,
          dex: 92,
          luk: 45,
          minAtk: 1200,
          maxAtk: 1840,
          def: 17,
          mdef: 33,
          baseExp: 120500,
          jobExp: 81000,
          hit: 176,
          flee: 161,
          race: 8,
          element: 31,
          size: 1,
        },
        {
          name: "Argiope",
          level: 41,
          hp: 4382,
          vit: 31,
          agi: 41,
          int: 10,
          dex: 56,
          luk: 30,
          minAtk: 395,
          maxAtk: 480,
          def: 30,
          mdef: 0,
          baseExp: 17970,
          jobExp: 8490,
          hit: 97,
          flee: 82,
          race: 4,
          element: 51,
          size: 2,
        },
      ],
    },
    {
      name: "Dewata Cave",
      monsters: [
        {
          name: "Banaspaty",
          level: 85,
          hp: 34680,
          vit: 35,
          agi: 78,
          int: 77,
          dex: 79,
          luk: 20,
          minAtk: 1666,
          maxAtk: 3609,
          def: 70,
          mdef: 50,
          baseExp: 98000,
          jobExp: 156880,
          hit: 164,
          flee: 163,
          race: 0,
          element: 33,
          size: 0,
        },
        {
          name: "Butoijo",
          level: 88,
          hp: 37524,
          vit: 30,
          agi: 65,
          int: 30,
          dex: 106,
          luk: 44,
          minAtk: 2000,
          maxAtk: 3300,
          def: 55,
          mdef: 32,
          baseExp: 170000,
          jobExp: 87520,
          hit: 194,
          flee: 153,
          race: 6,
          element: 32,
          size: 2,
        },
        {
          name: "Am Mut",
          level: 61,
          hp: 12099,
          vit: 40,
          agi: 65,
          int: 35,
          dex: 83,
          luk: 45,
          minAtk: 1040,
          maxAtk: 1121,
          def: 50,
          mdef: 10,
          baseExp: 77090,
          jobExp: 26900,
          hit: 144,
          flee: 126,
          race: 6,
          element: 71,
          size: 0,
        },
        {
          name: "Gajomart",
          level: 63,
          hp: 13669,
          vit: 10,
          agi: 34,
          int: 5,
          dex: 75,
          luk: 140,
          minAtk: 917,
          maxAtk: 950,
          def: 85,
          mdef: 50,
          baseExp: 66250,
          jobExp: 29000,
          hit: 138,
          flee: 97,
          race: 0,
          element: 34,
          size: 0,
        },
      ],
    },
    {
      name: "Dewata Volcano",
      monsters: [
        {
          name: "Leak",
          isMVP: true,
          level: 94,
          hp: 866000,
          vit: 35,
          agi: 125,
          int: 105,
          dex: 146,
          luk: 55,
          minAtk: 3723,
          maxAtk: 5007,
          def: 50,
          mdef: 38,
          baseExp: 33562000,
          jobExp: 3126020,
          hit: 240,
          flee: 219,
          race: 6,
          element: 72,
          size: 2,
        },
        {
          name: "Comodo",
          level: 81,
          hp: 54002,
          vit: 35,
          agi: 52,
          int: 20,
          dex: 94,
          luk: 128,
          minAtk: 1727,
          maxAtk: 2569,
          def: 40,
          mdef: 55,
          baseExp: 200000,
          jobExp: 161100,
          hit: 175,
          flee: 133,
          race: 2,
          element: 53,
          size: 1,
        },
        {
          name: "Ancient Worm",
          level: 67,
          hp: 22598,
          vit: 56,
          agi: 35,
          int: 55,
          dex: 31,
          luk: 72,
          minAtk: 948,
          maxAtk: 1115,
          def: 35,
          mdef: 30,
          baseExp: 81740,
          jobExp: 37820,
          hit: 148,
          flee: 102,
          race: 4,
          element: 51,
          size: 2,
        },
        {
          name: "Gullinbursti",
          level: 62,
          hp: 21331,
          vit: 60,
          agi: 35,
          int: 11,
          dex: 70,
          luk: 45,
          minAtk: 699,
          maxAtk: 1431,
          def: 10,
          mdef: 15,
          baseExp: 58140,
          jobExp: 23760,
          hit: 132,
          flee: 87,
          race: 2,
          element: 22,
          size: 2,
        },
      ],
    },
    // Los que invoca Satan Morroc (clases 1922 a 1925). Van los últimos para no
    // mover los ids de los enlaces guardados.
    {
      name: "Dimensional Crack",
      isMVP: true,
      monsters: [
        {
          name: "Slave Incarnation (Angel)",
          level: 97,
          hp: 1200000,
          vit: 30,
          agi: 152,
          int: 180,
          dex: 186,
          luk: 70,
          minAtk: 16000,
          maxAtk: 16001,
          def: 20,
          mdef: 35,
          baseExp: 0,
          jobExp: 0,
          race: 8,
          element: 71,
          size: 2,
        },
        {
          name: "Slave Incarnation (Golem)",
          level: 97,
          hp: 1200000,
          vit: 20,
          agi: 83,
          int: 10,
          dex: 166,
          luk: 50,
          minAtk: 16000,
          maxAtk: 16001,
          def: 20,
          mdef: 5,
          baseExp: 0,
          jobExp: 0,
          race: 6,
          element: 73,
          size: 1,
        },
        {
          name: "Slave Incarnation (Human)",
          level: 96,
          hp: 1200000,
          vit: 20,
          agi: 200,
          int: 60,
          dex: 100,
          luk: 37,
          minAtk: 16000,
          maxAtk: 16001,
          def: 15,
          mdef: 37,
          baseExp: 0,
          jobExp: 0,
          race: 6,
          element: 93,
          size: 1,
        },
        {
          name: "Slave Incarnation (Spirit)",
          level: 98,
          hp: 1200000,
          vit: 30,
          agi: 60,
          int: 220,
          dex: 125,
          luk: 20,
          minAtk: 16000,
          maxAtk: 16001,
          def: 18,
          mdef: 54,
          baseExp: 0,
          jobExp: 0,
          race: 6,
          element: 83,
          size: 1,
        },
      ],
    },
    // Evento de Navidad, con los datos de @mi. Nombre, tipo boss, rango y skills
    // salen del monstruo `base` del sim. Las regiones nuevas van al final.
    {
      name: "Thanatos Tower (navidad)",
      monsters: [
        {
          name: "Alice (navidad)",
          base: "Alice",
          race: 7,
          element: 3,
          size: 1,
          level: 72,
          hp: 20000,
          vit: 42,
          agi: 71,
          int: 170,
          dex: 130,
          luk: 130,
          minAtk: 1100,
          maxAtk: 1400,
          def: 10,
          mdef: 10,
          baseExp: 35830,
          jobExp: 24000,
        },
        {
          name: "Elder (navidad)",
          base: "Elder",
          race: 7,
          element: 4,
          size: 2,
          level: 74,
          hp: 39172,
          vit: 68,
          agi: 84,
          int: 216,
          dex: 94,
          luk: 86,
          minAtk: 842,
          maxAtk: 1120,
          def: 55,
          mdef: 79,
          baseExp: 84750,
          jobExp: 51120,
        },
        {
          name: "Owl Duke (navidad)",
          base: "Owl Duke",
          race: 6,
          element: 3,
          size: 2,
          level: 85,
          hp: 54349,
          vit: 40,
          agi: 50,
          int: 150,
          dex: 103,
          luk: 88,
          minAtk: 1430,
          maxAtk: 1820,
          def: 36,
          mdef: 59,
          baseExp: 144340,
          jobExp: 69480,
        },
        {
          name: "Owl Baron (navidad)",
          base: "Owl Baron",
          race: 6,
          element: 3,
          size: 2,
          level: 85,
          hp: 95253,
          vit: 80,
          agi: 28,
          int: 184,
          dex: 124,
          luk: 55,
          minAtk: 2504,
          maxAtk: 3220,
          def: 75,
          mdef: 33,
          baseExp: 219340,
          jobExp: 96220,
        },
        {
          name: "Mimic (navidad)",
          base: "Mimic",
          race: 0,
          element: 3,
          size: 1,
          level: 61,
          hp: 14120,
          vit: 1,
          agi: 133,
          int: 60,
          dex: 98,
          luk: 110,
          minAtk: 300,
          maxAtk: 1800,
          def: 16,
          mdef: 50,
          baseExp: 3300,
          jobExp: 3300,
        },
        {
          name: "Rideword (navidad)",
          base: "Rideword",
          race: 0,
          element: 3,
          size: 0,
          level: 69,
          hp: 23276,
          vit: 10,
          agi: 83,
          int: 20,
          dex: 156,
          luk: 45,
          minAtk: 1168,
          maxAtk: 1608,
          def: 10,
          mdef: 44,
          baseExp: 20070,
          jobExp: 31060,
        },
        {
          name: "Ancient Mimic (navidad)",
          base: "Ancient Mimic",
          race: 0,
          element: 3,
          size: 2,
          level: 70,
          hp: 21090,
          vit: 30,
          agi: 110,
          int: 40,
          dex: 195,
          luk: 110,
          minAtk: 1060,
          maxAtk: 3394,
          def: 28,
          mdef: 50,
          baseExp: 29500,
          jobExp: 26500,
        },
        {
          name: "Deathword (navidad)",
          base: "Deathword",
          race: 0,
          element: 3,
          size: 1,
          level: 75,
          hp: 29440,
          vit: 10,
          agi: 83,
          int: 150,
          dex: 182,
          luk: 45,
          minAtk: 1244,
          maxAtk: 2204,
          def: 16,
          mdef: 50,
          baseExp: 29860,
          jobExp: 49120,
        },
        {
          name: "Lady Solace (navidad)",
          base: "Lady Solace",
          race: 8,
          element: 63,
          size: 1,
          level: 87,
          hp: 56252,
          vit: 29,
          agi: 84,
          int: 290,
          dex: 129,
          luk: 100,
          minAtk: 2784,
          maxAtk: 2924,
          def: 29,
          mdef: 78,
          baseExp: 210000,
          jobExp: 201100,
        },
        {
          name: "Baroness of Retribution (navidad)",
          base: "Baroness of Retribution",
          race: 8,
          element: 73,
          size: 1,
          level: 89,
          hp: 87666,
          vit: 66,
          agi: 157,
          int: 144,
          dex: 172,
          luk: 39,
          minAtk: 4044,
          maxAtk: 4576,
          def: 44,
          mdef: 44,
          baseExp: 253320,
          jobExp: 231200,
        },
        {
          name: "Mistress of Shelter (navidad)",
          base: "Mistress of Shelter",
          race: 8,
          element: 63,
          size: 1,
          level: 90,
          hp: 76000,
          vit: 34,
          agi: 74,
          int: 334,
          dex: 204,
          luk: 120,
          minAtk: 3742,
          maxAtk: 3942,
          def: 30,
          mdef: 73,
          baseExp: 220100,
          jobExp: 201100,
        },
        {
          name: "Dame of Sentinel (navidad)",
          base: "Dame of Sentinel",
          race: 8,
          element: 4,
          size: 1,
          level: 91,
          hp: 99111,
          vit: 56,
          agi: 82,
          int: 252,
          dex: 189,
          luk: 114,
          minAtk: 3332,
          maxAtk: 5218,
          def: 65,
          mdef: 65,
          baseExp: 298720,
          jobExp: 271200,
        },
        {
          name: "Maero of Thanatos (navidad)",
          base: "Maero of Thanatos",
          race: 1,
          element: 84,
          size: 1,
          level: 83,
          hp: 124000,
          vit: 30,
          agi: 228,
          int: 400,
          dex: 159,
          luk: 29,
          minAtk: 4044,
          maxAtk: 4576,
          def: 29,
          mdef: 72,
          baseExp: 1133980,
          jobExp: 1277600,
        },
        {
          name: "Dolor of Thanatos (navidad)",
          base: "Dolor of Thanatos",
          race: 1,
          element: 84,
          size: 0,
          level: 83,
          hp: 119844,
          vit: 29,
          agi: 99,
          int: 416,
          dex: 180,
          luk: 44,
          minAtk: 2784,
          maxAtk: 4184,
          def: 21,
          mdef: 80,
          baseExp: 864000,
          jobExp: 1024400,
        },
        {
          name: "Despero of Thanatos (navidad)",
          base: "Despero of Thanatos",
          race: 1,
          element: 84,
          size: 2,
          level: 88,
          hp: 173332,
          vit: 79,
          agi: 217,
          int: 92,
          dex: 197,
          luk: 120,
          minAtk: 4364,
          maxAtk: 6164,
          def: 38,
          mdef: 39,
          baseExp: 1240020,
          jobExp: 1024400,
        },
        {
          name: "Odium of Thanatos (navidad)",
          base: "Odium of Thanatos",
          race: 1,
          element: 84,
          size: 2,
          level: 92,
          hp: 144778,
          vit: 165,
          agi: 68,
          int: 62,
          dex: 240,
          luk: 90,
          minAtk: 4200,
          maxAtk: 5600,
          def: 68,
          mdef: 30,
          baseExp: 1768400,
          jobExp: 1277600,
        },
        {
          name: "Memory of Thanatos (navidad)",
          base: "Memory of Thanatos",
          race: 6,
          element: 84,
          size: 2,
          level: 99,
          hp: 1782640,
          vit: 30,
          agi: 108,
          int: 112,
          dex: 206,
          luk: 32,
          minAtk: 7624,
          maxAtk: 14966,
          def: 35,
          mdef: 35,
          baseExp: 36660000,
          jobExp: 21450600,
        },
        {
          name: "Plasma [Blue] (navidad)",
          base: "Plasma [Blue]",
          race: 0,
          element: 14,
          size: 0,
          level: 54,
          hp: 16400,
          vit: 5,
          agi: 33,
          int: 146,
          dex: 117,
          luk: 30,
          minAtk: 600,
          maxAtk: 1400,
          def: 0,
          mdef: 40,
          baseExp: 20000,
          jobExp: 10000,
        },
        {
          name: "Plasma [Red] (navidad)",
          base: "Plasma [Red]",
          race: 0,
          element: 34,
          size: 0,
          level: 53,
          hp: 12400,
          vit: 5,
          agi: 33,
          int: 112,
          dex: 117,
          luk: 30,
          minAtk: 600,
          maxAtk: 1400,
          def: 0,
          mdef: 40,
          baseExp: 20000,
          jobExp: 10000,
        },
        {
          name: "Plasma [Green] (navidad)",
          base: "Plasma [Green]",
          race: 0,
          element: 24,
          size: 0,
          level: 57,
          hp: 15200,
          vit: 5,
          agi: 33,
          int: 122,
          dex: 117,
          luk: 30,
          minAtk: 600,
          maxAtk: 1400,
          def: 0,
          mdef: 40,
          baseExp: 20000,
          jobExp: 10000,
        },
        {
          name: "Plasma [Purple] (navidad)",
          base: "Plasma [Purple]",
          race: 0,
          element: 74,
          size: 0,
          level: 59,
          hp: 11800,
          vit: 5,
          agi: 33,
          int: 108,
          dex: 117,
          luk: 30,
          minAtk: 600,
          maxAtk: 1400,
          def: 0,
          mdef: 40,
          baseExp: 20000,
          jobExp: 10000,
        },
        {
          name: "Plasma [Yellow] (navidad)",
          base: "Plasma [Yellow]",
          race: 0,
          element: 84,
          size: 0,
          level: 66,
          hp: 16800,
          vit: 10,
          agi: 33,
          int: 166,
          dex: 137,
          luk: 45,
          minAtk: 800,
          maxAtk: 1800,
          def: 0,
          mdef: 50,
          baseExp: 22000,
          jobExp: 21000,
        },
      ],
    },
    // Monstruos de Navidad. Santa Poring, Antonio y Christmas Goblin ya los trae el sim.
    {
      name: "Navidad",
      monsters: [
        {
          name: "Santa Poring",
          race: 3,
          element: 61,
          size: 1,
          level: 3,
          hp: 69,
          vit: 3,
          agi: 14,
          int: 10,
          dex: 12,
          luk: 90,
          minAtk: 12,
          maxAtk: 16,
          def: 0,
          mdef: 0,
          baseExp: 40,
          jobExp: 50,
        },
        {
          name: "Christmas Jakk",
          base: "Jakk",
          race: 0,
          element: 32,
          size: 1,
          level: 38,
          hp: 3581,
          vit: 38,
          agi: 38,
          int: 43,
          dex: 75,
          luk: 45,
          minAtk: 315,
          maxAtk: 382,
          def: 5,
          mdef: 30,
          baseExp: 11130,
          jobExp: 6880,
        },
        {
          name: "Christmas Goblin",
          race: 7,
          element: 41,
          size: 1,
          level: 25,
          hp: 1176,
          vit: 25,
          agi: 53,
          int: 20,
          dex: 38,
          luk: 45,
          minAtk: 118,
          maxAtk: 140,
          def: 10,
          mdef: 5,
          baseExp: 2820,
          jobExp: 1710,
        },
        {
          name: "Christmas Cookie",
          base: "Cookie [Red]",
          race: 7,
          element: 62,
          size: 0,
          level: 28,
          hp: 2090,
          vit: 30,
          agi: 24,
          int: 53,
          dex: 45,
          luk: 100,
          minAtk: 140,
          maxAtk: 170,
          def: 0,
          mdef: 50,
          baseExp: 4610,
          jobExp: 2840,
        },
        {
          name: "Christmas Orc",
          base: "Orc Warrior",
          race: 7,
          element: 21,
          size: 1,
          level: 24,
          hp: 1400,
          vit: 48,
          agi: 24,
          int: 25,
          dex: 34,
          luk: 10,
          minAtk: 104,
          maxAtk: 126,
          def: 10,
          mdef: 5,
          baseExp: 2610,
          jobExp: 1600,
        },
        {
          name: "Violent Myst Case",
          base: "Myst Case",
          race: 0,
          element: 3,
          size: 1,
          level: 58,
          hp: 8450,
          vit: 25,
          agi: 50,
          int: 5,
          dex: 48,
          luk: 75,
          minAtk: 460,
          maxAtk: 660,
          def: 5,
          mdef: 10,
          baseExp: 0,
          jobExp: 0,
        },
        {
          name: "Enhanced Anubis",
          base: "Anubis",
          race: 7,
          element: 94,
          size: 2,
          level: 99,
          hp: 3800000,
          vit: 180,
          agi: 60,
          int: 200,
          dex: 150,
          luk: 120,
          minAtk: 2000,
          maxAtk: 2300,
          def: 30,
          mdef: 30,
          baseExp: 660000,
          jobExp: 540000,
        },
        {
          name: "Antonio",
          race: 3,
          element: 63,
          size: 1,
          level: 10,
          hp: 10,
          vit: 1,
          agi: 1,
          int: 50,
          dex: 100,
          luk: 100,
          minAtk: 13,
          maxAtk: 20,
          def: 100,
          mdef: 0,
          baseExp: 30,
          jobExp: 20,
        },
        {
          // Crystal 1951 a 1954: solo cambian los drops.
          name: "Merry Christmas",
          race: 0,
          element: 1,
          size: 0,
          level: 1,
          hp: 15,
          vit: 1,
          agi: 1,
          int: 1,
          dex: 999,
          luk: 1,
          minAtk: 0,
          maxAtk: 0,
          def: 100,
          mdef: 99,
          baseExp: 0,
          jobExp: 0,
        },
      ],
    },
  ];

  const detailedMonsterDefinitions = new Map(
    regionDefinitions.flatMap((region) =>
      region.monsters
        .filter((monster) => monster.level !== undefined)
        .map((monster) => [monster.name, monster]),
    ),
  );

  // Monstruos que el sim ya trae con datos antiguos. Se corrigen en su sitio:
  // el id va en los enlaces guardados.
  const monsterCorrections = [
    {
      name: "Quve",
      level: 40,
      hp: 4559,
      vit: 24,
      agi: 61,
      int: 19,
      dex: 37,
      luk: 24,
      minAtk: 299,
      maxAtk: 469,
      def: 12,
      mdef: 12,
      baseExp: 4140,
      jobExp: 3060,
      race: 1,
      element: 91,
      size: 0,
    },
    {
      name: "Christmas Gobin",
      newName: "Christmas Goblin",
      level: 25,
      hp: 1176,
      vit: 25,
      agi: 53,
      int: 20,
      dex: 38,
      luk: 45,
      minAtk: 118,
      maxAtk: 140,
      def: 10,
      mdef: 5,
      baseExp: 2820,
      jobExp: 1710,
      race: 7,
      element: 41,
      size: 1,
    },
  ];

  function correctMonsters(monsters) {
    for (const fix of monsterCorrections) {
      const monster = monsters.find(
        (row) => row?.[1] === fix.name || row?.[1] === fix.newName && fix.newName,
      );
      if (!monster) {
        console.error(`[XatiyaRO] Could not find monster ${fix.name}.`);
        continue;
      }
      monster[1] = fix.newName || fix.name;
      const values = [
        fix.race,
        fix.element,
        fix.size,
        fix.level,
        fix.hp,
        fix.vit,
        fix.agi,
        fix.int,
        fix.dex,
        fix.luk,
        fix.minAtk,
        fix.maxAtk,
        fix.def,
        fix.mdef,
        fix.baseExp,
        fix.jobExp,
      ];
      values.forEach((value, i) => {
        monster[i + 2] = value;
      });
      // Flee para el 95 % y hit para el 100 %, como el resto de la tabla.
      monster[21] = fix.level + fix.agi + 20;
      monster[22] = fix.level + fix.dex + 75;
    }
  }

  const MAYA_PENDANT_ID = 55635;

  // Fire, Cold y Lightning Bolt lanzados por Hindsight -> el bolt normal.
  const HINDSIGHT_BOLTS = { 540: 51, 541: 54, 542: 56 };

  const underworldBonusItems = [
    { id: 28048, reduction: 50 },
    { id: 28028, reduction: 60 },
  ];

  let attempts = 0;

  function updateUnderworldBonusScripts(itemData, form, exorMonsterIds) {
    const mapCondition = 'if (callfunc("IsUnderworldEventMap", .@map$)) {';
    const itemScripts = [];

    for (const { id, reduction } of underworldBonusItems) {
      const item = itemData[id];
      if (!item || typeof item.script !== "string") {
        console.error(`[XatiyaRO] Could not find item script for item ${id}.`);
        continue;
      }

      const originalReduction = `bonus2 bSubRace,RC_Boss,${reduction};`;
      if (
        !item.script.includes(mapCondition) ||
        !item.script.includes(originalReduction)
      ) {
        console.error(
          `[XatiyaRO] Could not identify the Underworld Bonus script for item ${id}.`,
        );
        continue;
      }

      itemScripts.push({
        item,
        original: item.script,
        exor: item.script
          .replace(mapCondition, "if (1) {")
          .replace(
            originalReduction,
            `bonus2 bSubRace,RC_DemiHuman,${reduction};`,
          ),
      });
    }

    function syncUnderworldBonus() {
      const selectedMonster = Number(form.B_Enemy.value);
      const isExorMonster = exorMonsterIds.has(selectedMonster);
      let scriptsChanged = false;

      for (const { item, original, exor } of itemScripts) {
        const script = isExorMonster ? exor : original;
        if (item.script !== script) {
          item.script = script;
          scriptsChanged = true;
        }
      }

      if (scriptsChanged) {
        window.calc();
      }
    }

    for (const selector of [
      form.ENEMY_SORT2,
      form.ENEMY_SORT,
      form.B_Enemy,
    ]) {
      selector.addEventListener("change", syncUnderworldBonus);
    }

    syncUnderworldBonus();
  }

  function addHeadgearAndCostumeSupport(itemData, form) {
    if (
      !Array.isArray(window.Item.j_Items.sort_items) ||
      typeof window.Item.GetItemBonuses !== "function" ||
      typeof window.CalcEquipmentBonuses !== "function" ||
      typeof window.CanEquipItem !== "function" ||
      typeof window.ClickB_Item !== "function" ||
      typeof window.Etc.CheckJobCanEquip !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function"
    ) {
      throw new Error("[XatiyaRO] Could not find the equipment calculation helpers.");
    }

    const allJobs = "18446744073709551615";
    const equipmentSlots = {
      upper: window.Etc.EQP_HEAD_TOP,
      middle: window.Etc.EQP_HEAD_MID,
      lower: window.Etc.EQP_HEAD_LOW,
    };
    const costumeSlots = {
      middle: 2048,
      lower: 4096,
      garment: 8192,
    };
    const accessorySlots = {
      left: window.Etc.EQP_ACC_L,
      right: window.Etc.EQP_ACC_R,
    };
    const jobMaskBitById = new Map();

    function jobMaskBit(option) {
      const jobId = Number(option.value);
      if (jobMaskBitById.has(jobId)) {
        return jobMaskBitById.get(jobId);
      }
      for (let bit = 0; bit < 64; bit += 1) {
        const mask = (1n << BigInt(bit)).toString();
        if (window.Etc.CheckJobCanEquip(jobId, 0, mask, 63)) {
          jobMaskBitById.set(jobId, bit);
          return bit;
        }
      }
      throw new Error(
        `[XatiyaRO] Could not resolve equipment job ${option.text}.`,
      );
    }

    function jobMaskForNames(jobNames) {
      const options = [...form.A_JOB.options].filter((option) =>
        jobNames.includes(option.text),
      );
      if (options.length === 0) {
        throw new Error(
          `[XatiyaRO] Could not resolve equipment jobs: ${jobNames.join(", ")}.`,
        );
      }
      let mask = 0n;
      for (const option of options) {
        mask |= 1n << BigInt(jobMaskBit(option));
      }
      return mask.toString();
    }

    function jobMaskExcludingNames(jobNames) {
      let mask = BigInt(allJobs);
      for (const option of form.A_JOB.options) {
        if (jobNames.includes(option.text)) {
          mask &= ~(1n << BigInt(jobMaskBit(option)));
        }
      }
      return mask.toString();
    }

    const headgearDefinitions = [
      {
        id: 28022,
        name: "Incarnation Of Morocc Doll",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 30,
        level: 1,
        defence: 0,
        jobs: allJobs,
        script: "",
        note:
          "Restores 2 SP on physical kills. 3% chance to cast Critical Wounds Lv.1 " +
          "on the attacker when physically hit; at +9, this becomes Lv.3 and " +
          "grants a 5% chance to cast Lv.2 Wide Bleeding on basic attacks " +
          "(half chance with ammunition). The SP recovery and status procs " +
          "are not calculated. With Deathlord's Spell Ring: MATK +5%, plus " +
          "10% while Witch's Blessing is active. With Deathlord's Battle " +
          "Ring: ATK +5%, plus 10% while Witch's Blessing is active.",
      },
      {
        id: 5502,
        name: "Necromancer's Hood",
        locations: equipmentSlots.upper | equipmentSlots.middle,
        slots: 1,
        weight: 10,
        level: 10,
        defence: 2,
        jobs: allJobs,
        script: "",
        note: "The physical-hit Dark Strike autocast is not calculated.",
      },
      {
        id: 30144,
        name: "Snowflake Tiara",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 10,
        level: 0,
        defence: 1,
        jobs: allJobs,
        script:
          "bonus2 bSkillVariableCast,MG_FROSTDIVER,-25; " +
          "bonus2 bSkillVariableCast,WZ_FROSTNOVA,-25; " +
          "if (getrefine() >= 7) { " +
          "bonus2 bSkillVariableCast,WZ_STORMGUST,-25; " +
          "bonus2 bSkillVariableCast,WZ_WATERBALL,-25; " +
          "bonus2 bSkillAtk,WZ_STORMGUST,10; " +
          "bonus2 bSkillAtk,WZ_WATERBALL,10; " +
          "bonus2 bSkillAtk,MG_COLDBOLT,10; } " +
          "if (getrefine() >= 9) { bonus2 bIgnoreMdefRate,RC_All,10; } " +
          "bonus2 bSubEle,Ele_Wind,-30;",
        note: "Water resistance piercing is not calculated.",
      },
      {
        id: 30286,
        name: "Thanatos Veil of Agony",
        locations: equipmentSlots.middle | equipmentSlots.lower,
        slots: 1,
        weight: 10,
        level: 0,
        defence: 0,
        jobs: jobMaskForNames([
          "Thief",
          "Assassin",
          "Rogue",
          "Knight",
          "Blacksmith",
        ]),
        note: "The Critical Wounds and SP-destruction chances are not calculated.",
        script:
          "bonus2 bAddSize,Size_Small,5; " +
          "bonus2 bAddSize,Size_Medium,5; " +
          "bonus2 bAddSize,Size_Large,5;",
      },
      {
        id: 30287,
        name: "Balrog Horns",
        locations: equipmentSlots.middle,
        slots: 1,
        weight: 10,
        level: 0,
        defence: 0,
        jobs: allJobs,
        script: "bonus bAtkRate,2; bonus bMatkRate,2;",
      },
      {
        id: 30289,
        name: "Faelight Witch Hat",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 40,
        level: 90,
        defence: 2,
        jobs: allJobs,
        note:
          "Jupitel Thunder/Lord of Vermilion status effects and set SP cost are not calculated.",
        script:
          "bonus bInt,2; bonus bDex,2; " +
          "bonus2 bMagicAddEle,Ele_Wind,5+getrefine(); " +
          "bonus bVariableCastrate,-getrefine();",
      },
      {
        id: 30297,
        name: "Beelzebub's Sovereign Crown",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 50,
        level: 50,
        defence: 4,
        jobs: allJobs,
        script:
          "bonus bInt,3; bonus bDex,2; bonus bDelayrate,-getrefine(); " +
          "if (getrefine() >= 7) { bonus bInt,2; }",
      },
      {
        id: 30298,
        name: "Maestro's Top Hat",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 40,
        level: 50,
        defence: 2,
        jobs: allJobs,
        script:
          "bonus bAgi,4; bonus bDex,3; " +
          "bonus bCritical,getrefine(); bonus bLongAtkRate,getrefine();",
      },
      {
        id: 30312,
        name: "Night Sparrow Cap",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 50,
        level: 50,
        defence: 5,
        jobs: jobMaskForNames([
          "Knight",
          "Assassin",
          "Crusader",
          "Bard",
          "Dancer",
          "Gunslinger",
          "Ninja",
        ]),
        note:
          "Spiral Pierce, skill after-cast delay and SP cost effects are not calculated.",
        script:
          "bonus bStr,3; bonus bDex,3; " +
          "bonus2 bSkillAtk,ASC_BREAKER,5; " +
          "bonus2 bSkillAtk,PA_SHIELDCHAIN,5; " +
          "bonus2 bSkillAtk,BA_MUSICALSTRIKE,5; " +
          "bonus2 bSkillAtk,DC_THROWARROW,5; " +
          "bonus2 bSkillAtk,GS_FULLBUSTER,5; " +
          "bonus2 bSkillAtk,NJ_HUUMA,5; " +
          "bonus2 bSkillVariableCast,ASC_BREAKER,-20; " +
          "bonus2 bSkillVariableCast,PA_SHIELDCHAIN,-20; " +
          "bonus2 bSkillVariableCast,BA_MUSICALSTRIKE,-20; " +
          "bonus2 bSkillVariableCast,DC_THROWARROW,-20; " +
          "bonus2 bSkillVariableCast,GS_FULLBUSTER,-20; " +
          "bonus2 bSkillVariableCast,NJ_HUUMA,-20; " +
          "if (getrefine() >= 9) { " +
          "bonus bStr,1; bonus bDex,1; " +
          "bonus2 bSkillAtk,ASC_BREAKER,5; " +
          "bonus2 bSkillAtk,PA_SHIELDCHAIN,5; " +
          "bonus2 bSkillAtk,BA_MUSICALSTRIKE,5; " +
          "bonus2 bSkillAtk,DC_THROWARROW,5; " +
          "bonus2 bSkillAtk,GS_FULLBUSTER,5; " +
          "bonus2 bSkillAtk,NJ_HUUMA,5; " +
          "bonus2 bSkillVariableCast,ASC_BREAKER,-5; " +
          "bonus2 bSkillVariableCast,PA_SHIELDCHAIN,-5; " +
          "bonus2 bSkillVariableCast,BA_MUSICALSTRIKE,-5; " +
          "bonus2 bSkillVariableCast,DC_THROWARROW,-5; " +
          "bonus2 bSkillVariableCast,GS_FULLBUSTER,-5; " +
          "bonus2 bSkillVariableCast,NJ_HUUMA,-5; }",
      },
      {
        id: 30313,
        name: "Black Magician Hat",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 30,
        level: 50,
        defence: 2,
        jobs: jobMaskForNames(["Magician", "Wizard", "Sage", "Soul Linker"]),
        note:
          "Darkness Soul Strike uses Soul Strike's damage formula with Shadow element. Soul Strike and Darkness Soul Strike receive 50% after-cast delay reduction. Enable Curse under Debuffs on Enemy to apply +20% skill damage, plus another 10% per 3 refine levels. Curse infliction, other status effects and SP cost effects are not calculated.",
        script:
          "bonus bInt,3; bonus bDex,3; " +
          "bonus2 bSkillAtk,MG_SOULSTRIKE,20;",
      },
      // Parche 121. Peso en décimas, como en los ítems del sim.
      {
        id: 30317,
        name: "Horns of Aries",
        locations: equipmentSlots.middle,
        slots: 1,
        weight: 100,
        level: 0,
        defence: 0,
        jobs: allJobs,
        ownScript: true,
        note:
          "For every 15 base STR (base DEX for bows, firearms, instruments and whips), restores 6% of the damage lost to the weapon's size penalty, up to 36%. For every 33 base INT, minimum MATK gains 4% of the gap to maximum MATK, up to 12%. From the item text; not verified on the server.",
        script: "bonus bAtkRate,3; bonus bMatkRate,3;",
      },
      {
        id: 30318,
        name: "Surveyor's Binoculars",
        locations: equipmentSlots.middle,
        slots: 1,
        weight: 100,
        level: 0,
        defence: 0,
        jobs: allJobs,
        ownScript: true,
        script: "bonus bDex,1;",
      },
      {
        id: 30319,
        name: "Cat Ear Receivers",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 200,
        level: 50,
        defence: 3,
        jobs: allJobs,
        ownScript: true,
        note:
          "For every 10% equipment resistance to the target's property, physical and magical damage +2%, up to 1% per refine. With a Wavelength Visor: 2% resistance to its element per refine, and +4% damage of that element per 2 refines. Resistance typed in Additional Effects does not count. From the item text; not verified on the server.",
        script: "bonus bDex,3;",
      },
      {
        id: 30320,
        name: "Azure Oath",
        locations: equipmentSlots.upper,
        slots: 1,
        weight: 300,
        level: 50,
        defence: 4,
        jobs: allJobs,
        ownScript: true,
        note:
          "For every 3 Crit from LUK and equipment (before the katar bonus), basic attacks and noncritical skill hits deal +1% physical damage, up to 3% per refine. Crit from skills, buffs, food or Additional Effects does not count, nor does the LUK they give. Measured with Sonic Blow.",
        script: "bonus bCritical,getrefine();",
      },
      {
        id: 29544,
        name: "Sigrun's Wings",
        locations: equipmentSlots.middle,
        slots: 1,
        weight: 10,
        level: 0,
        defence: 1,
        jobs: allJobs,
        note:
          "Swordman, Merchant, Thief and Taekwon (not Soul Linker): STR +1. " +
          "Magician, Acolyte, Soul Linker and Ninja: INT +1. " +
          "Archer and Gunslinger: ranged physical damage +1%. " +
          "Novice and Super Novice: MaxHP +60, MaxSP +30.",
        script:
          "if(Class==Job_Soul_Linker||Class==Job_Ninja||BaseClass==Job_Mage||BaseClass==Job_Acolyte) bonus bInt,1; " +
          "else if(BaseClass==Job_Swordman||BaseClass==Job_Merchant||BaseClass==Job_Thief||BaseClass==Job_Taekwon) bonus bStr,1; " +
          "else if(BaseClass==Job_Archer||BaseClass==Job_Gunslinger||Class==Job_Gunslinger) bonus bLongAtkRate,1; " +
          "else if(BaseJob==Job_Novice||BaseJob==Job_SuperNovice) { bonus bMaxHP,60; bonus bMaxSP,30; }",
      },
    ];

    const costumeDefinitions = [
      {
        id: 30201,
        name: "Costume: Heavenly Dark Flame",
        locations: costumeSlots.middle,
        script: "bonus2 bSubEle,Ele_Fire,5;",
      },
      {
        id: 30202,
        name: "Costume: Glast Heim Spectator",
        locations: costumeSlots.lower,
        script: "bonus bBaseAtk,10; bonus bMatk,10; bonus bDelayrate,-5;",
      },
      {
        id: 30220,
        name: "Costume Eremes Scarf",
        locations: costumeSlots.lower,
        script: "bonus bVariableCastrate,-5; bonus bBaseAtk,20;",
      },
      {
        id: 30233,
        name: "Costume: Spirit Whispers",
        locations: costumeSlots.middle,
        condition: "base-int-95",
        activeScript: "bonus2 bResEff,Eff_Stun,2000;",
      },
      {
        id: 30242,
        name: "Costume: Kali's Scarf",
        locations: costumeSlots.lower,
        script: "bonus bCritical,3; bonus bCritAtkRate,5;",
      },
      {
        id: 30265,
        name: "Costume: Lunatic Muffler",
        locations: costumeSlots.lower,
        script: "bonus bMaxHP,500; bonus bHealPower2,5;",
      },
      {
        id: 30266,
        name: "Costume: Azure Mage's Scarf",
        locations: costumeSlots.lower,
        note:
          "Adds +5% magical damage with any attack element. Multiplies with the Wavelength Visor bonus.",
        // El +5% mágico se aplica en BattleMagicCalc como factor aparte; aquí
        // solo queda el bono de caste.
        script: "bonus bVariableCastrate,-3;",
      },
      {
        id: 30267,
        name: "Costume: Scratching Cat",
        locations: costumeSlots.middle,
        script: "bonus2 bSubSize,Size_Medium,3;",
      },
      {
        id: 30282,
        name: "Costume: Golden Light Cross",
        locations: costumeSlots.lower,
        jobs: jobMaskExcludingNames([
          "Merchant",
          "Blacksmith",
          "Alchemist",
          "High Merchant",
          "Whitesmith",
          "Creator",
          "Thief",
          "Assassin",
          "Rogue",
          "High Thief",
          "Assassin Cross",
          "Stalker",
        ]),
        script:
          "bonus bInt,2; bonus bMaxSPrate,5; bonus bDelayrate,-5; " +
          "bonus bHealPower,10;",
      },
      {
        id: 30285,
        name: "Costume: Niflheim Nightbloom",
        locations: costumeSlots.garment,
        note: "Movement-speed and SP-consumption bonuses are not calculated.",
        script: "bonus bUseSPrate,-10;",
      },
      {
        id: 30288,
        name: "Costume: Alucard's Mantle",
        locations: costumeSlots.lower,
        note: "The chance to absorb dealt damage as HP is not calculated.",
        script: "bonus bAspd,1; bonus bFlee,15; bonus2 bHPDrainRate,1,1;",
      },
      {
        id: 30294,
        name: "Costume: Hydro Wavelength Visor",
        locations: costumeSlots.middle,
        note:
          "Increases Water-property spell damage by 5% and Water-property physical damage by 5%. Adds 10% Stun resistance. The +5% applies only while the attack element is Water; it multiplies with Azure Mage's Scarf.",
        script: "bonus2 bResEff,Eff_Stun,1000;",
      },
      {
        id: 30295,
        name: "Costume: Aero Wavelength Visor",
        locations: costumeSlots.middle,
        note:
          "Increases Wind-property spell damage by 5% and Wind-property physical damage by 5%. Adds 10% Confusion resistance. The +5% applies only while the attack element is Wind; it multiplies with Azure Mage's Scarf.",
        script: "bonus2 bResEff,Eff_Confusion,1000;",
      },
      {
        id: 30296,
        name: "Costume: Pyro Wavelength Visor",
        locations: costumeSlots.middle,
        note:
          "Increases Fire-property spell damage by 5% and Fire-property physical damage by 5%. Adds 10% Bleeding resistance. The +5% applies only while the attack element is Fire; it multiplies with Azure Mage's Scarf.",
        script: "bonus2 bResEff,Eff_Bleeding,1000;",
      },
      {
        id: 30315,
        name: "Costume: Appraiser's Shades",
        locations: costumeSlots.middle,
        note:
          "For every 11 hard DEF of the target, +1% damage on physical attacks that use the weapon or ammunition property (not Asura Strike, shield skills, Holy Cross, Acid Terror and the like). For every 11 hard MDEF, +1% magical damage. From the item text; not verified on the server.",
        script: "",
      },
      {
        id: 30316,
        name: "Costume: Little Fox Guardian",
        locations: costumeSlots.lower,
        level: 50,
        note:
          "Fox's Vigil (30% less damage from monsters for 0.6 seconds after being hit) is not calculated.",
        script: "bonus bBaseAtk,5; bonus bMatk,5; bonus bMaxHP,300;",
      },
      {
        id: 30310,
        name: "Costume: Cat Eyes",
        locations: costumeSlots.middle,
        script: "",
        note: "Cat Vision's active effect is not calculated by the simulator.",
      },
      {
        id: 30311,
        name: "Costume: Gerhard Von Devi Bag",
        locations: costumeSlots.garment,
        condition: "eligible-pet-loyal",
        note:
          "Requires an eligible pet set to Loyal. Intimacy-loss reduction is not calculated. Menblatt's Kyrie Eleison upkeep is not simulated.",
        activeScript:
          "bonus bStr,1; bonus bInt,1; " +
          "bonus bMaxHPrate,3; bonus bMaxSPrate,3;",
      },
    ];

    const accessoryDefinitions = [
      {
        id: 28059,
        name: "Deathlord's Spell Ring",
        locations: window.Etc.EQP_ACC,
        slots: 1,
        weight: 10,
        level: 80,
        defence: 0,
        jobs: allJobs,
        script: "bonus bInt,2;",
        note:
          "With Incarnation Of Morroc Doll: MATK +5%, plus 10% while Witch's Blessing is active.",
      },
      {
        id: 28060,
        name: "Deathlord's Battle Ring",
        locations: window.Etc.EQP_ACC,
        slots: 1,
        weight: 10,
        level: 80,
        defence: 0,
        jobs: allJobs,
        script: "bonus bStr,2;",
        note:
          "With Incarnation Of Morroc Doll: ATK +5%, plus 10% while Witch's Blessing is active.",
      },
      {
        id: MAYA_PENDANT_ID,
        name: "Maya's Heirloom Pendant",
        locations: window.Etc.EQP_ACC,
        slots: 1,
        weight: 10,
        level: 90,
        defence: 0,
        jobs: allJobs,
        script: "bonus bDex,2;",
        note:
          "Only with Port Malaya monsters: 5% more physical and magical damage dealt, 5% less damage taken and 5% more experience.",
      },
    ];

    const itemTemplate =
      itemData[30220] ||
      itemData[30201] ||
      Object.values(itemData).find((item) => item.type === 5);
    if (!itemTemplate) {
      throw new Error("[XatiyaRO] Could not find an equipment item template.");
    }

    function addItemRecord(definition, locations, jobs, isCostume) {
      if (itemData[definition.id]) {
        return itemData[definition.id];
      }
      const item = {
        ...itemTemplate,
        id: definition.id,
        name_japanese: definition.name,
        type: 5,
        subtype: 0,
        slots: isCostume ? 0 : definition.slots,
        weight: definition.weight || 0,
        equip_level_min: definition.level || 0,
        equip_jobs: jobs || allJobs,
        equip_upper: 63,
        equip_locations: locations,
        weapon_level: 0,
        atk: 0,
        matk: 0,
        defence: definition.defence || 0,
        script: definition.script || definition.activeScript || "",
      };
      itemData[definition.id] = item;
      return item;
    }

    for (const definition of headgearDefinitions) {
      const item = addItemRecord(
        definition,
        definition.locations,
        definition.jobs,
        false,
      );
      // Parte del efecto se calcula aquí: si el sim añade el ítem con su
      // propio script, el nuestro lo sustituye para no contarlo dos veces.
      if (definition.ownScript) {
        item.script = definition.script;
      }
    }
    for (const definition of costumeDefinitions) {
      const item = addItemRecord(
        definition,
        definition.locations,
        definition.jobs || allJobs,
        true,
      );
      // Sobrescribe script/localización aunque el ítem ya exista en el sim.
      item.script = definition.script || definition.activeScript || "";
      item.equip_locations = definition.locations;
      if (definition.name) {
        item.name_japanese = definition.name;
      }
    }
    for (const definition of accessoryDefinitions) {
      addItemRecord(
        definition,
        definition.locations,
        definition.jobs || allJobs,
        false,
      );
    }

    const sortItems = window.Item.j_Items.sort_items;
    for (const definition of [
      ...headgearDefinitions,
      ...costumeDefinitions,
      ...accessoryDefinitions,
    ]) {
      if (!sortItems.includes(definition.id)) {
        sortItems.push(definition.id);
      }
    }
    sortItems.sort((leftId, rightId) =>
      itemData[leftId].name_japanese.localeCompare(
        itemData[rightId].name_japanese,
      ),
    );

    function insertEquipmentOption(select, item, note) {
      const value = String(item.id);
      if ([...select.options].some((option) => option.value === value)) {
        return;
      }
      const label =
        item.name_japanese + (item.slots > 0 ? ` [${item.slots}]` : "");
      const option = new Option(label, value);
      if (note) {
        option.title = note;
      }
      const before = [...select.options].find(
        (existing) =>
          existing.value !== select.options[0].value &&
          existing.text.localeCompare(label) > 0,
      );
      select.add(option, before || null);
    }

    const additionalHeadgearIds = new Set([
      5022, 5171, 5398, 5808, 30259, 30260, 30279, 30280, 30281,
      ...headgearDefinitions.map(({ id }) => id),
    ]);
    const headgearById = new Map(
      headgearDefinitions.map((definition) => [definition.id, definition]),
    );
    for (const id of additionalHeadgearIds) {
      const item = itemData[id];
      if (!item) {
        continue;
      }
      for (const [slotName, slotMask] of Object.entries(equipmentSlots)) {
        const select = {
          upper: form.A_head1,
          middle: form.A_head2,
          lower: form.A_head3,
        }[slotName];
        if (
          item.equip_locations & slotMask &&
          window.CanEquipItem(item, slotMask)
        ) {
          const definition = headgearById.get(id);
          insertEquipmentOption(select, item, definition && definition.note);
        }
      }
    }

    for (const definition of accessoryDefinitions) {
      const item = itemData[definition.id];
      for (const [slotName, select] of [
        ["left", form.A_acces1],
        ["right", form.A_acces2],
      ]) {
        const slotMask = accessorySlots[slotName];
        if (
          item.equip_locations & slotMask &&
          window.CanEquipItem(item, slotMask)
        ) {
          insertEquipmentOption(select, item, definition.note);
        }
      }
    }

    const costumeById = new Map(
      costumeDefinitions.map((definition) => [definition.id, definition]),
    );
    const wavelengthVisorElements = new Map([
      [30294, Number(window.Etc.Ele_Water)],
      [30295, Number(window.Etc.Ele_Wind)],
      [30296, Number(window.Etc.Ele_Fire)],
    ]);
    if (
      [...wavelengthVisorElements.values()].some(
        (element) => !Number.isInteger(element),
      )
    ) {
      throw new Error(
        "[XatiyaRO] Could not identify the Wavelength Visor elements.",
      );
    }
    const headgearHiddenSlotEnchant = form.elements.namedItem("A_HSE_HEAD1");
    if (
      !headgearHiddenSlotEnchant ||
      headgearHiddenSlotEnchant.tagName !== "SELECT"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the headgear hidden-slot enchant selector.",
      );
    }
    function disableHeadgearHiddenSlotEnchant() {
      headgearHiddenSlotEnchant.value = "0";
      headgearHiddenSlotEnchant.hidden = true;
    }

    disableHeadgearHiddenSlotEnchant();

    const costumeFields = [];
    const costumeRows = [
      ["middle", "Middle Costume", 3, form.A_head2],
      ["lower", "Lower Costume", 4, form.A_head3],
      ["garment", "Garment Costume", 7, form.A_shoulder],
    ];
    for (const [
      slotName,
      costumeName,
      equipmentIndex,
      equipmentSelect,
    ] of costumeRows) {
      const equipmentCell = equipmentSelect.closest("td");
      if (!equipmentCell) {
        throw new Error(
          `[XatiyaRO] Could not find the ${slotName} equipment slot.`,
        );
      }
      equipmentCell.classList.add("xro-costume-equipment-row");
      const select = document.createElement("select");
      select.id = `XRO_Costume_${slotName}`;
      select.name = select.id;
      select.className = "xro-costume-select";
      select.add(new Option(`(No ${costumeName})`, "0"));

      equipmentCell.append(select);
      costumeFields.push({ select, equipmentIndex, slotName });
      select.addEventListener("change", () => {
        syncCostumeSlotRestrictions();
        if (Number(select.value)) {
          window.ClickB_Item(select.value, select);
        }
        window.calc();
      });
    }

    const middleCostumeSelect = costumeFields.find(
      (field) => field.slotName === "middle",
    ).select;
    const lowerCostumeSelect = costumeFields.find(
      (field) => field.slotName === "lower",
    ).select;
    function syncCostumeSlotRestrictions() {
      const scratchingCatSelected =
        Number(middleCostumeSelect.value) === 30267;
      if (scratchingCatSelected) {
        lowerCostumeSelect.value = "0";
      }
      lowerCostumeSelect.disabled = scratchingCatSelected;
    }

    const costumeStyle = document.createElement("style");
    costumeStyle.textContent =
      ".xro-costume-equipment-row{display:flex;flex-wrap:wrap;" +
      "gap:6px 12px;align-items:center;}" +
      ".xro-costume-select{width:210px;max-width:100%;}";
    document.head.append(costumeStyle);

    const originalHeadgearScripts = new Map(
      headgearDefinitions.map((definition) => [
        definition.id,
        itemData[definition.id].script,
      ]),
    );
    const eligiblePetIds = new Set([
      1014, 1026, 1029, 1056, 1063, 1077, 1101, 1107, 1109, 1110, 1155,
      1170, 1188, 1200, 1275, 1208, 1382, 1385, 1879, 1963, 2210, 1040,
      1143, 1148, 1179, 1299, 1370, 1374, 1379, 1404, 1416, 1495, 1504,
      1505, 1513, 1519, 1586, 1630, 1837, 1096, 1307, 2995, 1814, 1159,
      2313, 2363,
    ]);

    function refreshCostumeOptions() {
      for (const { select, slotName } of costumeFields) {
        const selectedId = select.value;
        while (select.options.length > 1) {
          select.remove(1);
        }
        const availableItems = costumeDefinitions
          .filter(
            (definition) =>
              definition.locations & costumeSlots[slotName] &&
              window.CanEquipItem(
                itemData[definition.id],
                costumeSlots[slotName],
              ),
          )
          .map((definition) => itemData[definition.id])
          .sort((left, right) =>
            left.name_japanese.localeCompare(right.name_japanese),
          );
        for (const item of availableItems) {
          const option = new Option(item.name_japanese, item.id);
          const definition = costumeById.get(item.id);
          if (definition.note) {
            option.title = definition.note;
          }
          select.add(option);
        }
        select.value = [...select.options].some(
          (option) => option.value === selectedId,
        )
          ? selectedId
          : "0";
      }
      syncCostumeSlotRestrictions();
    }

    refreshCostumeOptions();
    form.A_JOB.addEventListener("change", () => {
      window.setTimeout(() => {
        refreshCostumeOptions();
        window.calc();
      }, 0);
    });

    function selectedPetId() {
      const petSelect = form.elements.namedItem("A8_Pet");
      if (petSelect) {
        return Number(petSelect.value) || 0;
      }
      return Number(window.n_A_Buf8 && window.n_A_Buf8[0]) || 0;
    }

    function updateHeadgearScripts() {
      const refine = Number(form.A_HEAD_REFINE.value) || 0;
      const selectedCostumeGarment = Number(
        costumeFields.find((field) => field.select.name === "XRO_Costume_garment")
          .select.value,
      );
      const selectedMiddleHeadgear = Number(form.A_head2.value);
      const selectedLowerHeadgear = Number(form.A_head3.value);
      const selectedAccessoryIds = [
        Number(form.A_acces1.value),
        Number(form.A_acces2.value),
      ];
      const currentStr = Number(form.A_STR.value) || 0;
      const currentInt = Number(form.A_INT.value) || 0;

      for (const [id, originalScript] of originalHeadgearScripts) {
        let script = originalScript;
        if (id === 28022 && Number(form.A_head1.value) === id) {
          if (selectedAccessoryIds.includes(28059)) {
            script += " bonus bMatkRate,5;";
          }
          if (selectedAccessoryIds.includes(28060)) {
            script += " bonus bAtkRate,5;";
          }
        }
        if (id === 30319 && Number(form.A_head1.value) === id && refine > 0) {
          const element = wavelengthVisorElements.get(
            Number(middleCostumeSelect.value),
          );
          if (element !== undefined) {
            script += ` bonus2 bSubEle,${element},${2 * refine};`;
          }
        }
        if (id === 30287) {
          const ignoredDef = Math.floor(currentStr / 14);
          const ignoredMdef = Math.floor(currentInt / 14);
          if (ignoredDef > 0) {
            script += ` bonus2 bIgnoreDefRate,RC_All,${ignoredDef};`;
          }
          if (ignoredMdef > 0) {
            script += ` bonus2 bIgnoreMdefRate,RC_All,${ignoredMdef};`;
          }
        }
        if (
          id === 30289 &&
          Number(form.A_head1.value) === id &&
          selectedCostumeGarment === 30285 &&
          refine >= 9
        ) {
          script +=
            " bonus bMatkRate,5; bonus bDelayrate,-10; bonus bUseSPrate,10;";
        }
        if (
          id === 30297 &&
          Number(form.A_head1.value) === id &&
          selectedMiddleHeadgear === 30280 &&
          refine >= 9
        ) {
          script +=
            " bonus bAspd,1; bonus bDelayrate,-5; " +
            "bonus2 bSkillAtk,AM_ACIDTERROR,10; " +
            "bonus2 bSkillAtk,CR_ACIDDEMONSTRATION,10;";
        }
        if (
          id === 30298 &&
          Number(form.A_head1.value) === id &&
          selectedLowerHeadgear === 30190 &&
          refine >= 9
        ) {
          script +=
            " bonus bAspd,1; bonus2 bSkillAtk,SN_SHARPSHOOTING,10;";
        }
        if (id === 30313) {
          const refineSteps = Math.floor(refine / 3);
          if (refineSteps > 0) {
            script +=
              ` bonus bMatkRate,${refineSteps * 2};` +
              ` bonus2 bSkillAtk,MG_SOULSTRIKE,${refineSteps * 10};`;
          }
        }
        if (
          id === 30312 &&
          Number(form.A_head1.value) === id &&
          selectedMiddleHeadgear === 30287 &&
          refine >= 9
        ) {
          script += " bonus bMaxSPrate,5;";
        }
        if (
          id === 30313 &&
          Number(form.A_head1.value) === id &&
          selectedMiddleHeadgear === 30287 &&
          refine >= 9
        ) {
          script += " bonus bMatkRate,5;";
        }
        if (itemData[id].script !== script) {
          itemData[id].script = script;
        }
      }
    }

    function syncEnemyCurseState(targetIsCursed) {
      const enemyDebuffs = window.n_B_IJYOU;
      if (!Array.isArray(enemyDebuffs) || enemyDebuffs.length <= 10) {
        throw new Error("[XatiyaRO] Could not read the target's Curse debuff.");
      }
      enemyDebuffs[10] = targetIsCursed;
    }

    function appendCursedTargetDamageBonus() {
      if (Number(form.A_head1.value) !== 30313) {
        return;
      }

      const enemyDebuffs = window.n_B_IJYOU;
      if (!Array.isArray(enemyDebuffs) || enemyDebuffs.length <= 10) {
        throw new Error("[XatiyaRO] Could not read the target's Curse debuff.");
      }
      const curseControl = form.elements.namedItem("B_IJYOU10");
      const targetIsCursed =
        curseControl && typeof curseControl.checked === "boolean"
          ? curseControl.checked
          : Boolean(enemyDebuffs[10]);
      syncEnemyCurseState(targetIsCursed);
      if (!targetIsCursed) {
        return;
      }

      const refineSteps = Math.floor(
        (Number(form.A_HEAD_REFINE.value) || 0) / 3,
      );
      const bonuses = window.Item.GetItemBonuses(
        {
          ...itemData[30313],
          script: `bonus2 bSkillAtk,MG_SOULSTRIKE,${20 + refineSteps * 10};`,
        },
        undefined,
      );
      const headgearBonuses = window.n_A_EquipBonus[2];
      if (!bonuses.length || !Array.isArray(headgearBonuses)) {
        throw new Error(
          "[XatiyaRO] Could not apply the cursed-target Soul Strike bonus.",
        );
      }
      headgearBonuses.push(...bonuses);
    }

    function appendCostumeBonuses() {
      const selectedPet = selectedPetId();
      for (const { select, equipmentIndex, slotName } of costumeFields) {
        const itemId = Number(select.value);
        if (itemId === 0) {
          continue;
        }
        const item = itemData[itemId];
        const definition = costumeById.get(itemId);
        if (!item || !definition) {
          throw new Error(`[XatiyaRO] Could not find costume item ${itemId}.`);
        }
        if (!window.CanEquipItem(item, costumeSlots[slotName])) {
          continue;
        }

        let script = item.script;
        if (definition.condition === "base-int-95") {
          script =
            Number(form.A_INT.value) >= 95
              ? definition.activeScript
              : "";
        } else if (
          definition.condition === "eligible-pet" ||
          definition.condition === "eligible-pet-loyal"
        ) {
          script =
            selectedPet > 0 &&
            eligiblePetIds.has(selectedPet) &&
            isPetLoyal()
              ? definition.activeScript
              : "";
        }
        if (script) {
          const bonuses = window.Item.GetItemBonuses(
            { ...item, script },
            undefined,
          );
          window.n_A_EquipBonus[equipmentIndex].push(...bonuses);
        }
      }
    }

    // Horns of Aries. calc() lee m_WeaponSize después de StAllCalc, así que la
    // tabla se ajusta aquí, siempre desde los valores originales.
    const originalWeaponSizes = window.Etc.m_WeaponSize.map((row) => [...row]);
    // Arco, instrumento, látigo y armas de fuego.
    const dexWeaponTypes = new Set([10, 14, 15, 17, 18, 19, 20, 21]);
    function applyHornsOfAriesSizePenalty() {
      const equipped = Number(form.A_head2.value) === 30317;
      const restored = (stat) =>
        equipped ? Math.min(36, 6 * Math.floor((Number(stat) || 0) / 15)) : 0;
      const byStr = restored(form.A_STR.value);
      const byDex = restored(form.A_DEX.value);
      originalWeaponSizes.forEach((row, weaponType) => {
        const percent = dexWeaponTypes.has(weaponType) ? byDex : byStr;
        row.forEach((rate, size) => {
          window.Etc.m_WeaponSize[weaponType][size] =
            Math.round(100 * rate * 100 + (1 - rate) * 100 * percent) / 10000;
        });
      });
    }

    function raiseHornsOfAriesMinimumMatk() {
      if (Number(form.A_head2.value) !== 30317) {
        return;
      }
      const percent = Math.min(
        12,
        4 * Math.floor((Number(form.A_INT.value) || 0) / 33),
      );
      if (percent <= 0) {
        return;
      }
      // El sim guarda el máximo menos 1 cuando mínimo y máximo difieren.
      for (const matk of [window.n_A_MATK, window.BK_n_A_MATK]) {
        if (!Array.isArray(matk) || matk[0] === matk[2]) {
          continue;
        }
        matk[0] += Math.floor(((matk[2] + 1 - matk[0]) * percent) / 100);
        matk[1] = (matk[0] + matk[2]) / 2;
      }
      const [minimum, , maximum] = window.n_A_MATK;
      if (minimum !== maximum) {
        window.myInnerHtml("A_MATK", `${minimum}~${maximum + 1}`, 0);
      }
    }

    const originalStAllCalc = window.StAllCalc;
    window.StAllCalc = function (...args) {
      const result = originalStAllCalc.apply(this, args);
      raiseHornsOfAriesMinimumMatk();
      return result;
    };

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      updateHeadgearScripts();
      applyHornsOfAriesSizePenalty();
      const result = originalCalcEquipmentBonuses.apply(this, args);
      appendCursedTargetDamageBonus();
      appendCostumeBonuses();
      return result;
    };

    const itemNotesById = new Map(
      [...headgearDefinitions, ...costumeDefinitions, ...accessoryDefinitions]
        .filter((definition) => definition.note)
        .map((definition) => [definition.id, definition.note]),
    );
    const originalGetItemDescription = window.Item.GetItemDescription.bind(
      window.Item,
    );
    const getItemDescriptionWithNotes = function (item, ...args) {
      let description = originalGetItemDescription(item, ...args);
      const note = item && itemNotesById.get(Number(item.id));
      if (note) {
        if (description) {
          description += "<BR>";
        }
        description += note;
      }
      return description;
    };
    try {
      Object.defineProperty(window.Item, "GetItemDescription", {
        configurable: true,
        enumerable: true,
        writable: true,
        value: getItemDescriptionWithNotes,
      });
    } catch (error) {
      // Si Item.GetItemDescription es solo getter, enriquecemos el panel al mostrarlo.
      const originalUpdateCurrentItemInfoPanel =
        window.UpdateCurrentItemInfoPanel;
      if (typeof originalUpdateCurrentItemInfoPanel === "function") {
        window.UpdateCurrentItemInfoPanel = function (itemId, ...args) {
          const result = originalUpdateCurrentItemInfoPanel.call(
            this,
            itemId,
            ...args,
          );
          const note = itemNotesById.get(Number(itemId));
          const descriptionElement = document.getElementById("B_SETUMEI");
          if (note && descriptionElement) {
            if (descriptionElement.innerHTML) {
              descriptionElement.innerHTML += "<BR>";
            }
            descriptionElement.innerHTML += note;
          }
          return result;
        };
      } else {
        console.error(
          "[XatiyaRO] Could not attach item description notes.",
          error,
        );
      }
    }

    const originalBattleCalc = window.BattleCalc;
    const originalBattleMagicCalc = window.BattleMagicCalc;
    if (
      typeof originalBattleCalc !== "function" ||
      typeof originalBattleMagicCalc !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Wavelength Visor damage calculation helpers.",
      );
    }
    function wavelengthVisorBonusPercent() {
      const visorId = Number(middleCostumeSelect.value);
      const visorElement = wavelengthVisorElements.get(visorId);
      const visor = itemData[visorId];
      if (
        visorElement !== Number(window.n_A_Weapon_element) ||
        !visor ||
        !window.CanEquipItem(visor, costumeSlots.middle)
      ) {
        return 0;
      }
      return 5;
    }

    function azureMageScarfBonusPercent() {
      const scarfId = Number(lowerCostumeSelect.value);
      const scarf = itemData[scarfId];
      if (
        scarfId !== 30266 ||
        !scarf ||
        !window.CanEquipItem(scarf, costumeSlots.lower)
      ) {
        return 0;
      }
      return 5;
    }

    function headRefine() {
      return Number(form.A_HEAD_REFINE.value) || 0;
    }

    // Solo equipo, cartas incluidas: ni buffs ni Additional Effects.
    function sumEquipmentBonuses(callback) {
      window.IterateOverAllEquipBonuses(callback, false, true);
    }

    function catEarReceiversBonusPercent() {
      if (Number(form.A_head1.value) !== 30319) {
        return 0;
      }
      const refine = headRefine();
      const targetElement = Math.floor(Number(window.n_B[3]) / 10);
      const resistances = {};
      sumEquipmentBonuses((bonus) => {
        if (bonus[0] === 51) {
          window.Etc.SetPlusValueByElement(resistances, bonus[1], bonus[2]);
        }
      });
      const resistance =
        Number(window.Etc.GetValueByElement(resistances, targetElement)) || 0;
      const byResistance = Math.min(
        refine,
        2 * Math.max(0, Math.floor(resistance / 10)),
      );
      // Mismo elemento y visor que el 5% propio del Wavelength Visor.
      const bySet =
        wavelengthVisorBonusPercent() > 0 ? 4 * Math.floor(refine / 2) : 0;
      return byResistance + bySet;
    }

    // LUK sin bufos: base, job, equipo (cartas incluidas) y encantamientos.
    function lukWithoutBuffs() {
      let luk = Number(window.n_A_BaseLUK) || 0;
      const jobLevel = Number(form.A_JobLV.value) || 0;
      const jobTables = [window.Etc.m_Job[window.n_A_JOB]];
      if (Number(window.n_A_JOB) === 0 && window.n_Reborn) {
        jobTables.push(window.Etc.m_Job[34]);
      }
      // Pares [nivel de job, stat]; el 5 es LUK y "n" cierra la lista.
      for (const table of jobTables) {
        for (let i = 0; table[i] !== "n" && table[i] <= jobLevel; i += 2) {
          luk += table[i + 1] === 5 ? 1 : 0;
        }
      }
      for (const name of ["A_HSE", "A_HSE_HEAD1"]) {
        const enchant = Number(form.elements.namedItem(name)?.value) || 0;
        luk += enchant >= 51 && enchant <= 59 ? enchant % 10 : 0;
      }
      return luk;
    }

    function azureOathBonusPercent() {
      const isSkillCritical =
        Number(window.n_A_ActiveSkill) !== 0 && Number(window.wCriTyuu) === 1;
      if (Number(form.A_head1.value) !== 30320 || isSkillCritical) {
        return 0;
      }
      let equipmentCrit = 0;
      let luk = lukWithoutBuffs();
      // BetterSim guarda en el hueco 20 comidas y otros efectos: no es equipo.
      const effects = new Set(window.n_A_EquipBonus[20]);
      sumEquipmentBonuses((bonus) => {
        if (effects.has(bonus)) {
          return;
        }
        if (bonus[0] === 10) {
          equipmentCrit += Number(bonus[1]) || 0;
        } else if (bonus[0] === 6 || bonus[0] === 7) {
          // LUK y todos los stats.
          luk += Number(bonus[1]) || 0;
        }
      });
      // En décimas, como base_status.cri en Hercules.
      const crit = 10 + Math.floor((luk * 10) / 3) + 10 * equipmentCrit;
      return Math.min(3 * headRefine(), Math.max(0, Math.floor(crit / 30)));
    }

    // Skills físicas con elemento propio en skill_db.conf pre-re.
    const ownElementSkills = new Set([
      7, 17, 19, 86, 158, 159, 161, 193, 197, 244, 248, 284, 306, 307, 321,
      324, 384, 405, 423, 438,
    ]);
    function appraisersShadesBonusPercent(isMagic) {
      if (
        Number(middleCostumeSelect.value) !== 30315 ||
        (!isMagic && ownElementSkills.has(Number(window.n_A_ActiveSkill)))
      ) {
        return 0;
      }
      const defence = Number(window.n_B[isMagic ? 15 : 14]) || 0;
      return Math.max(0, Math.floor(defence / 11));
    }

    function physicalGearBonusPercent() {
      return (
        wavelengthVisorBonusPercent() +
        catEarReceiversBonusPercent() +
        appraisersShadesBonusPercent(false)
      );
    }

    costumePhysicalDamagePercent = physicalGearBonusPercent;

    function applyCostumeDamagePercent(damage, percent) {
      if (percent <= 0) {
        return damage;
      }
      return Math.floor((damage * (100 + percent)) / 100);
    }

    applyAzureOath = (damage) =>
      applyCostumeDamagePercent(damage, azureOathBonusPercent());

    window.BattleCalc = function (damage, ...args) {
      return applyCostumeDamagePercent(
        originalBattleCalc.call(this, applyAzureOath(damage), ...args),
        physicalGearBonusPercent(),
      );
    };
    window.BattleMagicCalc = function (...args) {
      const gear =
        wavelengthVisorBonusPercent() +
        catEarReceiversBonusPercent() +
        appraisersShadesBonusPercent(true);
      // En milésimas y truncando cada vez, como cardfix (punto 85).
      let cardfix = Math.floor((1000 * (100 + gear)) / 100);
      cardfix = Math.floor(
        (cardfix * (100 + azureMageScarfBonusPercent())) / 100,
      );
      return Math.floor(
        (originalBattleMagicCalc.apply(this, args) * cardfix) / 1000,
      );
    };

    form.addEventListener("change", (event) => {
      const target = event.target;
      if (
        target &&
        target.name === "B_IJYOU10" &&
        typeof target.checked === "boolean"
      ) {
        syncEnemyCurseState(target.checked);
        if (typeof window.AI === "function") {
          window.AI(0);
        }
        window.setTimeout(() => window.calc(), 0);
        return;
      }
      const enDebuffs =
        target &&
        typeof target.closest === "function" &&
        target.closest("#MONSTER_IJYOU");
      // El onchange del sim llama a su calc interno. El de BetterSim tiene
      // que correr después para refrescar fórmula, soft DEF y pantalla.
      if (enDebuffs || (target && target.tagName === "SELECT")) {
        window.setTimeout(() => window.calc(), 0);
      }
    });

    if (typeof window.AI === "function" && !window.AI.xroRecalc) {
      const aiOriginal = window.AI;
      const ai = function (flag, ...args) {
        if (Number(flag) === 1) {
          window.calc();
          const resultado = aiOriginal.call(this, 0);
          window.setTimeout(() => window.calc(), 0);
          return resultado;
        }
        return aiOriginal.call(this, flag, ...args);
      };
      ai.xroRecalc = true;
      window.AI = ai;
    }

    const costumeSaveKey = {
      middle: "costumeMiddle",
      lower: "costumeLower",
      garment: "costumeGarment",
    };
    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      for (const { select, slotName } of costumeFields) {
        data[SAVE_SLOT[costumeSaveKey[slotName]]] = Number(select.value) || 0;
      }
      return data;
    };

    function costumeValueFromData(select, itemId) {
      const value = String(Number(itemId) || 0);
      return [...select.options].some((option) => option.value === value)
        ? value
        : "0";
    }

    function restoreCostumeFields(data) {
      refreshCostumeOptions();
      for (const { select, slotName } of costumeFields) {
        select.value = costumeValueFromData(
          select,
          readSaveSlot(data, costumeSaveKey[slotName]),
        );
      }
      syncCostumeSlotRestrictions();
    }

    function restoreHeadgearFields(data) {
      for (const [select, dataIndex] of [
        [form.A_head1, 28],
        [form.A_head2, 31],
        [form.A_head3, 33],
      ]) {
        if (!select) {
          continue;
        }
        const itemId = Number(data[dataIndex]) || 0;
        const value = String(itemId);
        if (
          itemId > 0 &&
          headgearDefinitions.some(({ id }) => id === itemId) &&
          [...select.options].some((option) => option.value === value)
        ) {
          select.value = value;
        }
      }
    }

    // URLIN revienta en restrictEquipslot si el desplegable aún no tiene la
    // pieza, y se salta refreshFields. Hay que volver a pintar las secciones
    // cuando la pieza ya está en el desplegable.
    function restoreUrlSections() {
      if (typeof window.refreshFields === "function") {
        window.refreshFields();
      }
    }

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      let result;
      try {
        result = originalLoadDataFromArray.call(this, data, ...args);
      } catch (error) {
        console.error("[XatiyaRO] LoadDataFromArray failed.", error);
      }
      disableHeadgearHiddenSlotEnchant();
      if (Array.isArray(data)) {
        restoreHeadgearFields(data);
        restoreCostumeFields(data);
      }
      restoreUrlSections();
      try {
        window.calc();
      } catch (error) {
        console.error("[XatiyaRO] calc() after restoring costumes failed.", error);
      }
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          restoreHeadgearFields(data);
          restoreCostumeFields(data);
          restoreUrlSections();
          window.calc();
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore costume equipment from the URL.",
          error,
        );
      }
    }
  }

  function patchRuneStrawberryCake() {
    const current = window.StAllCalc;
    if (typeof current !== "function" || current.xroStrawberryFlat) {
      return;
    }
    const source = Function.prototype.toString.call(current);
    const atk =
      /f=n_tok\[17\];n_A_Buf7\[2\]&&\(f\+=10\);n_A_Buf7\[38\]\?f\+=30:n_A_Buf7\[9\]\|\|n_A_Buf7\[46\]\?f\+=20:n_A_Buf7\[29\]&&\(f\+=15\);/;
    const matk =
      /f=n_tok\[26\];n_A_Buf7\[2\]&&\(f\+=10\);n_A_Buf7\[10\]\|\|n_A_Buf7\[46\]\?f\+=20:n_A_Buf7\[30\]&&\(f\+=\s*15\);n_A_Buf7\[17\]&&\(f\+=Math\.floor\(\.05\*f\)\);/;
    const rate = /n_A_Buf7\[17\]&&\(f\*=1\.05\);/;
    if (
      !atk.test(source) ||
      !matk.test(source) ||
      !rate.test(source)
    ) {
      if (source.length > 5000) {
        console.error(
          "[XatiyaRO] No se encontró el bono del Rune Strawberry Cake.",
        );
      }
      return;
    }
    const patched = source
      .replace(
        atk,
        "f=n_tok[17];n_A_Buf7[2]&&(f+=10);n_A_Buf7[38]?f+=30:n_A_Buf7[9]||n_A_Buf7[46]?f+=20:n_A_Buf7[29]?f+=15:n_A_Buf7[17]&&(f+=5);",
      )
      .replace(
        matk,
        "f=n_tok[26];n_A_Buf7[2]&&(f+=10);n_A_Buf7[10]||n_A_Buf7[46]?f+=20:n_A_Buf7[30]?f+=15:n_A_Buf7[17]&&(f+=5);",
      )
      .replace(rate, "");
    const fn = (0, eval)(`(${patched})`);
    fn.xroStrawberryFlat = true;
    window.StAllCalc = fn;
  }

  function addAegirEnchantSupport(itemData, form) {
    patchRuneStrawberryCake();
    const enchantments = new Map();
    const addEnchant = (id, name, script) => {
      enchantments.set(id, { id, name, script });
    };
    const addStatEnchant = (id, name, bonus, value) => {
      addEnchant(id, name, `bonus ${bonus},${value};`);
    };

    [
      [4740, "VIT+1", "bVit", 1],
      [4741, "VIT+2", "bVit", 2],
      [4742, "VIT+3", "bVit", 3],
      [4743, "VIT+4", "bVit", 4],
      [4730, "AGI+1", "bAgi", 1],
      [4731, "AGI+2", "bAgi", 2],
      [4732, "AGI+3", "bAgi", 3],
      [4733, "AGI+4", "bAgi", 4],
      [55503, "Good Luck 1", "bLuk", 1],
      [55504, "Good Luck 2", "bLuk", 2],
      [55505, "Good Luck 3", "bLuk", 3],
      [55506, "Good Luck 4", "bLuk", 4],
      [55507, "Good Luck 5", "bLuk", 5],
      [4819, "ATK+1%", "bAtkRate", 1],
      [4766, "ATK+2%", "bAtkRate", 2],
      [4767, "ATK+3%", "bAtkRate", 3],
      [4894, "ATK+4%", "bAtkRate", 4],
      [4895, "ATK+5%", "bAtkRate", 5],
      [4811, "Fighting Spirit 1", "bBaseAtk", 6],
      [4810, "Fighting Spirit 2", "bBaseAtk", 9],
      [4809, "Fighting Spirit 3", "bBaseAtk", 12],
      [4808, "Fighting Spirit 4", "bBaseAtk", 15],
      [4818, "Sharp 1", "bCritical", 6],
      [4817, "Sharp 2", "bCritical", 9],
      [4816, "Sharp 3", "bCritical", 12],
      [4832, "Expert Archer 1", "bLongAtkRate", 2],
      [4833, "Expert Archer 2", "bLongAtkRate", 4],
      [4834, "Expert Archer 3", "bLongAtkRate", 6],
      [4760, "MATK+1%", "bMatkRate", 1],
      [4761, "MATK+2%", "bMatkRate", 2],
      [4806, "MATK+3%", "bMatkRate", 3],
      [4898, "MATK+4%", "bMatkRate", 4],
      [4899, "MATK+5%", "bMatkRate", 5],
      [4815, "Spell 1", "bMatk", 6],
      [4814, "Spell 2", "bMatk", 9],
      [4813, "Spell 3", "bMatk", 12],
      [4812, "Spell 4", "bMatk", 15],
      [55508, "DEF+2", "bDef", 2],
      [4791, "DEF+3", "bDef", 3],
      [55509, "DEF+4", "bDef", 4],
      [55510, "DEF+5", "bDef", 5],
      [55636, "DEF+6", "bDef", 6],
      [4786, "MDEF+2", "bMdef", 2],
      [4891, "MDEF+3", "bMdef", 3],
      [4787, "MDEF+4", "bMdef", 4],
      [4892, "MDEF+5", "bMdef", 5],
      [55637, "MDEF+6", "bMdef", 6],
      [4795, "HP+100", "bMaxHP", 100],
      [4796, "HP+200", "bMaxHP", 200],
      [4797, "HP+300", "bMaxHP", 300],
      [4798, "HP+400", "bMaxHP", 400],
      [4799, "HP+500", "bMaxHP", 500],
    ].forEach(([id, name, bonus, value]) =>
      addStatEnchant(id, name, bonus, value),
    );

    [
      [4811, 2, 1],
      [4810, 3, 2],
      [4809, 4, 3],
      [4808, 5, 4],
    ].forEach(([id, hit]) => {
      const current = enchantments.get(id);
      current.script += ` bonus bHit,${hit};`;
      enchantments.set(id, current);
    });

    [
      [4818, 2],
      [4817, 3],
      [4816, 4],
    ].forEach(([id, hit]) => {
      const current = enchantments.get(id);
      current.script += ` bonus bHit,${hit};`;
      enchantments.set(id, current);
    });

    // Spell 1-4: casteo VARIABLE (no fijo). Ver Magic Eyes / DB Spell.
    [
      [4815, 3],
      [4814, 6],
      [4813, 8],
      [4812, 10],
    ].forEach(([id, castReduction]) => {
      const current = enchantments.get(id);
      current.script += ` bonus bVariableCastrate,-${castReduction};`;
      enchantments.set(id, current);
    });

    [
      [55511, "Aegir's Fury 1", 4],
      [55512, "Aegir's Fury 2", 8],
      [55513, "Aegir's Fury 3", 12],
      [55514, "Aegir's Fury 4", 16],
      [55515, "Aegir's Fury 5", 20],
    ].forEach(([id, name, damage]) =>
      addEnchant(
        id,
        name,
        `bonus2 bAddRace,RC_Fish,${damage}; bonus2 bMagicAddRace,RC_Fish,${damage};`,
      ),
    );

    [
      [55519, "Water Piercing 1", 5],
      [55520, "Water Piercing 2", 10],
      [55521, "Water Piercing 3", 15],
      [55522, "Water Piercing 4", 20],
      [55639, "Water Piercing 5", 25],
    ].forEach(([id, name, damage]) =>
      addEnchant(
        id,
        name,
        `bonus2 bAddEle,Ele_Water,${damage}; bonus2 bMagicAtkEle,Ele_Water,${damage};`,
      ),
    );

    [
      [55516, "Aegir's Protection 1", 1, 4],
      [55517, "Aegir's Protection 2", 2, 8],
      [55518, "Aegir's Protection 3", 3, 12],
      [55638, "Aegir's Protection 4", 4, 16],
    ].forEach(([id, name, perfectDodge, reduction]) =>
      addEnchant(
        id,
        name,
        `bonus bFlee2,${perfectDodge}; bonus2 bSubRace,RC_Fish,${reduction};`,
      ),
    );

    const aegirItems = {
      head: 18728,
      armor: 15061,
      manteau: 20700,
      shoes: 2495,
      ring: 28520,
    };
    const aegirEnchantsBySlot = {
      head: [
        4740, 4730, 55503, 4819, 4811, 4818, 4832, 4760, 4815, 55508, 4786,
        55511, 55519, 4741, 4731, 55504, 4766, 4810, 4817, 4833, 4761, 4814,
        4791, 4891, 55512, 55520, 4742, 4732, 55505, 4767, 4809, 4806, 4813,
        55509, 4787, 55513, 55521, 55506, 4894, 4898, 55510, 4892, 55514,
        55522, 4816, 4834, 4743, 4733, 4808, 4812, 55636, 55637, 55507, 4895,
        4899, 55515, 55639,
      ],
      armor: [
        4740, 4730, 55503, 4819, 4811, 4818, 4832, 4760, 4815, 55516, 4741,
        4731, 55504, 4766, 4810, 4817, 4833, 4761, 4814, 55517, 4742, 4732,
        55505, 4767, 4809, 4806, 4813, 55518, 4816, 4834, 4743, 4733, 4808,
        4812, 55638, 55506, 4894, 4898, 55507, 4895, 4899,
      ],
      manteau: [
        4740, 4730, 55503, 4819, 4811, 4818, 4832, 4760, 4815, 4795, 4741,
        4731, 55504, 4766, 4810, 4817, 4833, 4761, 4814, 4796, 4742, 4732,
        55505, 4767, 4809, 4806, 4813, 4797, 4816, 4834, 4743, 4733, 4808,
        4812, 55506, 4894, 4898, 55507, 4895, 4899, 4799,
      ],
      shoes: [
        4740, 4730, 55503, 4819, 4811, 4818, 4832, 4760, 4815, 4795, 4741,
        4731, 55504, 4766, 4810, 4817, 4833, 4761, 4814, 4796, 4742, 4732,
        55505, 4767, 4809, 4806, 4813, 4797, 4816, 4834, 4743, 4733, 4808,
        4812, 55506, 4894, 4898, 55507, 4895, 4899, 4799,
      ],
    };
    const goodLuckIds = new Set([55503, 55504, 55505, 55506, 55507]);
    const itemScripts = new Map();

    const armorEquipmentTable = form.A_body.closest("table.tequip");
    const equipmentRow =
      armorEquipmentTable && armorEquipmentTable.parentElement.parentElement;
    if (!equipmentRow) {
      throw new Error("[XatiyaRO] Could not find the equipment panel layout.");
    }
    equipmentRow.classList.add("xro-aegir-equipment-row");

    for (const itemId of Object.values(aegirItems)) {
      const item = itemData[itemId];
      if (!item || typeof item.script !== "string") {
        console.error(`[XatiyaRO] Could not find Aegir item script for ${itemId}.`);
        return;
      }
      itemScripts.set(itemId, { item, original: item.script });
    }

    const enchantCategoryOrder = [
      "Aegir's Fury",
      "Aegir's Protection",
      "Spell",
      "MATK",
      "ATK",
      "Good Luck",
      "Expert Archer",
      "AGI",
      "VIT",
      "HP",
      "Sharp",
      "Fighting Spirit",
      "DEF",
      "MDEF",
      "Water Piercing",
    ];
    const enchantCategoryRanks = new Map(
      enchantCategoryOrder.map((category, index) => [category, index]),
    );

    function enchantSortKey(enchantment) {
      const match = /^(.*?)(?:\+(\d+)%?|\s+(\d+))$/.exec(enchantment.name);
      const category = match ? match[1] : enchantment.name;
      const categoryRank = enchantCategoryRanks.get(category);
      if (categoryRank === undefined) {
        throw new Error(
          `[XatiyaRO] Missing enchantment sort category for ${enchantment.name}.`,
        );
      }
      return {
        categoryRank,
        level: match ? Number(match[2] || match[3]) : 0,
      };
    }

    function createSelect(
      name,
      labelText,
      enchantIds,
      cardSelect,
      placeholder = "(Enchant)",
    ) {
      const container = document.createElement("div");
      container.className = "xro-aegir-enchant-field";
      container.style.display = "none";

      const select = document.createElement("select");
      select.id = name;
      select.name = name;
      select.setAttribute("aria-label", labelText);
      select.title = labelText;
      select.add(new Option(placeholder, "0"));
      for (const id of enchantIds) {
        if (!enchantments.has(id)) {
          throw new Error(`[XatiyaRO] Missing Aegir enchantment definition ${id}.`);
        }
      }
      const sortedEnchantIds = [...enchantIds].sort((leftId, rightId) => {
        const left = enchantSortKey(enchantments.get(leftId));
        const right = enchantSortKey(enchantments.get(rightId));
        return (
          left.categoryRank - right.categoryRank ||
          left.level - right.level ||
          leftId - rightId
        );
      });
      for (const id of sortedEnchantIds) {
        const enchantment = enchantments.get(id);
        select.add(new Option(enchantment.name, id));
      }
      container.append(select);
      cardSelect.insertAdjacentElement("afterend", container);
      return { container, select };
    }

    function wrapEquipmentCell(cardSelect) {
      const cell = cardSelect.parentElement;
      if (!cell) {
        throw new Error("[XatiyaRO] Could not find an Aegir equipment cell.");
      }

      const layout = document.createElement("div");
      layout.className = "xro-aegir-layout";

      for (const child of [...cell.children]) {
        layout.append(child);
      }

      cell.append(layout);
      return layout;
    }

    const enchantFields = {
      head: createSelect(
        "XRO_AegirHeadEnchant",
        "Aegir's Helm enchantment",
        aegirEnchantsBySlot.head,
        form.A_head1_card,
      ),
      armor: createSelect(
        "XRO_AegirArmorEnchant",
        "Aegir's Armor enchantment",
        aegirEnchantsBySlot.armor,
        form.A_body_card,
      ),
      celestial: createSelect(
        "XRO_AegirCelestialEnchant",
        "Celestial enchantment (requiere el set Aegir completo)",
        [],
        form.A_body_card,
        "(Celestial Enchant)",
      ),
      manteau: createSelect(
        "XRO_AegirManteauEnchant",
        "Aegir's Manteau enchantment",
        aegirEnchantsBySlot.manteau,
        form.A_shoulder_card,
      ),
      shoes: createSelect(
        "XRO_AegirShoesEnchant",
        "Aegir's Shoes enchantment",
        aegirEnchantsBySlot.shoes,
        form.A_shoes_card,
      ),
      ringLeft: createSelect(
        "XRO_AegirRingLeftEnchant",
        "Aegir's Ring enchantment (left accessory slot)",
        [],
        form.A_acces1_card,
      ),
      ringRight: createSelect(
        "XRO_AegirRingRightEnchant",
        "Aegir's Ring enchantment (right accessory slot)",
        [],
        form.A_acces2_card,
      ),
    };
    enchantFields.armor.container.insertAdjacentElement(
      "afterend",
      enchantFields.celestial.container,
    );

    const celestialDescriptions = new Map([
      [
        55640,
        "Set Aegir completo: STR +5, VIT +5, HP max. +1000, habilita Aqua Shield nivel 1, ignora 10% de DEF física y aumenta un 10% la penetración elemental de Water, Fire, Wind y Earth.",
      ],
      [
        55641,
        "Set Aegir completo: INT +5, VIT +5, HP max. +1000, habilita Aqua Shield nivel 1, ignora 10% de DEF física y aumenta un 10% la penetración elemental de Water, Fire, Wind y Earth.",
      ],
      [
        55642,
        "Set Aegir completo: daño físico a distancia +8%, VIT +5, HP max. +1000, habilita Aqua Shield nivel 1, ignora 10% de DEF física y aumenta un 10% la penetración elemental de Water, Fire, Wind y Earth.",
      ],
    ]);
    for (const [id, name, script] of [
      [55640, "Irythea's Might (+5 STR)", ""],
      [55641, "Irythea's Wisdom (+5 INT)", ""],
      [55642, "Irythea's Sight (+8% Long-Range)", ""],
      [55643, "Irythea's Blessing", ""],
    ]) {
      addEnchant(id, name, script);
    }
    for (const [id, name] of [
      [55640, "Irythea's Might (+5 STR)"],
      [55641, "Irythea's Wisdom (+5 INT)"],
      [55642, "Irythea's Sight (+8% Long-Range)"],
    ]) {
      const option = new Option(name, id);
      option.title = celestialDescriptions.get(id);
      enchantFields.celestial.select.add(option);
    }
    for (const field of [enchantFields.ringLeft, enchantFields.ringRight]) {
      field.select.add(new Option("Irythea's Blessing", 55643));
    }
    const fields = [
      enchantFields.head.select,
      enchantFields.armor.select,
      enchantFields.celestial.select,
      enchantFields.manteau.select,
      enchantFields.shoes.select,
      enchantFields.ringLeft.select,
      enchantFields.ringRight.select,
    ];
    const fieldSaveIndices = [
      SAVE_SLOT.aegirHead,
      SAVE_SLOT.aegirArmor,
      SAVE_SLOT.aegirCelestial,
      SAVE_SLOT.aegirManteau,
      SAVE_SLOT.aegirShoes,
      SAVE_SLOT.aegirRingLeft,
      SAVE_SLOT.aegirRingRight,
    ];
    for (const cardSelect of [
      form.A_head1_card,
      form.A_body_card,
      form.A_shoulder_card,
      form.A_shoes_card,
      form.A_acces1_card,
      form.A_acces2_card,
    ]) {
      wrapEquipmentCell(cardSelect);
    }
    const style = document.createElement("style");
    style.textContent =
      ".xro-aegir-layout{display:flex;flex-wrap:wrap;align-items:center;" +
      "gap:4px 6px;width:100%;}" +
      ".xro-aegir-enchant-field{display:flex;flex:1 1 160px;align-items:center;" +
      "min-width:150px;max-width:210px;}" +
      ".xro-aegir-enchant-field select{box-sizing:border-box;width:100%;min-width:0;}" +
      ".xro-aegir-equipment-row>td:first-child{" +
      "width:250px;min-width:250px;}";
    document.head.append(style);

    let goodLuckBonusScript = "";
    let calculating = false;

    function selectedEquipment(fieldName) {
      return Number(form[fieldName].value);
    }

    function selectedEnchant(field) {
      return Number(field.select.value);
    }

    function isAegirSetEquipped() {
      return (
        selectedEquipment("A_head1") === aegirItems.head &&
        selectedEquipment("A_body") === aegirItems.armor &&
        selectedEquipment("A_shoulder") === aegirItems.manteau &&
        selectedEquipment("A_shoes") === aegirItems.shoes &&
        (selectedEquipment("A_acces1") === aegirItems.ring ||
          selectedEquipment("A_acces2") === aegirItems.ring)
      );
    }

    function hasAegirGoodLuck() {
      return [
        enchantFields.head,
        enchantFields.armor,
        enchantFields.manteau,
        enchantFields.shoes,
      ].some((field) => goodLuckIds.has(selectedEnchant(field)));
    }

    // 95. Buwaya Sack Cloth(Bayani) lleva los mismos Good Luck.
    function hasBayaniGoodLuck() {
      return (
        selectedEquipment("A_shoulder") === 2591 &&
        goodLuckIds.has(
          Number(document.getElementById("XRO_BayaniGarmentEnchant")?.value),
        )
      );
    }

    function hasGoodLuckEnchant() {
      return hasAegirGoodLuck() || hasBayaniGoodLuck();
    }

    function currentGoodLuckBonus(totalLuk) {
      const atkAndHit = Math.floor(totalLuk / 3);
      const flee = Math.floor(totalLuk / 5);
      return `bonus bBaseAtk,${atkAndHit}; bonus bMatk,${totalLuk}; bonus bHit,${atkAndHit}; bonus bFlee,${flee};`;
    }

    function totalLukFromResult() {
      const lukBonus = document.getElementById("A_LUKp");
      const match = lukBonus && lukBonus.textContent.match(/-?\d+/);
      // The first calculation includes class and equipment modifiers in A_LUKp.
      return Number(form.A_LUK.value) + (match ? Number(match[0]) : 0);
    }

    function updateAegirItemScripts() {
      const selectedItemIds = {
        head: selectedEquipment("A_head1"),
        armor: selectedEquipment("A_body"),
        manteau: selectedEquipment("A_shoulder"),
        shoes: selectedEquipment("A_shoes"),
      };
      const aegirArmorEquipped =
        selectedItemIds.armor === aegirItems.armor;
      form.A_HSE.style.display = aegirArmorEquipped ? "none" : "";
      if (aegirArmorEquipped) {
        form.A_HSE.value = "0";
      }
      const scripts = new Map(
        [...itemScripts].map(([id, entry]) => [id, entry.original]),
      );
      let goodLuckAnchor;

      function append(itemId, script) {
        if (script) {
          scripts.set(itemId, `${scripts.get(itemId)} ${script}`);
        }
      }

      for (const [slot, itemId] of Object.entries(selectedItemIds)) {
        const field = enchantFields[slot];
        const selectedId = selectedEnchant(field);
        const isEquipped = itemId === aegirItems[slot];
        field.container.style.display = isEquipped ? "" : "none";
        field.select.disabled = !isEquipped;

        if (!isEquipped) {
          field.select.value = "0";
          continue;
        }

        if (selectedId !== 0) {
          const enchantment = enchantments.get(selectedId);
          if (!enchantment) {
            throw new Error(
              `[XatiyaRO] Unknown Aegir enchantment selection ${selectedId}.`,
            );
          }
          append(itemId, enchantment.script);
          if (goodLuckIds.has(selectedId)) {
            goodLuckAnchor = itemId;
          }
        }
      }

      const activeGoodLuck = hasGoodLuckEnchant();
      const celestialIsAvailable =
        selectedItemIds.armor === aegirItems.armor;
      enchantFields.celestial.container.style.display = celestialIsAvailable
        ? ""
        : "none";
      enchantFields.celestial.select.disabled = !celestialIsAvailable;
      if (!celestialIsAvailable) {
        enchantFields.armor.select.value = "0";
        enchantFields.celestial.select.value = "0";
      }

      const celestialId = selectedEnchant(enchantFields.celestial);
      const celestialSetActive = celestialId !== 0 && isAegirSetEquipped();
      if (celestialSetActive) {
        // El 10% de penetración elemental del celestial es solo PvP: no suma daño.
        const celestialScripts = {
          55640:
            "bonus bStr,5; bonus bVit,5; bonus bMaxHP,1000; " +
            "bonus2 bIgnoreDefRate,RC_All,10;",
          55641:
            "bonus bInt,5; bonus bVit,5; bonus bMaxHP,1000; " +
            "bonus2 bIgnoreDefRate,RC_All,10;",
          55642:
            "bonus bLongAtkRate,8; bonus bVit,5; bonus bMaxHP,1000; " +
            "bonus2 bIgnoreDefRate,RC_All,10;",
        };
        append(aegirItems.armor, celestialScripts[celestialId]);
      }

      for (const [field, equipmentField] of [
        [enchantFields.ringLeft, "A_acces1"],
        [enchantFields.ringRight, "A_acces2"],
      ]) {
        const isEquipped =
          selectedEquipment(equipmentField) === aegirItems.ring;
        field.container.style.display = isEquipped ? "" : "none";
        field.select.disabled = !isEquipped;
        if (!isEquipped) {
          field.select.value = "0";
        }
      }

      if (activeGoodLuck && goodLuckAnchor) {
        append(goodLuckAnchor, goodLuckBonusScript);
      } else if (!activeGoodLuck) {
        goodLuckBonusScript = "";
      }

      let scriptsChanged = false;
      for (const [id, entry] of itemScripts) {
        const script = scripts.get(id);
        if (entry.item.script !== script) {
          entry.item.script = script;
          scriptsChanged = true;
        }
      }
      return scriptsChanged;
    }

    const ringBlessingScript =
      "bonus bAtkRate,3; bonus bMatkRate,3; " +
      "bonus2 bSubSize,Size_Small,2; " +
      "bonus2 bSubSize,Size_Medium,2; " +
      "bonus2 bSubSize,Size_Large,2;";

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    if (typeof originalCalcEquipmentBonuses !== "function") {
      throw new Error("[XatiyaRO] Could not find the equipment bonus calculator.");
    }
    window.CalcEquipmentBonuses = function (...args) {
      const result = originalCalcEquipmentBonuses.apply(this, args);
      // Con Aegir va en el script de la pieza; aplica una sola vez.
      if (goodLuckBonusScript && !hasAegirGoodLuck() && hasBayaniGoodLuck()) {
        const garment = 7;
        window.n_A_EquipBonus[garment] = [
          ...window.n_A_EquipBonus[garment],
          ...window.Item.GetItemBonuses(
            { ...itemData[2591], script: goodLuckBonusScript },
            0,
          ),
        ];
      }
      const ringSlots = [
        { field: enchantFields.ringLeft, equipmentField: "A_acces1", index: 9 },
        { field: enchantFields.ringRight, equipmentField: "A_acces2", index: 10 },
      ];
      for (const { field, equipmentField, index } of ringSlots) {
        if (
          selectedEquipment(equipmentField) !== aegirItems.ring ||
          selectedEnchant(field) !== 55643
        ) {
          continue;
        }
        const equipmentBonuses = window.n_A_EquipBonus;
        if (
          !Array.isArray(equipmentBonuses) ||
          !Array.isArray(equipmentBonuses[index])
        ) {
          throw new Error(
            `[XatiyaRO] Could not apply Irythea's Blessing to accessory slot ${index}.`,
          );
        }
        const ring = itemScripts.get(aegirItems.ring).item;
        const blessingBonuses = window.Item.GetItemBonuses(
          { ...ring, script: ringBlessingScript },
          0,
        );
        equipmentBonuses[index] = [
          ...equipmentBonuses[index],
          ...blessingBonuses,
        ];
      }
      return result;
    };

    function showEnchantReference(field, equipmentSelect) {
      const itemId = Number(equipmentSelect.value);
      if (itemId <= 0) {
        return;
      }
      window.ClickB_Item(itemId, equipmentSelect);
      if (itemId !== aegirItems.ring || selectedEnchant(field) !== 55643) {
        return;
      }

      const ring = itemScripts.get(aegirItems.ring).item;
      const descriptionElement = document.getElementById("B_SETUMEI");
      if (!descriptionElement) {
        throw new Error("[XatiyaRO] Could not find the item description panel.");
      }
      descriptionElement.innerHTML = window.Item.GetItemDescription(
        { ...ring, script: `${ring.script} ${ringBlessingScript}` },
        0,
      );
      if (window.XatiyaDatabook) {
        window.XatiyaDatabook.loadAllWidgets();
      }
    }

    const originalStAllCalc = window.StAllCalc;
    if (typeof originalStAllCalc !== "function") {
      throw new Error("[XatiyaRO] Could not find the character stat calculator.");
    }
    window.StAllCalc = function (...args) {
      const result = originalStAllCalc.apply(this, args);
      if (calculating) {
        return result;
      }

      if (hasGoodLuckEnchant()) {
        const nextGoodLuckBonus = currentGoodLuckBonus(totalLukFromResult());
        if (nextGoodLuckBonus !== goodLuckBonusScript) {
          goodLuckBonusScript = nextGoodLuckBonus;
          updateAegirItemScripts();
          const recalculatedResult = originalStAllCalc.apply(this, args);
          return recalculatedResult;
        }
      }

      return result;
    };

    const originalCalc = window.calc;
    window.calc = function (...args) {
      if (calculating) {
        return originalCalc.apply(this, args);
      }

      calculating = true;
      try {
        updateAegirItemScripts();
        let result = originalCalc.apply(this, args);
        if (hasGoodLuckEnchant()) {
          const nextGoodLuckBonus = currentGoodLuckBonus(totalLukFromResult());
          if (nextGoodLuckBonus !== goodLuckBonusScript) {
            goodLuckBonusScript = nextGoodLuckBonus;
            updateAegirItemScripts();
            result = originalCalc.apply(this, args);
          }
        }
        return result;
      } finally {
        calculating = false;
      }
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      fields.forEach((field, index) => {
        data[fieldSaveIndices[index]] = Number(field.value) || 0;
      });
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    function restoreEnchantFields(data) {
      const keys = [
        "aegirHead",
        "aegirArmor",
        "aegirCelestial",
        "aegirManteau",
        "aegirShoes",
        "aegirRingLeft",
        "aegirRingRight",
      ];
      fields.forEach((field, index) => {
        field.value = String(readSaveSlot(data, keys[index]));
      });
      updateAegirItemScripts();
    }

    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      restoreEnchantFields(data);
      return result;
    };

    for (const fieldName of [
      "A_head1",
      "A_body",
      "A_shoulder",
      "A_shoes",
      "A_acces1",
      "A_acces2",
    ]) {
      form[fieldName].addEventListener("change", () => {
        updateAegirItemScripts();
        window.calc();
      });
    }
    const enchantEquipmentSelects = new Map([
      [enchantFields.head.select, form.A_head1],
      [enchantFields.armor.select, form.A_body],
      [enchantFields.celestial.select, form.A_body],
      [enchantFields.manteau.select, form.A_shoulder],
      [enchantFields.shoes.select, form.A_shoes],
      [enchantFields.ringLeft.select, form.A_acces1],
      [enchantFields.ringRight.select, form.A_acces2],
    ]);
    fields.forEach((field) =>
      field.addEventListener("change", () => {
        updateAegirItemScripts();
        window.calc();
        const equipmentSelect = enchantEquipmentSelects.get(field);
        if (equipmentSelect && Number(equipmentSelect.value) > 0) {
          showEnchantReference(field, equipmentSelect);
        }
      }),
    );

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          restoreEnchantFields(data);
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Aegir enchantments from the URL.",
          error,
        );
      }
    }
    updateAegirItemScripts();
  }

  function addDarknessSoulStrikeSupport(form) {
    const skillSelect = form.A_ActiveSkill;
    if (
      !skillSelect ||
      !window.Skill?.m_Skill ||
      typeof window.ClickActiveSkill !== "function" ||
      typeof window.CalcEquipmentBonuses !== "function" ||
      typeof window.BattleCalc999 !== "function" ||
      typeof window.CastAndDelay !== "function" ||
      typeof window.Bskill !== "function" ||
      typeof window.LoadDataFromArray !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Darkness Soul Strike controls.",
      );
    }

    // ID < 2000: ClickActiveSkill remapea 2xxx/3xxx/5xxx como scroll skills.
    const DSS_ID = 947;
    const SOUL_STRIKE_ID = 47;
    const BLACK_MAGICIAN_HAT = 30313;
    const activeSkillSaveIndex = 243;
    const DSS_LABEL = "Darkness Soul Strike (Shadow)";

    window.Skill.m_Skill[DSS_ID] = [DSS_ID, 10, "Darkness Soul Strike"];
    if (window.Skill.m_IsPcDamageSkill) {
      window.Skill.m_IsPcDamageSkill[DSS_ID] = true;
    }

    // Quitar el registro scroll legacy [4,47,10] que dejaba un 5xxx huérfano.
    if (Array.isArray(window.w_ASSP0bk)) {
      for (let i = window.w_ASSP0bk.length - 1; i >= 0; i--) {
        const row = window.w_ASSP0bk[i];
        if (
          Number(row?.[0]) === 4 &&
          Number(row?.[1]) === 47 &&
          Number(row?.[2]) === 10
        ) {
          window.w_ASSP0bk.splice(i, 1);
        }
      }
    }

    function normalizeSavedSkill(value) {
      const skill = Number(value);
      if (!Number.isFinite(skill)) {
        return NaN;
      }
      if (skill === DSS_ID) {
        return DSS_ID;
      }
      // Solo migrar el DSS legacy: entrada [4,47,10] → solía ser 5010.
      if (skill >= 5010 && skill < 5100) {
        return DSS_ID;
      }
      return skill;
    }

    function findSoulStrikeOption() {
      return (
        [...skillSelect.options].find(
          (entry) => Number(entry.value) === SOUL_STRIKE_ID,
        ) ||
        [...skillSelect.options].find(
          (entry) => entry.textContent.trim() === "Soul Strike",
        )
      );
    }

    function ensureSkillOption() {
      // Limpiar opciones legacy 5xxx etiquetadas como DSS.
      for (const entry of [...skillSelect.options]) {
        const value = Number(entry.value);
        if (
          value !== DSS_ID &&
          (/Darkness Soul Strike/i.test(entry.textContent) ||
            (value >= 5010 &&
              value < 5100 &&
              /Soul Strike/i.test(entry.textContent)))
        ) {
          entry.remove();
        }
      }

      let option = [...skillSelect.options].find(
        (entry) => Number(entry.value) === DSS_ID,
      );
      if (!option) {
        option = new Option(DSS_LABEL, DSS_ID);
      } else {
        option.text = DSS_LABEL;
      }

      const soulStrikeOption = findSoulStrikeOption();
      if (soulStrikeOption) {
        if (option.parentElement) {
          option.remove();
        }
        skillSelect.insertBefore(option, soulStrikeOption.nextSibling);
      } else if (!option.parentElement) {
        skillSelect.add(option);
      }
      return option;
    }

    function removeSkillOption() {
      for (const entry of [...skillSelect.options]) {
        if (
          Number(entry.value) === DSS_ID ||
          /Darkness Soul Strike/i.test(entry.textContent)
        ) {
          entry.remove();
        }
      }
    }

    function isDssSelected() {
      return (
        Number(form.A_head1.value) === BLACK_MAGICIAN_HAT &&
        Number(skillSelect.value) === DSS_ID
      );
    }

    // ClickActiveSkill no conoce 947: monta la UI/datos como Soul Strike (47)
    // y dejamos el select en DSS para el cálculo Shadow.
    const originalClickActiveSkill = window.ClickActiveSkill;
    window.ClickActiveSkill = function (...args) {
      if (Number(skillSelect.value) !== DSS_ID) {
        return originalClickActiveSkill.apply(this, args);
      }
      skillSelect.value = String(SOUL_STRIKE_ID);
      try {
        return originalClickActiveSkill.apply(this, args);
      } finally {
        ensureSkillOption();
        skillSelect.value = String(DSS_ID);
        window.n_A_ActiveSkill = DSS_ID;
      }
    };

    function syncSkillOption(preferredSkillValue) {
      const hatEquipped = Number(form.A_head1.value) === BLACK_MAGICIAN_HAT;
      if (!hatEquipped) {
        const wasSelected = Number(skillSelect.value) === DSS_ID;
        removeSkillOption();
        if (wasSelected) {
          skillSelect.value = "0";
          window.ClickActiveSkill();
        }
        return;
      }

      ensureSkillOption();
      const desired = normalizeSavedSkill(preferredSkillValue);
      if (
        desired === DSS_ID &&
        [...skillSelect.options].some(
          (option) => Number(option.value) === DSS_ID,
        ) &&
        Number(skillSelect.value) !== DSS_ID
      ) {
        skillSelect.value = String(DSS_ID);
        window.ClickActiveSkill();
      }
    }

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      syncSkillOption();
      return originalCalcEquipmentBonuses.apply(this, args);
    };

    const originalBskill = window.Bskill;
    window.Bskill = function (...args) {
      const previousSkill = Number(skillSelect.value);
      const result = originalBskill.apply(this, args);
      syncSkillOption(previousSkill === DSS_ID ? DSS_ID : undefined);
      return result;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      const savedSkill = Array.isArray(data)
        ? normalizeSavedSkill(data[activeSkillSaveIndex])
        : NaN;
      syncSkillOption(savedSkill);
      if (
        Number(form.A_head1.value) === BLACK_MAGICIAN_HAT &&
        savedSkill === DSS_ID &&
        Number(skillSelect.value) !== DSS_ID
      ) {
        ensureSkillOption();
        skillSelect.value = String(DSS_ID);
        window.ClickActiveSkill();
      }
      return result;
    };

    const originalBattleCalc999 = window.BattleCalc999;
    const darkElement = Number(window.Etc.Ele_Dark);
    const ghostElement = Number(window.Etc.Ele_Ghost);
    if (!Number.isInteger(darkElement) || !Number.isInteger(ghostElement)) {
      throw new Error(
        "[XatiyaRO] Could not identify the Shadow and Ghost elements.",
      );
    }
    window.BattleCalc999 = function (...args) {
      if (!isDssSelected()) {
        return originalBattleCalc999.apply(this, args);
      }

      const targetElement = Number(window.n_B[3]);
      const elementRates = [
        window.Etc.element[targetElement],
        window.Etc.element_R[targetElement],
      ];
      if (elementRates.some((rates) => !Array.isArray(rates))) {
        throw new Error(
          `[XatiyaRO] Could not find elemental rates for monster element ${targetElement}.`,
        );
      }
      const previousGhostRates = elementRates.map(
        (rates) => rates[ghostElement],
      );
      const shadowRates = elementRates.map((rates) => rates[darkElement]);
      if (
        [...previousGhostRates, ...shadowRates].some(
          (rate) => !Number.isFinite(rate),
        )
      ) {
        throw new Error(
          "[XatiyaRO] Could not calculate Darkness Soul Strike elemental damage.",
        );
      }

      // Reusa la fórmula de Soul Strike (47) forzando Shadow.
      // SS deja n_A_Weapon_element en Ghost; si además consulta la tabla
      // Ghost, sustituimos esas rates por las de Shadow.
      const previousSkill = window.n_A_ActiveSkill;
      const previousElement = window.n_A_Weapon_element;
      elementRates.forEach((rates, index) => {
        rates[ghostElement] = shadowRates[index];
      });
      window.n_A_ActiveSkill = SOUL_STRIKE_ID;
      window.n_A_Weapon_element = darkElement;
      try {
        return originalBattleCalc999.apply(this, args);
      } finally {
        elementRates.forEach((rates, index) => {
          rates[ghostElement] = previousGhostRates[index];
        });
        window.n_A_ActiveSkill = previousSkill;
        window.n_A_Weapon_element = darkElement;
      }
    };

    const originalCastAndDelay = window.CastAndDelay;
    window.CastAndDelay = function (...args) {
      const active = Number(window.n_A_ActiveSkill);
      const hatEquipped = Number(form.A_head1.value) === BLACK_MAGICIAN_HAT;
      if (
        !hatEquipped ||
        (active !== SOUL_STRIKE_ID && active !== DSS_ID)
      ) {
        return originalCastAndDelay.apply(this, args);
      }

      const delayBonuses = window.n_tok;
      if (!Array.isArray(delayBonuses) || !Number.isFinite(delayBonuses[74])) {
        throw new Error(
          "[XatiyaRO] Could not apply the Soul Strike after-cast delay reduction.",
        );
      }

      const previousDelayBonus = delayBonuses[74];
      delayBonuses[74] = Math.min(100, previousDelayBonus + 50);
      try {
        return originalCastAndDelay.apply(this, args);
      } finally {
        delayBonuses[74] = previousDelayBonus;
      }
    };

    let savedSkillFromHash = NaN;
    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          savedSkillFromHash = normalizeSavedSkill(
            data[activeSkillSaveIndex],
          );
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Darkness Soul Strike from the URL.",
          error,
        );
      }
    }

    syncSkillOption(savedSkillFromHash);
    if (
      Number(form.A_head1.value) === BLACK_MAGICIAN_HAT &&
      savedSkillFromHash === DSS_ID
    ) {
      ensureSkillOption();
      skillSelect.value = String(DSS_ID);
      window.ClickActiveSkill();
    }
  }

  /** Bonos del pendant contra Port Malaya. El DEX +2 va en el script del ítem. */
  function addMayaPendantSupport(form, malayaMonsterIds) {
    const PERCENT = 5;
    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      const result = originalCalcEquipmentBonuses.apply(this, args);
      const monsterId = Number(form.B_Enemy.value);
      if (!malayaMonsterIds.has(monsterId)) {
        return result;
      }
      const equipped = [form.A_acces1, form.A_acces2].filter(
        (select) => Number(select.value) === MAYA_PENDANT_ID,
      ).length;
      const percent = PERCENT * equipped;
      if (percent > 0) {
        // Contra ese monstruo: daño físico, mágico y recibido (físico y mágico).
        for (const tok of [116, 117, 118, 119]) {
          window.n_A_EquipBonus[20].push([tok, monsterId, percent]);
        }
        // Experiencia. Un monstruo es Boss o no lo es: nunca cuentan las dos.
        for (const race of [window.Etc.RC_Boss, window.Etc.RC_NonBoss]) {
          window.n_A_EquipBonus[20].push([39, race, percent]);
        }
      }
      return result;
    };
  }

  function addBayaniEnchantSupport(itemData, form, malayaMonsterIds) {
    if (
      !form ||
      !form.A_left ||
      !form.A_body ||
      !form.A_shoulder ||
      !form.A_shoes ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.calc !== "function" ||
      typeof window.ClickB_Item !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Bayani enchantment controls.",
      );
    }

    const bayaniItems = {
      shield: 2170,
      armor: 15052,
      garment: 2591,
      shoes: 2492,
    };
    const enchantments = new Map();
    const addEnchant = (id, name, script, note = "") => {
      enchantments.set(id, { id, name, script, note });
    };

    for (const [element, baseId] of [
      ["Water", 55537],
      ["Fire", 55527],
      ["Wind", 55547],
      ["Earth", 55557],
    ]) {
      for (let level = 1; level <= 9; level += 1) {
        addEnchant(
          baseId + level - 1,
          `${element} Resistance ${level}`,
          `bonus2 bSubEle,Ele_${element},${level * 3};`,
        );
      }
    }

    for (let level = 1; level <= 4; level += 1) {
      const heal = level * 2;
      addEnchant(
        55566 + level,
        `Rune of Healing ${level}`,
        `bonus bHealPower,${heal}; bonus bHealPower2,${heal};`,
      );
    }

    for (let level = 1; level <= 5; level += 1) {
      addEnchant(
        55576 + level,
        `Rune of Health ${level}`,
        `bonus bMaxHP,getrefine()*${level * 25};`,
      );
    }

    for (let level = 1; level <= 9; level += 1) {
      addEnchant(
        55593 + level,
        `Buwaya's Fury ${level}`,
        "",
        `Set Bayani (armor+garment+shoes): MaxHP +10%, Mdef +10. Vs monstruos Malaya: daño físico/mágico +${level * 2}%.`,
      );
    }

    for (let level = 1; level <= 7; level += 1) {
      addEnchant(
        55586 + level,
        `Bangungot's Veil ${level}`,
        "",
        `Set Bayani (armor+garment+shoes): MaxHP +10%, Mdef +10. Vs monstruos Malaya: daño recibido -${level * 2}%.`,
      );
    }

    const bakonawaStats = [
      ["Strength", "bStr", "STR", 55603],
      ["Intelligence", "bInt", "INT", 55606],
      ["Dexterity", "bDex", "DEX", 55609],
      ["Agility", "bAgi", "AGI", 55612],
      ["Vitality", "bVit", "VIT", 55615],
      ["Luck", "bLuk", "LUK", 55618],
    ];
    for (const [statName, bonus, shortName, baseId] of bakonawaStats) {
      for (let level = 1; level <= 3; level += 1) {
        addEnchant(
          baseId + level - 1,
          `Bakonawa's ${statName} ${level}`,
          "",
          `Set Bayani (armor+garment+shoes): MaxHP +10%, Mdef +10, ${shortName} +${level}.`,
        );
      }
    }

    for (const [id, name, value] of [
      [4795, "HP+100", 100],
      [4796, "HP+200", 200],
      [4797, "HP+300", 300],
      [4798, "HP+400", 400],
      [4799, "HP+500", 500],
    ]) {
      addEnchant(id, name, `bonus bMaxHP,${value};`);
    }
    for (const [id, name, value] of [
      [55503, "Good Luck 1", 1],
      [55504, "Good Luck 2", 2],
      [55505, "Good Luck 3", 3],
      [55506, "Good Luck 4", 4],
    ]) {
      addEnchant(id, name, `bonus bLuk,${value};`);
    }

    const enchantsBySlot = {
      shield: [
        55540, 55541, 55542, 55543, 55544, 55545, 55530, 55531, 55532, 55533,
        55534, 55535, 55550, 55551, 55552, 55553, 55554, 55555, 55560, 55561,
        55562, 55563, 55564, 55565, 55567, 55568, 55569, 55570,
      ],
      armor: [
        55594, 55595, 55596, 55597, 55598, 55599, 55600, 55601, 55602, 55587,
        55588, 55589, 55590, 55591, 55592, 55593, 55603, 55604, 55605, 55606,
        55607, 55608, 55609, 55610, 55611, 55612, 55613, 55614, 55615, 55616,
        55617, 55618, 55619, 55620,
      ],
      garment: [
        55537, 55538, 55539, 55527, 55528, 55529, 55547, 55548, 55549, 55557,
        55558, 55559, 4795, 4796, 4797, 4798, 4799, 55567, 55568, 55503, 55504,
        55505, 55506,
      ],
      shoes: [55577, 55578, 55579, 55580, 55581, 55567, 55568, 55569, 55570],
    };

    const itemScripts = new Map();
    for (const itemId of Object.values(bayaniItems)) {
      const item = itemData[itemId];
      if (!item || typeof item.script !== "string") {
        throw new Error(
          `[XatiyaRO] Could not find Bayani item script for ${itemId}.`,
        );
      }
      itemScripts.set(itemId, { item, original: item.script });
    }

    function createSelect(name, labelText, enchantIds, cardSelect) {
      const container = document.createElement("div");
      container.className = "xro-bayani-enchant-field";
      container.style.display = "none";
      const select = document.createElement("select");
      select.id = name;
      select.name = name;
      select.setAttribute("aria-label", labelText);
      select.title = labelText;
      select.add(new Option("(Enchant)", "0"));
      for (const id of enchantIds) {
        const enchantment = enchantments.get(id);
        if (!enchantment) {
          throw new Error(`[XatiyaRO] Missing Bayani enchantment ${id}.`);
        }
        const option = new Option(enchantment.name, id);
        if (enchantment.note) {
          option.title = enchantment.note;
        }
        select.add(option);
      }
      container.append(select);
      cardSelect.insertAdjacentElement("afterend", container);
      return { container, select };
    }

    function wrapEquipmentCell(cardSelect) {
      const cell = cardSelect.parentElement;
      if (!cell) {
        throw new Error("[XatiyaRO] Could not find a Bayani equipment cell.");
      }
      if (cell.querySelector(".xro-aegir-layout, .xro-bayani-layout")) {
        return cell.querySelector(".xro-aegir-layout, .xro-bayani-layout");
      }
      const layout = document.createElement("div");
      layout.className = "xro-bayani-layout";
      for (const child of [...cell.children]) {
        layout.append(child);
      }
      cell.append(layout);
      return layout;
    }

    const enchantFields = {
      shield: createSelect(
        "XRO_BayaniShieldEnchant",
        "Kalasag(Bayani) enchantment",
        enchantsBySlot.shield,
        form.A_left_card,
      ),
      armor: createSelect(
        "XRO_BayaniArmorEnchant",
        "Bakonawa Scale Armor(Bayani) enchantment",
        enchantsBySlot.armor,
        form.A_body_card,
      ),
      garment: createSelect(
        "XRO_BayaniGarmentEnchant",
        "Buwaya Sack Cloth(Bayani) enchantment",
        enchantsBySlot.garment,
        form.A_shoulder_card,
      ),
      shoes: createSelect(
        "XRO_BayaniShoesEnchant",
        "Bangungot Boots(Bayani) enchantment",
        enchantsBySlot.shoes,
        form.A_shoes_card,
      ),
    };

    for (const cardSelect of [
      form.A_left_card,
      form.A_body_card,
      form.A_shoulder_card,
      form.A_shoes_card,
    ]) {
      wrapEquipmentCell(cardSelect);
    }

    if (!document.getElementById("XRO_BayaniStyle")) {
      const style = document.createElement("style");
      style.id = "XRO_BayaniStyle";
      style.textContent =
        ".xro-bayani-layout{display:flex;flex-wrap:wrap;align-items:center;" +
        "gap:4px 6px;width:100%;}" +
        ".xro-bayani-enchant-field{display:flex;flex:1 1 160px;align-items:center;" +
        "min-width:150px;max-width:250px;}" +
        ".xro-bayani-enchant-field select{box-sizing:border-box;width:100%;min-width:0;}";
      document.head.append(style);
    }

    const fields = [
      enchantFields.shield.select,
      enchantFields.armor.select,
      enchantFields.garment.select,
      enchantFields.shoes.select,
    ];
    const fieldSaveKeys = [
      "bayaniShield",
      "bayaniArmor",
      "bayaniGarment",
      "bayaniShoes",
    ];
    let bayaniVeilPercent = 0;

    function selectedEquipment(fieldName) {
      return Number(form[fieldName].value) || 0;
    }

    function selectedEnchant(field) {
      return Number(field.select.value) || 0;
    }

    function isBayaniCoreSetEquipped() {
      return (
        selectedEquipment("A_body") === bayaniItems.armor &&
        selectedEquipment("A_shoulder") === bayaniItems.garment &&
        selectedEquipment("A_shoes") === bayaniItems.shoes
      );
    }

    function isMalayaMonsterSelected() {
      return malayaMonsterIds.has(Number(form.B_Enemy.value));
    }

    function furyLevel(enchantId) {
      if (enchantId < 55594 || enchantId > 55602) {
        return 0;
      }
      return enchantId - 55593;
    }

    function veilLevel(enchantId) {
      if (enchantId < 55587 || enchantId > 55593) {
        return 0;
      }
      return enchantId - 55586;
    }

    function bakonawaStatScript(enchantId) {
      for (const [, bonus, , baseId] of bakonawaStats) {
        if (enchantId >= baseId && enchantId <= baseId + 2) {
          const level = enchantId - baseId + 1;
          return `bonus ${bonus},${level};`;
        }
      }
      return "";
    }

    function updateBayaniItemScripts() {
      const selectedItemIds = {
        shield: selectedEquipment("A_left"),
        armor: selectedEquipment("A_body"),
        garment: selectedEquipment("A_shoulder"),
        shoes: selectedEquipment("A_shoes"),
      };
      const scripts = new Map(
        [...itemScripts].map(([id, entry]) => [id, entry.original]),
      );
      bayaniVeilPercent = 0;
      const coreSetEquipped = isBayaniCoreSetEquipped();
      const malayaTarget = isMalayaMonsterSelected();

      function append(itemId, script) {
        if (script) {
          scripts.set(itemId, `${scripts.get(itemId)} ${script}`);
        }
      }

      for (const [slot, itemId] of Object.entries(selectedItemIds)) {
        const field = enchantFields[slot];
        const selectedId = selectedEnchant(field);
        const isEquipped = itemId === bayaniItems[slot];
        field.container.style.display = isEquipped ? "" : "none";
        field.select.disabled = !isEquipped;
        if (!isEquipped) {
          field.select.value = "0";
          continue;
        }
        if (selectedId === 0) {
          continue;
        }
        const enchantment = enchantments.get(selectedId);
        if (!enchantment) {
          throw new Error(
            `[XatiyaRO] Unknown Bayani enchantment selection ${selectedId}.`,
          );
        }
        append(itemId, enchantment.script);

        if (slot !== "armor" || !coreSetEquipped) {
          continue;
        }
        const fury = furyLevel(selectedId);
        const veil = veilLevel(selectedId);
        const statScript = bakonawaStatScript(selectedId);
        if (fury || veil || statScript) {
          append(itemId, "bonus bMaxHPrate,10; bonus bMdef,10;");
        }
        if (fury && malayaTarget) {
          const percent = fury * 2;
          append(
            itemId,
            `bonus bAtkRate,${percent}; bonus bMatkRate,${percent};`,
          );
        }
        if (veil && malayaTarget) {
          bayaniVeilPercent = veil * 2;
        }
        if (statScript) {
          append(itemId, statScript);
        }
      }

      for (const [itemId, entry] of itemScripts) {
        entry.item.script = scripts.get(itemId);
      }
    }

    const equipmentSelects = {
      shield: form.A_left,
      armor: form.A_body,
      garment: form.A_shoulder,
      shoes: form.A_shoes,
    };

    function showEnchantReference(field, equipmentSelect) {
      const itemId = Number(equipmentSelect.value);
      if (itemId <= 0) {
        return;
      }
      window.ClickB_Item(itemId, equipmentSelect);
      const enchantId = selectedEnchant(field);
      const enchantment = enchantments.get(enchantId);
      if (!enchantment || !enchantment.note) {
        return;
      }
      const descriptionElement = document.getElementById("B_SETUMEI");
      if (!descriptionElement) {
        return;
      }
      descriptionElement.innerHTML += `<br><br><b>${enchantment.name}</b><br>${enchantment.note}`;
    }

    for (const [slot, select] of Object.entries(equipmentSelects)) {
      select.addEventListener("change", () => {
        updateBayaniItemScripts();
        window.calc();
      });
      enchantFields[slot].select.addEventListener("change", () => {
        updateBayaniItemScripts();
        window.calc();
        if (Number(select.value) > 0) {
          showEnchantReference(enchantFields[slot], select);
        }
      });
    }

    form.B_Enemy.addEventListener("change", () => {
      updateBayaniItemScripts();
    });

    const originalCalc = window.calc;
    window.calc = function (...args) {
      updateBayaniItemScripts();
      const result = originalCalc.apply(this, args);
      if (bayaniVeilPercent <= 0) {
        return result;
      }
      for (const id of ["B_MinAtk", "B_AveAtk", "B_MaxAtk", "B_Ave2Atk"]) {
        const output = document.getElementById(id);
        if (!output) {
          continue;
        }
        const raw = output.textContent.trim();
        const hitMatch =
          /^([\d.,]+)\s*\(\s*([\d.,]+)\s*x\s*(\d+)\s*hits\s*\)$/i.exec(raw);
        const factor = (100 - bayaniVeilPercent) / 100;
        if (hitMatch) {
          const perHit = Number(hitMatch[2].replace(/,/g, ""));
          const hits = Number(hitMatch[3]);
          if (![perHit, hits].every(Number.isFinite)) {
            continue;
          }
          const scaled = Math.floor(perHit * factor);
          output.textContent = `${scaled * hits} (${scaled} x ${hits} hits)`;
          continue;
        }
        const damage = Number(raw.replace(/,/g, ""));
        if (!Number.isFinite(damage)) {
          continue;
        }
        output.textContent = String(Math.floor(damage * factor));
      }
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      fields.forEach((field, index) => {
        data[SAVE_SLOT[fieldSaveKeys[index]]] = Number(field.value) || 0;
      });
      return data;
    };

    function restoreBayaniFields(data) {
      fields.forEach((field, index) => {
        const value = String(readSaveSlot(data, fieldSaveKeys[index]));
        field.value = [...field.options].some((option) => option.value === value)
          ? value
          : "0";
      });
      updateBayaniItemScripts();
    }

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      restoreBayaniFields(data);
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          restoreBayaniFields(data);
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Bayani enchantments from the URL.",
          error,
        );
      }
    }
    updateBayaniItemScripts();
  }

  function addKerisEnchantSupport(itemData, form) {
    const KERIS_ID = 13067;
    const keris = itemData[KERIS_ID];
    if (
      !keris ||
      !form.A_weapon1 ||
      typeof window.CalcEquipmentBonuses !== "function" ||
      typeof window.StAllCalc !== "function"
    ) {
      throw new Error("[XatiyaRO] Could not find the Keris controls.");
    }

    // El valor de cada opción es su posición (1..n) y es lo que se guarda en
    // la URL: las nuevas van al final.
    const enchantments = [];
    const add = (name, bonus, value) => {
      enchantments.push({ name, script: `bonus ${bonus},${value};` });
    };
    for (const stat of ["Str", "Dex", "Int", "Agi", "Vit", "Luk"]) {
      for (const value of [1, 2, 3]) {
        add(`${stat.toUpperCase()}+${value}`, `b${stat}`, value);
      }
    }
    for (const [label, bonus] of [
      ["MATK", "bMatkRate"],
      ["ATK", "bAtkRate"],
    ]) {
      for (const value of [1, 2, 3]) {
        add(`${label}+${value}%`, bonus, value);
      }
    }
    for (const [label, bonus, values] of [
      ["DEF", "bDef", [3]],
      ["MDEF", "bMdef", [2, 4]],
      ["MaxHP", "bMaxHP", [100, 200, 300, 400, 500]],
      ["MaxSP", "bMaxSP", [50, 100, 150]],
      ["CRIT", "bCritical", [5, 7]],
      ["Flee", "bFlee", [6, 12]],
    ]) {
      for (const value of values) {
        add(`${label}+${value}`, bonus, value);
      }
    }

    // index: posición del arma en n_A_Equip y n_A_EquipBonus.
    const hands = [
      { weapon: "A_weapon1", index: 0, keys: ["kerisRight1", "kerisRight2"] },
      { weapon: "A_weapon2", index: 1, keys: ["kerisLeft1", "kerisLeft2"] },
    ];
    for (const hand of hands) {
      hand.fields = hand.keys.map((key, slot) => {
        const row = document.createElement("tr");
        row.className = "xro-keris-row";
        row.style.display = "none";
        const select = document.createElement("select");
        select.name = `XRO_${key}`;
        select.id = select.name;
        select.title = `Keris enchantment ${slot + 1}`;
        select.setAttribute("aria-label", select.title);
        select.style.width = "185px";
        select.add(new Option("(Enchant)", "0"));
        enchantments.forEach(({ name }, position) => {
          select.add(new Option(name, String(position + 1)));
        });
        select.addEventListener("change", () => {
          window.StAllCalc();
          window.calc();
        });
        row.insertCell().append(select);
        return { key, row, select };
      });
    }

    function isKerisIn(hand) {
      const weapon = form.elements.namedItem(hand.weapon);
      return (
        !!weapon &&
        (hand.index === 0 || !!window.n_DualWielding) &&
        Number(weapon.value) === KERIS_ID
      );
    }

    // El sim vuelve a montar las celdas de arma al cambiar de clase o de mano:
    // las filas se recolocan debajo de la cuarta carta cada vez.
    function refreshRows() {
      for (const hand of hands) {
        const equipped = isKerisIn(hand);
        let anchor = form.elements
          .namedItem(`${hand.weapon}_card4`)
          ?.closest("tr");
        for (const { row, select } of hand.fields) {
          if (anchor) {
            if (anchor.nextElementSibling !== row) {
              anchor.after(row);
            }
            anchor = row;
          }
          row.style.display = equipped ? "" : "none";
          select.disabled = !equipped;
          if (!equipped) {
            select.value = "0";
          }
        }
        limitCardSlots(hand, equipped);
      }
    }

    // La Keris es de 1 slot: las cartas 2 a 4 se ocultan y no cuentan.
    function limitCardSlots(hand, equipped) {
      for (const slot of [2, 3, 4]) {
        const card = form.elements.namedItem(`${hand.weapon}_card${slot}`);
        const row = card?.closest("tr");
        if (!row) {
          continue;
        }
        row.style.display = equipped ? "none" : "";
        if (equipped) {
          card.value = "0";
          // El sim ya leyó las cartas: cuatro por mano.
          window.n_A_card[hand.index * 4 + slot - 1] = 0;
        }
      }
    }

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      // Antes del sim: las cartas ocultas no deben entrar en los bonos.
      refreshRows();
      const result = originalCalcEquipmentBonuses.apply(this, args);
      for (const hand of hands) {
        if (!isKerisIn(hand)) {
          continue;
        }
        for (const { select } of hand.fields) {
          const enchantment = enchantments[Number(select.value) - 1];
          if (!enchantment) {
            continue;
          }
          window.n_A_EquipBonus[hand.index] = [
            ...window.n_A_EquipBonus[hand.index],
            ...window.Item.GetItemBonuses(
              { ...keris, script: enchantment.script },
              0,
            ),
          ];
        }
      }
      return result;
    };

    const originalCalc = window.calc;
    window.calc = function (...args) {
      refreshRows();
      return originalCalc.apply(this, args);
    };

    const fields = hands.flatMap((hand) => hand.fields);

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      for (const { key, select } of fields) {
        data[SAVE_SLOT[key]] = Number(select.value) || 0;
      }
      return data;
    };

    function restoreKerisFields(data) {
      for (const { key, select } of fields) {
        const value = readSaveSlot(data, key);
        select.value = String(value <= enchantments.length ? value : 0);
      }
      refreshRows();
      if (fields.some(({ select }) => select.value !== "0")) {
        window.StAllCalc();
        window.calc();
      }
    }

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      restoreKerisFields(data);
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          restoreKerisFields(data);
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Keris enchantments from the URL.",
          error,
        );
      }
    }
    refreshRows();
  }

  function addAquaShieldSupport() {
    if (
      typeof window.Buf6SW !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.calc !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Miscellaneous Effects controls.",
      );
    }

    const saveIndex = SAVE_SLOT.aquaShield;
    const damageOutputIds = [
      "B_MinAtk",
      "B_AveAtk",
      "B_MaxAtk",
      "B_Ave2Atk",
    ];
    let aquaShieldEnabled = false;

    function addCheckboxToMiscellaneousEffects() {
      const miscellaneousEffectsTable =
        document.getElementById("SP_SIEN04");
      if (
        !miscellaneousEffectsTable ||
        !document.getElementById("A6TD") ||
        document.getElementById("XRO_AquaShield")
      ) {
        return;
      }

      const critCell = [...miscellaneousEffectsTable.querySelectorAll("td")].find(
        (cell) => /Set CRIT to 0%/i.test(cell.textContent || ""),
      );
      const critRow = critCell && critCell.parentElement;
      if (!critRow || !critRow.parentElement) {
        return;
      }

      // Debajo de Set CRIT to 0%, etiqueta a la izquierda y checkbox a la derecha.
      const row = document.createElement("tr");
      row.id = "XRO_AquaShieldRow";
      const labelCell = row.insertCell();
      labelCell.className = "center";
      labelCell.textContent = "Aqua Shield";
      const checkCell = row.insertCell();
      checkCell.className = "data";
      checkCell.id = "XRO_AquaShieldCell";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = "XRO_AquaShield";
      checkbox.name = "XRO_AquaShield";
      checkbox.title = "Applied after all other damage reductions.";
      checkbox.checked = aquaShieldEnabled;
      checkbox.addEventListener("change", () => {
        aquaShieldEnabled = checkbox.checked;
        window.calc();
      });
      checkCell.append(checkbox);
      row.insertCell();
      row.insertCell();
      critRow.parentElement.insertBefore(row, critRow.nextElementSibling);
    }

    const originalBuf6SW = window.Buf6SW;
    window.Buf6SW = function (...args) {
      const result = originalBuf6SW.apply(this, args);
      if (Number(args[0]) === 1) {
        addCheckboxToMiscellaneousEffects();
      }
      return result;
    };

    const originalCalc = window.calc;
    window.calc = function (...args) {
      const result = originalCalc.apply(this, args);
      if (!aquaShieldEnabled) {
        return result;
      }

      for (const id of damageOutputIds) {
        const output = document.getElementById(id);
        if (!output) {
          throw new Error(`[XatiyaRO] Could not find damage output ${id}.`);
        }
        const rawDamage = output.textContent.trim();
        const damage = Number(rawDamage.replace(/,/g, ""));
        if (!Number.isFinite(damage)) {
          continue;
        }
        const reducedDamage = damage * 0.9;
        output.textContent = rawDamage.includes(".")
          ? String(Number(reducedDamage.toFixed(2)))
          : String(Math.floor(reducedDamage));
      }
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      data[saveIndex] = aquaShieldEnabled ? 1 : 0;
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      aquaShieldEnabled = readSaveSlot(data, "aquaShield") === 1;
      if (document.getElementById("A6TD")) {
        addCheckboxToMiscellaneousEffects();
      }
      const checkbox = document.getElementById("XRO_AquaShield");
      if (checkbox) {
        checkbox.checked = aquaShieldEnabled;
      }
      try {
        window.calc();
      } catch (error) {
        console.error(
          "[XatiyaRO] calc() after restoring Aqua Shield failed.",
          error,
        );
      }
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          aquaShieldEnabled = readSaveSlot(data, "aquaShield") === 1;
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Aqua Shield from the URL.",
          error,
        );
      }
    }

    if (document.getElementById("A6TD")) {
      addCheckboxToMiscellaneousEffects();
    }
  }

  function addManualElementalResistanceFix() {
    if (
      typeof window.AddManualPlayerEditsToBonuses !== "function" ||
      !window.Etc ||
      typeof window.Etc.SetPlusValueByElement !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the manual elemental resistance helpers.",
      );
    }

    // El sim mete Resistencia+Elemento en n_tok[52] (GetValueByTargetElement:
    // reduce según el elemento del monstruo). Giant Hornet Card / bSubEle va a
    // n_tok[51] (GetValueByElement: reduce según el elemento del ataque).
    const originalAddManualPlayerEditsToBonuses =
      window.AddManualPlayerEditsToBonuses;
    window.AddManualPlayerEditsToBonuses = function (...args) {
      const result = originalAddManualPlayerEditsToBonuses.apply(this, args);
      const buf9 = window.n_A_Buf9;
      if (!Array.isArray(buf9) || !Array.isArray(window.n_tok)) {
        return result;
      }
      // Pares Resistance: Buf9[8..15] → (tipo, valor).
      for (let index = 8; index < 16; index += 2) {
        const type = Number(buf9[index]);
        const value = Number(buf9[index + 1]);
        if (!(type >= 10 && type <= 19) || !value) {
          continue;
        }
        const element = type - 10;
        window.Etc.SetPlusValueByElement(window.n_tok[52], element, -value);
        window.Etc.SetPlusValueByElement(window.n_tok[51], element, value);
      }
      return result;
    };
  }

  function addVariableCastReductionSupport() {
    if (
      typeof window.Buf9SW !== "function" ||
      typeof window.AddManualPlayerEditsToBonuses !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.calc !== "function" ||
      typeof window.A9 !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Variable casting reduction controls.",
      );
    }

    const saveIndex = SAVE_SLOT.variableCastReduction;
    const inputId = "XRO_VarCastReduction";
    let variableCastReduction = 0;

    function clampPercent(value) {
      const parsed = Number(value);
      if (!Number.isFinite(parsed)) {
        return 0;
      }
      return Math.max(0, Math.min(100, Math.floor(parsed)));
    }

    function syncInput() {
      const input = document.getElementById(inputId);
      if (input) {
        input.value = String(variableCastReduction);
      }
    }

    function addVariableCastField() {
      const castCell = document.getElementById("EN981");
      const castRow = castCell?.closest("tr");
      if (
        !castCell ||
        !castRow?.parentElement ||
        document.getElementById(inputId) ||
        document.getElementById("XRO_VarCastRow")
      ) {
        return;
      }

      const castInput = castCell.querySelector('input[name="ARG_RC46"]');
      if (!castInput) {
        return;
      }

      // Fila nueva bajo Casting time reduction: así Other puede crecer
      // hacia abajo sin estirar EN907 (+% Resistance) ni desalinear el
      // bloque Other respecto a "+% ATK based Damage".
      const row = document.createElement("tr");
      row.id = "XRO_VarCastRow";
      const leftCell = document.createElement("td");
      leftCell.className = "data";
      const rightCell = document.createElement("td");
      rightCell.colSpan = 3;

      const prefix = document.createTextNode("+");
      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "numeric";
      input.maxLength = 3;
      input.className = "center";
      input.id = inputId;
      input.name = inputId;
      input.value = String(variableCastReduction);
      input.title =
        "Solo Variable Cast Time (tok[88]). Casting time reduction afecta var+fix.";
      input.addEventListener("keypress", (event) => {
        if (
          typeof window.isNumeric === "function" &&
          window.isNumeric(event) === false
        ) {
          event.preventDefault();
        }
      });
      input.addEventListener("keyup", () => {
        variableCastReduction = clampPercent(input.value);
        input.value = String(variableCastReduction);
        window.A9(1);
      });
      input.addEventListener("change", () => {
        variableCastReduction = clampPercent(input.value);
        input.value = String(variableCastReduction);
        window.A9(1);
      });
      const label = document.createTextNode("% Variable casting reduction.");
      rightCell.append(prefix, input, label);
      row.append(leftCell, rightCell);
      castRow.parentElement.insertBefore(row, castRow.nextSibling);
    }

    const originalBuf9SW = window.Buf9SW;
    window.Buf9SW = function (...args) {
      const result = originalBuf9SW.apply(this, args);
      if (Number(args[0]) === 1) {
        addVariableCastField();
        syncInput();
      }
      return result;
    };

    const originalAddManualPlayerEditsToBonuses =
      window.AddManualPlayerEditsToBonuses;
    window.AddManualPlayerEditsToBonuses = function (...args) {
      const result = originalAddManualPlayerEditsToBonuses.apply(this, args);
      const reduction = clampPercent(variableCastReduction);
      if (reduction && Array.isArray(window.n_tok)) {
        // Misma convención que ARG_RC46 → n_tok[73]: valor positivo resta al tok
        // y CalculateCastTimeBonuses lo convierte en % de reducción.
        // n_tok[88] solo afecta Variable Cast Time.
        window.n_tok[88] = (Number(window.n_tok[88]) || 0) - reduction;
      }
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      data[saveIndex] = clampPercent(variableCastReduction);
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      variableCastReduction = clampPercent(
        readSaveSlot(data, "variableCastReduction"),
      );
      if (document.getElementById("EN981")) {
        addVariableCastField();
        syncInput();
      }
      return result;
    };

    if (document.getElementById("EN981")) {
      addVariableCastField();
      syncInput();
    }

    // Restaurar desde hash si Additional Effects aún no estaba abierto.
    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          variableCastReduction = clampPercent(
            readSaveSlot(data, "variableCastReduction"),
          );
          syncInput();
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Variable casting reduction from the URL.",
          error,
        );
      }
    }
  }

  function addHypothermiaSupport(itemData, form) {
    if (
      !form ||
      typeof window.Buf6SW !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.CalcEquipmentBonuses !== "function" ||
      typeof window.Item.GetItemBonuses !== "function" ||
      typeof window.calc !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Hypothermia calculation helpers.",
      );
    }

    const saveIndex = SAVE_SLOT.hypothermia;
    const scriptTemplate =
      itemData[1232] ||
      Object.values(itemData).find(
        (item) => item && typeof item.script === "string",
      );
    if (!scriptTemplate) {
      throw new Error(
        "[XatiyaRO] Could not find an item template for Hypothermia.",
      );
    }

    let hypothermiaLevel = 0;

    function addHypothermiaControl() {
      const miscellaneousEffectsTable =
        document.getElementById("SP_SIEN04");
      if (
        !miscellaneousEffectsTable ||
        !document.getElementById("A6TD") ||
        document.getElementById("XRO_Hypothermia")
      ) {
        return;
      }

      const quagmireCell = [
        ...miscellaneousEffectsTable.querySelectorAll("td"),
      ].find((cell) => cell.textContent.trim() === "Quagmire");
      const quagmireRow = quagmireCell && quagmireCell.parentElement;
      if (!quagmireRow || !quagmireRow.parentElement) {
        return;
      }

      const row = document.createElement("tr");
      row.id = "XRO_HypothermiaRow";
      const labelCell = row.insertCell();
      labelCell.className = "center";
      labelCell.textContent = "Hypothermia";
      const selectCell = row.insertCell();
      selectCell.className = "data";
      selectCell.id = "XRO_HypothermiaCell";
      const select = document.createElement("select");
      select.id = "XRO_Hypothermia";
      select.name = "XRO_Hypothermia";
      select.title = "-4 AGI and -4 DEX per level";
      select.add(new Option("-", "0"));
      for (let level = 1; level <= 5; level += 1) {
        select.add(new Option(`Lv${level}`, String(level)));
      }
      select.value = String(hypothermiaLevel);
      select.addEventListener("change", () => {
        hypothermiaLevel = Math.max(
          0,
          Math.min(5, Number(select.value) || 0),
        );
        window.calc();
      });
      selectCell.append(select);
      row.insertCell();
      row.insertCell();
      quagmireRow.parentElement.insertBefore(
        row,
        quagmireRow.nextElementSibling,
      );
    }

    const originalBuf6SW = window.Buf6SW;
    window.Buf6SW = function (...args) {
      const result = originalBuf6SW.apply(this, args);
      if (Number(args[0]) === 1) {
        addHypothermiaControl();
      }
      return result;
    };

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      const result = originalCalcEquipmentBonuses.apply(this, args);
      const level = Math.max(0, Math.min(5, Number(hypothermiaLevel) || 0));
      if (level <= 0) {
        return result;
      }
      const penalty = level * 4;
      const hypothermiaItem = {
        ...scriptTemplate,
        id: 990003,
        name_japanese: "Hypothermia",
        script: `bonus bAgi,-${penalty}; bonus bDex,-${penalty};`,
      };
      const bonuses = window.Item.GetItemBonuses(hypothermiaItem, undefined);
      const extraEffectBonuses = window.n_A_EquipBonus[20];
      if (!Array.isArray(extraEffectBonuses)) {
        throw new Error(
          "[XatiyaRO] Could not apply Hypothermia AGI/DEX penalties.",
        );
      }
      extraEffectBonuses.push(...bonuses);
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      data[saveIndex] = Math.max(0, Math.min(5, Number(hypothermiaLevel) || 0));
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      hypothermiaLevel = Math.max(
        0,
        Math.min(5, readSaveSlot(data, "hypothermia")),
      );
      if (document.getElementById("A6TD")) {
        addHypothermiaControl();
      }
      const select = document.getElementById("XRO_Hypothermia");
      if (select) {
        select.value = String(hypothermiaLevel);
      }
      try {
        window.calc();
      } catch (error) {
        console.error(
          "[XatiyaRO] calc() after restoring Hypothermia failed.",
          error,
        );
      }
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          hypothermiaLevel = Math.max(
            0,
            Math.min(5, readSaveSlot(data, "hypothermia")),
          );
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Hypothermia from the URL.",
          error,
        );
      }
    }

    if (document.getElementById("A6TD")) {
      addHypothermiaControl();
    }
  }

  function addEnlargeWeightAndCastSupport(form) {
    if (
      typeof window.Buf6SW !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.calc !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the weight and cast helpers.",
      );
    }

    const saveIndex = SAVE_SLOT.enlargeWeightLimitR;
    // Bonus de peso por job, el mismo vector que el panel Weight Limit del sim.
    const JOB_WEIGHT = [
      0, 800, 400, 400, 600, 200, 800, 800, 400, 600, 700, 400, 1000, 800,
      400, 600, 700, 700, 400, 1000, 0, 800, 400, 600, 700, 400, 1000, 800,
      400, 600, 700, 700, 400, 1000, 0, 0, 0, 0, 0, 0, 0, 800, 800, 400, 600,
      800,
    ];
    let enlargeLevel = 0;

    function clampLevel(value) {
      return Math.max(0, Math.min(10, Number(value) || 0));
    }

    function ensureStatBoard() {
      const statsTable = document.getElementById("t_stats");
      if (statsTable) {
        for (const cell of statsTable.rows[1]?.cells || []) {
          cell.style.verticalAlign = "top";
        }
      }
      if (document.getElementById("XRO_StatBoard")) {
        return;
      }
      const anchor = document.getElementById("A_MaxHP");
      const source = anchor?.closest("table");
      if (!source) {
        return;
      }
      if (!document.getElementById("XRO_StatBoardStyle")) {
        const style = document.createElement("style");
        style.id = "XRO_StatBoardStyle";
        style.textContent =
          "#XRO_StatBoard{display:flex;align-items:flex-start;width:100%;}" +
          "#XRO_StatBoard>table{flex:1 1 0;height:auto;border-collapse:collapse;}";
        document.head.append(style);
      }
      const slot = (id) => {
        const node = document.getElementById(id) || document.createElement("td");
        node.id = id;
        const keep = node.querySelector(
          ".xro-atk-value, .xro-dodge-value, .xro-atk-side-value, .xro-weight-value",
        );
        if (keep) {
          node.textContent = keep.textContent.trim();
        }
        node.style.verticalAlign = "";
        return node;
      };
      const row = (name, valueNode) => {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.className = "right";
        label.textContent = name;
        line.append(label, valueNode);
        return line;
      };
      const column = (rows) => {
        const table = document.createElement("table");
        const body = document.createElement("tbody");
        body.append(...rows);
        table.append(body);
        return table;
      };
      const board = document.createElement("div");
      board.id = "XRO_StatBoard";
      board.append(
        column([
          row("Max HP", slot("A_MaxHP")),
          row("Max SP", slot("A_MaxSP")),
          row("HP Regen", slot("A_HPR")),
          row("SP Regen", slot("A_SPR")),
          row("ASPD", slot("A_ASPD")),
          row("Mov. Speed", slot("A_MovSPEED")),
          row("Weight", slot("XRO_Weight")),
          row("Weight to 50%", slot("XRO_WeightHalf")),
        ]),
        column([
          row("DEF", slot("A_totalDEF")),
          row("MDEF", slot("A_MDEF")),
          row("Real MDEF", slot("A_RealMDEF")),
          row("Raw ATK", slot("XRO_RawATK")),
          row("ATK", slot("A_ATK2")),
          row("Real ATK", slot("A_RealATK")),
          row("MATK", slot("A_MATK")),
        ]),
        column([
          row("HIT", slot("A_HIT")),
          row("Perfect Hit", slot("A_PefHIT")),
          row("Critical", slot("A_CRI")),
          row("Critical Shield", slot("A_CRITSHIELD")),
          row("Flee", slot("A_FLEE")),
          row("WOE Flee", slot("A_WoeFLEE")),
          row("Perfect Dodge", slot("A_LUCKY")),
          row("Cast Time", slot("XRO_CastTime")),
          row("Cast Delay", slot("XRO_CastDelay")),
        ]),
      );
      source.replaceWith(board);
    }
    window.XRO_ensureStatBoard = ensureStatBoard;

    function weightLabel() {
      const job = Number(window.n_A_JOB) || 0;
      const adopted = !!form.A_adopted?.checked;
      const str = Number(form.A_STR?.value) || 0;
      let max = 2000 + (JOB_WEIGHT[job] || 0);
      if (adopted) {
        max = 2000;
      }
      max += 30 * str;
      if (typeof window.SkillSearch === "function" && window.SkillSearch(78)) {
        max += 1000;
      }
      max += 200 * enlargeLevel;
      let current = 0;
      const items = window.Item?.j_Items?.items;
      const equip = window.n_A_Equip;
      if (items && equip) {
        for (let index = 0; index <= 10; index += 1) {
          current += Number(items[equip[index]]?.weight) / 10 || 0;
        }
      }
      current = Math.round(current * 10) / 10;
      const percent = max > 0 ? Math.floor((current * 100) / max) : 0;
      const half = Math.floor(max / 2);
      const untilHalf = Math.max(0, Math.round((half - current) * 10) / 10);
      const format = (value) =>
        Number.isInteger(value) ? String(value) : value.toFixed(1);
      return {
        text: `${percent} %`,
        untilHalf: format(untilHalf),
        title: `${format(current)}/${max}`,
      };
    }

    function renderStatusExtras() {
      ensureStatBoard();
      const weight = weightLabel();
      const cast = castLabels();
      const weightCell = document.getElementById("XRO_Weight");
      const halfCell = document.getElementById("XRO_WeightHalf");
      const castCell = document.getElementById("XRO_CastTime");
      const delayCell = document.getElementById("XRO_CastDelay");
      if (weightCell) {
        weightCell.textContent = weight.text;
        weightCell.title = weight.title;
      }
      if (halfCell) {
        halfCell.textContent = weight.untilHalf;
        halfCell.title = "Peso que aún cabe antes de llegar al 50 % del límite.";
      }
      if (castCell) {
        castCell.textContent = cast.time;
        castCell.title = cast.timeTitle;
      }
      if (delayCell) {
        delayCell.textContent = cast.delay;
        delayCell.title = cast.delayTitle;
      }
    }

    function castLabels() {
      const variableCut = Number(window.n_A_Varcast_r) || 0;
      const fixedCut = Number(window.n_A_Fixcast_r) || 0;
      const gearFactor =
        (0.8 * Math.max(100 - variableCut, 0) +
          0.2 * Math.max(100 - fixedCut, 0)) /
        100;
      const poem = Number(window.n_A_Buf3?.[2]) || 0;
      const bragi = poem
        ? 3 * poem +
          (Number(window.n_A_Buf3[32]) || 0) +
          Math.floor((Number(window.n_A_Buf3[22]) || 0) / 10)
        : 0;
      const dexFactor = Number(window.n_A_CAST);
      const castFactor = Number.isFinite(dexFactor) ? dexFactor : 1;
      const castPercent =
        Math.floor(((100 - bragi) / 100) * castFactor * 10000 * gearFactor) /
        100;
      const gearPercent = Math.round(10000 - 10000 * gearFactor) / 100;
      const dexPercent = 100 - Math.floor(10000 * castFactor) / 100;
      const gearDelay = Math.min(100, Number(window.AC_I) || 0);
      const bragiDelay = Math.min(100, Number(window.n_tok?.[74]) || 0);
      const delayPercent = Math.floor(
        100 - gearDelay - ((100 - gearDelay) * bragiDelay) / 100,
      );
      const percent = (value) => `${Math.round(value * 100) / 100} %`;
      return {
        time: percent(castPercent),
        delay: percent(delayPercent),
        timeTitle: `Bragi ${bragi} % · Gear ${gearPercent} % · DEX ${dexPercent} %`,
        delayTitle: `Bragi ${bragiDelay} % · Gear ${gearDelay} %`,
      };
    }

    window.XRO_renderStatusExtras = renderStatusExtras;

    function addWeightSkill() {
      const table = document.getElementById("SP_SIEN04");
      if (
        !table ||
        !document.getElementById("A6TD") ||
        document.getElementById("XRO_EnlargeWeight")
      ) {
        return;
      }
      const woundCell = [...table.querySelectorAll("td")].find(
        (cell) => cell.textContent.trim() === "Critical Wounds",
      );
      const woundRow = woundCell?.parentElement;
      if (!woundRow?.parentElement) {
        return;
      }
      const next = woundRow.nextElementSibling;
      const rightIsFree =
        next &&
        next.cells.length >= 4 &&
        !next.cells[2].textContent.trim() &&
        !next.cells[3].querySelector("select, input");
      let labelCell;
      let selectCell;
      if (rightIsFree) {
        labelCell = next.cells[2];
        selectCell = next.cells[3];
      } else {
        const extra = document.createElement("tr");
        extra.id = "XRO_EnlargeWeightRow";
        extra.insertCell();
        extra.insertCell();
        labelCell = extra.insertCell();
        selectCell = extra.insertCell();
        woundRow.parentElement.insertBefore(extra, next);
      }
      labelCell.className = "center";
      labelCell.textContent = "Enlarge Weight Limit R";
      selectCell.className = "data";
      const select = document.createElement("select");
      select.id = "XRO_EnlargeWeight";
      select.name = "XRO_EnlargeWeight";
      select.title = "+200 weight per level";
      for (let level = 0; level <= 10; level += 1) {
        select.add(new Option(String(level), String(level)));
      }
      select.value = String(enlargeLevel);
      select.addEventListener("change", () => {
        enlargeLevel = clampLevel(select.value);
        window.calc();
      });
      selectCell.append(select);
    }

    const originalBuf6SW = window.Buf6SW;
    window.Buf6SW = function (...args) {
      const result = originalBuf6SW.apply(this, args);
      if (Number(args[0]) === 1) {
        addWeightSkill();
      }
      return result;
    };

    const originalCalc = window.calc;
    window.calc = function (...args) {
      const result = originalCalc.apply(this, args);
      renderStatusExtras();
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      data[saveIndex] = enlargeLevel;
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      enlargeLevel = clampLevel(readSaveSlot(data, "enlargeWeightLimitR"));
      if (document.getElementById("A6TD")) {
        addWeightSkill();
      }
      const select = document.getElementById("XRO_EnlargeWeight");
      if (select) {
        select.value = String(enlargeLevel);
      }
      try {
        window.calc();
      } catch (error) {
        console.error(
          "[XatiyaRO] calc() after restoring Enlarge Weight Limit R failed.",
          error,
        );
      }
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          enlargeLevel = clampLevel(
            readSaveSlot(data, "enlargeWeightLimitR"),
          );
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Enlarge Weight Limit R from the URL.",
          error,
        );
      }
    }

    if (document.getElementById("A6TD")) {
      addWeightSkill();
    }
    renderStatusExtras();
  }

  // 117. Aparta ocultos los controles de una celda que se reaprovecha: el sim
  // los sigue leyendo por su nombre. Uno por nombre: al reabrir la sección se
  // acumulaban copias.
  function aparcarControles(celda, form) {
    for (const control of [...celda.querySelectorAll("input, select")]) {
      const aparcado = [...form.children].some(
        (otro) => otro.hidden && otro.name === control.name,
      );
      if (aparcado) {
        control.remove();
        continue;
      }
      control.hidden = true;
      if (control.type === "checkbox") {
        control.checked = false;
      }
      form.append(control);
    }
  }

  function addBattleGroundFoods(itemData, form) {
    if (
      typeof window.Buf7SW !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.CalcEquipmentBonuses !== "function" ||
      typeof window.calc !== "function" ||
      typeof window.Item.GetItemBonuses !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Battle Grounds food helpers.",
      );
    }

    const saveTemplate =
      itemData[501] ||
      itemData[512] ||
      Object.values(itemData).find((item) => item && typeof item.script === "string");
    if (!saveTemplate) {
      throw new Error("[XatiyaRO] Could not find an item template for food.");
    }

    const foods = [
      {
        id: "XRO_MilitaryAbrasive",
        slot: "militaryAbrasive",
        label: "Military Abrasive [CRIT +30]",
        script: "bonus bCritical,30;",
      },
      {
        id: "XRO_MilitaryCoating",
        slot: "militaryCoating",
        label: "Military Coating [PD +20]",
        script: "bonus bFlee2,20;",
      },
      {
        id: "XRO_MilitaryRationA",
        slot: "militaryRationA",
        label: "Military Ration A [MAX HP +5%]",
        script: "bonus bMaxHPrate,5;",
      },
    ];
    const enabled = {
      militaryAbrasive: false,
      militaryCoating: false,
      militaryRationA: false,
    };

    function readFoodsFromHash() {
      const encoded = enlaceCodificado();
      if (!encoded || !window.JSONCrush) {
        return;
      }
      try {
        const data = JSON.parse(window.JSONCrush.uncrush(window.atob(encoded)));
        if (!Array.isArray(data)) {
          return;
        }
        for (const food of foods) {
          enabled[food.slot] = readSaveSlot(data, food.slot) === 1;
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Battle Grounds food from the URL.",
          error,
        );
      }
    }

    function syncFoodCheckboxes() {
      for (const food of foods) {
        const checkbox = document.getElementById(food.id);
        if (checkbox) {
          checkbox.checked = enabled[food.slot];
        }
      }
    }

    function renameStrawberryCake() {
      const cell = document.getElementById("EN727");
      if (!cell) {
        return;
      }
      for (const node of cell.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.includes("+5%")) {
          node.textContent = node.textContent.replace(
            "Rune Strawberry Cake [ATK, MATK +5%]",
            "Rune Strawberry Cake [ATK, MATK +5]",
          );
        }
      }
    }

    const foodCells = ["EN741", "EN747", "EN748"];

    function putCheckbox(cell, id, labelText, checked, onChange) {
      aparcarControles(cell, form);
      cell.hidden = false;
      cell.replaceChildren();
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = id;
      checkbox.name = id;
      checkbox.checked = checked;
      checkbox.addEventListener("change", onChange);
      cell.append(checkbox, document.createTextNode(labelText));
    }

    function insertFoodRows() {
      renameStrawberryCake();
      const headerCell = document.getElementById("EN737")?.parentElement?.cells[1];
      if (headerCell) {
        headerCell.hidden = false;
        headerCell.replaceChildren();
        const font = document.createElement("font");
        font.size = "2";
        const bold = document.createElement("b");
        bold.textContent = "Custom Added";
        font.append(bold);
        headerCell.append(font);
      }
      if (document.getElementById("XRO_MilitaryAbrasive")) {
        syncFoodCheckboxes();
        return;
      }
      foods.forEach((food, index) => {
        const cell = document.getElementById(foodCells[index]);
        if (!cell) {
          return;
        }
        putCheckbox(cell, food.id, ` ${food.label}`, enabled[food.slot], () => {
          enabled[food.slot] = checkboxChecked(food.id);
          window.calc();
        });
      });
    }

    function checkboxChecked(id) {
      const checkbox = document.getElementById(id);
      return Boolean(checkbox && checkbox.checked);
    }

    readFoodsFromHash();

    const originalBuf7SW = window.Buf7SW;
    window.Buf7SW = function (...args) {
      const result = originalBuf7SW.apply(this, args);
      insertFoodRows();
      return result;
    };

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      const result = originalCalcEquipmentBonuses.apply(this, args);
      const script = foods
        .filter((food) => enabled[food.slot])
        .map((food) => food.script)
        .join(" ");
      if (!script) {
        return result;
      }
      const bonuses = window.Item.GetItemBonuses(
        {
          ...saveTemplate,
          id: 990046,
          name_japanese: "Battle Grounds Food",
          script,
        },
        undefined,
      );
      const extraEffectBonuses = window.n_A_EquipBonus[20];
      if (!Array.isArray(extraEffectBonuses)) {
        throw new Error(
          "[XatiyaRO] Could not apply Battle Grounds food bonuses.",
        );
      }
      extraEffectBonuses.push(...bonuses);
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      for (const food of foods) {
        data[SAVE_SLOT[food.slot]] = enabled[food.slot] ? 1 : 0;
      }
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      for (const food of foods) {
        enabled[food.slot] = readSaveSlot(data, food.slot) === 1;
      }
      insertFoodRows();
      try {
        window.calc();
      } catch (error) {
        console.error(
          "[XatiyaRO] calc() after restoring Battle Grounds food failed.",
          error,
        );
      }
      return result;
    };

    insertFoodRows();
  }

  function addAgimatSupport(itemData, form) {
    const saveTemplate =
      itemData[501] ||
      itemData[512] ||
      Object.values(itemData).find((item) => item && typeof item.script === "string");
    if (!saveTemplate) {
      throw new Error("[XatiyaRO] Could not find an item template for the Agimat.");
    }
    const ID = "XRO_AgimatDemon";
    const datosDelEnlace = dataFromLocationHash();
    let enabled = Boolean(datosDelEnlace) && readSaveSlot(datosDelEnlace, "agimatDemon") === 1;

    // EN749 queda libre al quitar la comida +20; el Agimat va encima de Witch's Candy (EN750).
    function insertCheckbox() {
      const cell = document.getElementById("EN749");
      if (!document.getElementById("A7TD") || !cell) {
        return;
      }
      const current = document.getElementById(ID);
      if (current && cell.contains(current)) {
        current.checked = enabled;
        return;
      }
      current?.remove();
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = ID;
      checkbox.name = ID;
      checkbox.checked = enabled;
      checkbox.addEventListener("change", () => {
        enabled = checkbox.checked;
        window.calc();
      });
      cell.hidden = false;
      cell.replaceChildren(
        checkbox,
        document.createTextNode(" Greater Agimat of Ancient Spirit [+10% Demon damage]"),
      );
    }

    const originalBuf7SW = window.Buf7SW;
    window.Buf7SW = function (...args) {
      const result = originalBuf7SW.apply(this, args);
      insertCheckbox();
      return result;
    };

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      const result = originalCalcEquipmentBonuses.apply(this, args);
      if (!enabled) {
        return result;
      }
      const bonuses = window.Item.GetItemBonuses(
        {
          ...saveTemplate,
          id: 990047,
          name_japanese: "Greater Agimat of Ancient Spirit",
          script: "bonus2 bAddRace,RC_Demon,10;",
        },
        undefined,
      );
      const extraEffectBonuses = window.n_A_EquipBonus[20];
      if (!Array.isArray(extraEffectBonuses)) {
        throw new Error("[XatiyaRO] Could not apply the Agimat bonus.");
      }
      extraEffectBonuses.push(...bonuses);
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      data[SAVE_SLOT.agimatDemon] = enabled ? 1 : 0;
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      enabled = readSaveSlot(data, "agimatDemon") === 1;
      insertCheckbox();
      window.calc();
      return result;
    };

    insertCheckbox();
  }

  function addWitchsCandySupport(itemData, form) {
    if (
      typeof window.Buf7SW !== "function" ||
      typeof window.A7 !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.CalcEquipmentBonuses !== "function" ||
      typeof window.StPlusCalc2 !== "function" ||
      typeof window.calc !== "function" ||
      typeof window.Item.GetItemBonuses !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Witch's Candy calculation helpers.",
      );
    }

    const saveIndex = SAVE_SLOT.witchsCandy;
    const saveTemplate = itemData[28059];
    if (!saveTemplate) {
      throw new Error(
        "[XatiyaRO] Could not find the Witch's Candy item.",
      );
    }

    let witchsCandyEnabled = false;
    // DEX que el caramelo suma ahora mismo (0 si Blessing ya la da).
    let candyDex = 0;

    // 106. El sim solo pide "solo equipo" en la cuenta de Improve Concentration,
    // y el caramelo va guardado entre los bonos de equipo.
    const DEX_BONUS = 5;
    const originalStPlusCalc2 = window.StPlusCalc2;
    window.StPlusCalc2 = function (type, onlyEquipment, ...rest) {
      const value = originalStPlusCalc2.call(this, type, onlyEquipment, ...rest);
      return onlyEquipment && type === DEX_BONUS ? value - candyDex : value;
    };

    function removeStat20Food() {
      let changed = false;
      const foodBuffIndices = [41, 47, 48, 49, 50, 51];
      for (const index of foodBuffIndices) {
        if (Array.isArray(window.n_A_Buf7) && window.n_A_Buf7[index]) {
          window.n_A_Buf7[index] = 0;
          changed = true;
        }
        const checkbox = form.elements.namedItem(`A7_Skill${index}`);
        if (checkbox && checkbox.checked) {
          checkbox.checked = false;
          changed = true;
        }
      }

      for (const id of ["EN749", "EN751"]) {
        const foodCell = document.getElementById(id);
        if (!foodCell) {
          continue;
        }
        aparcarControles(foodCell, form);
        foodCell.hidden = true;
        foodCell.replaceChildren();
      }
      // StAllCalc exige estos checkboxes aunque Food +20 esté oculto.
      for (const index of foodBuffIndices) {
        ensureHiddenFoodCheckbox(index);
      }
      return changed;
    }

    function ensureHiddenFoodCheckbox(skillIndex) {
      const name = `A7_Skill${skillIndex}`;
      let checkbox = form.elements.namedItem(name);
      if (checkbox) {
        if (checkbox.type === "checkbox") {
          checkbox.checked = false;
        }
        return checkbox;
      }
      checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = name;
      checkbox.id = name;
      checkbox.hidden = true;
      checkbox.checked = false;
      form.append(checkbox);
      return checkbox;
    }

    function addCustomAddedSection() {
      const cell = document.getElementById("EN750");
      if (
        !document.getElementById("A7TD") ||
        !cell ||
        document.getElementById("XRO_WitchsCandy")
      ) {
        ensureHiddenFoodCheckbox(41);
        return;
      }

      // Conservar A7_Skill41 oculto: StAllCalc siempre lee c.A7_Skill41.checked.
      ensureHiddenFoodCheckbox(41);
      aparcarControles(cell, form);
      cell.hidden = false;
      cell.replaceChildren();
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = "XRO_WitchsCandy";
      checkbox.name = checkbox.id;
      checkbox.title =
        "Adds Shadow armor and caps STR/INT/DEX from Witch's Blessing and Blessing at +10.";
      checkbox.checked = witchsCandyEnabled;
      checkbox.addEventListener("change", () => {
        witchsCandyEnabled = checkbox.checked;
        window.calc();
      });
      cell.append(
        checkbox,
        document.createTextNode(
          " Witch's Candy (STR/INT/DEX +10; Shadow armor; +10 cap with Blessing)",
        ),
      );
    }

    const originalBuf7SW = window.Buf7SW;
    window.Buf7SW = function (...args) {
      const result = originalBuf7SW.apply(this, args);
      const removedFood = removeStat20Food();
      if (Number(args[0]) === 1) {
        addCustomAddedSection();
      }
      if (removedFood) {
        if (document.getElementById("A7TD")) {
          window.A7(1);
        } else {
          window.calc();
        }
      }
      return result;
    };

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      const result = originalCalcEquipmentBonuses.apply(this, args);
      candyDex = 0;
      if (!witchsCandyEnabled) {
        return result;
      }

      const blessingSkill = form.elements.namedItem("A2_Skill0");
      const blessingLevelValue = blessingSkill
        ? blessingSkill.value
        : window.n_A_Buf2 && window.n_A_Buf2[0];
      const blessingLevel = Math.min(
        10,
        Math.max(0, Number(blessingLevelValue) || 0),
      );
      const statBonus = Math.max(0, 10 - blessingLevel);
      candyDex = statBonus;
      const candyScript = [
        `bonus bStr,${statBonus}; bonus bInt,${statBonus}; ` +
          `bonus bDex,${statBonus}; bonus bDefEle,Ele_Dark;`,
      ];

      const dollEquipped = Number(form.A_head1.value) === 28022;
      const accessoryIds = [
        Number(form.A_acces1.value),
        Number(form.A_acces2.value),
      ];
      if (witchsCandyEnabled && dollEquipped) {
        if (accessoryIds.includes(28059)) {
          candyScript.push("bonus bMatkRate,10;");
        }
        if (accessoryIds.includes(28060)) {
          candyScript.push("bonus bAtkRate,10;");
        }
      }
      if (candyScript.length === 0) {
        return result;
      }

      const candy = {
        ...saveTemplate,
        id: 28061,
        name_japanese: "Witch's Candy",
        script: candyScript.join(" "),
      };
      const bonuses = window.Item.GetItemBonuses(candy, undefined);
      const extraEffectBonuses = window.n_A_EquipBonus[20];
      if (!Array.isArray(extraEffectBonuses)) {
        throw new Error(
          "[XatiyaRO] Could not apply Witch's Candy bonuses.",
        );
      }
      extraEffectBonuses.push(...bonuses);
      return result;
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      data[saveIndex] = witchsCandyEnabled ? 1 : 0;
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      const removedFood = removeStat20Food();
      if (document.getElementById("A7TD")) {
        addCustomAddedSection();
      }
      if (removedFood && document.getElementById("A7TD")) {
        window.A7(0);
      }
      witchsCandyEnabled = readSaveSlot(data, "witchsCandy") === 1;
      const checkbox = document.getElementById("XRO_WitchsCandy");
      if (checkbox) {
        checkbox.checked = witchsCandyEnabled;
      }
      try {
        window.calc();
      } catch (error) {
        console.error(
          "[XatiyaRO] calc() after restoring Witch's Candy failed.",
          error,
        );
      }
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          witchsCandyEnabled = readSaveSlot(data, "witchsCandy") === 1;
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Witch's Candy from the URL.",
          error,
        );
      }
    }

    removeStat20Food();
  }

  // 100. Bono de mascota promediado: cuál está elegido y si el cálculo en curso
  // es el de con bono. Lo pone addPetSkillBonusSupport; lo usa calc().
  const bonoPromediado = { activo: false, ciclo: () => null };

  // petskillbonus de Hercules pre-re → Temporary Card/Item active Effects.
  function addPetSkillBonusSupport(itemData, form) {
    if (
      typeof window.CalcAutobonuses !== "function" ||
      typeof window.IterateOverAllEquipBonuses !== "function" ||
      typeof window.Item.GetItemBonuses !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Pet Skill Bonus helpers.",
      );
    }

    const saveTemplate =
      itemData[501] ||
      itemData[512] ||
      Object.values(itemData).find(
        (item) => item && typeof item.script === "string",
      );
    if (!saveTemplate) {
      throw new Error(
        "[XatiyaRO] Could not find an item template for Pet Skill Bonus.",
      );
    }

    // pet_db.conf PetScript petskillbonus(tipo, valor, dura, pausa), en
    // segundos. Un bono por pet.
    const petSkillBonuses = [
      {
        petId: 1011,
        dura: 10,
        pausa: 50,
        label: "ChonChon [AGI +4]",
        script: "bonus bAgi,4;",
      },
      {
        petId: 1042,
        dura: 20,
        pausa: 40,
        label: "Steel ChonChon [AGI/VIT +4]",
        script: "bonus bAgi,4; bonus bVit,4;",
      },
      {
        petId: 1049,
        dura: 10,
        pausa: 50,
        label: "Picky [STR +3]",
        script: "bonus bStr,3;",
      },
      {
        petId: 1052,
        dura: 10,
        pausa: 50,
        label: "Rocker [All Stats +1]",
        script:
          "bonus bStr,1; bonus bAgi,1; bonus bVit,1; " +
          "bonus bInt,1; bonus bDex,1; bonus bLuk,1;",
      },
      {
        petId: 1063,
        dura: 10,
        pausa: 50,
        label: "Lunatic [LUK +3]",
        script: "bonus bLuk,3;",
      },
      {
        petId: 1109,
        dura: 20,
        pausa: 40,
        label: "Deviruchi [STR/AGI/DEX +6]",
        script: "bonus bStr,6; bonus bAgi,6; bonus bDex,6;",
      },
      {
        petId: 1167,
        dura: 10,
        pausa: 50,
        label: "Savage Babe [VIT +4]",
        script: "bonus bVit,4;",
      },
    ];

    // Por encima de cualquier id de ítem.
    const PROMEDIADO = 900000;
    const petTempEntries = petSkillBonuses.map((entry) => {
      const bonuses = window.Item.GetItemBonuses(
        {
          ...saveTemplate,
          id: entry.petId,
          name_japanese: entry.label,
          script: entry.script,
        },
        undefined,
      );
      return {
        petId: entry.petId,
        label: entry.label,
        dura: entry.dura,
        pausa: entry.pausa,
        bonuses,
        // Tipo 500 = autobonus; CalcAutobonuses lo mete en n_TempEffects. El
        // segundo es el promediado: vacío, porque calc() pone y quita el bono.
        // Lleva id propio: el sim codifica mal el segundo efecto de un mismo id.
        tokens: [
          [500, entry.petId, bonuses],
          [500, PROMEDIADO + entry.petId, []],
        ],
      };
    });
    const petTempLabel = (efectoId) => {
      const promediado = efectoId >= PROMEDIADO;
      const petId = promediado ? efectoId - PROMEDIADO : efectoId;
      const entry = petTempEntries.find((cada) => cada.petId === petId);
      if (!entry || !promediado) {
        return entry?.label;
      }
      const { label, dura, pausa } = entry;
      return `${label.slice(0, -1)}, averaged: ${dura} s of every ${dura + pausa} s]`;
    };
    bonoPromediado.mascotas = new Set(petTempEntries.map(({ petId }) => petId));
    const petIdSet = new Set(
      petTempEntries.flatMap(({ petId }) => [petId, PROMEDIADO + petId]),
    );

    function selectedPetId() {
      const petSelect = form.elements.namedItem("A8_Pet");
      if (petSelect) {
        return Number(petSelect.value) || 0;
      }
      return Number(window.n_A_Pet) || Number(window.n_A_Buf8?.[0]) || 0;
    }

    function activePetTempEntry() {
      const petId = selectedPetId();
      return petTempEntries.find((entry) => entry.petId === petId) || null;
    }

    function tempEffectPetId(encodedId) {
      const value = Number(encodedId) || 0;
      if (!value) {
        return 0;
      }
      // Mismo decode que GetBonusesFromTemporaryEffects: (id - (id&15)) >> 4.
      return (value - (value & 15)) >> 4;
    }

    function optionLabelForTempEffect(itemId, effectIndex) {
      const petLabel = petTempLabel(Number(itemId));
      if (petLabel) {
        return petLabel;
      }
      const name =
        typeof window.Item.GetItemCardPetAmmoName === "function"
          ? window.Item.GetItemCardPetAmmoName(itemId)
          : String(itemId);
      return `${name} [Temporary Effect #${effectIndex + 1}]`;
    }

    function renamePetTempEffectOptions() {
      for (const name of [
        "A8_Skill8",
        "A8_Skill9",
        "A8_Skill10",
        "A8_Skill11",
      ]) {
        const select = form.elements.namedItem(name);
        if (!select || select.tagName !== "SELECT") {
          continue;
        }
        for (const option of select.options) {
          const label = petTempLabel(tempEffectPetId(option.value));
          if (label) {
            option.textContent = label;
          }
        }
      }
    }

    // Solo A8_Skill8–11: no tocar EN800 (Pets) ni Loyalty.
    function refreshTemporaryEffectSelects() {
      if (!window.n_Skill8SW) {
        return;
      }
      const tempEffects = window.n_TempEffects || {};
      for (const skillIndex of [8, 9, 10, 11]) {
        const select = form.elements.namedItem(`A8_Skill${skillIndex}`);
        if (!select || select.tagName !== "SELECT") {
          continue;
        }
        select.replaceChildren();
        const none = document.createElement("option");
        none.value = "0";
        none.textContent = "(No Temporary Effect)";
        select.append(none);

        for (const itemId of Object.keys(tempEffects)) {
          const effects = tempEffects[itemId];
          if (!Array.isArray(effects)) {
            continue;
          }
          for (let effectIndex = 0; effectIndex < effects.length; effectIndex++) {
            const effect = effects[effectIndex];
            if (!effect || effect.id == null) {
              continue;
            }
            const option = document.createElement("option");
            option.value = String(effect.id);
            option.textContent = optionLabelForTempEffect(
              itemId,
              effectIndex,
            );
            select.append(option);
          }
        }

        const saved = Number(window.n_A_Buf8?.[skillIndex]) || 0;
        select.value = String(saved);
        if (select.value !== String(saved)) {
          select.value = "0";
          if (Array.isArray(window.n_A_Buf8)) {
            window.n_A_Buf8[skillIndex] = 0;
          }
        }
      }
      clearStalePetTempSelections();
    }

    function clearStalePetTempSelections() {
      const active = activePetTempEntry();
      const allowedPetId = active ? active.petId : 0;
      if (!Array.isArray(window.n_A_Buf8)) {
        return;
      }
      for (let index = 8; index <= 11; index++) {
        const encoded = Number(window.n_A_Buf8[index]) || 0;
        if (!encoded) {
          continue;
        }
        const petId = tempEffectPetId(encoded);
        if (petIdSet.has(petId) && petId % PROMEDIADO !== allowedPetId) {
          window.n_A_Buf8[index] = 0;
          const select = form.elements.namedItem(`A8_Skill${index}`);
          if (select) {
            select.value = "0";
          }
        }
      }
    }

    // Con el bono entero elegido en otra casilla, el promediado no cuenta.
    bonoPromediado.ciclo = () => {
      const active = activePetTempEntry();
      // Con la sección abierta manda el desplegable: calc() aún no lo ha leído.
      const elegidos = [8, 9, 10, 11].map((i) =>
        Number(
          form.elements.namedItem(`A8_Skill${i}`)?.value ??
            window.n_A_Buf8?.[i],
        ),
      );
      return active &&
        elegidos.includes((PROMEDIADO + active.petId) << 4) &&
        !elegidos.includes(active.petId << 4)
        ? active
        : null;
    };
    const originalTemporales = window.GetBonusesFromTemporaryEffects;
    window.GetBonusesFromTemporaryEffects = function (...args) {
      const bonuses = originalTemporales.apply(this, args);
      return bonoPromediado.activo
        ? bonuses.concat(bonoPromediado.ciclo()?.bonuses ?? [])
        : bonuses;
    };

    // Quitar la fila vieja bajo Food/Speed si quedó de 0.3.1.
    document.getElementById("XRO_PetSkillBonusRow")?.remove();

    const originalIterateOverAllEquipBonuses =
      window.IterateOverAllEquipBonuses;
    const originalCalcAutobonuses = window.CalcAutobonuses;
    window.CalcAutobonuses = function (...args) {
      // Solo durante CalcAutobonuses: no filtrar a StPlusCalc / ActiveSkill.
      window.IterateOverAllEquipBonuses = function (
        callback,
        skipCards,
        skipTemp,
      ) {
        const result = originalIterateOverAllEquipBonuses.call(
          this,
          callback,
          skipCards,
          skipTemp,
        );
        // Solo el petskillbonus del pet actualmente seleccionado.
        const active = activePetTempEntry();
        if (active) {
          active.tokens.forEach((token) => callback(token));
        }
        return result;
      };

      // CalcAutobonuses llama Buf8SW al cambiar n_TempEffects y reconstruye
      // todo Additional Effects (Pets + Loyalty). Sustituir por un refresco
      // solo de Temporary Card/Item.
      const buf8DuringAuto = window.Buf8SW;
      window.Buf8SW = function (...bufArgs) {
        if (window.n_Skill8SW && Number(bufArgs[0]) === 1) {
          refreshTemporaryEffectSelects();
          return;
        }
        return buf8DuringAuto.apply(this, bufArgs);
      };
      // El sim quita todos los efectos elegidos si el equipo trae o se lleva
      // alguno: se conservan los que siguen existiendo.
      const efecto = (id) =>
        JSON.stringify(window.n_TempEffects?.[tempEffectPetId(id)]?.[id & 15]);
      const elegidos = (window.n_A_Buf8 ?? [])
        .slice(8, 12)
        .map((id) => [Number(id), efecto(id)]);
      try {
        const result = originalCalcAutobonuses.apply(this, args);
        let perdidos = false;
        elegidos.forEach(([id, antes], i) => {
          if (id && !window.n_A_Buf8[8 + i] && antes && efecto(id) === antes) {
            window.n_A_Buf8[8 + i] = id;
            perdidos = true;
          }
        });
        if (perdidos) {
          refreshTemporaryEffectSelects();
        }
        clearStalePetTempSelections();
        return result;
      } finally {
        window.Buf8SW = buf8DuringAuto;
        window.IterateOverAllEquipBonuses =
          originalIterateOverAllEquipBonuses;
      }
    };

    if (typeof window.Buf8SW === "function") {
      const originalBuf8SW = window.Buf8SW;
      window.Buf8SW = function (...args) {
        const result = originalBuf8SW.apply(this, args);
        if (Number(args[0]) === 1) {
          renamePetTempEffectOptions();
          clearStalePetTempSelections();
        }
        return result;
      };
    }

    // Primera pasada según el pet ya cargado en Buf8 / URL.
    try {
      window.CalcAutobonuses();
    } catch (error) {
      console.error(
        "[XatiyaRO] CalcAutobonuses after Pet Skill Bonus inject failed.",
        error,
      );
    }
    if (window.n_Skill8SW) {
      refreshTemporaryEffectSelects();
    }
  }

  function addCaviChangelogAndCredit() {
    if (!document.getElementById("XRO_TopColumns")) {
      montarColumnasDeCredito();
    }
    ponerFirmaDeCavi();
  }

  function bloqueDeCambios(id, version, entradas) {
    let details = document.getElementById(id);
    if (!details) {
      details = document.createElement("details");
      details.id = id;
      const summary = document.createElement("summary");
      summary.textContent = `Cavi Changelog ${version}`;
      details.append(summary, document.createElement("ul"));
    }
    let list = details.querySelector("ul");
    if (!list) {
      list = document.createElement("ul");
      details.append(list);
    }
    list.replaceChildren();
    for (const [category, description] of entradas) {
      const item = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = `${category}: `;
      item.append(label, document.createTextNode(description));
      list.append(item);
    }
    return details;
  }

  function montarColumnasDeCredito() {
    const changelog = document.getElementById("changelog");
    const changelogBlock =
      changelog && changelog.closest(".block-changelog");
    const optionsBlock =
      changelogBlock &&
      changelogBlock.parentElement &&
      changelogBlock.parentElement.querySelector(".block-options");
    const main = changelogBlock && changelogBlock.closest(".main");
    if (
      !changelog ||
      !changelogBlock ||
      !changelogBlock.parentElement ||
      !optionsBlock ||
      !main ||
      !main.nextElementSibling
    ) {
      return;
    }

    let style = document.getElementById("XRO_ChangelogStyle");
    if (!style) {
      style = document.createElement("style");
      style.id = "XRO_ChangelogStyle";
      document.head.append(style);
    }
    style.textContent =
      "#XRO_TopColumns{display:block;width:100%;}" +
      "#XRO_ChangelogColumn,#XRO_OptionsColumn{" +
      "display:inline-block;vertical-align:middle;}" +
      "#XRO_ChangelogColumn{width:680px;max-width:100%;}" +
      "#XRO_ChangelogContainer{display:block;width:100%;}" +
      "#XRO_CaviChangelog,#XRO_CaviChangelog070,#XRO_CaviChangelog060," +
      "#XRO_OriginalChangelog{" +
      "display:block;width:auto;margin:0;padding:0;border:none;background:none;}" +
      "#XRO_CaviChangelog>summary,#XRO_CaviChangelog070>summary," +
      "#XRO_CaviChangelog060>summary," +
      "#XRO_OriginalChangelog>summary{" +
      "cursor:pointer;font-weight:700;}" +
      "#XRO_CaviChangelog ul,#XRO_CaviChangelog070 ul,#XRO_CaviChangelog060 ul{" +
      "margin:0.25em 0 0.5em 1.2em;padding:0;}" +
      "#changelog{display:inline;}";

    const entradasActuales = [
      [
        "Potions",
        "Panel con consumibles, Potion Pitcher y Slim Potion Pitcher: HP y SP por segundo gastándolos sin parar, daño neto y cuántos enemigos iguales aguantas.",
      ],
      [
        "Varios enemigos",
        "El daño recibido admite varios tipos de enemigo a la vez, con botones para añadir los esclavos de cada MVP.",
      ],
      [
        "Skills de los monstruos",
        "El daño recibido cuenta las skills de cada monstruo y cuánto más pega con poca vida, y dice su golpe más fuerte.",
      ],
      [
        "Custom Player",
        "Casilla para darle su propia build (stats, equipo, buffs y pociones), también pegando su URL, y ver cuánto le bajas descontando lo que se cura. Ahora cuenta como jugador; Bangungot, como monstruo.",
      ],
      [
        "Azure Oath",
        "Bono de daño corregido con un replay: el Crit y la LUK de bufos y comida ya no lo suben.",
      ],
    ];
    const entradas070 = [
      [
        "Auto adjust stats",
        "Botón que reparte los stats, y opcionalmente elige equipo y pet, para el mayor DPS.",
      ],
      [
        "Arcos",
        "Daño corregido, sobre todo en Double Strafe y Beast Strafing.",
      ],
      [
        "Pet Skill Bonus",
        "Nueva opción promediada según el tiempo que está activo.",
      ],
      [
        "Equipo",
        "Greater Agimat y correcciones en algunos equipos, comidas y estados.",
      ],
      [
        "Replays",
        "Cambiar el equipo de un replay ya no añade comidas al recargar.",
      ],
      [
        "Carga",
        "Si la conexión corta un archivo del simulador, la página se recarga sola.",
      ],
    ];
    const entradas060 = [
      [
        "Monstruos",
        "Izlude, Exor, Malaya, Halloween, Brasilis, Dewata, Thanatos Tower (navidad) y Navidad, con sus MVP. Los de Halloween llevan el nombre de Niflheim y (halloween). El ordenado añade tamaño, DEF, MDEF y tipo.",
      ],
      [
        "Equipo",
        "Headgears, accesorios, costumes (medio, inferior y garment), pets y sets que faltaban, incluidos Izlude, Exor, Bayani y Maya's Heirloom Pendant. Headgears y costumes de Navidad 2026: sus efectos salen del texto del ítem y están sin contrastar con el servidor.",
      ],
      [
        "Encantamientos",
        "Aegir, normales y celestiales, Bayani y los dos de Keris.",
      ],
      [
        "Skills",
        "Daño, cast y delay alineados con el servidor: físicas, mágicas y los combos de Soul Linker. Fighting Chant se suma una sola vez. Asura suma Iron Hand sin arma o con knuckle.",
      ],
      [
        "Estados",
        "Resistencias, debuffs, dificultad de instancia, Pet Skill Bonus (Picky y demás) y reducción de daño recibido.",
      ],
      [
        "Pantalla",
        "Cast variable, ATK sin el %, peso, columnas, el ASPD de katar como en el cliente y el guardado de la URL y de los saves, también con la página lenta. El Aion Staff da su MATK por Amplification aunque el bufo esté apagado. Los golpes para matar, el DPS y la EXP por golpe salen del daño que se muestra. Con Forced Motion, DPS con refresh.",
      ],
    ];
    const caviDetails = bloqueDeCambios(
      "XRO_CaviChangelog",
      VERSION_DEL_SCRIPT,
      entradasActuales,
    );
    caviDetails.open = true;
    const details060 = bloqueDeCambios(
      "XRO_CaviChangelog060",
      "0.6.0",
      entradas060,
    );
    details060.open = false;
    const details070 = bloqueDeCambios(
      "XRO_CaviChangelog070",
      "0.7.0",
      entradas070,
    );
    details070.open = false;

    let originalDetails = document.getElementById("XRO_OriginalChangelog");
    if (!originalDetails) {
      originalDetails = document.createElement("details");
      originalDetails.id = "XRO_OriginalChangelog";
      const summary = document.createElement("summary");
      summary.textContent = "Changelog original";
      originalDetails.append(summary);
    }
    if (changelog.parentElement !== originalDetails) {
      originalDetails.append(changelog);
    }
    originalDetails.open = false;

    let changelogContainer = document.getElementById("XRO_ChangelogContainer");
    if (!changelogContainer) {
      changelogContainer = document.createElement("div");
      changelogContainer.id = "XRO_ChangelogContainer";
      changelogBlock.parentElement.insertBefore(
        changelogContainer,
        changelogBlock,
      );
    }
    changelogContainer.replaceChildren(
      caviDetails,
      details070,
      details060,
      originalDetails,
    );
    if (changelogBlock.parentElement) {
      changelogBlock.remove();
    }

    const mainSection = changelogContainer.closest(".main");
    if (!mainSection) {
      return;
    }

    let columns = document.getElementById("XRO_TopColumns");
    if (!columns) {
      columns = document.createElement("div");
      columns.id = "XRO_TopColumns";
      mainSection.insertBefore(columns, changelogContainer);
    }
    let leftColumn = document.getElementById("XRO_ChangelogColumn");
    if (!leftColumn) {
      leftColumn = document.createElement("div");
      leftColumn.id = "XRO_ChangelogColumn";
    }
    let rightColumn = document.getElementById("XRO_OptionsColumn");
    if (!rightColumn) {
      rightColumn = document.createElement("div");
      rightColumn.id = "XRO_OptionsColumn";
    }
    columns.replaceChildren(leftColumn, rightColumn);
    leftColumn.replaceChildren(changelogContainer);
    if (optionsBlock.parentElement !== rightColumn) {
      rightColumn.replaceChildren(optionsBlock);
    }

  }

  function ponerFirmaDeCavi() {
    if (document.getElementById("XRO_CaviCredit")) {
      return;
    }
    const footer = document.getElementById("foot");
    const kurimetLink =
      footer &&
      [...footer.querySelectorAll("a")].find(
        (link) => link.textContent.trim().toLowerCase() === "kurimet",
      );
    if (!kurimetLink) {
      return;
    }
    const credit = document.createElement("span");
    credit.id = "XRO_CaviCredit";
    credit.textContent = "Mejorado por Cavi";
    kurimetLink.after(document.createElement("br"), credit);
  }

  function vigilarCreditos() {
    const paso = () => {
      addCaviChangelogAndCredit();
      if (
        document.getElementById("XRO_TopColumns") &&
        document.getElementById("XRO_CaviCredit")
      ) {
        if (window.performance && !vigilarCreditos.marca) {
          vigilarCreditos.marca = true;
          performance.mark("xro-creditos");
        }
        paso.aviso.disconnect();
      }
    };
    paso.aviso = new MutationObserver(paso);
    paso();
    if (
      document.documentElement &&
      !(
        document.getElementById("XRO_TopColumns") &&
        document.getElementById("XRO_CaviCredit")
      )
    ) {
      paso.aviso.observe(document.documentElement, {
        childList: true,
        subtree: true,
      });
    }
  }

  // 42. Ids del catálogo del analizador. Si el sim ya no tiene ese nombre
  // en ese índice, el enlace igual deja el monstruo de Exor seleccionado.
  const EXOR_MONSTER_NAMES = {
    551: "Exor F2 Plasma",
    552: "Exor F2 Mago",
    553: "Exor F2 Masquerade",
    554: "Exor F2 Tiyanak",
    555: "Exor F2 Rojito",
    556: "Exor F1 Raydric",
    557: "Exor F1 Archer",
    558: "Exor F1 Mago",
    559: "Exor F1 Caballo",
    560: "Exor F1 Muerte",
  };

  const FOOD_FROM_BONUS = [
    { slot: SAVE_SLOT.statBonusStr, buf: 3, base: "n_A_BaseSTR", total: "n_A_STR", select: "A7_Skill3" },
    { slot: SAVE_SLOT.statBonusAgi, buf: 4, base: "n_A_BaseAGI", total: "n_A_AGI", select: "A7_Skill4" },
    { slot: SAVE_SLOT.statBonusVit, buf: 5, base: "n_A_BaseVIT", total: "n_A_VIT", select: "A7_Skill5" },
    { slot: SAVE_SLOT.statBonusInt, buf: 6, base: "n_A_BaseINT", total: "n_A_INT", select: "A7_Skill6" },
    { slot: SAVE_SLOT.statBonusDex, buf: 7, base: "n_A_BaseDEX", total: "n_A_DEX", select: "A7_Skill7" },
    { slot: SAVE_SLOT.statBonusLuk, buf: 8, base: "n_A_BaseLUK", total: "n_A_LUK", select: "A7_Skill8" },
  ];

  let visibleStatBonuses = null;

  function dataFromLocationHash() {
    const encoded = enlaceCodificado();
    if (!encoded || !window.JSONCrush) {
      return null;
    }
    try {
      const data = JSON.parse(window.JSONCrush.uncrush(window.atob(encoded)));
      return Array.isArray(data) ? data : null;
    } catch (error) {
      console.error("[XatiyaRO] Could not read the calculator URL.", error);
      return null;
    }
  }

  function rememberVisibleBonuses(data) {
    if (!Array.isArray(data) || Number(data[SAVE_SLOT.statBonusKnown]) !== 1) {
      visibleStatBonuses = null;
      return;
    }
    visibleStatBonuses = FOOD_FROM_BONUS.map((stat) => Number(data[stat.slot]) || 0);
  }

  function comidaExplicita(data) {
    if (!Array.isArray(data)) {
      return [0, 0, 0, 0, 0, 0];
    }
    return FOOD_FROM_BONUS.map((_, index) => {
      const nivel = Number(data[172 + index]) || 0;
      return nivel >= 1 && nivel <= 10 ? nivel : 0;
    });
  }

  function restaurarComidaExplicita(form, data) {
    if (!Array.isArray(window.n_A_Buf7)) {
      return;
    }
    comidaExplicita(data).forEach((nivel, index) => {
      const stat = FOOD_FROM_BONUS[index];
      window.n_A_Buf7[stat.buf] = nivel;
      const select = form.elements.namedItem(stat.select);
      if (select) {
        select.value = String(nivel);
      }
    });
  }

  function applyFoodFromVisibleBonuses(form) {
    if (!visibleStatBonuses || !Array.isArray(window.n_A_Buf7)) {
      return false;
    }
    let changed = false;
    FOOD_FROM_BONUS.forEach((stat, index) => {
      const current = Number(window.n_A_Buf7[stat.buf]) || 0;
      if (current > 0) {
        return;
      }
      const base = Number(window[stat.base]) || 0;
      const total = Number(window[stat.total]) || 0;
      const gap = visibleStatBonuses[index] - (total - base);
      if (gap < 1 || gap > 10) {
        return;
      }
      window.n_A_Buf7[stat.buf] = gap;
      const select = form.elements.namedItem(stat.select);
      if (select) {
        select.value = String(gap);
      }
      changed = true;
    });
    return changed;
  }

  function repairExorMonster(form, data) {
    const monsters = window.Monster && window.Monster.m_Monster;
    if (!monsters || !form.B_Enemy) {
      return;
    }
    const intended = Array.isArray(data)
      ? Number(data[246]) || 0
      : Number(form.B_Enemy.value) || 0;
    const expected = EXOR_MONSTER_NAMES[intended];
    if (!expected) {
      return;
    }
    const real = monsters.findIndex((monster) => monster && monster[1] === expected);
    if (real < 0) {
      return;
    }
    const selected = monsters[Number(form.B_Enemy.value)];
    if (selected && selected[1] === expected) {
      return;
    }
    const enemy = form.B_Enemy;
    if (![...enemy.options].some((option) => option.value === String(real))) {
      enemy.add(new Option(expected, String(real)));
    }
    enemy.value = String(real);
    if (typeof window.ClickB_Enemy === "function") {
      window.ClickB_Enemy();
    }
  }

  function installReplayFoodAndMonster(form) {
    if (typeof window.LoadDataFromArray === "function" && !window.LoadDataFromArray.xroReplayStats) {
      const originalLoad = window.LoadDataFromArray;
      let profundidad = 0;
      window.LoadDataFromArray = function (data, ...args) {
        rememberVisibleBonuses(data);
        profundidad += 1;
        try {
          const result = originalLoad.call(this, data, ...args);
          if (profundidad === 1 && visibleStatBonuses) {
            restaurarComidaExplicita(form, data);
            window.calc();
            if (applyFoodFromVisibleBonuses(form)) {
              window.calc();
            }
          }
          if (profundidad === 1) {
            repairExorMonster(form, data);
          }
          return result;
        } finally {
          profundidad -= 1;
        }
      };
      window.LoadDataFromArray.xroReplayStats = true;
    }

    if (typeof window.SaveDataToArray === "function" && !window.SaveDataToArray.xroReplayStats) {
      const originalSave = window.SaveDataToArray;
      window.SaveDataToArray = function (...args) {
        const data = ensureSaveSlots(originalSave.apply(this, args));
        if (visibleStatBonuses) {
          data[SAVE_SLOT.statBonusKnown] = 1;
          // 98. Los de ahora, no los del replay: si se cambió el equipo, al
          // cargar se tomaría la diferencia por una comida.
          FOOD_FROM_BONUS.forEach((stat) => {
            data[stat.slot] =
              Number(window[stat.total]) - Number(window[stat.base]) || 0;
          });
        }
        return data;
      };
      window.SaveDataToArray.xroReplayStats = true;
    }
  }

  // El sim resuelve getskilllv(HW_MAGICPOWER) con el desplegable del bufo, que
  // a 0 significa "sin bufo", no "sin aprender".
  function fixAionStaffMatk(items) {
    const baston = Object.values(items).find((item) => item?.id === 2028);
    const porNivel = "bonus bMatk,24*getskilllv(HW_MAGICPOWER);";
    if (!baston?.script?.includes(porNivel)) {
      console.error("[XatiyaRO] Could not find the Aion Staff MATK bonus.");
      return;
    }
    baston.script = baston.script.replace(porNivel, "bonus bMatk,240;");
  }

  const CLAVE_RECARGAS = "xroRecargas";
  const MAX_RECARGAS = 3;

  // Falso si el navegador no deja guardar: sin cuenta no hay tope de recargas.
  function anotarRecargas(cuantas) {
    try {
      if (cuantas) {
        sessionStorage.setItem(CLAVE_RECARGAS, String(cuantas));
      } else {
        sessionStorage.removeItem(CLAVE_RECARGAS);
      }
      return true;
    } catch {
      return false;
    }
  }

  function recargasHechas() {
    try {
      return Number(sessionStorage.getItem(CLAVE_RECARGAS)) || 0;
    } catch {
      return MAX_RECARGAS;
    }
  }

  // 110. Con la página completa, un archivo del sim que falta ya no llegará.
  function recargarTrasCorte() {
    const hechas = recargasHechas();
    if (hechas < MAX_RECARGAS && anotarRecargas(hechas + 1)) {
      const recargar = () => window.location.reload();
      // Sin red, recargar cambiaría la página por la de error del navegador.
      if (navigator.onLine) {
        recargar();
      } else {
        window.addEventListener("online", recargar, { once: true });
      }
      return;
    }

    // La próxima recarga a mano vuelve a tener sus intentos.
    anotarRecargas(0);
    console.error(
      "[XatiyaRO] Could not find the simulator monster or item data.",
    );
    const aviso = document.createElement("p");
    aviso.id = "XRO_AvisoDeCarga";
    aviso.setAttribute("role", "alert");
    aviso.style.cssText = "margin:8px;text-align:center;font-weight:700;";
    aviso.textContent =
      "The simulator did not load completely. Check your connection and reload the page.";
    document.body.prepend(aviso);
    mostrarCalculadora();
  }

  function addMonsters() {
    const monsterData = window.Monster;

    if (
      !monsterData ||
      !monsterData.m_Monster ||
      !monsterData.j_Monsters ||
      typeof window.EnemySort !== "function" ||
      !window.Item ||
      !window.Item.j_Items ||
      !window.Item.j_Items.items ||
      typeof window.calc !== "function"
    ) {
      if (document.readyState === "complete") {
        attempts += 1;
      }
      if (attempts < 10) {
        window.setTimeout(addMonsters, 100);
      } else {
        recargarTrasCorte();
      }
      return;
    }

    if (addMonsters.hecho || addMonsters.corriendo) {
      return;
    }
    addMonsters.corriendo = true;

    try {
    const monsters = monsterData.m_Monster;
    correctMonsters(monsters);
    const regionsWithMonsters = [];

    for (const region of regionDefinitions) {
      const monsterIds = [];
      for (const definition of region.monsters) {
        const monsterDefinition = detailedMonsterDefinitions.get(
          definition.name,
        );
        if (!monsterDefinition) {
          throw new Error(`[XatiyaRO] Missing stats for ${definition.name}.`);
        }

        let monsterId = monsters.findIndex(
          (monster) => monster[1] === definition.name,
        );

        const base = monsterDefinition.base
          ? monsters.find((monster) => monster[1] === monsterDefinition.base)
          : undefined;
        if (monsterDefinition.base && !base) {
          throw new Error(
            `[XatiyaRO] Missing base monster ${monsterDefinition.base}.`,
          );
        }

        if (monsterId === -1) {
          monsterId = monsters.length;
          const race =
            monsterDefinition.race === undefined
              ? region.race
              : monsterDefinition.race;
          const element =
            monsterDefinition.element === undefined
              ? region.element
              : monsterDefinition.element;
          const size =
            monsterDefinition.size === undefined
              ? region.size
              : monsterDefinition.size;
          monsters.push([
            monsterId,
            definition.name,
            race,
            element,
            size,
            monsterDefinition.level,
            monsterDefinition.hp,
            monsterDefinition.vit,
            monsterDefinition.agi,
            monsterDefinition.int,
            monsterDefinition.dex,
            monsterDefinition.luk,
            monsterDefinition.minAtk,
            monsterDefinition.maxAtk,
            monsterDefinition.def,
            monsterDefinition.mdef,
            monsterDefinition.baseExp,
            monsterDefinition.jobExp,
            0,
            0,
            base ? base[20] : 0,
            monsterDefinition.flee === undefined
              ? monsterDefinition.level + monsterDefinition.agi + 20
              : monsterDefinition.flee,
            monsterDefinition.hit === undefined
              ? monsterDefinition.level + monsterDefinition.dex + 75
              : monsterDefinition.hit,
            // Skills del monstruo (pares id, nivel) terminados en 0.
            ...(base ? base.slice(23) : [0]),
          ]);

          if (Array.isArray(window.wESx)) {
            window.wESx.push([]);
          }
        }

        const isMVP =
          definition.isMVP === undefined
            ? base
              ? base[19] === 1
              : region.isMVP === true
            : definition.isMVP;
        monsters[monsterId][19] = isMVP ? 1 : 0;
        monsterIds.push(monsterId);
      }

      regionsWithMonsters.push({ name: region.name, monsterIds });
    }

    const alphabeticalList = monsterData.j_Monsters.sort_mobs;
    for (const { monsterIds } of regionsWithMonsters) {
      for (const monsterId of monsterIds) {
        if (!alphabeticalList.includes(monsterId)) {
          const insertAt = alphabeticalList.findIndex(
            (id) => monsters[id][1].localeCompare(monsters[monsterId][1]) > 0,
          );
          alphabeticalList.splice(
            insertAt === -1 ? alphabeticalList.length : insertAt,
            0,
            monsterId,
          );
        }
      }
    }

    const form = document.forms.calcForm;
    const regionSelect = form.ENEMY_SORT2;
    const regions = monsterData.j_Monsters.regions;
    for (const region of regionsWithMonsters) {
      let regionIndex = regions.indexOf(region.name);
      if (regionIndex === -1) {
        regionIndex = regions.length;
        regions.push(region.name);
      }
      // Una región del sim conserva los monstruos que ya traía.
      const previos = (
        monsterData.j_Monsters.regionidx2mobs[regionIndex] || []
      ).filter((id) => id !== "N" && !region.monsterIds.includes(id));
      monsterData.j_Monsters.regionidx2mobs[regionIndex] = [
        ...previos,
        ...region.monsterIds,
        "N",
      ];

      if (
        ![...regionSelect.options].some(
          (option) => option.value === String(regionIndex),
        )
      ) {
        regionSelect.add(new Option(region.name, regionIndex));
      }
    }

    const selectedRegion = regionSelect.value;
    const sortedRegionOptions = [...regionSelect.options].sort((a, b) => {
      if (a.value === "0") return -1;
      if (b.value === "0") return 1;
      return a.text.localeCompare(b.text, undefined, { sensitivity: "base" });
    });
    for (const option of sortedRegionOptions) {
      regionSelect.add(option);
    }
    regionSelect.value = selectedRegion;

    const enemySorts = [
      [0, "Alphabetical"],
      [1, "By attribute"],
      [2, "By race"],
      [8, "By size"],
      [3, "By 100%Hit"],
      [4, "By 95%Flee"],
      [5, "By BaseExp"],
      [6, "By JobExp"],
      [7, "By MaxATK"],
      [9, "By DEF"],
      [10, "By MDEF"],
      [11, "By Type"],
    ];
    const enemySortFields = {
      8: 4,
      9: 14,
      10: 15,
      11: 19,
    };
    const previousSort = form.ENEMY_SORT.value;
    form.ENEMY_SORT.replaceChildren();
    for (const [value, label] of enemySorts) {
      form.ENEMY_SORT.add(new Option(label, String(value)));
    }
    if ([...form.ENEMY_SORT.options].some((option) => option.value === previousSort)) {
      form.ENEMY_SORT.value = previousSort;
    }
    if (!window.EnemySort.xroSort) {
      const originalEnemySort = window.EnemySort;
      window.EnemySort = function (...args) {
        const sortValue = Number(form.ENEMY_SORT.value) || 0;
        const field = enemySortFields[sortValue];
        if (!field) {
          return originalEnemySort.apply(this, args);
        }
        const monsters = window.Monster.m_Monster;
        const ids = [];
        for (let id = 0; id < monsters.length; id += 1) {
          if (monsters[id]?.[1]) {
            ids.push(id);
          }
        }
        ids.sort((left, right) => {
          const delta =
            (Number(monsters[left][field]) || 0) -
            (Number(monsters[right][field]) || 0);
          return delta || String(monsters[left][1]).localeCompare(String(monsters[right][1]));
        });
        const filtered = window.SetMonstersRegion(ids);
        const enemy = form.B_Enemy;
        const selected = enemy.value;
        enemy.options.length = 0;
        for (const id of filtered) {
          if (id === -1 || id === undefined || !monsters[id]) {
            continue;
          }
          const monster = monsters[id];
          let prefix = "";
          if (field === 4) {
            prefix = `[${window.Etc.v_Size[monster[4]]}] `;
          } else if (field === 14 || field === 15) {
            prefix = `[${monster[field]}] `;
          } else if (field === 19) {
            prefix = `[${window.v_Type[Number(monster[19]) || 0]}] `;
          }
          enemy.add(new Option(prefix + monster[1], String(id)));
        }
        if ([...enemy.options].some((option) => option.value === selected)) {
          enemy.value = selected;
        }
      };
      window.EnemySort.xroSort = true;
    }

    const selectedMonster = form.B_Enemy.value;
    window.EnemySort();
    if (
      [...form.B_Enemy.options].some(
        (option) => option.value === selectedMonster,
      )
    ) {
      form.B_Enemy.value = selectedMonster;
    }

    const exorMonsterIds = new Set(
      regionsWithMonsters
        .filter(
          (region) => region.name === "Exor F1" || region.name === "Exor F2",
        )
        .flatMap((region) => region.monsterIds),
    );
    const malayaMonsterIds = new Set(
      regionsWithMonsters
        .filter((region) => region.name === "Malaya")
        .flatMap((region) => region.monsterIds),
    );
    updateUnderworldBonusScripts(
      window.Item.j_Items.items,
      form,
      exorMonsterIds,
    );
    // Antes que los cascos: lee el código de StAllCalc, y Horns of Aries lo envuelve.
    patchRuneStrawberryCake();
    addHeadgearAndCostumeSupport(window.Item.j_Items.items, form);
    addAegirEnchantSupport(window.Item.j_Items.items, form);
    addBayaniEnchantSupport(
      window.Item.j_Items.items,
      form,
      malayaMonsterIds,
    );
    addKerisEnchantSupport(window.Item.j_Items.items, form);
    fixAionStaffMatk(window.Item.j_Items.items);
    addMayaPendantSupport(form, malayaMonsterIds);
    addAquaShieldSupport();
    addHypothermiaSupport(window.Item.j_Items.items, form);
    addEnlargeWeightAndCastSupport(form);
    addVariableCastReductionSupport();
    addManualElementalResistanceFix();
    addBattleGroundFoods(window.Item.j_Items.items, form);
    addWitchsCandySupport(window.Item.j_Items.items, form);
    addAgimatSupport(window.Item.j_Items.items, form);
    addPetSkillBonusSupport(window.Item.j_Items.items, form);
    addInstanceDifficultySupport(window.Item.j_Items.items, form);
    addPetLoyaltySupport(form);
    const replayData = dataFromLocationHash();
    rememberVisibleBonuses(replayData);
    repairExorMonster(form, replayData);

    window.Bskill();
    addDarknessSoulStrikeSupport(form);
    addHerculesSkillFormulaFixes(form);
    addSoulLinkerComboSkills(form);
    addStrafeComboSkill(form);
    addHerculesStatusResistanceSupport(form);
    installReplayFoodAndMonster(form);
    addAutoStats(form);
    addPoteoYRival(form);
    const hayEnlace = !!enlaceCodificado();
    if (!hayEnlace) {
      window.calc();
      if (visibleStatBonuses) {
        restaurarComidaExplicita(form, replayData);
        window.calc();
        if (applyFoodFromVisibleBonuses(form)) {
          window.calc();
        }
      }
    }
    addMonsters.comidaPendiente = hayEnlace && !!visibleStatBonuses;
    addMonsters.replayData = replayData;
      addMonsters.hecho = true;
    } finally {
      addMonsters.corriendo = false;
      try {
        if (addMonsters.hecho) {
          aplicarEnlaceRetenido();
          if (addMonsters.comidaPendiente) {
            const formulario = document.forms.calcForm;
            restaurarComidaExplicita(formulario, addMonsters.replayData);
            window.calc();
            if (applyFoodFromVisibleBonuses(formulario)) {
              window.calc();
            }
          }
        }
      } finally {
        if (addMonsters.hecho) {
          anotarRecargas(0);
          mostrarCalculadora();
        }
      }
    }
  }

  function aplicarEnlaceRetenido() {
    const cargada = soltarUrlIn();
    if (aplicarEnlaceRetenido.hecho || !enlaceCodificado()) {
      return;
    }
    aplicarEnlaceRetenido.hecho = true;
    const cargar = cargada || window.URLIN;
    if (typeof cargar === "function") {
      cargar();
      return;
    }
    let data;
    try {
      data = JSON.parse(
        window.JSONCrush.uncrush(window.atob(enlaceCodificado())),
      );
    } catch (error) {
      console.error("[XatiyaRO] No se pudo leer el enlace.", error);
      return;
    }
    if (!Array.isArray(data) || typeof window.LoadDataFromArray !== "function") {
      return;
    }
    window.LoadDataFromArray(data);
    window.calc();
  }

  // 92. Candado junto a cada stat: "Auto adjust stats" no toca los fijados.
  // Devuelve los botones y qué stats (por posición) están fijados.
  function crearCandados(form, stats) {
    const estilo = document.createElement("style");
    // Con el color del texto vale para todos los temas del sim.
    estilo.textContent =
      ".xro-candado button{display:block;width:20px;height:18px;padding:3px 4px;" +
      "border:0;border-radius:7px;background:none;color:inherit;opacity:.5;" +
      "cursor:pointer;}" +
      ".xro-candado button:hover,.xro-candado button[aria-pressed=true]{opacity:1;}" +
      ".xro-candado button:focus-visible{outline:2px solid;outline-offset:-1px;opacity:1;}" +
      ".xro-candado svg{display:block;width:12px;height:12px;}" +
      ".xro-candado [aria-pressed=true] .xro-abierto," +
      ".xro-candado [aria-pressed=false] .xro-cerrado{display:none;}";
    document.head.append(estilo);

    const fijados = new Set();
    const candados = stats.map((stat, i) => {
      const candado = document.createElement("button");
      candado.type = "button";
      candado.setAttribute("aria-label", `Lock ${stat}`);
      candado.innerHTML =
        '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
        '<rect x="1.5" y="5.5" width="9" height="6" rx="1" fill="currentColor" stroke="none"/>' +
        '<path class="xro-cerrado" d="M3.5 6V3.5a2.5 2.5 0 0 1 5 0V6"/>' +
        '<path class="xro-abierto" d="M3.5 6V3a2.5 2.5 0 0 1 4.8-1"/></svg>';
      const pintar = () => {
        const fijado = fijados.has(i);
        candado.setAttribute("aria-pressed", String(fijado));
        candado.title = fijado
          ? `${stat} is locked: Auto adjust stats keeps this value, and changing it does not change the Base Level.`
          : `Lock ${stat} so Auto adjust stats keeps this value.`;
      };
      candado.addEventListener("click", () => {
        if (!fijados.delete(i)) {
          fijados.add(i);
        }
        pintar();
      });
      pintar();

      // Lo mismo que hace el sim, salvo que un stat fijado no mueve el nivel:
      // si faltan puntos, los pone el reparto y no un nivel más.
      form[`A_${stat}`].onchange = () => {
        window.StCalc(fijados.has(i) ? 1 : undefined);
        window.StAllCalc();
      };
      return candado;
    });
    return { fijados, candados };
  }

  // 96. Lo que "Auto adjust stats" puede maximizar o respetar como mínimo. Se
  // lee de la página: lo que se pide es lo que se ve. En los de "menos", menos
  // es mejor.
  const VALORES_AUTO = {
    dps: { texto: "Damage Per Second" },
    danoMin: { texto: "Minimum Damage", id: "strID_0", dano: true },
    danoMed: { texto: "Average Damage", id: "strID_1", dano: true },
    danoMax: { texto: "Maximum Damage", id: "strID_2", dano: true },
    aspd: { texto: "ASPD", id: "A_ASPD" },
    hit: { texto: "HIT", id: "A_HIT" },
    critico: { texto: "Critical", id: "A_CRI" },
    flee: { texto: "Flee", id: "A_FLEE" },
    perfecta: { texto: "Perfect Dodge", id: "A_LUCKY" },
    hp: { texto: "Max HP", id: "A_MaxHP" },
    sp: { texto: "Max SP", id: "A_MaxSP" },
    hpRegen: { texto: "HP Regen", id: "A_HPR" },
    spRegen: { texto: "SP Regen", id: "A_SPR" },
    matk: { texto: "MATK (min)", id: "A_MATK" },
    cast: { texto: "Cast Time %", id: "XRO_CastTime", menos: true },
    recibido: {
      texto: "Average Dmg Received",
      id: "B_Ave2Atk",
      menos: true,
    },
  };
  const leerValorAuto = (clave) =>
    parseFloat(document.getElementById(VALORES_AUTO[clave].id)?.textContent) ||
    0;

  // 97. Los huecos de equipo de la página: el selector del ítem y los que van
  // con él. El accesorio vale para los dos lados.
  const HUECOS_EQUIPO = [
    {
      tipo: "Weapon",
      campos: [
        "A_weapon1",
        "A_Weapon_refine",
        "A_Weapon_element",
        "A_Arrow",
        "A_weapon1_card1",
        "A_weapon1_card2",
        "A_weapon1_card3",
        "A_weapon1_card4",
        "XRO_kerisRight1",
        "XRO_kerisRight2",
      ],
    },
    {
      tipo: "Left weapon",
      campos: [
        "A_weapon2",
        "A_Weapon2_refine",
        "A_weapon2_card1",
        "A_weapon2_card2",
        "A_weapon2_card3",
        "A_weapon2_card4",
        "XRO_kerisLeft1",
        "XRO_kerisLeft2",
      ],
    },
    {
      tipo: "Upper headgear",
      campos: [
        "A_head1",
        "A_HEAD_REFINE",
        "A_head1_card",
        "XRO_AegirHeadEnchant",
      ],
    },
    { tipo: "Middle headgear", campos: ["A_head2", "A_head2_card"] },
    { tipo: "Lower headgear", campos: ["A_head3"] },
    {
      tipo: "Shield",
      campos: [
        "A_left",
        "A_LEFT_REFINE",
        "A_left_card",
        "XRO_BayaniShieldEnchant",
      ],
    },
    {
      tipo: "Armor",
      campos: [
        "A_body",
        "A_BODY_REFINE",
        "A_body_card",
        "XRO_BayaniArmorEnchant",
        "XRO_AegirArmorEnchant",
        "XRO_AegirCelestialEnchant",
        "A_HSE",
      ],
    },
    {
      tipo: "Garment",
      campos: [
        "A_shoulder",
        "A_SHOULDER_REFINE",
        "A_shoulder_card",
        "XRO_BayaniGarmentEnchant",
        "XRO_AegirManteauEnchant",
      ],
    },
    {
      tipo: "Shoes",
      campos: [
        "A_shoes",
        "A_SHOES_REFINE",
        "A_shoes_card",
        "XRO_BayaniShoesEnchant",
        "XRO_AegirShoesEnchant",
      ],
    },
    {
      tipo: "Accessory",
      campos: ["A_acces1", "A_acces1_card", "XRO_AegirRingLeftEnchant"],
    },
    {
      tipo: "Accessory",
      campos: ["A_acces2", "A_acces2_card", "XRO_AegirRingRightEnchant"],
    },
    { tipo: "Middle costume", campos: ["XRO_Costume_middle"] },
    { tipo: "Lower costume", campos: ["XRO_Costume_lower"] },
    { tipo: "Garment costume", campos: ["XRO_Costume_garment"] },
    // 105. No es equipo: el sim la guarda en n_A_Buf8[0] y su desplegable solo
    // existe con Additional Effects abierto.
    { tipo: "Pet", campos: ["A8_Pet"] },
  ];
  // Encantamientos que la página solo deja elegir con el set Aegir completo, y
  // el ítem que los lleva. Se pueden apuntar antes: sin el set no cuentan.
  const ENCANTAMIENTO_DE_SET = {
    XRO_AegirCelestialEnchant: "15061",
    XRO_AegirRingLeftEnchant: "28520",
    XRO_AegirRingRightEnchant: "28520",
  };

  // Una cosa sin elegir puede venir vacía, a cero o como "(No Arrow)".
  const mismaPieza = (una, otra) =>
    una.valores.every((valor, n) => {
      const [a, b] = [valor, otra.valores[n]].map((cada) =>
        !cada || cada.startsWith("(") ? "0" : cada,
      );
      return a === b;
    });

  // 97. Lee y cambia el equipo de la página como si se eligiera a mano. Un
  // equipo es, por cada hueco, los valores de sus campos.
  function crearProbador(form) {
    const petPuesta = () => String(Number(window.n_A_Buf8?.[0]) || 0);
    // Con la sección cerrada, un desplegable suelto con las mismas pets.
    const desplegableDePets = () => {
      const { pets, sort_pets: orden } = window.Item.j_Items;
      const select = document.createElement("select");
      select.append(...orden.map((id) => new Option(pets[id].name, id)));
      select.value = petPuesta();
      return select;
    };
    const campo = (nombre) =>
      form.elements.namedItem(nombre) ??
      (nombre === "A8_Pet" ? desplegableDePets() : null);
    // Las flechas se numeran según el arma: se guardan por su nombre.
    const clave = (nombre, opcion) =>
      nombre === "A_Arrow" ? opcion.text : opcion.value;
    const leerCampo = (nombre) => {
      const opcion = campo(nombre)?.selectedOptions?.[0];
      return opcion ? clave(nombre, opcion) : "";
    };
    const ponerCampo = (nombre, valor) => {
      const select = campo(nombre);
      const opcion = [...(select?.options ?? [])].find(
        (cada) => clave(nombre, cada) === valor,
      );
      if (opcion) {
        select.value = opcion.value;
      }
      return !!opcion;
    };
    const leer = () =>
      HUECOS_EQUIPO.map(({ campos }) => campos.map(leerCampo));
    const hueco = (tipo) =>
      HUECOS_EQUIPO.findIndex((cada) => cada.tipo === tipo);
    const ARMA = hueco("Weapon");
    const ARMA_IZQUIERDA = hueco("Left weapon");
    const PET = hueco("Pet");
    function ponerPet(valor) {
      if (petPuesta() === valor) {
        return;
      }
      window.n_A_Buf8[0] = Number(valor);
      window.n_A_Pet = Number(valor);
      // Abierta, calc() lee sus desplegables: se rehacen con la pet nueva.
      if (window.n_Skill8SW) {
        window.Buf8SW(1);
      }
    }
    // El Pet Skill Bonus elegido, entero o promediado, pasa a la pet nueva.
    function traducirEfectos(efectos, antes, ahora) {
      const conBono = (pet) => !!bonoPromediado.mascotas?.has(Number(pet));
      return efectos.map((efecto) => {
        const id = Number(efecto) || 0;
        const dueno = id >> 4;
        // El promediado es 900000 + pet.
        if (!conBono(antes) || dueno % 900000 !== Number(antes)) {
          return efecto;
        }
        return conBono(ahora)
          ? ((dueno - Number(antes) + Number(ahora)) << 4) | (id & 15)
          : 0;
      });
    }
    // Valor de cada uno sin nada puesto.
    const SIN_ESTORBO = [
      ["Weapon", "0"],
      ["Upper headgear", "142"],
      ["Middle headgear", "243"],
    ];

    // Con arma o equipo de skill, la lista de skills se rehace: se vuelve a la
    // misma por su nombre. Falso si ya no está.
    const leerSkill = () => ({
      texto: form.A_ActiveSkill.selectedOptions[0]?.text,
      valor: form.A_ActiveSkill.value,
      nivel: form.A_ActiveSkillLV.value,
      extra: campo("SkillSubNum")?.value,
      efectos: window.n_A_Buf8.slice(8, 12),
      pet: petPuesta(),
    });
    // Los efectos temporales elegidos, los que ese equipo tenga. Dice si alguno
    // no estaba puesto.
    function ponerEfectos(efectos) {
      let cambia = false;
      efectos.forEach((efecto, i) => {
        const id = Number(efecto) || 0;
        const existe = !!window.n_TempEffects?.[id >> 4]?.[id & 15];
        const valor = existe ? id : 0;
        if (Number(window.n_A_Buf8[8 + i]) !== valor) {
          window.n_A_Buf8[8 + i] = valor;
          ponerCampo(`A8_Skill${8 + i}`, String(valor));
          cambia = true;
        }
      });
      return cambia;
    }
    function ponerSkill({ texto, valor, nivel, extra }) {
      window.ActiveSkillSetPlus();
      const select = form.A_ActiveSkill;
      const elegida = select.selectedOptions[0]?.text;
      if (elegida === texto && select.value === valor) {
        return true;
      }
      const opcion = [...select.options].find((cada) => cada.text === texto);
      if (!opcion) {
        return false;
      }
      select.value = opcion.value;
      window.ClickActiveSkill();
      form.A_ActiveSkillLV.value = nivel;
      if (extra !== undefined && campo("SkillSubNum")) {
        campo("SkillSubNum").value = extra;
      }
      return true;
    }

    // Falso si la skill elegida no se puede usar con ese equipo.
    function poner(equipo, skill = leerSkill()) {
      const [arma] = equipo[ARMA];
      if (leerCampo("A_weapon1") !== arma && ponerCampo("A_weapon1", arma)) {
        window.ClickWeaponType(arma);
      }
      const [izquierda] = equipo[ARMA_IZQUIERDA];
      if (
        izquierda &&
        leerCampo("A_weapon2") !== izquierda &&
        ponerCampo("A_weapon2", izquierda)
      ) {
        window.ClickWeaponType2(izquierda);
      }
      const trajes = [];
      HUECOS_EQUIPO.forEach(({ campos: [nombre] }, n) => {
        if (n === ARMA || n === ARMA_IZQUIERDA || n === PET) {
          return;
        }
        const antes = leerCampo(nombre);
        ponerCampo(nombre, equipo[n][0]);
        if (nombre.startsWith("XRO_") && leerCampo(nombre) !== antes) {
          trajes.push(campo(nombre));
        }
      });
      window.restrictEquipslot();
      for (const traje of trajes) {
        traje.dispatchEvent(new Event("change"));
      }
      const [pet] = equipo[PET];
      ponerPet(pet);
      // Habilita las cartas y, con su calc(), los encantamientos.
      window.restrictCardslot();
      HUECOS_EQUIPO.forEach(({ campos }, n) => {
        campos.slice(1).forEach((nombre, m) => {
          const select = campo(nombre);
          if (select && !select.disabled) {
            ponerCampo(nombre, equipo[n][m + 1]);
          }
        });
      });
      const conSkill = ponerSkill(skill);
      window.calc();
      if (ponerEfectos(traducirEfectos(skill.efectos, skill.pet, pet))) {
        window.calc();
      }
      return conSkill;
    }

    // Los selectores de un hueco con ese ítem, copiados, sin cambiar lo puesto.
    function copiarSelectores(n, item) {
      const { campos } = HUECOS_EQUIPO[n];
      const puesto = leer();
      const skill = leerSkill();
      const prueba = puesto.map((valores) => [...valores]);
      prueba[n][0] = item ?? puesto[n][0];
      // Un arma de dos manos no deja elegir escudo, ni un casco grande los de
      // debajo: para apuntar la pieza, se mira sin ellos.
      const tapado = !!campo(campos[0])?.disabled;
      if (tapado) {
        for (const [tipo, vacio] of SIN_ESTORBO) {
          if (hueco(tipo) < n || tipo === "Weapon") {
            prueba[hueco(tipo)][0] = vacio;
          }
        }
      }
      // La pet no habilita cartas ni encantamientos: no hace falta ponérsela.
      const cambia = n !== PET && (tapado || prueba[n][0] !== puesto[n][0]);
      if (cambia) {
        poner(prueba, skill);
      }
      const elegido = leerCampo(campos[0]);
      const copias = campos.map((nombre, m) => {
        const select = campo(nombre);
        const deSet = ENCANTAMIENTO_DE_SET[nombre] === elegido;
        const oculto =
          nombre !== "A8_Pet" && (select?.disabled || !select?.offsetParent);
        if (!select || (!deSet && oculto)) {
          return null;
        }
        const copia = select.cloneNode(true);
        for (const atributo of ["id", "name", "onchange"]) {
          copia.removeAttribute(atributo);
        }
        copia.disabled = false;
        copia.value = n === PET ? prueba[n][0] : select.value;
        copia.setAttribute(
          "aria-label",
          m === 0
            ? "Item"
            : /refine/i.test(nombre)
              ? "Refine"
              : /element/i.test(nombre)
                ? "Element"
                : nombre === "A_Arrow"
                  ? "Arrow"
                  : /card/i.test(nombre)
                    ? "Card"
                    : "Enchant",
        );
        if (deSet) {
          copia.title = "Only counts with the full Aegir set.";
        }
        return copia;
      });
      if (cambia) {
        poner(puesto, skill);
      }
      return copias;
    }

    // "+7 Aegir's Shoes [1] · Zombie Slaughter Card · ATK+5%".
    function describir(n, selectores) {
      const { campos } = HUECOS_EQUIPO[n];
      const elegidas = (selectores ?? campos.map(campo)).map(
        (select) => select?.selectedOptions?.[0],
      );
      let refine = "";
      const partes = [];
      elegidas.forEach((opcion, m) => {
        if (!opcion || (m > 0 && opcion.value === "0" && campos[m] !== "A_Arrow")) {
          return;
        }
        if (/refine/i.test(campos[m])) {
          refine = `${opcion.text} `;
        } else if (!/^\(/.test(opcion.text)) {
          partes.push(opcion.text);
        }
      });
      return refine + partes.join(" · ");
    }

    // La pieza que hay en unos selectores copiados; nada si no hay ítem.
    function leerPieza(n, selectores) {
      const { tipo, campos } = HUECOS_EQUIPO[n];
      const texto = describir(n, selectores);
      const item = selectores[0]?.selectedOptions[0];
      if (!item || /^\(/.test(item.text)) {
        return null;
      }
      const valores = campos.map((nombre, m) => {
        const opcion = selectores[m]?.selectedOptions[0];
        return opcion ? clave(nombre, opcion) : "";
      });
      return { tipo, valores, texto };
    }

    const existe = ({ tipo, valores: [item] }) => {
      const select = campo(HUECOS_EQUIPO[hueco(tipo)].campos[0]);
      // La mano izquierda solo existe con un arma de una mano puesta.
      return !select
        ? tipo === "Left weapon"
        : [...select.options].some((opcion) => opcion.value === item);
    };

    return {
      leer,
      leerSkill,
      poner,
      copiarSelectores,
      describir,
      leerPieza,
      existe,
      hueco,
    };
  }

  // 97. Lista de piezas que el autoajuste puede ponerse. Se guarda en este
  // navegador, no en la build.
  function ponerListaEquipo(form, probador, crear, alCambiar) {
    const GUARDADO = "XRO_AutoPiezas";
    const TIPOS = [...new Set(HUECOS_EQUIPO.map(({ tipo }) => tipo))];
    const leerGuardadas = () => {
      try {
        const piezas = JSON.parse(window.localStorage.getItem(GUARDADO));
        return Array.isArray(piezas)
          ? piezas.filter(
              (pieza) =>
                TIPOS.includes(pieza?.tipo) &&
                Array.isArray(pieza.valores) &&
                pieza.valores.length ===
                  HUECOS_EQUIPO[probador.hueco(pieza.tipo)].campos.length &&
                typeof pieza.texto === "string",
            )
          : [];
      } catch {
        return [];
      }
    };
    let piezas = leerGuardadas();

    const tipo = crear("select", { id: "XRO_AutoTipo" });
    // 109. Sin tipo elegido no hay pieza que mostrar ni que apuntar.
    tipo.append(
      new Option("(No Equipment)", ""),
      ...TIPOS.map((texto) => new Option(texto)),
    );
    tipo.style.backgroundColor = form.A_STR.style.backgroundColor;
    const selectores = crear("span", { id: "XRO_AutoPieza" });
    const anadir = crear("button", {
      type: "button",
      id: "XRO_AutoAnadir",
      textContent: "Add to list",
    });
    const lista = crear("ul", { id: "XRO_AutoLista" });
    const editor = crear(
      "div",
      { id: "XRO_AutoEditor" },
      crear("label", { htmlFor: tipo.id }, "Type:"),
      tipo,
      selectores,
      anadir,
    );

    let copias = [];
    const montar = (item) => {
      if (!tipo.value) {
        copias = [];
        anadir.disabled = true;
        selectores.replaceChildren();
        return;
      }
      const n = probador.hueco(tipo.value);
      copias = probador.copiarSelectores(n, item);
      anadir.disabled = !copias[0];
      if (!copias[0]) {
        selectores.replaceChildren("Not available with this class or weapon.");
        return;
      }
      copias[0].addEventListener("change", (evento) => {
        montar(evento.target.value);
        copias[0]?.focus();
      });
      selectores.replaceChildren(...copias.filter(Boolean));
    };
    const pintar = () => {
      const puestas = probador.leer().map((valores) => ({ valores }));
      lista.replaceChildren(
        ...piezas.map((pieza) => {
          const puesta = HUECOS_EQUIPO.some(
            ({ tipo: suyo }, n) =>
              suyo === pieza.tipo && mismaPieza(pieza, puestas[n]),
          );
          const quitar = crear("button", { type: "button", textContent: "×" });
          quitar.setAttribute("aria-label", `Remove ${pieza.texto}`);
          quitar.title = "Remove from the list";
          quitar.addEventListener("click", () => {
            cambiar(piezas.filter((otra) => otra !== pieza));
          });
          return crear(
            "li",
            {},
            quitar,
            crear("b", { textContent: `${pieza.tipo}: ` }),
            pieza.texto,
            puesta ? " (equipped)" : "",
          );
        }),
      );
    };
    function cambiar(nuevas) {
      piezas = nuevas;
      try {
        window.localStorage.setItem(GUARDADO, JSON.stringify(piezas));
      } catch (error) {
        console.error("[XatiyaRO] Could not save the equipment list.", error);
      }
      pintar();
      alCambiar();
    }
    tipo.addEventListener("change", () => montar());
    anadir.addEventListener("click", () => {
      const pieza = probador.leerPieza(probador.hueco(tipo.value), copias);
      if (pieza) {
        cambiar([...piezas, pieza]);
      }
    });
    // Al cambiar de clase cambian los ítems que se pueden elegir.
    form.A_JOB.addEventListener("change", () => {
      window.setTimeout(() => {
        if (editor.offsetParent) {
          montar();
          pintar();
        }
      }, 0);
    });
    return {
      editor,
      lista,
      leer: () => piezas,
      cambiar,
      refrescar() {
        montar();
        pintar();
      },
      pintar,
    };
  }

  // 96. Sección bajo "Manual Edits on Enemy": objetivo, candados y mínimos de
  // "Auto adjust stats". Devuelve cómo leerlos y dónde escribir el resultado.
  function ponerSeccionAutoStats(form, stats) {
    const { fijados, candados } = crearCandados(form, stats);
    const MINIMOS = [
      ["danoMin", "aspd", "hp"],
      ["danoMed", "hit", "sp"],
      ["dps", "critico", "hpRegen"],
      ["cast", "flee", "spRegen"],
      [null, "perfecta", "matk"],
    ];
    const OBJETIVOS = [
      ["Damage", ["dps", "danoMin", "danoMed", "danoMax"]],
      ["Battle", ["aspd", "hit", "critico", "flee", "perfecta", "matk", "cast"]],
      ["Survival", ["hp", "sp", "hpRegen", "spRegen", "recibido"]],
    ];
    const crear = (etiqueta, propiedades = {}, ...hijos) => {
      const elemento = Object.assign(
        document.createElement(etiqueta),
        propiedades,
      );
      elemento.append(...hijos);
      return elemento;
    };
    const estilo = crear("style", {
      textContent:
        "#XRO_AutoPanel{width:100%;margin-top:14px;}" +
        "#XRO_AutoPanel td{padding:2px 4px;}" +
        "#XRO_AutoPanel td.subheader{padding:2px 6px;}" +
        "#XRO_AutoPanel input{width:36px;text-align:center;}" +
        "#XRO_AutoPanel input.xro-largo{width:60px;}" +
        "#XRO_AutoPanel input[aria-invalid=true]{outline:2px solid #d00;}" +
        "#XRO_AutoPanel .xro-candado{display:inline-flex;align-items:center;" +
        "width:32%;padding:1px 0;}" +
        "#XRO_AutoPanel .xro-candado b{width:30px;margin-left:2px;}" +
        // Sin ensanchar la tabla: los selectores pasan a la línea siguiente.
        "#XRO_AutoEditor,#XRO_AutoLista,#XRO_AutoEstado{width:0;min-width:100%;" +
        "box-sizing:border-box;}" +
        "#XRO_AutoEditor{display:flex;flex-wrap:wrap;align-items:center;gap:4px;}" +
        "#XRO_AutoPieza{display:contents;}" +
        "#XRO_AutoPieza select{width:auto;max-width:200px;}" +
        "#XRO_AutoLista{list-style:none;margin:4px 0 0;padding:0;}" +
        "#XRO_AutoLista:empty{display:none;}" +
        "#XRO_AutoLista li{padding:1px 0;}" +
        "#XRO_AutoLista button{margin-right:6px;padding:0 5px;}" +
        "#XRO_AutoPanel tr:has(#XRO_AutoEstado:empty){display:none;}",
    });
    document.head.append(estilo);

    // Admite "300000", "300k", "300.000" y "184,5". Vacío: sin mínimo.
    const leerNumero = (texto) => {
      const [, cifra, unidad] =
        texto.trim().match(/^([\d.,]+)\s*([km]?)$/i) ?? [];
      if (!cifra) {
        return NaN;
      }
      const numero = Number(
        /^\d{1,3}([.,]\d{3})+$/.test(cifra)
          ? cifra.replace(/[.,]/g, "")
          : cifra.replace(",", "."),
      );
      return numero * ({ k: 1e3, m: 1e6 }[unidad.toLowerCase()] ?? 1);
    };

    const objetivo = crear("select", { id: "XRO_AutoObjetivo" });
    for (const [grupo, claves] of OBJETIVOS) {
      objetivo.append(
        crear(
          "optgroup",
          { label: grupo },
          ...claves.map((clave) => {
            const { texto, menos } = VALORES_AUTO[clave];
            return new Option(menos ? `${texto} (lowest)` : texto, clave);
          }),
        ),
      );
    }
    objetivo.append(
      crear(
        "optgroup",
        { label: "Points left into" },
        ...stats.map((stat) => new Option(stat, stat)),
      ),
    );

    const campos = new Map();
    const celdaMinimo = (clave) => {
      if (!clave) {
        return "";
      }
      const { texto, menos } = VALORES_AUTO[clave];
      const campo = crear("input", {
        id: `XRO_AutoMin_${clave}`,
        type: "text",
        inputMode: "decimal",
        maxLength: 9,
        autocomplete: "off",
        className: /^(dano|dps|hp$|sp$)/.test(clave) ? "xro-largo" : "",
      });
      campos.set(clave, campo);
      return crear("label", {}, menos ? "≤ " : "≥ ", campo, ` ${texto}`);
    };
    const fila = (...celdas) =>
      crear(
        "tr",
        {},
        ...celdas.map((contenido, n) =>
          crear(
            "td",
            {
              colSpan: 4 - celdas.length,
              className: n < celdas.length - 1 ? "data" : "",
            },
            contenido,
          ),
        ),
      );

    // Copias de los stats de arriba, para fijar un valor sin subir la página.
    const copias = stats.map((stat) => {
      const original = form[`A_${stat}`];
      const copia = original.cloneNode(true);
      copia.removeAttribute("name");
      copia.removeAttribute("onchange");
      copia.id = `XRO_Auto${stat}`;
      copia.setAttribute("aria-label", stat);
      copia.addEventListener("change", () => {
        original.value = copia.value;
        original.onchange();
        window.calc();
      });
      return copia;
    });
    const titulo = (texto) => crear("b", { textContent: texto });
    const boton = crear("button", { type: "button", id: "XRO_AutoStats" });
    const deshacer = crear("button", {
      type: "button",
      id: "XRO_AutoDeshacer",
      textContent: "Undo",
      title: "Go back to the stats and equipment before the last adjustment.",
      hidden: true,
    });
    const probador = crearProbador(form);
    const equipo = ponerListaEquipo(form, probador, crear, () =>
      pintarCabecera(),
    );
    const estado = crear("div", { id: "XRO_AutoEstado" });
    estado.setAttribute("role", "status");
    const activo = crear("span");
    const mostrar = crear("div", { className: "right" });
    const cabecera = crear(
      "td",
      { className: "subheader point", colSpan: 3 },
      "Auto adjust stats ",
      activo,
      mostrar,
    );
    const cuerpo = crear(
      "tbody",
      { hidden: true },
      fila(
        crear(
          "div",
          {},
          crear("label", { htmlFor: objetivo.id }, titulo("Maximize:")),
          " ",
          objetivo,
          " ",
          boton,
          " ",
          deshacer,
        ),
      ),
      fila(titulo("Lock stats")),
      fila(
        crear(
          "div",
          {},
          ...stats.map((stat, i) =>
            crear(
              "span",
              { className: "xro-candado" },
              candados[i],
              titulo(stat),
              copias[i],
            ),
          ),
        ),
      ),
      fila(titulo("Minimums (blank = none)")),
      ...MINIMOS.map((claves) => fila(...claves.map(celdaMinimo))),
      fila(titulo("Equipment to try (optional)")),
      fila(crear("div", {}, equipo.editor, equipo.lista)),
      fila(estado),
    );
    for (const n of [0, 2, cuerpo.rows.length - 4, cuerpo.rows.length - 2]) {
      for (const celda of cuerpo.rows[n].cells) {
        celda.classList.add("dotB");
      }
    }
    const tabla = crear(
      "table",
      { id: "XRO_AutoPanel", className: "tborder manual" },
      crear("tbody", {}, crear("tr", {}, cabecera)),
      cuerpo,
    );
    const enemigo = document.getElementById("B_MANUAL");
    enemigo.after(tabla);

    const leer = () => {
      const minimos = [];
      for (const [clave, campo] of campos) {
        const valor = leerNumero(campo.value);
        campo.setAttribute(
          "aria-invalid",
          String(campo.value.trim() !== "" && Number.isNaN(valor)),
        );
        if (!Number.isNaN(valor)) {
          minimos.push({ clave, valor });
        }
      }
      return { objetivo: objetivo.value, minimos };
    };
    // Verde y [Active] como las demás secciones, también al cambiar de tema.
    const pintarCabecera = () => {
      const enUso =
        objetivo.value !== "dps" ||
        fijados.size > 0 ||
        equipo.leer().length > 0 ||
        leer().minimos.length > 0;
      const tema = form.theme.value;
      cabecera.style.backgroundColor = (enUso ? window.saBGC : window.sBGC)[tema];
      activo.innerHTML = enUso ? "<b>[Active]</b>" : "";
      mostrar.textContent = cuerpo.hidden ? "(click to show)" : "(click to hide)";
    };
    const copiarStats = () => {
      stats.forEach((stat, i) => {
        copias[i].value = form[`A_${stat}`].value;
      });
    };
    cabecera.addEventListener("click", () => {
      cuerpo.hidden = !cuerpo.hidden;
      copiarStats();
      if (!cuerpo.hidden) {
        equipo.refrescar();
      }
      pintarCabecera();
    });
    cuerpo.addEventListener("input", () => {
      estado.textContent = "";
      pintarCabecera();
    });
    for (const candado of candados) {
      candado.addEventListener("click", pintarCabecera);
    }
    cuerpo.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" && evento.target.matches("input")) {
        evento.preventDefault();
        boton.click();
      }
    });
    const pintarEnemigo = window.A10;
    window.A10 = function (...args) {
      const resultado = pintarEnemigo.apply(this, args);
      pintarCabecera();
      return resultado;
    };
    const calcular = window.calc;
    window.calc = function (...args) {
      const resultado = calcular.apply(this, args);
      if (!cuerpo.hidden && !form.inert) {
        copiarStats();
      }
      return resultado;
    };
    // themes() falla si las demás secciones aún no están pintadas, como al
    // entrar: aquí se copian los colores y los cambios de tema llegan por A10.
    tabla.style.backgroundColor = enemigo.style.backgroundColor;
    objetivo.style.backgroundColor = form.A_STR.style.backgroundColor;
    pintarCabecera();
    return {
      boton,
      deshacer,
      estado,
      fijados,
      leer,
      copiarStats,
      probador,
      equipo,
    };
  }

  // 92. Botón "Auto adjust stats": reparte los puntos del nivel actual para el
  // mayor DPS. Cada reparto se mide con el calc() de siempre, así que cuenta
  // todo lo que cuente el sim (HIT, crítico, ASPD, cast, bonos por stat).
  function addAutoStats(form) {
    if (!form.BLVauto || document.getElementById("XRO_AutoStats")) {
      return;
    }
    const STATS = ["STR", "AGI", "VIT", "INT", "DEX", "LUK"];
    // Repartos calculados que se comprueban con calc() en cada salto.
    const PROPUESTAS = 40;
    // Mezclas de stats que se guardan por cada cantidad de puntos.
    const MEZCLAS = 40;
    const MEZCLAS_A_MEDIAS = 10;
    // Lo más que puede costar subir un punto: con menos, no sobra nada.
    const PUNTOS_SUELTOS = 11;
    const MS_POR_TANDA = 100;
    const TEXTO = "Auto adjust stats";
    class FaltanPuntos extends Error {
      constructor(puntos) {
        super(`Locked stats need ${puntos} more points`);
      }
    }

    const panel = ponerSeccionAutoStats(form, STATS);
    const { boton, fijados } = panel;
    boton.textContent = TEXTO;
    boton.title =
      "Redistribute this Base Level's status points with the current skill, equipment and monster. Locked stats keep their value.";

    const leerStats = () => STATS.map((stat) => Number(form[`A_${stat}`].value));
    const ponerStats = (valores) => {
      STATS.forEach((stat, i) => {
        form[`A_${stat}`].value = String(valores[i]);
      });
    };

    // Interpretar los scripts del equipo es casi todo el coste de calc(). En la
    // búsqueda solo cambian los stats: se recuerda cada resultado, y con las
    // cosas que un script puede leer y sí cambian (readparam, getskilllv).
    function itemConMemoria(item, memoria) {
      // Solo los stats que nombra el script; todos si no nombra ninguno.
      const statsLeidos = (script) => {
        const texto = script.toLowerCase();
        if (!texto.includes("readparam")) {
          return [];
        }
        const leidos = STATS.filter((stat) =>
          texto.includes(`b${stat.toLowerCase()}`),
        );
        return leidos.length ? leidos : STATS;
      };
      const copiar = (valor) =>
        Array.isArray(valor) ? valor.map(copiar) : valor;
      return Object.create(item, {
        GetItemBonuses: {
          value(objeto, refine) {
            // Por contenido: BetterSim rehace algunos ítems en cada cálculo.
            const script = String(objeto?.script ?? "");
            const clave = JSON.stringify([
              objeto,
              refine,
              statsLeidos(script).map((stat) => window[`n_A_Base${stat}`]),
              script.includes("getskilllv") ? window.w_ASSP0bk : 0,
            ]);
            if (!memoria.has(clave)) {
              memoria.set(clave, item.GetItemBonuses(objeto, refine));
            }
            return copiar(memoria.get(clave));
          },
        },
      });
    }

    // Cálculo más rápido durante la búsqueda, con el mismo resultado: no se
    // repinta un texto que no cambia ni se rehace lo que solo depende de la
    // clase y del equipo. Fuera de cada cálculo queda todo como estaba.
    function atajosDeCalculo(memoria) {
      const item = itemConMemoria(window.Item, memoria);
      const pintar = window.myInnerHtml;
      const pintado = new Map();
      let aspd = 0;
      const pintarSiCambia = (id, html, anadir) => {
        if (id === "A_ASPD") {
          aspd = Number(html) || 0;
        }
        if (anadir == 0 && pintado.get(id) === html) {
          return;
        }
        pintar(id, html, anadir);
        if (String(html).includes("id=")) {
          pintado.clear();
        }
        if (anadir == 0) {
          pintado.set(id, html);
        } else {
          pintado.delete(id);
        }
      };
      const { n_A_JOB: clase, n_Reborn: renacido } = window;
      const atajos = {
        Item: item,
        myInnerHtml: pintarSiCambia,
        restrictEquipslot() {},
        n_A_JobSet() {
          window.n_A_JOB = clase;
          window.n_Reborn = renacido;
        },
      };
      const originales = Object.fromEntries(
        Object.keys(atajos).map((nombre) => [nombre, window[nombre]]),
      );
      return (calcular, leer) => {
        Object.assign(window, atajos);
        try {
          calcular();
          return leer({ ...medirDano(), aspd });
        } finally {
          Object.assign(window, originales);
        }
      };
    }

    // El sim espera lo que más tarde: la animación, el cast con su delay o el
    // resto. Las skills con delay "Special" no tienen DPS: cuenta el daño.
    function medirDano() {
      const dano = Number(window.w_DMG?.[1]) || 0;
      if (window.n_Delay?.[0]) {
        return { dano, tiempos: [1, 0, 0] };
      }
      const espera = Number(window.wDelay);
      const [, animacion, delay, forzado, minimo, , duracion] = window.n_Delay;
      const tiempos = [
        animacion,
        window.wCast + Math.max(delay, duracion),
        Math.max(forzado, minimo),
      ];
      if (Math.abs(Math.max(...tiempos) - espera) <= 1e-6) {
        return { dano, tiempos };
      }
      // 111. Un combo o un bono promediado juntan varias esperas. Con cast no
      // dependen solo del ASPD: cuenta lo que cambia con cada stat.
      return { dano, tiempos: window.wCast > 0 ? [0, espera, 0] : [espera, 0, 0] };
    }

    // 96. Traduce el objetivo y los mínimos a una sola nota: primero cuenta lo
    // que falta para los mínimos y después el objetivo. `sumas` son los valores
    // que la nota mira y que cada stat va sumando; el DPS y el ASPD van aparte
    // porque dependen del tiempo y de un redondeo.
    function crearNota({ objetivo, minimos }) {
      const DPS = -1;
      const ASPD = -2;
      const signo = (clave) => (VALORES_AUTO[clave]?.menos ? -1 : 1);
      const sumas = [];
      const indice = (clave) => {
        if (clave === "aspd") {
          return ASPD;
        }
        const suma = clave === "dps" ? "dano" : clave;
        if (!sumas.includes(suma)) {
          sumas.push(suma);
        }
        return clave === "dps" ? DPS : sumas.indexOf(suma);
      };
      const meta = indice(objetivo);
      const topes = minimos.map(({ clave, valor }) => ({
        clave,
        indice: indice(clave),
        valor: signo(clave) * valor,
        escala: Math.max(1, Math.abs(valor)),
      }));
      const dano = sumas.indexOf("dano");
      const valorDe = (n, valores, tiempo, aspd) => {
        if (n >= 0) {
          return valores[n];
        }
        if (n === ASPD) {
          return aspd;
        }
        return tiempo > 0 ? valores[dano] / tiempo : 0;
      };
      return {
        sumas,
        topes,
        usaTiempo: dano >= 0,
        usaAspd: [meta, ...topes.map((tope) => tope.indice)].includes(ASPD),
        // El daño de un stat depende de los demás; el resto de valores, no.
        cruzan: sumas.map((clave) => clave === "dano" || !!VALORES_AUTO[clave]?.dano),
        leer: (valores, medida) =>
          Float64Array.from(sumas, (clave) => {
            if (clave === "dano") {
              return medida.dano;
            }
            return VALORES_AUTO[clave]
              ? signo(clave) * leerValorAuto(clave)
              : valores[STATS.indexOf(clave)];
          }),
        valorDelObjetivo: ({ suma, tiempos, aspdVisto }) =>
          signo(objetivo) *
          valorDe(meta, suma, Math.max(...tiempos), aspdVisto),
        puntuar(valores, tiempo, aspd) {
          let falta = 0;
          for (const tope of topes) {
            const menos =
              tope.valor - valorDe(tope.indice, valores, tiempo, aspd);
            if (menos > 1e-9) {
              falta += menos / tope.escala;
            }
          }
          return valorDe(meta, valores, tiempo, aspd) * 1e-7 - falta * 1e6;
        },
      };
    }

    // Lo que se puede gastar y en qué, para todos los repartos de una búsqueda.
    function crearEspacio(inicial, puntos, tope) {
      const libres = [...STATS.keys()].filter((i) => !fijados.has(i));
      const coste = [0, 0];
      for (let valor = 2; valor <= form.A_STR.options.length; valor++) {
        coste[valor] = coste[valor - 1] + window.StCalc2(valor);
      }
      const gasto = (valores) =>
        valores.reduce((suma, valor) => suma + coste[valor], 0);
      const esValido = (valores) =>
        libres.every((i) => valores[i] <= tope) && gasto(valores) <= puntos;
      const con = (valores, i, valor) => valores.with(i, valor);
      // Sube el stat i todo lo que permitan los puntos que quedan.
      const llenar = (valores, i, limite = tope) => {
        const quedan = puntos - gasto(valores) + coste[valores[i]];
        let valor = valores[i];
        while (valor < limite && coste[valor + 1] <= quedan) {
          valor++;
        }
        return con(valores, i, valor);
      };
      // Todos los stats sin fijar, al mismo valor.
      const todosA = (nivel) =>
        inicial.map((valor, i) => (fijados.has(i) ? valor : nivel));
      const minimo = todosA(1);
      if (!esValido(minimo)) {
        throw new FaltanPuntos(gasto(minimo) - puntos);
      }
      return {
        puntos,
        tope,
        libres,
        coste,
        gasto,
        esValido,
        con,
        llenar,
        todosA,
        minimo,
      };
    }

    // Mide repartos con un equipo y recuerda lo medido y el mejor. `puesta` es
    // el medidor cuyo equipo está ahora en la página.
    let tanda = 0;
    const respirar = async () => {
      if (performance.now() - tanda > MS_POR_TANDA) {
        await new Promise((seguir) => window.setTimeout(seguir, 0));
        tanda = performance.now();
      }
    };
    function crearMedidor({ minimo, esValido }, nota, memoria, estado, poner) {
      const medidor = {
        vistos: new Map(),
        mejor: { valores: minimo, puntuacion: -Infinity },
        sirve: true,
        async medir(valores) {
          const clave = valores.join();
          if (!medidor.vistos.has(clave)) {
            await respirar();
            if (estado.puesta !== medidor && medidor.sirve) {
              medidor.sirve = poner();
              medidor.conAtajos = atajosDeCalculo(memoria);
              estado.puesta = medidor;
            }
            medidor.vistos.set(
              clave,
              medidor.sirve
                ? medirCon(valores)
                : { valores, puntuacion: -Infinity },
            );
          }
          const medida = medidor.vistos.get(clave);
          if (
            medida.puntuacion > medidor.mejor.puntuacion &&
            esValido(valores)
          ) {
            medidor.mejor = medida;
          }
          return medida;
        },
      };
      const medirCon = (valores) => {
        ponerStats(valores);
        return medidor.conAtajos(
          () => window.calc(),
          (medida) => {
            const suma = nota.leer(valores, medida);
            const aspdVisto = leerValorAuto("aspd");
            return {
              valores,
              ...medida,
              suma,
              aspdVisto,
              puntuacion: nota.puntuar(
                suma,
                Math.max(...medida.tiempos),
                aspdVisto,
              ),
            };
          },
        );
      };
      return medidor;
    }

    // Los mejores stats con el equipo del medidor. Sin origen, parte de un
    // reparto parejo.
    async function buscarStats(
      espacio,
      peticion,
      nota,
      medidor,
      inicial,
      origen,
    ) {
      const {
        puntos,
        tope,
        libres,
        coste,
        gasto,
        esValido,
        con,
        llenar,
        todosA,
        minimo,
      } = espacio;
      const { sumas, cruzan } = nota;
      const { medir, vistos } = medidor;
      if (esValido(inicial)) {
        await medir(inicial);
      }

      // Stats que no mueven nada de lo pedido en ningún punto de partida: a 1.
      const utiles = [];
      const distinta = (una, otra) =>
        una.puntuacion !== otra.puntuacion ||
        una.suma.some((valor, k) => valor !== otra.suma[k]);
      for (const i of libres) {
        for (const base of [minimo, inicial, todosA(50)]) {
          const bajo = await medir(con(base, i, 1));
          if (
            distinta(bajo, await medir(con(base, i, 50))) ||
            distinta(bajo, await medir(con(base, i, tope)))
          ) {
            utiles.push(i);
            break;
          }
        }
      }

      const bolsa = puntos - gasto(minimo);
      const K = sumas.length;

      // Con cada cantidad de puntos, las mezclas de esos stats que merecen la
      // pena: ninguna otra más barata suma lo mismo o más en todo.
      function mezclar(stats, extra, suelo, basta) {
        const podar = (mezclas, maximo) => {
          if (mezclas.length < 2) {
            return mezclas;
          }
          mezclas.sort((una, otra) => {
            for (let k = 0; k < K; k++) {
              if (una.suma[k] !== otra.suma[k]) {
                return otra.suma[k] - una.suma[k];
              }
            }
            return 0;
          });
          const quedan = [];
          for (const mezcla of mezclas) {
            const sobra = quedan.some(({ suma }) =>
              suma.every((valor, k) => valor >= mezcla.suma[k]),
            );
            if (!sobra) {
              quedan.push(mezcla);
            }
          }
          if (quedan.length <= maximo) {
            return quedan;
          }
          const salto = (quedan.length - 1) / (maximo - 1);
          return Array.from(
            { length: maximo },
            (_, n) => quedan[Math.round(n * salto)],
          );
        };
        let porCoste = [[{ suma: sumas.map(() => 0), valores: [] }]];
        stats.forEach((i, n) => {
          const nuevas = [];
          porCoste.forEach((mezclas, gastado) => {
            for (let valor = suelo[i]; valor <= tope; valor++) {
              const total = gastado + coste[valor];
              if (total > bolsa) {
                break;
              }
              for (const mezcla of mezclas) {
                (nuevas[total] ??= []).push({
                  suma: mezcla.suma.map((suma, k) =>
                    Math.min(suma + extra(i, valor, k), basta[k]),
                  ),
                  valores: [...mezcla.valores, valor],
                });
              }
            }
          });
          const ultimo = n === stats.length - 1;
          porCoste = nuevas.map((mezclas) =>
            podar(mezclas, ultimo ? MEZCLAS : MEZCLAS_A_MEDIAS),
          );
        });
        const hasta = [];
        let previas = [];
        for (let total = 0; total <= bolsa; total++) {
          if (porCoste[total]) {
            previas = podar([...previas, ...porCoste[total]], MEZCLAS);
          }
          hasta[total] = {
            mezclas: previas,
            // Lo mejor de cada valor por separado: cota para no mirarlas todas.
            techo: sumas.map((_, k) =>
              previas.reduce((mayor, { suma }) => Math.max(mayor, suma[k]), -Infinity),
            ),
          };
        }
        return hasta;
      }

      // Lo que pide como poco cada stat: los mínimos que dependen solo de él.
      function sueloDe(actual, curva) {
        const suelo = STATS.map(() => 1);
        for (const { indice: k, valor: pedido } of nota.topes) {
          if (k < 0 || cruzan[k]) {
            continue;
          }
          const mueven = utiles.filter((i) =>
            curva[i].some(({ suma }) => suma[k] !== actual.suma[k]),
          );
          if (mueven.length === 1) {
            const [i] = mueven;
            const valor = curva[i].findIndex(
              (medida) => medida && medida.suma[k] >= pedido,
            );
            suelo[i] = Math.max(suelo[i], valor);
          }
        }
        const total = utiles.reduce((suma, i) => suma + coste[suelo[i]], 0);
        return total <= bolsa ? suelo : STATS.map(() => 1);
      }

      // Con lo medido en cada valor de cada stat, los mejores repartos: prueba
      // todos los valores de tres stats, primero los que cambian el tiempo (AGI
      // y DEX), y gasta el resto en los demás.
      async function proponer(actual, curva, cruce) {
        const cambioDeTiempo = (i) => {
          const cambio = (leer) => {
            const valores = curva[i].slice(1).map(leer);
            return Math.max(...valores) - Math.min(...valores);
          };
          let total = nota.usaAspd ? cambio(({ aspd }) => aspd) : 0;
          for (const t of nota.usaTiempo ? [0, 1, 2] : []) {
            total += cambio(({ tiempos }) => tiempos[t]);
          }
          return total;
        };
        const choque = (i) =>
          utiles.reduce(
            (total, j) =>
              total + cruce.reduce((suma, c) => suma + Math.abs(c[i][j] ?? 0), 0),
            0,
          );
        const orden = utiles
          .map((i) => ({ i, tiempo: cambioDeTiempo(i), choque: choque(i) }))
          .sort((a, b) => b.tiempo - a.tiempo || b.choque - a.choque)
          .map(({ i }) => i);
        const fuera = orden.slice(0, Math.min(3, orden.length - 1));
        const dentro = orden.slice(fuera.length);
        const extra = (i, valor, k) => curva[i][valor].suma[k] - actual.suma[k];
        const suelo = sueloDe(actual, curva);
        // Lo que los de dentro ya dan con su suelo va aparte; de lo demás basta
        // con lo que falte para el mínimo, y así hay menos mezclas que mirar.
        const partida = actual.suma.map((suma, k) =>
          cruzan[k]
            ? suma
            : dentro.reduce((total, i) => total + extra(i, suelo[i], k), suma),
        );
        const basta = sumas.map((clave, k) => {
          if (cruzan[k] || clave === peticion.objetivo) {
            return Infinity;
          }
          const pedido = Math.max(
            ...nota.topes.filter((t) => t.indice === k).map((t) => t.valor),
          );
          const peor = fuera.reduce((total, i) => {
            const extras = curva[i].slice(suelo[i]).map((m) => m.suma[k]);
            return total + Math.min(...extras) - actual.suma[k];
          }, partida[k]);
          return Math.max(0, pedido - peor);
        });
        const hasta = mezclar(
          dentro,
          (i, valor, k) =>
            extra(i, valor, k) - (cruzan[k] ? 0 : extra(i, suelo[i], k)),
          suelo,
          basta,
        );
        // Cuánto cambia lo que suman los de dentro por cada punto de daño de i.
        const cruceDentro = cruce.map((c) =>
          fuera.map(
            (i) => dentro.reduce((total, j) => total + c[i][j], 0) / dentro.length,
          ),
        );
        // AGI y DEX suman en el ASPD, no en el tiempo: con katar, el tiempo solo
        // baja con cada punto entero. Se pasa de uno a otro con lo ya medido.
        const animacionDe = [];
        const aspdDe = [];
        for (const { aspd, aspdVisto, tiempos } of vistos.values()) {
          animacionDe[Math.round(aspd * 10)] = tiempos[0];
          aspdDe[Math.round(aspd * 10)] = aspdVisto;
        }
        for (let n = aspdDe.findIndex((aspd) => aspd > 0) + 1; n <= 2000; n++) {
          animacionDe[n] ??= animacionDe[n - 1];
          aspdDe[n] ??= aspdDe[n - 1];
        }

        // Lo más que puede dar cada stat de fuera con unos puntos, para no seguir
        // por donde ya no se llega a los mínimos.
        const alcanza = [];
        for (let q = 0, valor = 1; q <= bolsa; q++) {
          while (valor < tope && coste[valor + 1] <= q) {
            valor++;
          }
          alcanza[q] = valor;
        }
        const alMaximo = fuera.map((i) => {
          const mayor = [];
          curva[i].forEach((medida, valor) => {
            const antes = mayor[valor - 1] ?? medida;
            mayor[valor] = {
              suma: medida.suma.map((suma, k) => Math.max(suma, antes.suma[k])),
              aspd: Math.max(medida.aspd, antes.aspd),
            };
          });
          return mayor;
        });
        // Con mínimos cumplidos la puntuación no baja de cero más que el daño
        // recibido o el cast, que son pequeños.
        const CUMPLE = -1;
        let hayCompletos = medidor.mejor.puntuacion > CUMPLE;
        const optimista = new Float64Array(K);

        const propuestas = [];
        // El sim redondea el ASPD a décimas: la suma puede quedarse a una.
        for (const margen of [0, 0.1]) {
          await respirar();
          // El daño se redondea y muchos repartos casi empatan: se guarda el
          // mejor de cada grupo de 4 puntos por stat para comprobar repartos
          // distintos.
          const mejores = [];
          const elegidos = [0, 0, 0];
          const extras = [0, 1, 2].map(() => new Float64Array(K));
          const llevan = [0, 1, 2, 3].map(() => new Float64Array(K));
          const factor = new Float64Array(K);
          const total = new Float64Array(K);
          llevan[0].set(partida);
          const sumar = (suma, base, tiempo, aspd) => {
            for (let k = 0; k < K; k++) {
              total[k] = base[k] + suma[k] * factor[k];
            }
            return nota.puntuar(total, tiempo, aspd);
          };
          const probar = (n, quedan, aspd, cast, resto) => {
            if (n === fuera.length) {
              const { mezclas, techo } = hasta[quedan];
              if (!mezclas.length) {
                return;
              }
              const base = llevan[n];
              for (let k = 0; k < K; k++) {
                let suyo = 1;
                for (let m = 0; m < n; m++) {
                  suyo += cruceDentro[k][m] * extras[m][k];
                }
                factor[k] = Math.max(suyo, 0);
              }
              const decimas = Math.round((aspd + margen) * 10);
              const tiempo = Math.max(animacionDe[decimas] ?? Infinity, cast, resto);
              const visto = aspdDe[decimas] ?? 0;
              const [a, b, c] = elegidos;
              const grupo = ((a >> 2) * 32 + (b >> 2)) * 32 + (c >> 2);
              const previo = mejores[grupo];
              if (previo && sumar(techo, base, tiempo, visto) <= previo.puntuacion) {
                return;
              }
              for (const { suma, valores } of mezclas) {
                const puntuacion = sumar(suma, base, tiempo, visto);
                hayCompletos ||= puntuacion > CUMPLE;
                const guardada = mejores[grupo];
                if (!guardada) {
                  mejores[grupo] = { puntuacion, valores, a, b, c };
                } else if (puntuacion > guardada.puntuacion) {
                  Object.assign(guardada, { puntuacion, valores, a, b, c });
                }
              }
              return;
            }
            if (hayCompletos && nota.topes.length) {
              const { techo } = hasta[quedan];
              let aspdMayor = aspd + margen;
              for (let k = 0; k < K; k++) {
                let suma = llevan[n][k] + techo[k];
                for (let m = n; m < fuera.length; m++) {
                  suma +=
                    alMaximo[m][alcanza[quedan]].suma[k] - actual.suma[k];
                }
                optimista[k] = suma;
              }
              for (let m = n; m < fuera.length; m++) {
                aspdMayor += alMaximo[m][alcanza[quedan]].aspd - actual.aspd;
              }
              const visto = aspdDe[Math.round(aspdMayor * 10)] ?? 0;
              // Con un tiempo tan corto, un mínimo de DPS no descarta nada.
              if (nota.puntuar(optimista, 1e-3, visto) <= CUMPLE) {
                return;
              }
            }
            const i = fuera[n];
            for (
              let valor = suelo[i];
              valor <= tope && coste[valor] <= quedan;
              valor++
            ) {
              const { tiempos, aspd: suyo } = curva[i][valor];
              elegidos[n] = valor;
              for (let k = 0; k < K; k++) {
                const propio = extra(i, valor, k);
                let parte = 1;
                for (let m = 0; m < n; m++) {
                  parte += cruce[k][i][fuera[m]] * extras[m][k];
                }
                extras[n][k] = propio;
                llevan[n + 1][k] = llevan[n][k] + propio * parte;
              }
              probar(
                n + 1,
                quedan - coste[valor],
                aspd + suyo - actual.aspd,
                cast + tiempos[1] - actual.tiempos[1],
                resto + tiempos[2] - actual.tiempos[2],
              );
            }
          };
          probar(0, bolsa, actual.aspd, ...actual.tiempos.slice(1));
          propuestas.push(
            ...mejores
              .filter(Boolean)
              .sort((uno, otro) => otro.puntuacion - uno.puntuacion)
              .slice(0, PROPUESTAS),
          );
        }
        return propuestas.map(({ valores: resto, a, b, c }) => {
          const valores = [...minimo];
          fuera.forEach((i, n) => {
            valores[i] = [a, b, c][n];
          });
          dentro.forEach((i, n) => {
            valores[i] = resto[n];
          });
          return valores;
        });
      }

      // Lo que vale un stat depende de los otros: con mucho crítico, el HIT de
      // la DEX rinde menos. Se mide con cada par en sus valores extremos.
      async function medirCruces(actual, curva) {
        const cruce = sumas.map(() => STATS.map(() => STATS.map(() => 0)));
        const guia = cruzan.indexOf(true);
        if (guia < 0) {
          return cruce;
        }
        const extra = (medida, k) => medida.suma[k] - actual.suma[k];
        const extremo = (i) =>
          curva[i].reduce((mayor, medida, valor) =>
            Math.abs(extra(medida, guia)) >
            Math.abs(extra(curva[i][mayor], guia))
              ? valor
              : mayor, 1);
        for (const i of utiles) {
          for (const j of utiles.filter((otro) => otro > i)) {
            const [vi, vj] = [extremo(i), extremo(j)];
            const juntos = await medir(con(con(actual.valores, i, vi), j, vj));
            for (const k of sumas.keys()) {
              const di = extra(curva[i][vi], k);
              const dj = extra(curva[j][vj], k);
              if (cruzan[k] && di && dj) {
                cruce[k][i][j] = (extra(juntos, k) - di - dj) / (di * dj);
                cruce[k][j][i] = cruce[k][i][j];
              }
            }
          }
        }
        return cruce;
      }

      // Mide cada stat valor a valor desde un reparto y salta al mejor que
      // salga de esos escalones, hasta que no mejore.
      async function subir(origen) {
        for (let actual = await medir(origen); ; ) {
          const curva = [];
          for (const i of utiles) {
            curva[i] = [];
            for (let valor = 1; valor <= tope; valor++) {
              curva[i][valor] = await medir(con(actual.valores, i, valor));
            }
          }
          const cruce = await medirCruces(actual, curva);
          let siguiente = actual;
          for (const valores of await proponer(actual, curva, cruce)) {
            const medida = await medir(valores);
            if (medida.puntuacion > siguiente.puntuacion) {
              siguiente = medida;
            }
          }
          if (siguiente === actual) {
            return;
          }
          actual = siguiente;
        }
      }
      if (utiles.length) {
        const parejo = (nivel) =>
          utiles.reduce((valores, i) => con(valores, i, nivel), minimo);
        let nivel = 1;
        while (nivel < tope && esValido(parejo(nivel + 1))) {
          nivel++;
        }
        await subir(origen ?? parejo(nivel));
      }

      // Quita los puntos que no dan nada, gasta los sueltos donde aún den algo y
      // devuelve los demás a los stats que se habían bajado.
      let { valores } = medidor.mejor;
      for (let antes; antes !== medidor.mejor.puntuacion; ) {
        antes = medidor.mejor.puntuacion;
        ({ valores } = medidor.mejor);
        for (const i of libres) {
          while (
            valores[i] > 1 &&
            (await medir(con(valores, i, valores[i] - 1))).puntuacion >= antes
          ) {
            valores = con(valores, i, valores[i] - 1);
          }
        }
        for (const i of utiles) {
          await medir(llenar(valores, i));
        }
      }
      const sobran = puntos - gasto(valores);
      for (const i of libres) {
        const devuelto = llenar(valores, i, Math.min(inicial[i], tope));
        if ((await medir(devuelto)).puntuacion >= medidor.mejor.puntuacion) {
          valores = devuelto;
        }
      }
      const medida = await medir(valores);
      return {
        valores,
        sobran,
        utiles,
        puntuacion: medida.puntuacion,
        valor: nota.valorDelObjetivo(medida),
      };
    }

    // 97. Las combinaciones de lo puesto con la lista: por cada hueco con
    // piezas, sus opciones; la primera es lo puesto. Los accesorios van por
    // parejas porque valen para cualquier lado.
    function crearMesa(piezas) {
      const { probador } = panel;
      const puesto = probador.leer();
      const skill = probador.leerSkill();
      const utiles = piezas.filter(probador.existe);
      const ranuras = [];
      const distintas = (opciones, igual) =>
        opciones.filter(
          (opcion, n) =>
            opciones.findIndex((otra) => igual(otra, opcion)) === n,
        );
      for (const tipo of new Set(utiles.map((pieza) => pieza.tipo))) {
        const suyas = utiles.filter((pieza) => pieza.tipo === tipo);
        const huecos = [...HUECOS_EQUIPO.keys()].filter(
          (n) => HUECOS_EQUIPO[n].tipo === tipo,
        );
        const actuales = huecos.map((n) => ({
          tipo,
          valores: puesto[n],
          texto: probador.describir(n),
        }));
        let opciones;
        if (huecos.length === 1) {
          opciones = [...actuales, ...suyas].map((pieza) => [pieza]);
        } else {
          // Cada pieza de la lista es una: la que ya está puesta no se repite.
          const sueltas = [...suyas];
          for (const actual of actuales) {
            const n = sueltas.findIndex((pieza) => mismaPieza(pieza, actual));
            if (n >= 0) {
              sueltas.splice(n, 1);
            }
          }
          const unidades = [...actuales, ...sueltas];
          opciones = unidades.flatMap((una, n) =>
            unidades.slice(n + 1).map((otra) => [una, otra]),
          );
        }
        opciones = distintas(
          opciones,
          (una, otra) =>
            una.every((pieza, n) => mismaPieza(pieza, otra[n])) ||
            una.every((pieza, n) => mismaPieza(pieza, otra.at(-1 - n))),
        );
        if (opciones.length > 1) {
          ranuras.push({ huecos, actuales, opciones });
        }
      }
      const cambios = (eleccion) =>
        ranuras.flatMap(({ huecos, opciones }, r) =>
          eleccion[r]
            ? opciones[eleccion[r]].map((pieza, n) => ({ n: huecos[n], pieza }))
            : [],
        );
      return {
        puesto,
        skill,
        ranuras,
        cambios,
        fuera: piezas.length - utiles.length,
        base: ranuras.map(() => 0),
        combinaciones: ranuras.reduce(
          (total, { opciones }) => total * opciones.length,
          1,
        ),
        // Pone ese equipo; falso si alguna pieza elegida no se puede llevar
        // (un escudo con un arma de dos manos) o se pierde la skill.
        poner(eleccion) {
          const equipo = [...puesto];
          for (const { n, pieza } of cambios(eleccion)) {
            equipo[n] = pieza.valores;
          }
          const conSkill = probador.poner(equipo, skill);
          const real = probador.leer();
          return (
            conSkill &&
            cambios(eleccion).every(
              ({ n, pieza }) => real[n][0] === pieza.valores[0],
            )
          );
        },
      };
    }

    // 97. Busca a la vez equipo y stats. Afina del todo los stats de lo puesto;
    // de las demás combinaciones, mide todas con un ajuste corto y afina solo
    // las que prometen. Si son demasiadas, avanza cambiando una o dos piezas.
    async function optimizar(espacio, peticion, mesa, inicial, avisar) {
      const COMBINACIONES = 48;
      const FINALISTAS = 10;
      const AFINADAS = 3;
      // El ajuste corto se queda a menos de un 1 % del bueno: con más
      // diferencia que esta, no merece la pena afinar.
      const CERCA = 0.02;
      const PUNTOS_CERCA = STATS.includes(peticion.objetivo) ? 3e-7 : 0;
      const nota = crearNota(peticion);
      const medidores = new Map();
      const memoria = new Map();
      const estado = { puesta: null };
      const medidorDe = (eleccion) => {
        const clave = eleccion.join();
        if (!medidores.has(clave)) {
          medidores.set(
            clave,
            crearMedidor(espacio, nota, memoria, estado, () =>
              mesa.ranuras.length ? mesa.poner(eleccion) : true,
            ),
          );
        }
        return medidores.get(clave);
      };
      let mejor = null;
      const afinar = async (eleccion, origen) => {
        const medidor = medidorDe(eleccion);
        const reparto = await buscarStats(
          espacio,
          peticion,
          nota,
          medidor,
          inicial,
          origen,
        );
        if (!mejor || reparto.puntuacion > mejor.puntuacion) {
          mejor = { ...reparto, eleccion };
          return true;
        }
        return false;
      };
      await afinar(mesa.base);
      if (!mesa.ranuras.length) {
        return mejor;
      }

      // Pasa puntos de un stat a otro mientras mejore: basta para comparar.
      const ajustar = async (eleccion, origen, saltos, vueltas) => {
        const medidor = medidorDe(eleccion);
        const { utiles } = mejor;
        let actual = await medidor.medir(origen);
        for (const salto of saltos) {
          for (let vuelta = 0; vuelta < vueltas; vuelta++) {
            const partida = actual;
            for (const i of utiles) {
              for (const j of utiles) {
                if (i === j || partida.valores[i] === 1) {
                  continue;
                }
                const menos = espacio.con(
                  partida.valores,
                  i,
                  Math.max(1, partida.valores[i] - salto),
                );
                const medida = await medidor.medir(espacio.llenar(menos, j));
                if (medida.puntuacion > actual.puntuacion) {
                  actual = medida;
                }
              }
            }
            if (actual === partida) {
              break;
            }
          }
        }
        return { eleccion, ...actual };
      };
      const ordenar = (candidatas) =>
        candidatas.sort((una, otra) => otra.puntuacion - una.puntuacion);
      let hechas = 0;
      const tantear = async (elecciones) => {
        const { valores } = mejor;
        const medidas = [];
        for (const eleccion of elecciones) {
          hechas++;
          avisar(`Calculating... ${hechas} equipment sets`);
          const medida = await ajustar(eleccion, valores, [12], 1);
          if (medida.puntuacion > -Infinity) {
            medidas.push(medida);
          }
        }
        return ordenar(medidas);
      };
      const ajustadas = new Set([mesa.base.join()]);
      // De unas ya tanteadas, afina las mejores. Dice si alguna gana.
      const rematar = async (medidas) => {
        const finalistas = [];
        for (const { eleccion, valores } of medidas
          .filter(({ eleccion }) => !ajustadas.has(eleccion.join()))
          .slice(0, FINALISTAS)) {
          ajustadas.add(eleccion.join());
          finalistas.push(await ajustar(eleccion, valores, [16, 6, 2], 8));
        }
        let gana = false;
        for (const { eleccion, valores, puntuacion } of ordenar(
          finalistas,
        ).slice(0, AFINADAS)) {
          const margen = Math.max(
            CERCA * Math.abs(mejor.puntuacion),
            PUNTOS_CERCA,
          );
          if (puntuacion >= mejor.puntuacion - margen) {
            gana = (await afinar(eleccion, valores)) || gana;
          }
        }
        return gana;
      };

      if (mesa.combinaciones <= COMBINACIONES) {
        const todas = mesa.ranuras.reduce(
          (elecciones, { opciones }) =>
            elecciones.flatMap((eleccion) =>
              [...opciones.keys()].map((n) => [...eleccion, n]),
            ),
          [[]],
        );
        // Con otros stats pueden prometer otras: se repite hasta que no gane.
        for (let vuelta = 0; vuelta < 3; vuelta++) {
          const faltan = todas.filter(
            (eleccion) => !ajustadas.has(eleccion.join()),
          );
          if (!(await rematar(await tantear(faltan)))) {
            break;
          }
        }
      } else {
        const mayor = Math.max(
          ...mesa.ranuras.map(({ opciones }) => opciones.length),
        );
        // Las piezas de un set suelen apuntarse seguidas: también juntas.
        const juntas = Array.from({ length: mayor - 1 }, (_, n) =>
          mesa.ranuras.map(({ opciones }) => Math.min(n + 1, opciones.length - 1)),
        );
        for (let vuelta = 0; vuelta < 6; vuelta++) {
          const { eleccion: actual } = mejor;
          const sueltas = await tantear([
            ...mesa.ranuras.flatMap(({ opciones }, r) =>
              [...opciones.keys()]
                .filter((n) => n !== actual[r])
                .map((n) => actual.with(r, n)),
            ),
            ...(vuelta ? [] : juntas),
          ]);
          const cambiadas = (eleccion) =>
            eleccion.flatMap((n, r) => (n === actual[r] ? [] : [r]));
          const unas = sueltas.filter(
            ({ eleccion }) => cambiadas(eleccion).length === 1,
          );
          // Lo mejor de cada hueco a la vez, y parejas de las que más dan.
          const golosa = [...actual];
          for (const { eleccion, puntuacion } of [...unas].reverse()) {
            const [r] = cambiadas(eleccion);
            if (puntuacion > mejor.puntuacion) {
              golosa[r] = eleccion[r];
            }
          }
          const parejas = [];
          for (const [n, una] of unas.entries()) {
            for (const otra of unas.slice(0, n)) {
              const [r] = cambiadas(una.eleccion);
              if (r !== cambiadas(otra.eleccion)[0]) {
                parejas.push(otra.eleccion.with(r, una.eleccion[r]));
              }
            }
          }
          const dobles = await tantear([
            golosa,
            ...parejas.slice(0, COMBINACIONES),
          ]);
          if (!(await rematar(ordenar([...sueltas, ...dobles])))) {
            break;
          }
        }
      }

      // Lo que no aporta nada se queda como estaba.
      for (const r of mesa.ranuras.keys()) {
        if (mejor.eleccion[r]) {
          const eleccion = mejor.eleccion.with(r, 0);
          const medida = await medidorDe(eleccion).medir(mejor.valores);
          if (medida.puntuacion >= mejor.puntuacion) {
            mejor = { ...mejor, eleccion, puntuacion: medida.puntuacion };
          }
        }
      }
      return mejor;
    }

    // Con los stats ya puestos: qué mínimos no se cumplen y si se falla más.
    function resumir({ minimos }, golpesAntes) {
      const valorDe = (clave) =>
        clave === "dps"
          ? Number(document.getElementById("AveSecondATK").textContent) || 0
          : leerValorAuto(clave);
      const faltan = minimos.filter(({ clave, valor }) =>
        VALORES_AUTO[clave].menos
          ? valorDe(clave) > valor
          : valorDe(clave) < valor,
      );
      const partes = [];
      if (faltan.length) {
        partes.push(
          `Not reachable with these points: ${faltan
            .map(
              ({ clave, valor }) =>
                `${VALORES_AUTO[clave].texto} ${valorDe(clave)} of ${valor}`,
            )
            .join(", ")}. This is the closest.`,
        );
      } else if (minimos.length) {
        partes.push("All minimums reached.");
      }
      const golpes = acierto();
      if (golpes < golpesAntes && !minimos.some(({ clave }) => clave === "hit")) {
        partes.push(
          `Hit Ratio went from ${golpesAntes}% to ${golpes}%: set a HIT minimum to keep it.`,
        );
      }
      return partes.join(" ");
    }
    const acierto = () =>
      parseFloat(document.getElementById("BattleHIT").textContent) || 0;

    // Las piezas que se quitan pasan a la lista: así se puede volver a ellas.
    function guardarQuitadas(mesa, eleccion) {
      const nuevas = [];
      mesa.ranuras.forEach(({ actuales }, r) => {
        if (!eleccion[r]) {
          return;
        }
        for (const actual of actuales) {
          const cuantas = (piezas) =>
            piezas.filter(
              (pieza) =>
                pieza.tipo === actual.tipo && mismaPieza(pieza, actual),
            ).length;
          const tenidas = cuantas([...panel.equipo.leer(), ...nuevas]);
          if (actual.texto && tenidas < cuantas(actuales)) {
            nuevas.push(actual);
          }
        }
      });
      if (nuevas.length) {
        panel.equipo.cambiar([...panel.equipo.leer(), ...nuevas]);
      }
    }
    function contarCambios(mesa, eleccion) {
      const partes = [];
      if (eleccion.some(Boolean)) {
        const cambios = mesa.ranuras.flatMap(({ actuales, opciones }, r) => {
          const quedan = [...actuales];
          return opciones[eleccion[r]].filter((pieza) => {
            const n = quedan.findIndex((actual) => mismaPieza(actual, pieza));
            if (n >= 0) {
              quedan.splice(n, 1);
            }
            return n < 0;
          });
        });
        partes.push(
          `Equipped ${cambios
            .map(({ tipo, texto }) => `${tipo}: ${texto || "none"}`)
            .join("; ")}.`,
        );
      } else if (mesa.ranuras.length) {
        partes.push("Your current equipment is the best option.");
      }
      if (mesa.fuera) {
        partes.push(
          `${mesa.fuera} listed item(s) skipped: not available for this character.`,
        );
      }
      return partes;
    }

    let anterior = null;
    const terminar = (stats) => {
      ponerStats(stats);
      window.StCalc(1);
      window.calc();
      panel.copiarStats();
      panel.equipo.refrescar();
    };
    async function ajustar() {
      const inicial = leerStats();
      const peticion = panel.leer();
      const golpesAntes = acierto();
      let mesa = null;
      let reparto = null;
      form.inert = true;
      panel.estado.textContent = "";
      const avisar = (texto) => {
        boton.textContent = texto;
      };
      avisar("Calculating...");
      try {
        // Con 1, StCalc respeta el nivel aunque el autoajuste esté marcado.
        window.StCalc(1);
        // Un personaje adoptado no pasa de 80 en ningún stat.
        const tope = Math.min(
          form.A_STR.options.length,
          form.A_adopted.checked ? 80 : Infinity,
        );
        const puntos = window.wStPoint;
        mesa = crearMesa(panel.equipo.leer());
        const buscar = (stats, pedido) =>
          optimizar(
            crearEspacio(stats, puntos, tope),
            pedido,
            mesa,
            stats,
            avisar,
          );
        reparto = await buscar(inicial, peticion);
        // Con el objetivo al máximo, lo que sobra va al DPS sin tocarlo.
        if (peticion.objetivo !== "dps" && reparto.sobran > PUNTOS_SUELTOS) {
          reparto = await buscar(reparto.valores, {
            objetivo: "dps",
            minimos: [
              ...peticion.minimos,
              { clave: peticion.objetivo, valor: reparto.valor },
            ],
          });
        }
      } catch (error) {
        reparto = null;
        if (error instanceof FaltanPuntos) {
          panel.estado.textContent = `${error.message}.`;
        } else {
          console.error("[XatiyaRO] Could not adjust the stats.", error);
        }
      } finally {
        if (mesa?.ranuras.length) {
          mesa.poner(reparto?.eleccion ?? mesa.base);
        }
        if (reparto) {
          guardarQuitadas(mesa, reparto.eleccion);
        }
        terminar(reparto?.valores ?? inicial);
        if (reparto) {
          panel.estado.textContent = [
            ...contarCambios(mesa, reparto.eleccion),
            resumir(peticion, golpesAntes),
          ]
            .filter(Boolean)
            .join(" ");
          anterior = { stats: inicial, mesa };
          panel.deshacer.hidden = false;
        }
        avisar(TEXTO);
        form.inert = false;
      }
    }
    panel.deshacer.addEventListener("click", () => {
      panel.probador.poner(anterior.mesa.puesto, anterior.mesa.skill);
      terminar(anterior.stats);
      panel.estado.textContent = "";
      panel.deshacer.hidden = true;
    });
    boton.addEventListener("click", ajustar);
  }

  // 120. Skills con las que pegan los monstruos. [id de la skill en el sim, nivel],
  // [0, % del golpe básico, 1 si es mágica, nombre] o [-1, daño, 0, nombre]: las
  // que el sim no calcula, con lo medido en replays.
  const SKILLS_DE_MONSTRUO = [
    [0,420,0,"Grand Cross"], [0,250,0,"Intimidate"], [456,5], [40,1], [459,2], [452,1], [454,3],
    [83,10], [455,1], [460,3], [451,1], [6,5], [73,5], [472,4], [457,3], [65,9], [464,3], [488,2],
    [451,2], [158,3], [455,2], [460,2], [452,2], [457,1], [487,1], [470,2], [463,3], [133,5],
    [459,3], [481,1], [471,9], [464,5], [457,2], [0,100,0,"Spirit Destruction"], [471,5], [458,5],
    [459,1], [56,5], [126,3], [0,100,1,"Demon Shock Attack"], [461,2], [475,2], [7,5], [65,20],
    [475,5], [0,100,0,"Break armor"], [453,2], [248,1], [248,5], [7,20], [477,5], [51,7], [466,5],
    [51,3], [488,3], [460,5], [56,3], [483,3], [0,100,0,"Break helm"], [259,5], [57,15], [452,5],
    [452,3], [158,5], [0,100,0,"Break shield"], [444,5], [264,10], [6,10], [455,5], [488,5],
    [463,5], [470,1], [451,5], [451,3], [446,10], [73,20], [0,400,0,"Intimidate"],
    [0,200,0,"Soul Destroyer"], [454,1], [44,1], [461,5], [461,3], [19,1], [124,7], [453,1],
    [480,1], [320,3], [17,10], [453,3], [466,3], [469,5], [483,5], [456,1], [54,3], [484,3], [83,5],
    [465,3], [0,130,0,"Intimidate"], [454,2], [55,5], [71,10], [70,10], [55,10], [488,4], [460,1],
    [7,9], [455,3], [70,5], [453,5], [132,2], [132,1], [132,3], [465,5], [475,3], [457,5], [466,2],
    [461,4], [475,1], [131,10], [454,5], [55,9], [465,1], [125,5], [469,3], [446,5], [125,11],
    [320,5], [0,100,0,"Break weapon"], [71,5], [125,3], [320,4], [472,3], [483,1], [65,5], [320,10],
    [471,7], [158,1], [127,20], [464,1], [471,10], [483,2], [124,5], [126,28], [472,5], [133,3],
    [0,1500,0,"Grand cross of Darkness"], [122,11], [461,1], [470,10], [475,10], [458,3], [470,3],
    [158,2], [484,2], [469,2], [463,4], [6,9], [17,9], [456,3], [466,4], [56,7], [47,9], [47,5],
    [47,3], [259,2], [456,10], [41,10], [40,10], [272,5], [56,10], [54,10], [52,20], [124,20],
    [51,10], [130,10], [132,5], [451,10], [453,10], [455,10], [454,10], [483,10], [484,5], [470,4],
    [470,6], [453,6], [57,9], [454,6], [56,8], [493,5], [46,5], [456,2], [473,3], [488,1],
    [0,420,0,"Grand cross of Darkness"], [126,4], [472,9], [453,4], [47,10], [54,6], [46,7], [73,6],
    [57,7], [161,3], [47,7], [448,5], [161,10], [6,3], [54,5], [451,4], [484,8], [57,5], [6,7],
    [161,5], [465,4], [458,10], [6,4], [51,2], [22,1], [52,10], [448,3], [73,8], [41,5], [470,5],
    [125,1], [493,10], [124,10], [259,1], [264,2], [477,3], [83,1], [83,3], [40,5], [41,3], [482,1],
    [478,2], [497,1], [446,4], [0,1500,0,"Grand Cross"], [497,3], [473,10], [482,2], [457,10],
    [0,30,1,"Evil Land"], [446,2], [478,3], [495,1], [320,2], [463,2],
    [0,900,0,"Grand cross of Darkness"], [444,1], [482,9], [444,10], [272,3], [54,7], [131,5],
    [446,3], [73,3], [57,4], [161,2], [127,10], [448,2], [320,9], [452,4], [444,2], [493,3],
    [471,3], [7,10], [125,10], [497,10], [454,4], [478,5], [482,10],
    [0,2811,1,"Dragon Breath - Water"], [-1,28095,0,"Chain Lightning"],
    [-1,11304,0,"Darkness Jupitel"], [-1,41665,0,"Crimson Rock"], [-1,3308,0,"Earth Grave"],
    [-1,20641,0,"Earth Spike"], [0,437,0,"Ghost Attribute Attack"], [0,2132,0,"Cross Impact"],
    [0,401,0,"Fallen Empire"], [0,65,1,"Flame Launcher"], [0,73,0,"Petrify Attack"],
    [0,202,0,"Water Attribute Attack"], [0,73,0,"Critical Wound"], [-1,11282,0,"Drain Life"],
    [-1,23324,0,"Sucking Blood"], [-1,49488,0,"Fire Walk"], [-1,15040,0,"Vampire Gift"],
    [0,203,0,"Joint Beat"], [0,380,0,"Head Crush"], [0,88,0,"Stun Attack"],
    [0,872,0,"Bowling Bash"], [0,125,0,"Magnum Break"], [0,436,0,"Bash"], [0,83,0,"Critical Wound"],
    [0,235,0,"Charge Attack"], [0,1270,0,"Sonic Wave"], [0,352,0,"Sharp Shooting"],
    [0,79,0,"Arrow Shower"], [0,944,0,"Cold Slower"], [0,56,0,"Stun Attack"],
    [0,57,0,"Petrify Attack"], [-1,2534,0,"Diamond Dust"], [-1,28698,0,"Comet"],
    [-1,8208,0,"Fire Pillar"], [-1,3975,0,"Fire Bolt"], [-1,444,0,"Sanctuary"],
    [-1,2540,0,"Frost Misty"], [-1,5215,0,"Jack Frost"], [-1,6562,0,"Chain Lightning"],
    [0,458,0,"Bowling Bash"], [0,3000,0,"Spiral Pierce"], [0,1757,0,"Grand Cross"],
    [0,2011,1,"Drain Life"], [0,2013,0,"Sucking Blood"], [0,132,0,"Cannon Spear"],
    [0,198,0,"Ride in Lightning"], [0,177,0,"Pile Bunker"], [0,103,0,"Vampire Gift"],
    [0,43,0,"Dark Illusion"], [0,827,0,"Cross Impact"], [0,411,0,"Bash"], [0,422,1,"Earth Grave"],
    [0,259,0,"Bash"], [0,240,1,"Earth Grave"], [0,923,0,"Spiral Pierce"], [0,620,0,"Sonic Blow"],
    [0,84,0,"Water Attribute Attack"], [0,134,1,"Extreme Vacuum"], [0,885,0,"Cross Impact"],
    [0,459,0,"Sonic Blow"], [0,113,1,"Extreme Vacuum"], [0,138,1,"Killing Cloud"],
    [0,1033,0,"Cross Impact"], [0,98,0,"Multi-stage Attack"], [0,377,1,"Chain Lightning"],
    [0,197,1,"Jupitel Thunder"], [0,1212,1,"Chain Lightning"], [0,100,0,"Multi-stage Attack"],
    [0,652,0,"Wind Attribute Attack"], [0,168,1,"Jupitel Thunder"], [-1,336,0,"Freezing Spear"],
    [-1,928,0,"Water Ball"], [-1,3433,0,"Drain Life"], [-1,48448,0,"Hell Judgement"],
    [0,196,1,"Killing Cloud"], [0,283,0,"Cold Slower"], [0,194,1,"Extreme Vacuum"],
    [0,900,0,"Pulse Strike"], [0,9,1,"Extreme Vacuum"], [0,29,1,"Killing Cloud"],
    [0,133,0,"Cold Slower"], [0,3000,0,"Pulse Strike"], [0,42,1,"Drain Life"],
    [0,513,1,"Hell Judgement"], [0,553,1,"Frost Diver"], [0,916,0,"Charge Attack"],
    [0,147,1,"Chain Lightning"], [0,108,1,"Jupitel Thunder"], [0,662,1,"Thunder Storm"],
    [-1,2167,0,"Metallic Sound"], [-1,11325,0,"Great Echo"], [-1,90652,0,"Napalm Vulcan"],
    [0,3000,1,"Chain Lightning"], [0,87,0,"Head Crush"], [0,182,1,"Frost Diver"],
    [0,27,0,"Critical Wound"], [0,170,0,"Pulse Strike"], [0,380,0,"Ghost Attribute Attack"],
    [0,300,0,"Bash"], [0,86,0,"Dark Illusion"], [0,1565,0,"Cross Impact"],
    [-1,792,0,"Freezing Spear"], [-1,12068,0,"Killing Cloud"], [-1,5615,0,"Extreme Vacuum"],
    [-1,59436,0,"Brandish Spear"], [478,4], [-1,633,0,"Killing Cloud"], [-1,49594,0,"Pulse Strike"],
    [0,58,0,"Break armor"], [0,55,0,"Cold Slower"], [0,94,0,"Critical Wound"], [478,1], [463,1],
    [51,5], [127,5], [126,5],
  ];

  // 116 y 120. Por monstruo del sim: [id, ms entre golpes, tramo, tramo...]. Cada
  // tramo vale desde su % de HP hasta el del siguiente: [%, skill, usos, usos con
  // Power Up, ...], en usos cada 1000 s; la skill 0 es el golpe básico y las demás,
  // su posición en SKILLS_DE_MONSTRUO contando desde 1. Los usos salen de simular
  // mob_use_skill con mob_skill_db pre-re de Hercules.
  const RITMO_DE_MONSTRUO = new Map(
    [
      [0,1072,[100,0,606,0,1,199,0,2,81,0,3,30,0],[50,1,175,0]],
      [1,2864,[100,0,339,0,4,17,0,5,16,0]], [2,100,[100,0,10000,0]], [3,100,[100,0,10000,0]],
      [4,100,[100,0,10000,0]], [5,960,[100,0,1025,0,6,105,0]], [6,1000,[100,0,863,0,7,38,0,8,39,0]],
      [7,1576,[100,0,609,0,9,79,0,10,30,0]], [8,900,[100,0,1048,0,11,109,0,12,42,0]],
      [9,1840,[100,0,497,0,13,44,0,14,41,0]], [10,1156,[100,0,815,0,15,35,0,16,37,0]],
      [11,1020,[100,0,937,0,17,40,0,18,40,0]], [12,1100,[100,0,887,0,19,38,0]],
      [13,2304,[100,0,429,0,20,61,0]], [14,1001,[100,0,999,0]],
      [15,1792,[100,0,511,0,10,24,0,21,23,0]], [16,1468,[100,0,644,0,9,83,0,22,35,0]],
      [17,720,[100]], [18,1288,[100,0,759,0,23,34,0]], [19,2048,[100,0,483,0,11,69,0]],
      [20,1384,[100,0,698,0,24,88,0,25,32,0]], [21,1160,[100,0,836,0,26,36,0]],
      [22,2276,[100,0,403,0,17,66,0,27,21,0,28,19,0,29,19,0,30,21,0]],
      [23,850,[100,0,1040,0,31,46,0,32,47,0,33,46,0,34,43,0]],
      [24,770,[100,0,1080,0,8,53,0,24,108,0]], [25,1356,[100,0,585,0,18,27,0,27,30,0,35,30,0]],
      [26,1960,[100,0,497,0]], [27,1672,[100,0,588,0,6,86,0,36,27,0]],
      [28,1056,[100,0,716,0,37,88,0,38,41,0,39,30,0,40,37,0]],
      [29,1056,[100,0,863,0,41,37,0,42,24,0]], [30,1344,[100,0,683,0,43,32,0],[30,0,948,0,43,42,0]],
      [31,1276,[100,0,622,0,44,98,0,45,22,0],[80,0,539,0,44,92,0,45,20,0],[30,0,0,407,44,0,81,45,0,
        18]], [32,1632,[100,0,588,0,41,24,0]], [33,1054,[100,0,925,0,23,39,0]],
      [34,1816,[100,0,540,0,32,81,0,36,25,0]], [35,768,[100,0,1194,0,24,114,0,46,45,0]],
      [36,1260,[100,0,707,0,43,32,0,47,36,0,48,7,0]], [37,1456,[100,0,684,0]],
      [38,1344,[100,0,435,0,49,108,0,50,184,0,51,111,0],[30,0,0,429,49,0,106,50,0,186,51,0,104]],
      [39,1552,[100,0,182,0,52,182,0,53,8,0]], [40,1372,[100,0,647,0,47,29,0,54,32,0]],
      [41,1072,[100,0,834,0,3,37,0],[30,0,606,0,3,29,0]], [42,1772,[100,0,541,0,29,26,0,55,26,0]],
      [43,1792,[100,0,513,0,56,24,0]], [44,1288,[100,0,776,0]],
      [45,768,[100,0,928,0,44,108,0,45,24,0,50,123,0]], [46,1345,[100,0,644,0,57,92,0]],
      [47,1345,[100,0,621,0,38,89,0]], [48,816,[100,0,995,0,8,51,0,15,45,0,58,40,0,59,42,0]],
      [49,1960,[100,0,503,0,23,23,0]], [50,1864,[100,0,528,0,23,24,0]],
      [51,2420,[100,0,404,0,25,22,0,37,59,0]], [52,2852,[100,0,343,0,25,19,0,37,58,0]],
      [53,1728,[100,0,557,0,9,79,0,10,27,0]],
      [54,1678,[100,0,326,0,45,14,0,46,3,0,60,49,0,61,81,0,62,59,0],[30,0,311,106,45,12,3,46,3,1,
        60,41,14,61,67,23,62,47,16]], [55,1050,[100,0,928,0,63,40,0]],
      [56,1248,[100,0,761,0,62,94,0,64,108,0,65,103,0],[80,0,718,0,62,92,0,64,108,0,65,97,0,66,33,
        0],[30,0,535,182,62,69,23,64,81,26,65,73,25,66,24,8]],
      [57,1072,[100,0,678,0,67,178,0,68,87,0,69,93,0,70,36,0,71,102,0],[30,0,502,170,67,133,45,68,
        66,21,69,70,23,70,28,9,71,74,24]], [58,1612,[100,0,594,0,72,28,0,73,28,0]],
      [59,864,[100,0,1137,0,11,115,0]], [60,1872,[100,0,473,0,74,21,0]],
      [61,1344,[100,0,391,0,25,69,0,45,15,0,46,91,0,65,63,0,75,91,0,76,97,0,77,14,0,78,93,0],[30,0,
        0,497,25,0,82,45,0,19,46,0,102,65,0,73,75,0,91,76,3,107,77,0,15,78,0,105]],
      [62,1020,[100,0,953,0,32,43,0,79,104,0,80,43,0],[30,0,935,0,32,47,0,79,103,0,80,48,0]],
      [63,1200,[100,0,833,0]], [64,1288,[100,0,720,0,68,93,0,81,35,0]],
      [65,1200,[100,0,734,0,4,91,0,80,92,0]], [66,1000,[100,0,891,0,82,38,0]],
      [67,1848,[100,0,533,0,6,78,0,83,24,0]], [68,100,[100,0,10000,0]],
      [69,1152,[100,0,639,0,32,34,0,84,69,0,85,86,0]], [70,2012,[100,0,488,0,74,22,0,86,23,0]],
      [71,1248,[100,0,783,0,19,35,0]], [72,992,[100,0,991,0,11,111,0]],
      [73,1152,[100,0,863,0,12,36,0]], [74,2016,[100,0,486,0]],
      [75,1430,[100,0,652,0,19,29,0,87,30,0]], [76,100,[100,0,10000,0]],
      [77,1264,[100,0,744,0,47,34,0,88,32,0],[30,0,698,0,47,35,0,88,30,0]],
      [78,100,[100,0,10000,0]], [79,772,[100,0,1123,0,28,48,0,65,45,0,89,49,0]],
      [80,1672,[100,0,558,0,56,27,0,90,27,0,91,27,0]], [81,1276,[100,0,739,0,16,33,0,42,22,0]],
      [82,1604,[100,0,613,0,6,80,0,92,27,0]], [83,2536,[100,0,394,0]],
      [84,1528,[100,0,613,0,25,29,0,63,27,0,72,31,0]], [85,2456,[100,0,400,0,10,19,0]],
      [86,1776,[100,0,556,0,11,79,0]], [87,1248,[100,0,602,0,93,84,0,94,34,0]],
      [88,1036,[100,0,959,0,36,41,0],[30,0,699,0,36,31,0]],
      [89,840,[100,0,1154,0,95,48,0],[30,0,1042,0,95,42,0]],
      [90,1000,[100,0,941,0,9,107,0,10,45,0]], [91,1460,[100,0,606,0,89,30,0,96,32,0]],
      [92,1136,[100,0,862,0,79,95,0,97,40,0]], [93,1136,[100,0,834,0,32,39,0,71,37,0,98,35,0]],
      [94,1120,[100,0,785,0,99,35,0,100,39,0]], [95,1492,[100,0,620,0,82,28,0,101,31,0]],
      [96,704,[100,0,1275,0,25,54,0,79,122,0,102,58,0]], [97,1960,[100,0,472,0,63,22,0,81,23,0]],
      [98,1296,[100,0,750,0,72,33,0]], [99,100,[100,0,10000,0]],
      [100,1092,[100,0,798,0,27,39,0,63,38,0,82,37,0]],
      [101,816,[100,0,801,0,65,244,0,70,106,0,103,125,0],[80,0,700,0,65,221,0,70,98,0,103,118,0],
        [30,0,0,693,65,0,215,70,0,97,103,0,120]], [102,528,[100,0,1813,0,25,66,0]],
      [103,1864,[100,0,531,0,6,74,0]], [104,1220,[100,0,761,0,36,33,0,104,34,0]],
      [105,1380,[100,0,939,0,82,40,0]], [106,1608,[100,0,594,0,82,27,0]],
      [107,1100,[100,0,770,0,28,35,0,89,35,0]], [108,1320,[100,0,742,0,47,31,0]],
      [109,1320,[100,0,742,0,47,31,0]], [110,1120,[100,0,871,0,99,37,0]],
      [111,1624,[100,0,605,0,23,28,0]], [112,3074,[100,0,322,0,19,15,0]],
      [113,1172,[100,0,804,0,21,34,0,105,37,0]], [114,1008,[100,0,872,0,79,104,0,106,41,0]],
      [115,1120,[100,0,850,0,20,36,0]], [116,1028,[100,0,948,0,7,40,0]],
      [117,1528,[100,0,642,0,107,29,0]], [118,1528,[100,0,642,0,107,29,0]],
      [119,1008,[100,0,918,0,4,42,0,47,39,0]], [120,1028,[100,0,1345,0,20,52,0]],
      [121,1148,[100,0,880,0,7,37,0]], [122,1576,[100,0,591,0,10,27,0,107,27,0,108,29,0]],
      [123,1306,[100,0,734,0,15,33,0,32,36,0,86,94,0]],
      [124,1920,[100,0,481,0,109,25,0,110,18,0,111,18,0,112,19,0]],
      [125,1260,[100,0,768,0,101,34,0]], [126,1048,[100,0,898,0,63,37,0,72,41,0]],
      [127,1960,[100,0,503,0,63,23,0]], [128,1624,[100,0,608,0,6,86,0]],
      [129,672,[100,0,1411,0,29,54,0,98,55,0]], [130,1672,[100,0,591,0,93,83,0]],
      [131,1672,[100,0,569,0,6,84,0,83,25,0]], [132,860,[100,0,1128,0,23,46,0]],
      [133,1132,[100,0,812,0,11,96,0,87,40,0]], [134,1078,[100,0,913,0,79,101,0]],
      [135,2276,[100,0,404,0,8,22,0,26,19,0]], [136,1308,[100,0,761,0,113,32,0]],
      [137,1468,[100,0,658,0,56,33,0]], [138,1292,[100,0,710,0,58,35,0,82,34,0,99,32,0]],
      [139,1180,[100,0,796,0,17,36,0,27,35,0,89,33,0]], [140,2304,[100,0,428,0,89,20,0]],
      [141,1364,[100,0,731,0]], [142,2112,[100,0,433,0,8,22,0,114,16,0]], [143,100,[100,0,10000,0]],
      [144,1500,[100,0,625,0,46,30,0,76,32,0,115,30,0]],
      [145,672,[100,0,1438,0,114,30,0],[30,0,1137,0,114,28,0]], [146,2228,[100,0,445,0,37,62,0]],
      [147,1848,[100,0,533,0,25,24,0]], [148,2420,[100,0,408,0,25,20,0]],
      [149,988,[100,0,995,0,85,111,0]], [150,1564,[100,0,615,0,10,28,0,85,78,0]],
      [151,1688,[100,0,571,0,79,81,0,116,28,0]], [152,1264,[100,0,742,0,117,35,0]],
      [153,1076,[100,0,882,0,79,100,0,116,42,0]],
      [154,528,[100,0,1515,0,63,57,0,101,63,0],[30,0,1370,0,63,56,0,101,60,0]],
      [155,1500,[100,0,639,0,7,29,0,118,20,0]],
      [156,468,[100,0,539,0,64,35,0,119,131,0,120,81,0],[80,0,481,0,64,35,0,119,119,0,120,75,0],
        [30,0,0,490,64,0,34,119,0,117,120,0,77]],
      [157,1872,[100,0,415,0,11,65,0,57,22,0,87,19,0,121,45,0]],
      [158,1576,[100,0,610,0,6,80,0,22,28,0]], [159,1120,[100,0,874,0,6,101,0,68,36,0]],
      [160,1872,[100,0,526,0,11,74,0,122,25,0]], [161,1576,[100,0,623,0,23,28,0]],
      [162,1350,[100,0,709,0,83,31,0,113,32,0]], [163,936,[100,0,1018,0]],
      [164,1180,[100,0,799,0,15,37,0,22,35,0]], [165,1780,[100,0,553,0,89,25,0]],
      [166,1968,[100,0,482,0,11,74,0,87,24,0]], [167,2112,[100,0,466,0,74,20,0]],
      [168,1452,[100,0,639,0,63,31,0,82,31,0]], [169,2276,[100,0,426,0,37,64,0,72,23,0]],
      [170,2612,[100,0,372,0,37,62,0,105,20,0]], [171,1768,[100,0,542,0,5,23,0,10,28,0]],
      [172,2612,[100,0,369,0,10,17,0,13,19,0]], [173,1024,[100,0,742,0,42,22,0,123,39,0]],
      [174,920,[100,0,1001,0,17,46,0,27,41,0,86,45,0,124,40,0]],
      [175,868,[100,0,109,0,59,35,0,125,77,0,126,107,0]],
      [176,1000,[100,0,694,0,8,118,0,62,98,0,81,91,0,127,38,0,128,23,0]],
      [177,1004,[100,0,921,0,17,115,0,79,105,0,90,43,0,97,42,0]], [178,2016,[100,0,474,0,74,68,0]],
      [179,1744,[100,0,553,0,24,82,0,105,24,0]], [180,768,[100,0,1280,0,7,115,0]],
      [181,672,[100,0,1409,0,49,53,0],[30,0,985,0,49,40,0]],
      [182,1008,[100,0,902,0,25,40,0,41,39,0]], [183,1500,[100,0,658,0,85,82,0]],
      [184,1076,[100,0,915,0,79,102,0]], [185,1100,[100,0,853,0,83,98,0,98,36,0,129,43,0]],
      [186,1080,[100,0,756,0,47,34,0,130,36,0]], [187,1260,[100,0,772,0,32,33,0,91,34,0]],
      [188,1120,[100,0,875,0,83,34,0,85,97,0]], [189,1600,[100,0,618,0,85,78,0]],
      [190,1816,[100,0,525,0,56,24,0,71,25,0]], [191,1288,[100,0,760,0,23,33,0]],
      [192,1680,[100,0,553,0,74,29,0,131,29,0]],
      [193,980,[100,0,894,0,24,108,0,27,44,0,132,40,0],[30,0,888,0,24,108,0,27,43,0,30,38,0,132,40,
        0]], [194,1020,[100,0,932,0,89,68,0,133,39,0]], [195,1024,[100,0,834,0,89,36,0,106,39,0]],
      [196,1152,[100,0,848,0,47,36,0]], [197,840,[100,0,699,0,17,32,0,38,122,0]],
      [198,1008,[100,0,989,0],[30,0,715,0]], [199,1288,[100,0,776,0]], [200,988,[100,0,1012,0]],
      [201,988,[100,0,1012,0]], [202,701,[100,0,1427,0]], [203,1236,[100,0,791,0,74,35,0]],
      [204,1072,[100,0,887,0,53,42,0,113,38,0]], [205,1156,[100,0,1006,0,24,109,0,134,47,0]],
      [206,480,[100,0,1863,0,25,137,0,46,139,0],[80,0,1276,0,25,112,0,46,117,0,60,98,0],[30,0,0,
        1213,25,0,104,46,0,108,60,0,97]],
      [207,1290,[100,0,677,0,53,85,0,86,418,0],[80,0,654,0,53,84,0,75,49,0,86,410,0]],
      [208,862,[100,0,1110,0,86,46,0,97,47,0,99,44,0]], [209,1076,[100,0,877,0,53,38,0,120,36,0]],
      [210,2520,[100,0,386,0,63,20,0]], [211,1300,[100,0,710,0,6,89,0,26,35,0]],
      [212,620,[100,0,1413,0,45,32,0,46,16,0,73,129,0,135,128,0]],
      [213,1276,[100,0,764,0,17,37,0,24,95,0,86,37,0]], [214,1372,[100,0,719,0,85,88,0]],
      [215,1816,[100,0,518,0,17,26,0,27,28,0,34,27,0,36,24,0]],
      [216,1216,[100,0,729,0,27,36,0,34,32,0,89,33,0,136,32,0]], [217,776,[100,0,1245,0,63,52,0]],
      [218,1504,[100,0,615,0,27,31,0,30,28,0,90,27,0]],
      [219,972,[100,0,924,0,7,38,0,53,40,0,72,42,0,86,42,0]],
      [220,1100,[100,0,858,0,63,40,0,83,34,0],[30,0,687,0,63,36,0,83,31,0]],
      [221,1500,[100,0,650,0,47,31,0,137,27,0]], [222,1754,[100,0,561,0,12,29,0,37,82,0]],
      [223,1560,[100,0,600,0,37,76,0,82,32,0]], [224,976,[100,0,954,0,12,40,0,25,41,0,72,43,0]],
      [225,608,[100,0,423,0,45,16,0,73,58,0,119,133,0,128,16,0]],
      [226,1632,[100,0,575,0,11,84,0,41,30,0]], [227,576,[100,0,1625,0,102,65,0,113,58,0]],
      [228,768,[100,0,370,0,45,16,0,46,62,0,70,68,0,76,81,0,125,84,0,138,90,0],[80,0,337,0,45,15,0,
        46,59,0,66,31,0,70,67,0,76,84,0,125,84,0,138,83,0],[30,0,0,329,45,0,14,46,0,56,66,8,24,70,
        0,64,76,6,77,125,0,83,138,0,84]], [229,868,[100,0,1037,0,27,45,0,33,44,0]],
      [230,916,[100,0,1020,0,74,43,0,108,45,0]], [231,1500,[100,0,643,0,79,83,0,124,35,0]],
      [232,676,[100,0,1366,0,72,58,0,79,122,0,86,58,0]], [233,1008,[100,0,880,0,79,103,0,106,38,0]],
      [234,1452,[100,0,676,0,89,28,0]], [235,1247,[100,0,760,0,23,36,0,72,34,0]],
      [236,1288,[100,0,760,0,23,32,0]], [237,1768,[100,0,559,0,6,81,0],[30,0,467,0,6,67,0]],
      [238,988,[100,0,995,0,85,110,0]], [239,1260,[100,0,739,0,6,94,0,41,33,0]],
      [240,1264,[100,0,791,0]], [241,800,[100,0,1211,0,19,48,0]], [242,1672,[100,0,590,0,6,85,0]],
      [243,1672,[100,0,598,0]], [244,1276,[100,0,768,0,24,96,0,139,35,0]],
      [245,868,[100,0,1052,0,30,108,0,80,325,0,140,115,0],[30,0,0,1045,30,0,108,80,8,324,140,0,
        114]], [246,864,[100,0,1027,0,10,43,0,27,47,0,124,43,0]],
      [247,920,[100,0,937,0,53,42,0,71,41,0,136,44,0]], [248,2544,[100,0,388,0,74,20,0]],
      [249,1744,[100,0,525,0,22,25,0,82,27,0,99,26,0]], [250,1420,[100,0,691,0,7,29,0]],
      [251,1624,[100,0,605,0,63,27,0]], [252,1001,[100,0,999,0]],
      [253,828,[100,0,1095,0,13,48,0,33,44,0,64,44,0,128,20,0],[20,0,417,0,13,26,0,33,23,0,64,25,0,
        123,108,0,128,13,0]], [254,2208,[100,0,449,0,11,64,0]],
      [255,1452,[100,0,565,0,74,27,0,94,30,0,121,29,0]],
      [256,1020,[100,0,960,0],[30,0,693,235],[20,0,647,217]],
      [257,1500,[100,0,633,0,47,32,0,90,30,0,141,30,0]], [258,1540,[100,0,603,0,72,32,0,85,82,0]],
      [259,1732,[100,0,523,0,89,25,0,142,26,0]], [260,2413,[100,0,407,0,47,21,0,141,21,0]],
      [261,1432,[100,0,686,0,6,86,0,86,32,0]], [262,1564,[100,0,580,0,85,76,0,96,29,0]],
      [263,1001,[100,0,999,0]], [264,700,[100,0,1210,0,24,116,0,72,52,0,105,50,0]],
      [265,832,[100,0,1120,0,9,114,0,72,51,0,86,51,0]], [266,2468,[100,0,398,0,22,19,0]],
      [267,1672,[100,0,574,0,9,81,0,10,30,0]], [268,1080,[100,0,851,0,6,103,0,26,41,0,90,37,0]],
      [269,1480,[100,0,643,0,63,30,0]], [270,1292,[100,0,759,0,79,95,0,141,35,0]],
      [271,1672,[100,0,574,0,9,80,0,22,30,0]], [272,1872,[100,0,528,0,11,76,0]],
      [273,1528,[100,0,644,0,6,82,0,141,29,0]], [274,1888,[100,0,513,0,26,25,0,85,73,0]],
      [275,1720,[100,0,542,0,82,27,0,129,26,0]], [276,432,[100,0,1756,0,24,129,0,96,78,0]],
      [277,1480,[100,0,664,0,6,83,0,83,31,0],[30,0,623,0,6,92,0,83,27,0]],
      [278,1872,[100,0,492,0,11,70,0,100,27,0]], [279,1072,[100,0,910,0,73,38,0]],
      [280,1772,[100,0,544,0,37,78,0,72,29,0]],
      [281,1000,[100,0,821,0,28,99,0,45,25,0,46,106,0,76,114,0],[80,0,770,0,28,97,0,45,24,0,46,102,
        0,76,109,0],[30,0,446,151,28,62,21,45,16,6,46,67,23,76,76,26]],
      [282,1024,[100,0,857,0,28,40,0,76,38,0]], [283,1480,[100,0,673,0,36,29,0]],
      [284,2280,[100,0,426,0,19,20,0,25,24,0]], [285,1201,[100,0,833,0]],
      [286,1272,[100,0,723,0,19,32,0,41,36,0]], [287,1956,[100,0,499,0,32,72,0,74,21,0]],
      [288,1540,[100,0,564,0,40,25,0,54,31,0,85,76,0]], [289,1528,[100,0,626,0,23,29,0,72,30,0]],
      [290,1768,[100,0,559,0,6,82,0]], [291,1152,[100,0,781,0,15,37,0,65,36,0,118,23,0]],
      [292,1576,[100,0,603,0,32,29,0,34,29,0,107,29,0]], [293,1248,[100,0,736,0,129,32,0,134,33,0]],
      [294,1148,[100,0,831,0,45,27,0,53,103,0,143,96,0],[80,0,782,0,45,25,0,53,103,0,143,95,0],[30,
        0,625,0,45,23,0,53,89,0,143,81,0]], [295,100,[100,0,10000,0]],
      [296,1000,[100,0,881,0,18,42,0,24,104,0,144,38,0]], [297,1360,[100,0,640,0,89,30,0,145,29,0]],
      [298,972,[100,0,1022,0,86,44,0]], [299,2112,[100,0,452,0,17,22,0,27,25,0,90,22,0]],
      [300,1280,[100,0,699,0,50,33,0,109,32,0]], [301,1960,[100,0,501,0,58,21,0,63,23,0]],
      [302,2468,[100,0,392,0,41,20,0]], [303,1332,[100,0,751,0]], [304,2492,[100,0,400,0,5,18,0]],
      [305,1708,[100,0,566,0,85,83,0,90,25,0]], [306,1720,[100,0,546,0,91,26,0]],
      [307,1054,[100,0,934,0,6,104,0]], [308,2190,[100,0,451,0,89,21,0]],
      [309,864,[100,0,1133,0,17,47,0,58,46,0,86,47,0]], [310,1790,[100,0,509,0,8,24,0,22,23,0]],
      [311,1456,[100,0,687,0]], [312,1816,[100,0,533,0,17,27,0,27,27,0,30,23,0]],
      [313,824,[100,0,981,0,15,43,0,106,45,0]], [314,1152,[100,0,841,0,15,38,0,80,36,0]],
      [315,1260,[100,0,673,0,6,94,0,82,33,0,106,33,0]], [316,1516,[100,0,620,0,24,80,0,82,29,0]],
      [317,1000,[100,0,946,0,26,44,0,79,106,0]],
      [318,756,[100,0,1249,0,40,48,0],[30,0,783,0,40,34,0]], [319,2416,[100,0,407,0,72,20,0]],
      [320,1864,[100,0,530,0,6,75,0]], [321,2016,[100,0,491,0,11,69,0]],
      [322,1048,[100,0,931,0,23,37,0]], [323,964,[100,0,894,0,79,95,0,96,44,0]],
      [324,960,[100,0,724,0],[30,0,523,0]], [325,1248,[100,0,731,0,34,31,0]],
      [326,1632,[100,0,541,0],[50,0,531,0,35,25,0]], [327,1536,[100,0,599,0]],
      [328,1584,[100,0,590,0,5,28,0,27,49,0]], [329,1152,[100,0,812,0,15,35,0,25,64,0]],
      [330,768,[100,0,1202,0,72,83,0,92,45,0]], [331,1344,[100,0,657,0,27,29,0,96,32,0]],
      [332,1446,[100,0,547,0,75,93,0,76,96,0,81,138,0],[30,0,0,463,75,0,93,76,0,93,81,0,113,146,0,
        54]], [333,2016,[100,0,70,0,86,63,0,126,113,0,147,47,0]], [334,1257,[100,0,694,0,132,35,0]],
      [335,1056,[100,0,925,0]], [336,840,[100,0,1140,0]], [337,1320,[100,0,712,0,25,30,0,96,18,0]],
      [338,1120,[100,0,871,0,25,37,0]], [339,879,[100,0,1119,0]],
      [340,1072,[100,0,664,0,33,88,0,35,323,0]], [341,1700,[100,0,530,0,54,28,0,89,23,0]],
      [342,1536,[100,0,619,0,25,29,0,72,30,0,148,28,0]],
      [343,1020,[100,0,880,0,25,97,0,34,115,0,46,118,0,81,108,0,149,111,0,150,103,0]],
      [344,1152,[100,0,795,0,53,98,0]], [345,960,[100,0,1042,0],[30,0,742,0]],
      [346,672,[100,0,1302,0,134,83,0]], [347,720,[100,0,1371,0,23,86,0],[25,0,1185,0,23,80,0]],
      [348,1440,[100,0,652,0,34,27,0,151,60,0]], [349,1440,[100,0,654,0,10,56,0,17,28,0]],
      [350,960,[100,0,997,0,83,43,0,152,43,0],[40,0,22,921,83,1,43,152,1,41]],
      [351,864,[100,0,1014,0,23,44,0,153,74,0],[30,0,870,0,23,40,0,153,72,0]],
      [352,648,[100,0,1313,0,154,53,0],[30,0,1088,0,154,47,0]],
      [353,1152,[100,0,762,0,82,67,0,95,31,0]],
      [354,576,[100,0,1519,0,55,61,0,86,58,0,107,89,0,155,97,0]],
      [355,780,[100,0,1182,0,25,48,0,156,40,0]],
      [356,1104,[100,0,396,356,8,25,23,25,52,47,128,8,6],[50,0,365,329,8,24,21,25,50,45,66,17,15,
        128,7,7]], [357,576,[100,0,1531,0,25,93,0,89,57,0,157,100,0]],
      [358,576,[100,0,1390,0,56,87,0,107,54,0,158,95,0]],
      [359,576,[100,0,1383,0,159,56,0,160,91,0],[30,0,952,0,159,41,0,160,74,0]],
      [360,576,[100,0,1515,0,4,96,0,7,58,0,92,54,0]],
      [361,576,[100,0,153,0,161,48,0,162,275,0,163,82,0,164,39,0],[30,0,123,0,161,48,0,162,269,0,
        163,83,0,164,39,0]], [362,576,[100,0,1541,0,16,100,0,63,56,0,82,61,0]],
      [363,1008,[100,0,686,0,25,90,0,65,96,0,68,75,0,165,119,0],[30,0,920,0,25,102,0,65,108,0,68,
        85,0,165,134,0]], [364,384,[100,0,1119,467,25,96,40,60,108,46,68,75,31,81,93,38,109,91,38]],
      [365,384,[100,0,1421,0,25,93,0,67,80,0,69,88,0,81,92,0,88,67,0,96,149,0]],
      [366,1152,[100,0,442,0,25,42,0,81,41,0,166,40,0],[99,0,337,0,25,42,0,81,40,0,166,38,0]],
      [367,384,[100,0,561,243,25,46,18,80,111,45,81,43,19,120,41,17,167,115,48,168,122,50,169,195,
        80],[30,0,17,785,25,1,64,80,5,154,81,1,59,120,2,58,167,5,162,168,6,167,169,7,266]],
      [368,1152,[100,0,9,0,28,4,0,61,41,0,103,61,0,143,44,0,170,9,0,171,39,0,172,29,0,173,24,0,174,
        15,0,175,6,0,176,5,0]],
      [369,384,[100,0,2270,961,16,116,48,25,93,38,46,93,40,177,91,38,178,89,38]],
      [370,384,[100,0,2360,1001,25,94,38,68,95,40,81,92,38,178,94,37],[60,0,1522,642,25,80,34,60,
        113,49,68,81,35,81,78,34,178,77,32],[30,0,10,1877,25,1,108,60,1,164,68,4,574,81,1,104,178,
        0,100]],
      [371,384,[100,0,1451,0,8,150,0,25,93,0,67,79,0,81,89,0,88,69,0,150,58,0,179,89,0],[30,0,525,
        0,8,340,0,25,46,0,67,59,0,81,44,0,88,54,0,150,53,0,179,46,0]],
      [372,1152,[100,0,437,0,25,43,0,81,40,0,166,37,0],[99,0,334,0,25,44,0,81,41,0,166,41,0],[10]],
      [373,384,[100,0,584,239,25,46,19,80,111,45,81,44,19,167,117,47,168,123,52,169,186,79,180,43,
        18],[30,0,17,794,25,2,63,80,4,154,81,2,61,167,5,159,168,5,171,169,5,258,180,1,58]],
      [374,1152,[100,119,36,0,126,34,0,138,36,0,147,9,0]],
      [375,384,[100,0,1259,534,25,72,29,44,106,45,46,80,34,59,79,34,65,76,33,177,67,28],[30,0,8,
        1633,25,1,94,44,5,678,46,1,111,59,1,109,65,0,107,177,0,91]],
      [376,864,[100,0,1072,0,26,45,0,86,47,0,99,43,0]],
      [377,960,[100,0,968,0,63,44,0,72,42,0,83,40,0],[30,0,898,0,63,42,0,72,38,0,83,39,0]],
      [378,540,[100,0,1665,0,7,63,0,129,63,0]], [379,540,[100,0,1665,0,7,63,0,129,63,0]],
      [380,1536,[100,0,629,0,12,31,0,29,28,0]], [381,1872,[100,0,500,0,72,21,0,108,46,0,181,44,0]],
      [382,1080,[100,0,836,0,42,24,0,92,70,0,95,35,0,129,38,0]],
      [383,580,[100,0,1435,0,42,31,0,92,92,0,129,63,0,182,89,0]],
      [384,1020,[100,0,882,0,41,40,0,97,38,0,114,25,0]],
      [385,1020,[100,0,883,0,41,39,0,74,37,0,114,26,0]],
      [386,1020,[100,0,852,0,41,38,0,89,34,0,90,41,0,114,25,0]],
      [387,1020,[100,0,853,0,41,42,0,63,36,0,95,41,0,114,25,0]],
      [388,1020,[100,0,876,0,7,37,0,17,39,0,41,40,0,114,26,0]],
      [389,720,[100,0,1309,0,58,85,0,183,52,0]], [390,720,[100,0,1315,0,7,51,0,183,53,0]],
      [391,720,[100,0,1239,0,74,82,0,104,55,0,184,51,0]],
      [392,720,[100,0,1238,0,63,52,0,154,85,0,183,53,0]], [393,720,[100,0,1311,0,89,52,0,183,56,0]],
      [394,1368,[100,85,6667,0]], [395,912,[100,0,20,561,25,9,123,126,1,25]],
      [396,540,[100,0,1660,0,25,59,0]], [397,840,[100,0,1097,0,34,48,0,124,45,0]],
      [398,1728,[100,0,520,0,64,138,0,88,43,0,98,65,0]], [399,960,[100,0,963,0,127,69,0]],
      [400,528,[100,0,1894,0]], [401,288,[100,0,2901,0,12,91,0,72,94,0,86,87,0,141,86,0]],
      [402,816,[100,0,1102,0,12,48,0,90,48,0]], [403,720,[100,0,1389,0]],
      [404,384,[100,0,2126,0,7,74,0,25,111,0,26,75,0]],
      [405,576,[100,0,1356,0,26,58,0,62,59,0,76,63,0,92,52,0,101,54,0]],
      [406,576,[100,0,1320,0,25,54,0,26,55,0,76,60,0,101,53,0,109,59,0]],
      [407,1008,[100,0,819,0,25,65,0,81,64,0,185,41,0]],
      [408,768,[100,0,702,0,186,62,0,187,35,0,188,65,0]], [409,100,[100,0,10000,0]],
      [410,672,[100,0,589,0,8,96,0,25,33,0,26,33,0,104,29,0,126,28,0,182,36,0],[30,0,121,293,8,28,
        59,25,10,21,26,8,18,104,8,16,126,10,17,182,10,19]],
      [411,936,[100,0,173,0,25,19,0,46,52,0,70,20,0,126,65,0,128,11,0,138,51,0,189,17,0],[80,0,161,
        0,25,18,0,46,49,0,70,17,0,126,65,0,128,11,0,138,47,0,189,18,0],[30,0,0,96,25,1,19,46,0,50,
        70,2,18,126,0,60,128,0,11,138,0,49,189,2,18]], [412,480,[100,0,2060,0,86,70,0]],
      [413,912,[100,0,1037,0,27,43,0,58,43,0,86,45,0]],
      [414,576,[100,0,1059,0,190,73,0,191,47,0],[50,0,798,0,1,77,0,190,60,0,191,41,0]],
      [415,480,[100,0,1627,0,27,66,0,33,67,0,192,65,0,193,61,0],[50,0,1378,0,27,54,0,33,59,0,192,
        58,0,193,56,0,194,65,0]], [416,432,[100,0,1976,0,14,75,0,33,73,0]],
      [417,480,[100,0,1569,0,2,64,0,191,64,0,195,96,0],[50,0,1040,0,2,54,0,191,55,0,195,83,0]],
      [418,480,[100,0,1597,0,8,65,0,31,99,0,36,95,0]],
      [419,672,[100,0,1192,0,34,42,0,40,82,0,196,52,0],[70,0,1076,0,34,41,0,40,82,0,196,50,0]],
      [420,528,[100,0,1763,0,25,105,0,36,65,0,117,100,0,197,109,0]],
      [421,288,[100,0,1194,1676,58,39,53,115,39,55,151,50,71],[40,0,0,2832,58,0,90,115,0,96,151,0,
        120]],
      [422,816,[100,0,183,69,68,28,11,119,25,10,126,25,10,138,23,9,198,35,13],[60,0,164,64,68,28,
        10,119,23,9,126,23,10,138,24,9,198,33,15],[30,0,43,207,68,8,33,119,5,30,126,5,30,138,5,29,
        198,9,41]], [423,1440,[100,0,340,0,74,32,0,87,17,0,121,81,0,199,102,0]],
      [424,1440,[100,0,431,0,52,105,0,89,36,0,113,49,0]],
      [425,1440,[100,0,489,0,63,41,0,176,109,0]], [426,1440,[100,0,618,0,15,49,0,27,34,0,31,108,0]],
      [427,1440,[100,0,440,0,36,38,0,82,52,0,162,114,0,200,73,0]],
      [428,576,[100,0,1571,0,25,62,0,45,32,0,72,96,0,80,134,0,81,58,0],[60,0,1442,0,25,60,0,45,29,
        0,72,92,0,80,131,0,81,54,0],[30,0,0,1116,25,1,49,45,1,27,72,2,81,80,3,118,81,1,46]],
      [429,864,[100,0,1108,0,12,45,0]], [430,720,[100,0,1389,0]], [431,1440,[100,0,673,0,68,27,0]],
      [432,1080,[100,0,867,0,15,39,0,118,33,0]], [433,1296,[100,0,707,0,25,57,0,101,60,0]],
      [434,1152,[100,0,390,0,43,153,0,68,48,0,201,69,0]],
      [435,1152,[100,0,245,75,50,46,14,68,33,9,76,45,14],[80,0,230,70,50,47,15,68,33,9,76,45,13],
        [30,0,53,226,50,16,49,68,10,32,76,11,43]], [436,576,[100,0,1636,0,56,97,0,115,93,0]],
      [437,720,[100,0,1353,0,71,87,0,115,85,0]],
      [438,780,[100,0,795,0,155,39,0,159,36,0,202,58,0],[30,0,574,0,155,32,0,159,28,0,202,50,0]],
      [439,780,[100,0,1023,0,159,45,0,203,78,0,204,50,0],[30,0,758,0,159,33,0,203,64,0,204,38,0]],
      [440,576,[100,0,423,0,8,93,0,76,66,0,138,46,0,166,79,0,205,28,0,206,72,0],[30,0,0,421,8,0,95,
        66,0,36,76,0,69,138,0,45,166,0,80,205,0,28,206,0,72]], [441,1536,[100,11,6666,0]],
      [442,1536,[100,6,6667,0]], [443,1536,[100,79,6666,0]], [444,1536,[100,85,6666,0]],
      [445,936,[100,0,1062,0,207,40,0],[25,0,974,0,207,38,0]],
      [446,840,[100,0,1118,0,99,48,0,183,46,0]],
      [447,864,[100,0,923,0,7,44,0,24,100,0,72,45,0,96,45,0]],
      [448,864,[100,0,1036,0,6,76,0,86,79,0,108,49,0,113,41,0,114,26,0]],
      [449,672,[100,0,1356,0,6,86,0,86,90,0,91,53,0,129,57,0]],
      [450,600,[100,0,1075,432,15,42,16,51,68,27,68,66,26,205,22,9],[30,0,920,1174,15,33,42,51,49,
        60,68,49,60,205,14,18]], [451,1344,[100,0,744,0]],
      [452,648,[100,0,1279,0,19,120,0,41,61,0,116,59,0]],
      [453,576,[100,0,1247,0,19,118,0,42,29,0,208,134,0]],
      [454,1020,[100,0,864,0,12,36,0,19,33,0,25,40,0,209,35,0]],
      [455,861,[100,0,764,0,72,67,0,74,95,0,100,115,0]],
      [456,840,[100,0,454,194,46,64,25,119,33,13,135,33,12,175,33,12,177,50,20,210,49,20],[30,0,0,
        621,46,1,89,119,0,47,135,1,45,175,1,46,177,1,72,210,1,70]],
      [457,768,[100,0,912,0,96,44,0,97,42,0,203,43,0]],
      [458,960,[100,0,822,0,17,39,0,25,38,0,33,37,0,96,42,0]],
      [459,768,[100,0,918,0,71,39,0,191,41,0,211,37,0],[50,0,770,0,71,39,0,191,39,0,211,36,0]],
      [460,576,[100,0,1664,0,34,25,0,124,26,0]],
      [461,768,[100,0,760,0,25,34,0,96,76,0,159,35,0,212,68,0,213,72,0,214,40,0]],
      [462,768,[100,0,524,0,71,25,0,159,50,0,162,65,0,186,67,0],[50,0,420,0,71,24,0,159,49,0,162,
        66,0,186,66,0]],
      [463,2880,[100,0,134,144,49,34,33,102,18,18,172,9,11,173,29,30,178,23,23,215,21,21],[30,0,0,
        271,49,0,70,102,0,38,172,0,20,173,0,59,178,0,48,215,0,44]],
      [464,1472,[100,0,563,0,43,29,0,47,27,0,216,26,0,217,28,0]],
      [465,1548,[100,0,629,0,23,82,0,83,51,0,218,38,0]],
      [466,824,[100,0,285,0,109,38,0,173,60,0,174,75,0,219,67,0,220,37,0,221,57,0]],
      [467,384,[100,0,2271,0,51,130,0,80,149,0,81,134,0,168,154,0,222,152,0,223,132,0]],
      [468,800,[100,0,511,0,219,85,0,224,84,0,225,5,0,226,30,0,227,55,0]],
      [469,384,[100,0,2451,0,64,119,0,81,136,0,223,134,0],[50,0,3471,0,64,135,0,81,151,0,223,150,
        0]], [470,800,[100,0,951,0,12,52,0,25,72,0,81,73,0,96,82,0,228,48,0]],
      [471,384,[100,0,2054,0,8,72,0,25,138,0,109,5,0,229,54,0],[40,0,2853,0,8,79,0,25,148,0,109,5,
        0,229,62,0]],
      [472,384,[100,0,1338,0,230,144,0],[90,0,282,0,126,88,0,230,64,0],[80,0,262,0,126,83,0,225,61,
        0,230,67,0],[60,0,213,0,126,84,0,205,47,0,225,61,0,230,66,0],[40,0,190,0,66,39,0,126,83,0,
        205,44,0,225,62,0,230,66,0],[20,0,0,198,66,0,38,126,0,84,205,0,42,225,0,61,230,0,66]],
      [473,972,[100,0,1022,0,86,44,0]], [474,824,[100,0,1070,0,231,46,0],[30,231,126,0]],
      [475,1960,[100,0,493,0,32,25,0,40,25,0,232,22,0,233,21,0]],
      [476,676,[100,0,998,0,32,44,0,56,46,0,72,43,0,96,84,0]],
      [477,576,[100,0,1532,0,15,90,0,31,132,0,234,60,0,235,65,0]],
      [478,1816,[100,0,364,0,15,65,0,35,60,0,211,72,0,235,15,0,236,18,0]],
      [479,1152,[100,0,391,0,25,43,0,140,104,0,146,37,0,206,59,0,235,43,0,237,47,0,238,35,0,239,61,
        0,240,64,0,241,30,0,242,40,0],[80,0,375,0,25,38,0,140,104,0,146,37,0,206,61,0,235,43,0,237,
        47,0,238,37,0,239,61,0,240,63,0,241,31,0,242,37,0,243,29,0]],
      [480,504,[100,0,832,0,65,30,0,205,177,0,227,130,0,244,109,0,245,30,0,246,109,0],[80,0,772,0,
        65,30,0,205,176,0,227,128,0,244,104,0,245,30,0,246,106,0],[50,0,631,0,65,30,0,205,176,0,
        227,125,0,234,58,0,243,65,0,244,103,0,245,30,0,246,102,0],[3,0,584,0,65,30,0,205,175,0,227,
        124,0,234,54,0,243,65,0,244,102,0,245,30,0,246,97,0],[1]],
      [481,576,[100,0,1054,0,8,134,0,46,41,0,76,73,0,143,10,0,166,121,0]], [482,1816,[100,0,551,0]],
      [483,432,[100,0,2100,0,115,69,0,240,93,0],[30,0,1653,0,115,60,0,240,93,0]],
      [484,1250,[100,0,498,0,8,22,0,29,28,0,31,87,0,39,27,0,40,29,0,55,29,0,211,49,0,235,34,0],[20,
        0,362,0,8,17,0,29,28,0,31,83,0,39,25,0,40,29,0,55,27,0,211,49,0,235,31,0]],
      [485,1728,[100,0,514,0,22,43,0,26,108,0,229,94,0]], [486,2304,[100,0,404,0,6,62,0,82,36,0]],
      [487,1536,[100,0,479,0,72,72,0,247,81,0]], [488,672,[100,0,703,0,22,102,0,87,120,0,248,58,0]],
      [489,1536,[100,0,561,0,23,102,0,116,57,0]],
      [490,1536,[100,0,219,0,28,34,0,50,128,0,53,33,0,172,131,0],[50,0,13,0,28,12,0,50,25,0,53,3,0,
        126,99,0,172,34,0],[30,0,1,3,28,2,4,50,4,8,53,0,1,126,44,61,172,18,19]],
      [491,576,[100,0,1443,0,205,30,0],[80,0,1251,0,205,30,0,249,33,0]],
      [492,576,[100,0,1022,0,50,128,0,86,500,0],[10,0,965,0,50,122,0,86,470,0,250,10,0]],
      [493,540,[100,0,1796,0,245,200,0],[80,0,1691,0,245,199,0]], [494,1536,[100,0,651,0],[70]],
      [495,540,[100,0,1806,0,65,66,0],[80,0,1085,0,65,49,0,103,49,0,143,49,0,174,49,0],[61,0,1806,
        0,65,66,0],[60,0,1662,0,65,65,0,125,28,0],[51,0,1806,0,65,66,0],[50,0,1679,0,65,65,0,243,
        20,0,251,20,0],[41,0,1806,0,65,66,0],[40,0,1624,0,65,65,0,123,17,0,205,17,0],[31,0,1806,0,
        65,66,0],[30,0,1747,0,65,65,0,252,6,0],[11,0,1806,0,65,66,0]],
      [496,576,[100,0,1694,0,65,65,0],[80,0,1024,0,65,49,0,103,49,0,143,49,0,174,49,0],[61,0,1694,
        0,65,65,0],[60,0,1558,0,65,65,0,125,28,0],[51,0,1694,0,65,65,0],[50,0,1574,0,65,65,0,243,
        20,0,251,20,0],[41,0,1694,0,65,65,0],[40,0,1523,0,65,65,0,123,17,0,205,17,0],[31,0,1694,0,
        65,65,0],[30,0,1638,0,65,65,0,252,6,0],[11,0,1694,0,65,65,0]],
      [497,384,[100,0,2398,1018,25,93,38,68,95,40,81,93,39,178,92,38],[60,0,1542,654,25,81,33,60,
        116,49,68,83,35,81,80,33,178,78,33],[30,0,11,1914,25,1,109,60,1,165,68,4,588,81,0,106,178,
        1,104]],
      [498,384,[100,0,1487,0,8,149,0,25,97,0,67,83,0,81,92,0,88,69,0,150,58,0,179,90,0],[30,0,568,
        0,8,334,0,25,53,0,67,73,0,81,49,0,88,54,0,150,53,0,179,44,0]],
      [499,1152,[100,0,444,0,25,43,0,81,41,0,166,40,0],[99,0,343,0,25,42,0,81,41,0,166,37,0]],
      [500,384,[100,0,573,240,25,47,19,80,113,45,81,43,17,167,117,47,168,122,50,169,195,80,180,40,
        17],[30,0,18,767,25,1,61,80,5,153,81,1,59,167,5,160,168,5,168,169,6,271,180,1,54]],
      [501,1152,[100,119,36,0,126,35,0,138,36,0,147,7,0]],
      [502,384,[100,0,2221,936,25,90,39,44,116,48,46,92,40,59,93,38,65,92,39,177,88,38],[30,0,3,
        2750,25,0,120,44,1,897,46,0,127,59,0,123,65,0,124,177,0,120]], [503,1288,[100,0,776,0]],
      [504,1288,[100,0,776,0]], [505,2864,[100,0,349,0]],
      [506,432,[100,0,1774,0,233,63,0,253,75,0]],
      [507,1024,[100,0,43,0,52,45,0,121,46,0,144,3,0,145,18,0,161,45,0,162,75,0,211,68,0,254,43,0,
        255,3,0]], [508,432,[100,0,1774,0,233,63,0,253,75,0]],
      [509,540,[100,0,508,0,15,73,0,126,77,0,140,129,0,233,29,0],[70,0,490,0,15,71,0,126,77,0,140,
        119,0,233,26,0,243,19,0],[40,0,411,0,15,63,0,126,73,0,140,107,0,205,30,0,233,25,0,243,19,
        0],[30,0,363,0,15,60,0,78,21,0,126,70,0,140,95,0,205,31,0,233,20,0,243,19,0]],
      [510,432,[100,0,159,0,11,71,0,41,93,0,65,11,0,78,42,0,85,67,0,119,52,0,126,50,0,256,44,0,257,
        74,0],[50,0,154,0,11,71,0,41,85,0,65,11,0,78,43,0,85,68,0,119,53,0,126,52,0,256,44,0,257,
        76,0]], [511,780,[100,0,953,0,155,43,0,191,40,0,258,39,0]],
      [512,780,[100,0,1051,0,163,48,0,191,42,0,259,76,0]], [513,1500,[100,0,667,0]],
      [514,648,[100,0,1313,0,154,53,0],[30,0,1082,0,154,47,0]], [515,672,[100,0,1238,0,134,83,0]],
      [516,580,[100,0,1444,0,42,31,0,92,92,0,129,60,0,182,87,0]],
      [517,1840,[100,0,490,0,13,47,0,14,44,0,25,40,0]], [518,964,[100,0,1037,0]],
      [519,768,[100,0,909,0,96,45,0,97,41,0,203,43,0]],
      [520,768,[100,0,903,0,71,41,0,191,41,0,211,38,0],[50,0,753,0,71,39,0,191,40,0,211,38,0]],
      [521,840,[100,0,1150,0,34,21,0,124,21,0]],
      [522,676,[100,0,1309,0,15,85,0,31,127,0,234,54,0,235,58,0,243,50,0]],
      [523,768,[100,0,498,0,46,71,0,76,46,0,193,78,0,205,32,0,260,67,0],[70,0,479,0,46,68,0,76,46,
        0,193,76,0,205,32,0,243,19,0,260,66,0],[50,0,368,0,46,59,0,76,45,0,193,67,0,205,32,0,239,
        88,0,243,19,0,256,62,0,260,58,0],[30,0,329,0,46,54,0,76,45,0,96,23,0,193,62,0,205,31,0,239,
        87,0,243,19,0,256,61,0,260,56,0]], [524,576,[100,0,1555,0,6,129,0,21,59,0,30,60,0]],
      [525,700,[100,0,986,0,6,115,0,82,83,0,97,78,0]],
      [526,1000,[100,0,901,0,21,107,0,72,124,0,92,49,0,261,25,0]],
      [527,780,[100,0,1211,0,25,23,0,152,135,0,235,16,0]], [528,1000,[100,0,727,0,82,35,0]],
      [529,1000,[100,0,943,0,25,20,0,152,133,0,220,25,0,235,16,0],[80,0,629,0,25,20,0,152,117,0,
        220,24,0,235,15,0]], [530,1000,[100,0,841,0,10,42,0,21,41,0,72,122,0]],
      [531,1000,[100,0,657,0,10,41,0,21,37,0,72,115,0]],
      [532,864,[100,0,1076,0,13,47,0,102,75,0,262,35,0],[80,0,977,0,13,47,0,102,77,0,262,34,0]],
      [533,960,[100,0,419,0,8,86,0,25,18,0,43,39,0,112,37,0,152,111,0,235,15,0,263,39,0],[80,0,391,
        0,8,85,0,25,19,0,43,39,0,112,36,0,152,110,0,235,15,0,263,39,0]],
      [534,1000,[100,0,610,0,112,32,0,135,65,0,227,29,0,235,15,0],[50,0,579,0,112,30,0,135,63,0,
        227,34,0,235,15,0],[30,0,688,0,112,37,0,135,68,0,227,37,0,235,15,0,264,32,0]],
      [535,100,[100,0,10000,0]], [536,960,[100,0,922,0,26,42,0,62,43,0,92,39,0,265,39,0]],
      [537,1426,[100,0,562,0,6,85,0,82,51,0,97,51,0],[40,0,500,0,6,85,0,82,50,0,86,148,0,97,49,0]],
      [538,960,[100,0,680,0,94,66,0,97,64,0,131,67,0],[40,0,584,0,94,59,0,97,60,0,131,63,0,175,47,
        0]], [539,780,[100,0,712,0,11,90,0,87,61,0,94,141,0]],
      [540,660,[100,0,1407,0,25,56,0,81,23,0]], [541,1200,[100,0,781,0,117,35,0]],
      [542,960,[100,0,961,0,41,43,0,141,39,0]],
      [543,792,[100,0,557,0,9,81,0,23,31,0,26,25,0,27,32,0,58,34,0,96,42,0,176,128,0,228,26,0,266,
        106,0,267,35,0],[60,0,531,0,9,78,0,23,32,0,26,26,0,27,31,0,46,100,0,58,32,0,96,45,0,176,
        127,0,228,26,0,266,107,0,267,35,0]],
      [544,672,[100,0,731,0,29,38,0,39,37,0,40,38,0,96,37,0,211,71,0,235,41,0,266,100,0],[50,0,818,
        0,29,38,0,39,40,0,40,41,0,96,37,0,211,76,0,235,46,0,266,107,0],[20,0,549,0,29,34,0,39,35,0,
        40,38,0,96,29,0,211,71,0,235,38,0,266,99,0]], [545,1776,[100,0,538,0,89,27,0,236,24,0]],
      [546,1620,[100,0,239,0,205,17,0,268,49,0],[95,0,222,0,25,29,0,205,18,0,268,45,0],[75,0,178,0,
        25,27,0,189,56,0,205,16,0,268,45,0],[70,0,174,0,25,26,0,189,55,0,205,16,0,245,25,0,268,45,
        0],[50,0,110,0,25,17,0,189,47,0,205,13,0,244,36,0,245,22,0,268,30,0,269,26,0],[40,0,104,0,
        25,18,0,189,47,0,205,13,0,244,36,0,245,23,0,268,30,0,269,26,0],[30,0,92,0,25,14,0,189,46,0,
        205,13,0,244,36,0,245,22,0,264,5,0,268,27,0,269,25,0],[28,0,87,0,25,15,0,189,45,0,205,12,0,
        244,35,0,245,22,0,264,5,0,268,27,0,269,25,0],[15,0,44,48,25,7,7,189,22,23,205,5,7,243,8,6,
        244,17,18,245,11,11,264,3,3,268,13,13,269,13,12]],
      [547,1672,[100,0,102,0,8,45,0,50,30,0,119,24,0,126,26,0,138,31,0]],
      [548,676,[100,0,1359,0,34,25,0,72,59,0,86,58,0,270,123,0,271,1,0]],
      [549,576,[100,0,663,0,60,129,0,65,114,0,125,61,0,205,109,0,245,29,0],[70,0,522,0,60,126,0,65,
        112,0,125,61,0,205,102,0,245,29,0,272,87,0],[50]], [551,1078,[100,273,90,0],[26,273,8,82]],
      [552,1000,[100,274,17,0,275,267,0,276,16,0,277,66,0,278,8,0]],
      [553,496,[100,0,1294,0,279,97,0,280,269,0,281,175,0,282,1000,0],[16,0,841,449,279,63,34,280,
        175,94,281,114,61,282,652,348]],
      [554,268,[100,0,2778,0,25,1385,0,283,64,0,284,95,0,285,67,0],[26,0,1125,1616,25,568,817,283,
        26,38,284,39,56,285,28,40]],
      [555,1000,[100,286,167,0,287,3155,0,288,75,0],[21,286,152,0,287,2882,0,288,69,0,289,172,0]],
      [556,382,[100,0,1527,0,290,866,0,291,704,0,292,180,0,293,165,0,294,166,0,295,172,0,296,109,0,
        297,376,0,298,36,0]],
      [557,384,[100,0,1697,0,25,827,0,299,770,0,300,170,0,301,193,0,302,139,0,303,65,0],[81,0,1586,
        0,25,827,0,299,770,0,300,170,0,301,193,0,302,139,0,303,65,0]],
      [558,1000,[100,304,300,0,305,35,0,306,37,0,307,94,0,308,84,0],[80,304,269,0,305,31,0,306,33,
        0,307,85,0,308,76,0,309,44,0,310,45,0],[61,304,238,0,305,28,0,306,29,0,307,75,0,308,67,0,
        309,39,0,310,39,0,311,37,0]],
      [559,806,[100,0,922,0,312,522,0,313,155,0,314,62,0,315,42,0],[81,0,870,0,312,522,0,313,155,0,
        314,62,0,315,42,0],[76,0,858,0,312,522,0,313,155,0,314,62,0,315,42,0,316,65,0]],
      [560,1110,[100,0,590,0,317,188,0,318,189,0,319,189,0,320,79,0,321,54,0,322,15,0]],
      [561,720,[100,0,1220,0,323,170,0,324,94,0]],
      [562,714,[100,0,1136,0,25,318,0,325,181,0,326,96,0,327,70,0]],
      [563,792,[100,0,1022,0,25,169,0,328,173,0,329,162,0,330,58,0,331,15,0]],
      [564,781,[100,0,940,0,25,125,0,332,167,0,333,68,0,334,91,0,335,47,0]],
      [565,795,[100,0,870,0,336,257,0,337,175,0,338,356,0]],
      [566,795,[100,0,808,0,339,230,0,340,242,0,341,110,0,342,360,0]],
      [567,1000,[100,343,901,0,344,38,0]], [568,1000,[100,345,823,0,346,92,0]],
      [569,1000,[100,0,437,0,347,89,0,348,71,0,349,51,0,350,4,0]],
      [570,1000,[100,0,400,0,351,101,0,352,60,0,353,41,0,354,10,0],[81,0,232,0,351,101,0,352,60,0,
        353,41,0,354,10,0]], [571,1000,[100,0,627,0,355,717,0,356,88,0,357,39,0,358,146,0]],
      [572,677,[100,0,414,0,359,955,0,360,1000,0,361,300,0],[11,0,9,397,359,22,933,360,23,977,361,
        7,293]], [574,1000,[100,362,814,0,363,90,0,364,69,0]],
      [575,1275,[100,0,324,0,365,317,0],[26,0,295,0,365,317,0]],
      [576,299,[100,0,0,2206,25,0,558,366,0,615,367,0,207,368,0,88,369,0,63,370,0,48,371,0,72,372,
        0,15,373,0,6]], [577,1000,[100,374,849,0,375,80,0,376,67,0]],
      [586,1081,[100,0,713,0,8,131,0,206,112,0,377,93,0,378,90,0,379,38,0,380,31,0]],
      [588,386,[100,0,2289,0,25,52,0,128,28,0,381,153,0,382,96,0,383,22,0],[31,0,12,2162,25,0,52,
        128,0,27,381,1,153,382,1,96,383,0,22]], [590,100,[100,0,10000,0]], [594,1379,[100,0,725,0]],
      [596,1446,[100,0,547,0,75,93,0,76,96,0,81,138,0],[30,0,0,463,75,0,93,76,0,93,81,0,113,146,0,
        54]], [597,1632,[100,0,541,0],[50,0,531,0,35,25,0]], [598,1248,[100,0,731,0,34,31,0]],
      [599,960,[100,0,724,0],[30,0,523,0]], [600,768,[100,0,1202,0,72,83,0,92,45,0]],
      [601,1152,[100,0,812,0,15,35,0,25,64,0]], [602,1344,[100,0,657,0,27,29,0,96,32,0]],
      [603,1536,[100,0,599,0]], [604,1584,[100,0,590,0,5,28,0,27,49,0]],
      [605,768,[100,0,1016,0,19,50,0,25,49,0,86,40,0,87,45,0,94,47,0,229,45,0,384,6,0]],
      [606,672,[100,0,908,0,12,40,0,74,43,0,87,41,0,100,42,0]],
      [607,1150,[100,0,742,0,8,49,0,25,91,0,109,5,0,229,33,0],[40,0,1027,0,8,57,0,25,107,0,109,5,0,
        229,40,0],[20,0,0,1007,8,2,57,25,3,102,109,0,5,229,1,39]],
      [608,1216,[100,0,470,0,12,22,0,89,32,0,90,24,0,229,24,0,385,53,0,386,93,0]],
      [609,1250,[100,0,669,0,24,88,0,63,35,0,72,36,0,231,36,0]],
      [610,1450,[100,0,644,0,7,33,0,90,28,0]], [611,530,[100,0,1726,0,17,64,0,23,71,0]],
      [618,576,[100,0,1116,0,205,29,0,249,22,0,387,35,0,388,42,0],[45,0,1517,0,205,30,0,249,24,0,
        387,36,0,388,42,0]],
      [619,576,[100,0,1025,0,50,127,0,86,499,0],[10,0,1018,0,50,125,0,86,508,0,250,10,0]],
      [620,540,[100,0,1682,0,378,198,0]], [621,1536,[100,0,648,0]],
      [622,2304,[100,0,429,0,20,61,0]], [623,1552,[100,0,182,0,52,182,0,53,8,0]],
      [624,1345,[100,0,644,0,57,92,0]], [625,1345,[100,0,621,0,38,89,0]],
      [626,972,[100,0,1022,0,86,44,0]], [627,864,[100,0,1133,0,17,47,0,58,46,0,86,47,0]],
      [628,480,[100,0,2060,0,86,70,0]], [629,912,[100,0,1037,0,27,43,0,58,43,0,86,45,0]],
      [630,576,[100,0,1059,0,190,73,0,191,47,0],[50,0,798,0,1,77,0,190,60,0,191,41,0]],
      [631,480,[100,0,1627,0,27,66,0,33,67,0,192,65,0,193,61,0],[50,0,1378,0,27,54,0,33,59,0,192,
        58,0,193,56,0,194,65,0]], [632,432,[100,0,1976,0,14,75,0,33,73,0]],
      [633,480,[100,0,1569,0,2,64,0,191,64,0,195,96,0],[50,0,1040,0,2,54,0,191,55,0,195,83,0]],
      [634,480,[100,0,1597,0,8,65,0,31,99,0,36,95,0]],
      [635,672,[100,0,1192,0,34,42,0,40,82,0,196,52,0],[70,0,1076,0,34,41,0,40,82,0,196,50,0]],
      [636,528,[100,0,1763,0,25,105,0,36,65,0,117,100,0,197,109,0]],
      [637,288,[100,0,1194,1676,58,39,53,115,39,55,151,50,71],[40,0,0,2832,58,0,90,115,0,96,151,0,
        120]],
      [638,816,[100,0,183,69,68,28,11,119,25,10,126,25,10,138,23,9,198,35,13],[60,0,164,64,68,28,
        10,119,23,9,126,23,10,138,24,9,198,33,15],[30,0,43,207,68,8,33,119,5,30,126,5,30,138,5,29,
        198,9,41]], [639,1440,[100,0,340,0,74,32,0,87,17,0,121,81,0,199,102,0]],
      [640,1440,[100,0,431,0,52,105,0,89,36,0,113,49,0]],
      [641,1440,[100,0,489,0,63,41,0,176,109,0]], [642,1440,[100,0,618,0,15,49,0,27,34,0,31,108,0]],
      [643,1440,[100,0,440,0,36,38,0,82,52,0,162,114,0,200,73,0]], [644,1180,[100,0,847,0]],
      [645,1248,[100,0,602,0,93,84,0,94,34,0]], [646,1864,[100,0,536,0]],
      [647,1248,[100,0,732,0,129,34,0,134,34,0]], [649,1672,[100,0,591,0,93,83,0]],
    ].map(([id, ms, ...tramos]) => [id, { ms, tramos }]),
  );
  // Los que no están en Hercules: medidos en replays de XatiyaRO.
  const RITMO_MEDIDO = new Set([551, 552, 553, 554, 555, 556, 557, 558, 559, 560, 561, 562, 563, 564, 565, 566, 567, 568, 569, 570, 571, 572, 574, 575, 576, 577, 586, 588, 594]);

  // 119. Esclavos de cada monstruo, por los ids del sim (NPC_SUMMONSLAVE de
  // mob_skill_db pre-re de Hercules; Amon Ra, NPC_SUMMONMONSTER). Tras el id,
  // una lista por tanda: [monstruo, cuántos, ...].
  const ESCLAVOS = new Map(
    [
      [0, [98, 2, 87, 2, 134, 1, 293, 1, 323, 1]],
      [6, [6, 3]],
      [10, [205, 2]],
      [13, [323, 1]],
      [31, [89, 5]],
      [37, [311, 8]],
      [38, [239, 8]],
      [41, [271, 3, 130, 2]],
      [43, [15, 2]],
      [45, [200, 10]],
      [47, [46, 2]],
      [54, [221, 8]],
      [56, [49, 6]],
      [57, [42, 5], [20, 7]],
      [61, [73, 5]],
      [69, [274, 2]],
      [79, [62, 4]],
      [81, [89, 2]],
      [84, [289, 2]],
      [93, [92, 3]],
      [97, [127, 4]],
      [101, [197, 4, 198, 1]],
      [104, [83, 5]],
      [107, [297, 2]],
      [115, [94, 1, 108, 2, 111, 1, 112, 1]],
      [120, [116, 2, 117, 2, 119, 1]],
      [126, [33, 5]],
      [135, [169, 1, 1, 1]],
      [137, [16, 2]],
      [142, [24, 3]],
      [144, [66, 2]],
      [156, [94, 6], [339, 2]],
      [172, [85, 2]],
      [175, [173, 3]],
      [176, [6, 2, 255, 1, 234, 1, 220, 1, 168, 1]],
      [181, [293, 3]],
      [183, [307, 3]],
      [203, [321, 6]],
      [206, [215, 1]],
      [207, [244, 16]],
      [209, [184, 8]],
      [212, [190, 5], [312, 4]],
      [225, [339, 5]],
      [228, [229, 6]],
      [245, [288, 3, 224, 3]],
      [256, [131, 6], [269, 10]],
      [268, [320, 8]],
      [279, [272, 3, 214, 2], [272, 10]],
      [281, [5, 10]],
      [282, [5, 3]],
      [294, [138, 5], [250, 4]],
      [296, [193, 2]],
      [308, [259, 2]],
      [315, [125, 3]],
      [332, [129, 2, 324, 1, 325, 1, 26, 1]],
      [333, [298, 2, 5, 2, 66, 1]],
      [340, [278, 6, 193, 1]],
      [343, [303, 5]],
      [354, [347, 3]],
      [356, [353, 3, 349, 1, 348, 1], [353, 5]],
      [363, [358, 1, 362, 1, 359, 1, 360, 1, 361, 1]],
      [370, [498, 1, 502, 1, 499, 1, 500, 1, 501, 1]],
      [371, [497, 1, 502, 1, 499, 1, 500, 1, 501, 1]],
      [372, [497, 1, 498, 1, 502, 1, 500, 1, 501, 1]],
      [373, [497, 1, 498, 1, 502, 1, 499, 1, 501, 1]],
      [374, [497, 1, 498, 1, 502, 1, 499, 1, 500, 1]],
      [375, [497, 1, 498, 1, 499, 1, 500, 1, 501, 1]],
      [395, [9, 1, 389, 1, 386, 1], [9, 2]],
      [399, [398, 3]],
      [410, [407, 1, 406, 1, 408, 1, 405, 1]],
      [411, [410, 1]],
      [422, [418, 2, 420, 2, 421, 1, 419, 1]],
      [428, [342, 5]],
      [429, [50, 1, 55, 1]],
      [435, [432, 3, 433, 3]],
      [436, [437, 1]],
      [437, [436, 1]],
      [438, [511, 2]],
      [439, [512, 2]],
      [440, [481, 3]],
      [447, [446, 3]],
      [450, [447, 3]],
      [456, [455, 4]],
      [463, [462, 2, 461, 2]],
      [470, [469, 1, 467, 1]],
      [472, [471, 1, 468, 1]],
      [478, [476, 2]],
      [479, [477, 4]],
      [480, [548, 7, 184, 3]],
      [490, [489, 5]],
      [495, [618, 1, 619, 1, 620, 1, 621, 1]],
      [496, [618, 1, 619, 1, 620, 1, 621, 1]],
      [510, [173, 4]],
      [516, [383, 2]],
      [517, [9, 2]],
      [521, [460, 2]],
      [522, [477, 2]],
      [523, [229, 6]],
      [534, [528, 3]],
      [546, [545, 5]],
      [547, [205, 6, 229, 5, 193, 5]],
      [549, [548, 7, 184, 3]],
    ].map(([id, ...tandas]) => [id, tandas]),
  );
  // Por fila guardada: monstruo, cuántos, ms entre golpes (0: automático) y si
  // es un esclavo puesto con su botón.
  const ATACANTES_MAXIMOS = 25;
  const DATOS_POR_ATACANTE = 4;

  // 113. Lo que curan los consumibles, de item_db pre-re de Hercules (los [WOE]
  // y Siege, de su ficha en xatiyaro.net): id, nombre, HP mínimo y máximo, SP
  // mínimo y máximo. `rango`: se prepara y puede ser de un TOP10. `espera`:
  // segundos hasta poder repetirlo. `parte`: % del máximo, sin bonos.
  const CONSUMIBLES = [
    [
      "Potions",
      [
        { id: 501, nombre: "Red Potion", hp: [45, 65], rango: true },
        { id: 502, nombre: "Orange Potion", hp: [105, 145] },
        { id: 503, nombre: "Yellow Potion", hp: [175, 235], rango: true },
        { id: 504, nombre: "White Potion", hp: [325, 405], rango: true },
        { id: 505, nombre: "Blue Potion", sp: [40, 60], rango: true },
        { id: 545, nombre: "Condensed Red Potion", hp: [45, 65], rango: true },
        { id: 546, nombre: "Condensed Yellow Potion", hp: [175, 235], rango: true },
        { id: 547, nombre: "Condensed White Potion", hp: [325, 405], rango: true },
        { id: 11514, nombre: "Enriched White Slim Potion", hp: [335, 415] },
        { id: 598, nombre: "Light Red Potion", hp: [45, 65] },
        { id: 599, nombre: "Light Orange Potion", hp: [105, 145] },
        { id: 11500, nombre: "Light Yellow Potion", hp: [175, 235] },
        { id: 11501, nombre: "Light White Potion", hp: [325, 405] },
        { id: 11502, nombre: "Light Blue Potion", sp: [40, 60] },
        { id: 11503, nombre: "Siege White Potion", hp: [400, 500] },
        { id: 11504, nombre: "Siege Blue Potion", sp: [50, 70] },
        { id: 50450, nombre: "[WOE] Condensed White Potion L", hp: [325, 405] },
        { id: 50451, nombre: "[WOE] Blue Potion L", sp: [40, 60] },
      ],
    ],
    [
      "HP food",
      [
        {
          id: 536,
          nombre: "Ice Cream",
          hp: [105, 145],
          nota: "It can freeze you (25% before resistances). The time spent frozen is not subtracted.",
        },
        { id: 509, nombre: "White Herb", hp: [75, 115] },
        { id: 517, nombre: "Meat", hp: [70, 100] },
        { id: 520, nombre: "Hinalle Leaflet", hp: [175, 235] },
        { id: 521, nombre: "Aloe Leaflet", hp: [325, 405] },
        { id: 522, nombre: "Mastela Fruit", hp: [400, 600] },
        { id: 529, nombre: "Candy", hp: [45, 65] },
        { id: 530, nombre: "Candy Cane", hp: [105, 145] },
        { id: 538, nombre: "Well-baked Cookie", hp: [160, 200] },
        { id: 539, nombre: "Piece of Cake", hp: [270, 330] },
        { id: 579, nombre: "Fresh Fish", hp: [100, 150] },
        { id: 589, nombre: "Pizza", hp: [375, 445] },
        { id: 11515, nombre: "Coconut", hp: [300, 400] },
        { id: 11522, nombre: "Red Raffle Sap", hp: [400, 800], espera: 1 },
        { id: 11523, nombre: "Yellow Raffle Sap", hp: [600, 1000], espera: 2 },
        { id: 11524, nombre: "White Raffle Sap", hp: [800, 1200], espera: 3 },
        { id: 11525, nombre: "Mora Hip Tea", hp: [1500, 2000], espera: 5 },
      ],
    ],
    [
      "SP food",
      [
        { id: 510, nombre: "Blue Herb", sp: [15, 30] },
        { id: 514, nombre: "Grape", sp: [10, 15] },
        { id: 533, nombre: "Grape Juice", sp: [15, 25] },
        { id: 568, nombre: "Lemon", sp: [10, 20] },
        { id: 578, nombre: "Strawberry", sp: [16, 28] },
        { id: 11505, nombre: "Iris", sp: [150, 150] },
        { id: 11520, nombre: "Mora Mandarin", sp: [50, 80] },
        { id: 11526, nombre: "Rafflecino", sp: [120, 160] },
      ],
    ],
    [
      "HP and SP food",
      [
        { id: 518, nombre: "Honey", hp: [70, 100], sp: [20, 40] },
        { id: 526, nombre: "Royal Jelly", hp: [325, 405], sp: [40, 60] },
        { id: 566, nombre: "Tom Yum Goong", hp: [244, 350], sp: [10, 30] },
        { id: 573, nombre: "Chocolate Drink", hp: [330, 410], sp: [45, 65] },
        { id: 576, nombre: "Prickly Fruit", hp: [150, 300], sp: [20, 30] },
        { id: 591, nombre: "Caviar Pancake", hp: [325, 405], sp: [40, 60] },
        { id: 11521, nombre: "Pinguicula Berry Juice", hp: [400, 800], sp: [50, 80] },
      ],
    ],
    [
      "% of Max HP / SP",
      [
        { id: 607, nombre: "Yggdrasil Berry", parte: [100, 100] },
        { id: 608, nombre: "Yggdrasil Seed", parte: [50, 50] },
        { id: 12709, nombre: "Guyak Candy", parte: [30, 30] },
        { id: 12196, nombre: "Hearty Rice Cake", parte: [50, 0] },
        { id: 12195, nombre: "Plain Rice Cake", parte: [0, 20] },
        { id: 12197, nombre: "Salty Rice Cake", parte: [10, 10] },
        { id: 12192, nombre: "Pumpkin Pie", parte: [5, 5] },
      ],
    ],
  ];
  // Un consumible que no está en la lista: se escribe lo que cura de base.
  const CONSUMIBLE_LIBRE = 1;
  const CONSUMIBLE_POR_ID = new Map(
    CONSUMIBLES.flatMap(([, lista]) => lista.map((uno) => [uno.id, uno])),
  );
  // Los scripts del equipo nombran unos objetos por su id y otros así.
  const ID_DE_CONSUMIBLE = {
    Red_Potion: 501,
    Orange_Potion: 502,
    Yellow_Potion: 503,
    White_Potion: 504,
    Red_Slim_Potion: 545,
    Yellow_Slim_Potion: 546,
    White_Slim_Potion: 547,
    White_Herb: 509,
    Meat: 517,
    Candy: 529,
    Candy_Striper: 530,
    Well_Baked_Cookie: 538,
    Piece_Of_Cake: 539,
  };
  // Lo que lanza cada nivel de Potion Pitcher y de Slim Potion Pitcher.
  const POCION_DE_PITCHER = [501, 502, 503, 504, 505];
  const pocionDeSlim = (nivel) => (nivel >= 10 ? 547 : nivel >= 6 ? 546 : 545);
  // Clases del sim que aprenden cada pasiva.
  const APRENDE_HP = new Set([1, 7, 13, 20, 21, 27, 35]);
  const APRENDE_SP = new Set([5, 9, 11, 18, 20, 23, 25, 32, 39]);
  const APRENDE_POCIONES = new Set([19, 33]);

  const parteDe = (valor, porcentaje) => Math.trunc((valor * porcentaje) / 100);

  // Mínimo, máximo y media de una tirada entera entre dos valores.
  function tirada([minimo, maximo] = [0, 0], curar) {
    let suma = 0;
    for (let base = minimo; base <= maximo; base++) {
      suma += curar(base);
    }
    return {
      min: curar(minimo),
      max: curar(maximo),
      media: suma / (maximo - minimo + 1),
    };
  }

  // pc_itemheal de Hercules. `rango`: 0 normal, 1 TOP10 (+50 %) y 2 TOP10 con
  // Rogue Spirit (+100 %).
  function curaDeConsumible(objeto, pj, rango) {
    const heridas = (valor) => valor - parteDe(valor, 20 * pj.heridas);
    if (objeto.parte) {
      const [hp, sp] = objeto.parte;
      const fijo = (valor) => ({ min: valor, max: valor, media: valor });
      return {
        hp: fijo(parteDe(pj.maxHp, hp)),
        sp: fijo(parteDe(pj.maxSp, sp)),
      };
    }
    const conRango = (bono) => bono + parteDe(bono, 50 * rango);
    let bonoHp = conRango(
      100 + 2 * pj.vit + 10 * pj.recuperaHp + 5 * pj.pociones,
    );
    bonoHp += pj.objetos;
    bonoHp += parteDe(bonoHp, pj.porObjeto.get(objeto.id) ?? 0);
    const bonoSp = conRango(
      100 + 2 * pj.int + 10 * pj.recuperaSp + 5 * pj.pociones,
    );
    return {
      hp: tirada(objeto.hp, (base) => {
        const cura = Math.max(base, parteDe(base, bonoHp));
        return heridas(cura + (pj.regeneracion ? parteDe(cura, 20) : 0));
      }),
      sp: tirada(objeto.sp, (base) =>
        heridas(Math.max(base, parteDe(base, bonoSp))),
      ),
    };
  }

  // AM_POTIONPITCHER y CR_SLIMPITCHER de Hercules. El rango de la poción no
  // cuenta: la skill la usa con potion_flag = 1.
  function curaDePitcher(tipo, ajustes, pj) {
    const heridas = (valor) => valor - parteDe(valor, 20 * pj.heridas);
    const vit = ajustes.vit === "" ? pj.vit : ajustes.vit;
    const int = ajustes.int === "" ? pj.int : ajustes.int;
    if (tipo === "slim") {
      const lanza =
        100 +
        10 * ajustes.lv +
        10 * ajustes.pp +
        5 * ajustes.pociones +
        ajustes.poder;
      const recibe = 100 + 10 * pj.recuperaHp + pj.curas;
      return {
        hp: tirada(CONSUMIBLE_POR_ID.get(pocionDeSlim(ajustes.lv)).hp, (base) =>
          heridas(parteDe(parteDe(parteDe(base, lanza), 100 + 2 * vit), recibe)),
        ),
        sp: tirada(undefined, () => 0),
      };
    }
    const objeto = CONSUMIBLE_POR_ID.get(POCION_DE_PITCHER[ajustes.lv - 1]);
    const lanza = 100 + 10 * ajustes.lv + 5 * ajustes.pociones;
    const curar = (stat, pasiva) => (base) => {
      let cura = Math.trunc((base * lanza * (100 + ajustes.espiritu)) / 10000);
      cura = parteDe(cura, 100 + 2 * stat);
      cura = parteDe(cura, 100 + 10 * pasiva);
      cura += parteDe(cura, ajustes.poder);
      cura += parteDe(cura, pj.curas + pj.curasDePitcher);
      return heridas(cura);
    };
    return {
      hp: tirada(objeto.hp, objeto.hp ? curar(vit, pj.recuperaHp) : () => 0),
      sp: tirada(objeto.sp, objeto.sp ? curar(int, pj.recuperaSp) : () => 0),
    };
  }

  // skill_castfix y skill_delay_fix: el cast baja con la DEX y el delay nunca
  // baja del ataque de quien lanza. `minimo`: lo que se tarda en repetir.
  function segundosPorPitcher(tipo, ajustes, minimo) {
    const cast = tipo === "slim" ? Math.max(0, 1 - ajustes.dex / 150) : 0;
    const delay = (tipo === "slim" ? 1 : 0.5) * (1 - ajustes.retardo / 100);
    const ataque = (200 - ajustes.aspd) / 100;
    return Math.max(cast + Math.max(delay, ataque, 0.1), minimo);
  }

  // El % por objeto del equipo ("bonus2 bAddItemHealRate"), que el sim ignora.
  function curasPorObjeto() {
    const { items, cards, combo } = window.Item.j_Items;
    const refines = [
      window.n_A_Weapon_refine,
      window.n_DualWielding ? window.n_A_Weapon2_refine : 0,
      window.n_A_HEAD_REFINE,
      0,
      0,
      window.n_A_LEFT_REFINE,
      window.n_A_BODY_REFINE,
      window.n_A_SHOULDER_REFINE,
      window.n_A_SHOES_REFINE,
    ];
    const total = new Map();
    const sumar = (pieza, refine = 0) => {
      // Lo que va detrás de un "if" depende de algo que aquí no se mira.
      const [seguro] = String(pieza?.script ?? "").split(/\bif\s*\(/);
      const bonos = seguro.matchAll(
        /bonus2[\s(]*bAddItemHealRate\s*,\s*(\w+)\s*,\s*(\d+)(\s*\*\s*getrefine)?/g,
      );
      for (const [, objeto, valor, porRefine] of bonos) {
        const id = Number(objeto) || ID_DE_CONSUMIBLE[objeto];
        const bono = Number(valor) * (porRefine ? Number(refine) || 0 : 1);
        total.set(id, (total.get(id) ?? 0) + bono);
      }
    };
    window.n_A_Equip.forEach((id, hueco) => {
      sumar(hueco > 10 ? combo[id] : items[id], refines[hueco]);
    });
    window.n_A_card.forEach((id) => sumar(cards[id]));
    return total;
  }

  // Lo que el poteo y el combate necesitan del personaje que hay en la página.
  function leerPersonaje() {
    const w = window;
    const tok = w.n_tok;
    const numero = (id) =>
      parseFloat(document.getElementById(id)?.textContent) || 0;
    const regeneracion = !!w.n_A_Buf7[45];
    return {
      clase: w.n_A_JOB,
      nivel: w.n_A_BaseLV,
      str: w.n_A_STR,
      agi: w.n_A_AGI,
      vit: w.n_A_VIT,
      int: w.n_A_INT,
      dex: w.n_A_DEX,
      luk: w.n_A_LUK,
      maxHp: w.n_A_MaxHP,
      maxSp: w.n_A_MaxSP,
      regenHp: numero("A_HPR"),
      regenSp: numero("A_SPR"),
      frenesi: !!w.SkillSearch(258),
      heridas: Number(w.n_A_Buf6[18]) || 0,
      regeneracion,
      objetos: Number(tok[103]) || 0,
      // El sim suma aquí la Regeneration Potion, que solo cuenta en objetos.
      curas: (Number(tok[100]) || 0) - (regeneracion ? 20 : 0),
      curasDePitcher:
        Number(
          w.Etc.GetValueByKey(
            tok[112],
            w.Item.GetCalculatorCanonicalSkillId(245),
          ),
        ) || 0,
      porObjeto: curasPorObjeto(),
    };
  }

  // Lo más rápido que se usa un consumible seguido, en segundos. Hercules deja
  // 0,1, pero en 60 replays nadie baja de 0,3 al mantener el poteo.
  const SEGUNDOS_POR_USO = 0.3;
  const AUTOMATICO = -1;

  const poteoVacio = () => ({
    cada: SEGUNDOS_POR_USO,
    natural: true,
    recuperaHp: AUTOMATICO,
    recuperaSp: AUTOMATICO,
    pociones: AUTOMATICO,
    objetos: [],
    pp: {
      cuantos: 0,
      lv: 4,
      pociones: 10,
      espiritu: 0,
      aspd: 150,
      retardo: 0,
      poder: 0,
      vit: "",
      int: "",
    },
    slim: {
      cuantos: 0,
      lv: 10,
      pp: 5,
      pociones: 10,
      dex: 99,
      aspd: 150,
      retardo: 0,
      poder: 0,
      vit: "",
      int: "",
    },
  });

  // En la build va como lista de números; vacío es -1.
  const numeroGuardado = (valor) => (valor === "" ? -1 : Number(valor));
  function guardarPoteo(ajustes) {
    const suelto = ({ objetos, pp, slim, cada, ...resto }) => [
      Math.round(cada * 1000),
      ...Object.values(resto).map(Number),
    ];
    if (JSON.stringify(ajustes) === JSON.stringify(poteoVacio())) {
      return 0;
    }
    return [
      suelto(ajustes),
      ajustes.objetos.map(({ id, rango, hp, sp }) => [id, rango, hp, sp]),
      Object.values(ajustes.pp).map(numeroGuardado),
      Object.values(ajustes.slim).map(numeroGuardado),
    ];
  }

  function cargarPoteo(guardado) {
    const ajustes = poteoVacio();
    if (!Array.isArray(guardado)) {
      return ajustes;
    }
    const [suelto, objetos, pp, slim] = guardado.map((parte) =>
      Array.isArray(parte) ? parte : [],
    );
    const poner = (destino, claves, valores) => {
      claves.forEach((clave, i) => {
        const valor = Number(valores?.[i]);
        if (Number.isFinite(valor) && valores.length === claves.length) {
          destino[clave] =
            valor === -1 && (clave === "vit" || clave === "int") ? "" : valor;
        }
      });
    };
    if (suelto?.length === 5) {
      const [cada, natural, recuperaHp, recuperaSp, pociones] =
        suelto.map(Number);
      Object.assign(ajustes, {
        cada: Math.max(0.1, cada / 1000 || SEGUNDOS_POR_USO),
        natural: !!natural,
        recuperaHp,
        recuperaSp,
        pociones,
      });
    }
    poner(ajustes.pp, Object.keys(ajustes.pp), pp);
    poner(ajustes.slim, Object.keys(ajustes.slim), slim);
    ajustes.objetos = (objetos ?? [])
      .map(([id, rango, hp, sp]) => ({
        id: Number(id),
        rango: Number(rango) || 0,
        hp: Number(hp) || 0,
        sp: Number(sp) || 0,
      }))
      .filter(
        ({ id }) => id === CONSUMIBLE_LIBRE || CONSUMIBLE_POR_ID.has(id),
      );
    return ajustes;
  }

  // Lo que recupera por segundo un personaje usando todo lo elegido sin parar.
  function calcularPoteo(ajustes, leido) {
    const auto = (valor, aprende) =>
      valor === AUTOMATICO ? (aprende.has(leido.clase) ? 10 : 0) : valor;
    const pj = {
      ...leido,
      recuperaHp: auto(ajustes.recuperaHp, APRENDE_HP),
      recuperaSp: auto(ajustes.recuperaSp, APRENDE_SP),
      pociones: auto(ajustes.pociones, APRENDE_POCIONES),
    };
    const nada = { hp: tirada(undefined, () => 0), sp: tirada(undefined, () => 0) };
    // Con Frenzy no se usan objetos ni se recibe cura.
    const objetos = ajustes.objetos.map((uno) => {
      const objeto =
        uno.id === CONSUMIBLE_LIBRE
          ? { id: uno.id, hp: [uno.hp, uno.hp], sp: [uno.sp, uno.sp] }
          : CONSUMIBLE_POR_ID.get(uno.id);
      return {
        espera: objeto.espera ?? 0,
        cura: pj.frenesi ? nada : curaDeConsumible(objeto, pj, uno.rango),
        porSegundo: 0,
      };
    });
    // Un solo objeto por turno: primero los que tienen espera propia y el resto
    // de los turnos, a partes iguales.
    let turnos = 1 / ajustes.cada;
    for (const objeto of objetos.filter(({ espera }) => espera)) {
      objeto.porSegundo = Math.min(1 / objeto.espera, turnos);
      turnos -= objeto.porSegundo;
    }
    const seguidos = objetos.filter(({ espera }) => !espera);
    seguidos.forEach((objeto) => {
      objeto.porSegundo = turnos / seguidos.length;
    });
    const skills = Object.fromEntries(
      ["pp", "slim"].map((tipo) => {
        const segundos = segundosPorPitcher(tipo, ajustes[tipo], ajustes.cada);
        return [
          tipo,
          {
            segundos,
            porSegundo: ajustes[tipo].cuantos / segundos,
            cura: pj.frenesi ? nada : curaDePitcher(tipo, ajustes[tipo], pj),
          },
        ];
      }),
    );
    // Cada 6 s y 8 s, y cada 10 s las pasivas. Es la de estar quieto.
    const natural =
      ajustes.natural && !pj.frenesi
        ? {
            hp:
              pj.regenHp / 6 +
              pj.recuperaHp * (0.5 + pj.maxHp / 5000),
            sp:
              pj.regenSp / 8 +
              pj.recuperaSp * (0.3 + pj.maxSp / 5000),
          }
        : { hp: 0, sp: 0 };
    const fuentes = [...objetos, ...Object.values(skills)];
    const suma = (que) =>
      natural[que] +
      fuentes.reduce(
        (total, { cura, porSegundo }) => total + cura[que].media * porSegundo,
        0,
      );
    return {
      pj,
      objetos,
      skills,
      natural,
      hp: suma("hp"),
      sp: suma("sp"),
      potea: fuentes.some(({ porSegundo }) => porSegundo > 0),
    };
  }

  const crearElemento = (etiqueta, propiedades = {}, ...hijos) => {
    const elemento = Object.assign(
      document.createElement(etiqueta),
      propiedades,
    );
    elemento.append(...hijos);
    return elemento;
  };
  const cifra = (valor, decimales = 0) =>
    Number(valor).toLocaleString("en-US", {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    });

  // 113. El panel de pociones, igual para ti y para el Custom Player.
  function crearPanelDePoteo({ id, titulo, abierto, alCambiar }) {
    const crear = crearElemento;
    let ajustes = poteoVacio();
    let salidas = {};

    const marca = crear("b", { className: "xro-activo" });
    const aviso = crear("div", { className: "right" });
    const cabecera = crear(
      "td",
      { className: "subheader point" },
      `${titulo} `,
      marca,
      aviso,
    );
    const cuerpo = crear("td", { className: "xro-poteo" });
    const fila = crear("tr", {}, cuerpo);
    const elemento = crear(
      "table",
      { className: "tborder", id },
      crear("tbody", {}, crear("tr", {}, cabecera), fila),
    );
    const plegar = (cerrado) => {
      fila.hidden = cerrado;
      aviso.textContent = cerrado ? "(click to show)" : "(click to hide)";
    };
    cabecera.addEventListener("click", () => plegar(!fila.hidden));
    plegar(!abierto);

    // Un número: fuera de los límites vuelve al más cercano; vacío, si se
    // puede, es automático.
    function campoNumero(datos, clave, texto, [minimo, maximo, paso = 1], extra) {
      const vacio = datos[clave] === "";
      const entrada = crear("input", {
        type: "number",
        min: minimo,
        max: maximo,
        step: paso,
        value: datos[clave],
        placeholder: vacio || extra?.auto ? "auto" : "",
        title: extra?.nota ?? "",
      });
      entrada.dataset.campo = clave;
      entrada.addEventListener("change", () => {
        const valor = parseFloat(entrada.value);
        if (Number.isFinite(valor)) {
          datos[clave] = Math.min(maximo, Math.max(minimo, valor));
        } else if (extra?.auto) {
          datos[clave] = "";
        }
        entrada.value = datos[clave];
        alCambiar();
      });
      return crear("label", { title: extra?.nota ?? "" }, `${texto} `, entrada);
    }

    function campoLista(datos, clave, texto, opciones, nota = "") {
      const select = crear("select", { title: nota });
      select.append(...opciones.map(([valor, rotulo]) => new Option(rotulo, valor)));
      select.value = String(datos[clave]);
      select.dataset.campo = clave;
      select.addEventListener("change", () => {
        datos[clave] = Number(select.value);
        alCambiar();
      });
      return texto
        ? crear("label", { title: nota }, `${texto} `, select)
        : select;
    }

    const niveles = (hasta) =>
      Array.from({ length: hasta + 1 }, (_, i) => [i, String(i)]);
    const conAuto = (hasta) => [
      [AUTOMATICO, "auto (class)"],
      ...niveles(hasta),
    ];

    function filaDeObjeto(uno) {
      const elegir = crear("select", { ariaLabel: "Consumable" });
      elegir.dataset.campo = "consumible";
      for (const [grupo, lista] of CONSUMIBLES) {
        elegir.append(
          crear(
            "optgroup",
            { label: grupo },
            ...lista.map(({ id: valor, nombre }) => new Option(nombre, valor)),
          ),
        );
      }
      elegir.append(new Option("Other (type its base heal)", CONSUMIBLE_LIBRE));
      elegir.value = String(uno.id);
      elegir.addEventListener("change", () => {
        uno.id = Number(elegir.value);
        uno.rango = 0;
        montar();
        alCambiar();
      });
      const objeto = CONSUMIBLE_POR_ID.get(uno.id);
      const detalle = crear("td");
      if (objeto?.rango) {
        detalle.append(
          campoLista(uno, "rango", "", [
            [0, "Not ranked"],
            [1, "TOP10 (+50%)"],
            [2, "TOP10 + Rogue Spirit (+100%)"],
          ]),
        );
      } else if (uno.id === CONSUMIBLE_LIBRE) {
        detalle.append(
          campoNumero(uno, "hp", "HP", [0, 99999]),
          campoNumero(uno, "sp", "SP", [0, 9999]),
        );
      } else if (objeto?.espera) {
        detalle.append(`${objeto.espera} s cooldown`);
      }
      const quitar = crear("button", {
        type: "button",
        textContent: "×",
        title: "Remove",
        ariaLabel: "Remove consumable",
      });
      quitar.addEventListener("click", () => {
        ajustes.objetos.splice(ajustes.objetos.indexOf(uno), 1);
        montar();
        alCambiar();
      });
      const cura = crear("td", { className: "xro-cura" });
      const ritmo = crear("td", { className: "xro-cura" });
      salidas.objetos.push({ cura, ritmo });
      return crear(
        "tr",
        { title: objeto?.nota ?? "" },
        crear("td", {}, elegir, objeto?.nota ? " ⚠" : ""),
        detalle,
        cura,
        ritmo,
        crear("td", {}, quitar),
      );
    }

    function filaDeSkill(tipo, nombre, campos) {
      const cura = crear("td", { className: "xro-cura" });
      const ritmo = crear("td", { className: "xro-cura" });
      salidas.skills[tipo] = { cura, ritmo };
      const linea = crear(
        "tr",
        {},
        crear("td", {}, crear("b", {}, nombre)),
        crear("td", { className: "xro-campos" }, ...campos),
        cura,
        ritmo,
        crear("td"),
      );
      linea.dataset.skill = tipo;
      return linea;
    }

    function camposDeSkill(tipo) {
      const datos = ajustes[tipo];
      const slim = tipo === "slim";
      return [
        campoNumero(datos, "cuantos", "How many", [0, 50]),
        slim
          ? campoNumero(datos, "lv", "Skill Lv", [1, 10], {
              nota: "Lv 1-5 throws red, 6-9 yellow and 10 white slim potions.",
            })
          : campoLista(datos, "lv", "Skill Lv", [
              [1, "1 (Red)"],
              [2, "2 (Orange)"],
              [3, "3 (Yellow)"],
              [4, "4 (White)"],
              [5, "5 (Blue, SP)"],
            ]),
        ...(slim
          ? [campoNumero(datos, "pp", "Potion Pitcher Lv", [0, 5])]
          : []),
        campoNumero(datos, "pociones", "Learning Potion Lv", [0, 10]),
        campoNumero(datos, "vit", "Target VIT", [1, 999], {
          auto: true,
          nota: "Total VIT of who receives the potion. Empty: the character's.",
        }),
        campoNumero(datos, "int", "Target INT", [1, 999], {
          auto: true,
          nota: "Total INT of who receives the potion. It only matters for SP. Empty: the character's.",
        }),
        campoNumero(datos, "aspd", "Pitcher ASPD", [100, 190, 0.1], {
          nota: "The skill delay cannot be shorter than one attack.",
        }),
        ...(slim
          ? [
              campoNumero(datos, "dex", "Pitcher DEX", [1, 999], {
                nota: "Reduces the 1 s cast; instant at 150.",
              }),
            ]
          : [
              campoNumero(datos, "espiritu", "Alchemist Spirit base Lv", [0, 99], {
                nota: "The pitcher's base level if linked: +1% each. 0: not linked.",
              }),
            ]),
        campoNumero(datos, "retardo", "Delay reduction %", [0, 100], {
          nota: "A Poem of Bragi and equipment of the pitcher.",
        }),
        campoNumero(datos, "poder", "Pitcher heal bonus %", [0, 500]),
      ];
    }

    function montar() {
      salidas = { objetos: [], skills: {} };
      const encabezado = (texto, segundo) =>
        crear(
          "tr",
          {},
          crear("th", {}, texto),
          crear("th", {}, segundo),
          crear("th", {}, "Heals"),
          crear("th", {}, "Uses / s"),
          crear("th"),
        );
      const anadir = crear("button", {
        type: "button",
        className: "xro-anadir",
        textContent: "Add consumable",
      });
      anadir.addEventListener("click", () => {
        ajustes.objetos.push({ id: 547, rango: 0, hp: 0, sp: 0 });
        montar();
        alCambiar();
      });
      const natural = crear("input", {
        type: "checkbox",
        checked: ajustes.natural,
      });
      natural.addEventListener("change", () => {
        ajustes.natural = natural.checked;
        alCambiar();
      });
      salidas.total = crear("td", { colSpan: 5, className: "xro-total" });
      cuerpo.replaceChildren(
        crear(
          "div",
          { className: "xro-campos" },
          campoNumero(ajustes, "cada", "Seconds between uses", [0.1, 10, 0.05], {
            nota: "Full spam. In replays nobody keeps it below 0.3 s; the server limit is 0.1 s. It is also the shortest time between two casts of a pitcher.",
          }),
          campoLista(ajustes, "recuperaHp", "Increase HP Recovery Lv", conAuto(10)),
          campoLista(ajustes, "recuperaSp", "Increase SP Recovery Lv", conAuto(10)),
          campoLista(ajustes, "pociones", "Learning Potion Lv", conAuto(10)),
          crear(
            "label",
            { title: "Standing still and below 50% weight." },
            natural,
            " Natural regen",
          ),
        ),
        crear(
          "table",
          {},
          crear(
            "tbody",
            {},
            encabezado("Consumables", ""),
            ...ajustes.objetos.map(filaDeObjeto),
            crear("tr", {}, crear("td", { colSpan: 5 }, anadir)),
            encabezado("Skills", ""),
            filaDeSkill("pp", "Potion Pitcher", camposDeSkill("pp")),
            filaDeSkill("slim", "Slim Potion Pitcher", camposDeSkill("slim")),
            crear("tr", {}, salidas.total),
          ),
        ),
      );
    }

    function pintar(resultado) {
      const rango = ({ min, max }, que) =>
        max > 0
          ? `${min === max ? cifra(max) : `${cifra(min)}~${cifra(max)}`} ${que}`
          : "";
      const escribir = ({ cura, ritmo }, fuente) => {
        cura.textContent =
          [rango(fuente.cura.hp, "HP"), rango(fuente.cura.sp, "SP")]
            .filter(Boolean)
            .join(" + ") || "0";
        ritmo.textContent = cifra(fuente.porSegundo, 2);
      };
      salidas.objetos.forEach((salida, i) => {
        escribir(salida, resultado.objetos[i]);
      });
      for (const tipo of ["pp", "slim"]) {
        escribir(salidas.skills[tipo], resultado.skills[tipo]);
      }
      salidas.total.textContent = resultado.pj.frenesi
        ? "Frenzy: no items and no healing."
        : `Total: ${cifra(resultado.hp)} HP/s and ${cifra(resultado.sp, 1)} SP/s` +
          (ajustes.natural
            ? ` (${cifra(resultado.natural.hp)} HP/s and ${cifra(resultado.natural.sp, 1)} SP/s are natural regen)`
            : "");
      marca.textContent = resultado.potea ? "[Active]" : "";
    }

    montar();
    return {
      elemento,
      leer: () => ajustes,
      poner(nuevos) {
        ajustes = nuevos;
        montar();
      },
      pintar,
    };
  }

  // 114. El Custom Player es el monstruo 550 del sim, pero ClickB_Enemy pone
  // PvP a 1 con el 586, que aquí es Bangungot. Solo mientras corre, el Custom
  // Player lleva ese número.
  const ID_PVP_DEL_SIM = 586;

  // 115. Secciones plegables del sim: su estado y la función que las pinta. Con
  // una abierta, StAllCalc lee de sus controles.
  const SECCIONES = [
    ["n_SkillSW", "BufSW"],
    ["n_Skill3SW", "Buf3SW"],
    ["n_Skill4SW", "Buf4SW"],
    ["n_Skill6SW", "Buf6SW"],
    ["n_Skill7SW", "Buf7SW"],
    ["n_Skill8SW", "Buf8SW"],
    ["n_Skill9SW", "Buf9SW"],
    ["n_IjyouSW", "IjyouSW"],
    ["n_KyoukaSW", "EnemyKyoukaSW"],
    ["n_Skill10SW", "Buf10SW"],
  ];
  const PESTANA_DE_RESISTENCIAS = "12";

  // 115. Lo que hay en la página, para dejarla luego igual.
  function guardarPagina(form) {
    return {
      datos: window.SaveDataToArray(),
      secciones: SECCIONES.map(([estado]) => window[estado]),
      pestana: {
        valor: form.A_Kakutyou.value,
        campos: camposDePestana().map((campo) => campo.value),
      },
      bonos: visibleStatBonuses,
    };
  }

  const camposDePestana = () => [
    ...document.querySelectorAll("#A_KakutyouSel select, #A_KakutyouSel input"),
  ];

  function ponerPagina(form, { datos, secciones, pestana, bonos }) {
    const copia = structuredClone(datos);
    // Los bonos de un replay se devuelven al final, sin volver a deducirlos.
    copia[SAVE_SLOT.statBonusKnown] = 0;
    for (const [estado] of SECCIONES) {
      window[estado] = 0;
    }
    const antes = window.g_loadingData;
    const calcular = window.calc;
    // Cada módulo recalcula al cargar: basta con hacerlo una vez, al final.
    window.g_loadingData = 1;
    window.calc = () => {};
    try {
      window.LoadDataFromArray(copia);
      SECCIONES.forEach(([, pintar], i) => window[pintar](secciones[i]));
      form.A_Kakutyou.value = pestana.valor;
      window.SetOtherInfoTab();
      camposDePestana().forEach((campo, i) => {
        if (pestana.campos[i] !== undefined) {
          campo.value = pestana.campos[i];
        }
      });
    } finally {
      window.calc = calcular;
      visibleStatBonuses = bonos;
    }
    try {
      window.calc();
      window.calc();
    } finally {
      window.g_loadingData = antes;
    }
  }

  // 115. Tablas de la página que se copian para editar al Custom Player.
  const tablasDelPersonaje = (form) =>
    [
      document.getElementById("t_stats"),
      document.getElementById("t_equipment"),
      form.A_Kakutyou.closest("table"),
      document.getElementById("P_Skill0").closest("table"),
      ...[
        "SIENSKILL",
        "SP_SIEN05",
        "SP_SIEN02",
        "SP_SIEN01",
        "SP_SIEN04",
        "ID_ETC",
        "ID_ARG",
      ].map((id) => document.getElementById(id)),
    ].filter(Boolean);

  // Una copia que no hace nada por sí sola: cada control sabe a cuál imita.
  function copiarTabla(tabla, numero) {
    const copia = tabla.cloneNode(true);
    const originales = [tabla, ...tabla.querySelectorAll("*")];
    [copia, ...copia.querySelectorAll("*")].forEach((nodo, i) => {
      const original = originales[i];
      if (original.id) {
        nodo.dataset.xroId = original.id;
      }
      const actua =
        original.matches("select, input, button") ||
        original.hasAttribute("onclick");
      if (actua) {
        nodo.dataset.xroControl = `${numero}.${i}`;
      }
      if (original.matches("select, input")) {
        nodo.value = original.value;
        nodo.checked = original.checked;
        nodo.setAttribute(
          "aria-label",
          `Custom Player ${original.name || original.id}`,
        );
      }
      for (const { name } of [...nodo.attributes]) {
        if (name === "id" || name === "name" || name === "for" || /^on/i.test(name)) {
          nodo.removeAttribute(name);
        }
      }
    });
    copia.style.float = "none";
    return copia;
  }

  // Hace en el control de verdad lo que se hizo en su copia.
  function repetirEnLaPagina(form, control, { valor, marcado }) {
    const [numero, i] = control.split(".").map(Number);
    const tabla = tablasDelPersonaje(form)[numero];
    const original = [tabla, ...tabla.querySelectorAll("*")][i];
    if (!original) {
      return;
    }
    if (original.type === "checkbox") {
      if (original.checked !== marcado) {
        original.click();
      }
    } else if (original.matches("select, input:not([type=button])")) {
      original.value = valor;
      for (const tipo of ["input", "keyup", "change"]) {
        original.dispatchEvent(new Event(tipo, { bubbles: true }));
      }
    } else {
      original.click();
    }
  }

  // El personaje de la página, visto como enemigo.
  function leerRival(form) {
    const w = window;
    const conArco = !!w.Etc.IsRangedWeapon(w.n_A_WeaponType);
    return {
      ...leerPersonaje(),
      def: w.n_A_totalDEF,
      mdef: w.n_A_MDEF,
      hit: w.n_A_HIT,
      flee: w.n_A_FLEE,
      esquiva: w.n_A_LUCKY,
      segundosPorGolpe: w.n_A_ASPD,
      elemento: w.n_A_Bodyelement,
      tamano: form.A_adopted.checked ? 0 : 1,
      atk: [w.BK_n_A_DMG[0], w.BK_n_A_DMG[2]].map(Math.floor),
      conArco,
      elementoDelArma: w.n_A_Weapon_element,
      tok: structuredClone(w.n_tok),
      assumptio: !!w.n_A_Buf2[5],
      autoGuard: Number(w.n_A_Buf2[13]) || 0,
      defender: Number(w.n_A_Buf2[15]) || 0,
      energyCoat: Number(w.SkillSearch(58)) || 0,
    };
  }

  // Reducciones del equipo del rival, en el orden de battle_calc_cardfix y en
  // milésimas. Van tras las tuyas, como el resto de lo que resta el enemigo.
  function reducirPorRival(dano, rival) {
    const { Etc } = window;
    const { tok } = rival;
    const magia = window.n_rangedAtk === 2;
    if (magia && Number(tok[79]) === 1) {
      return 0;
    }
    const deLejos =
      window.n_rangedAtk === 1 || Number(window.n_A_WeaponType) === 10;
    // Tú, como atacante: Demi-Human, con tu elemento de armadura y tu tamaño.
    const yo = [];
    yo[2] = 7;
    yo[3] = 10 * window.n_A_Bodyelement + 1;
    yo[4] = document.forms.calcForm.A_adopted.checked ? 0 : 1;
    const pasos = [
      Etc.GetValueByElement(tok[51], window.n_A_Weapon_element),
      Etc.GetValueByTargetElement(tok[52], yo),
      Etc.GetValueByTargetSize(tok[61], yo),
      Etc.GetValueByTargetRace(tok[33], yo),
      Etc.GetValueByRace(tok[33], Etc.RC_NonBoss),
      deLejos || magia ? tok[78] : 0,
    ];
    const arreglo = pasos.reduce(
      (total, paso) => Math.trunc((total * (100 - (Number(paso) || 0))) / 100),
      1000,
    );
    let resto = arreglo === 1000 ? dano : Math.trunc((dano * arreglo) / 1000);
    if (rival.energyCoat && !magia) {
      resto -= parteDe(resto, 6 * rival.energyCoat);
    }
    return Math.max(0, resto);
  }

  // 113-116. Pociones, Custom Player con equipo y recuperación frente a daño.
  function addPoteoYRival(form) {
    const adicionales = document.getElementById("ID_ETC");
    const combate = form.B_Enemy.closest(".main");
    const monstruos = window.Monster.m_Monster;
    const CUSTOM_PLAYER = monstruos.findIndex(
      (monstruo) => monstruo?.[1] === "[Custom Player]",
    );
    if (!adicionales || !combate || CUSTOM_PLAYER < 0) {
      throw new Error("[XatiyaRO] Could not find the Custom Player controls.");
    }
    const crear = crearElemento;
    const fila = monstruos[CUSTOM_PLAYER];
    const FILA_VACIA = [...fila];

    // Con la página prestada al rival, nada de esto actúa.
    let prestada = false;
    const rival = { activo: false, pagina: null, pj: null };
    const elegido = () => Number(form.B_Enemy.value) === CUSTOM_PLAYER;
    const enCombate = () =>
      !prestada && rival.activo && !!rival.pj && elegido();

    document.head.append(
      crear("style", {
        textContent:
          ".xro-poteo table{width:100%;}" +
          ".xro-poteo th{text-align:left;padding:6px 4px 2px;white-space:nowrap;}" +
          ".xro-poteo td{padding:2px 4px;}" +
          ".xro-poteo input[type=number]{width:52px;text-align:center;}" +
          ".xro-poteo select{max-width:230px;}" +
          ".xro-campos{display:flex;flex-wrap:wrap;gap:4px 12px;padding:3px 0;}" +
          ".xro-campos label{white-space:nowrap;}" +
          ".xro-cura{white-space:nowrap;font-weight:bold;}" +
          ".xro-total{font-weight:bold;padding-top:6px !important;}" +
          "#XRO_Poteo{width:1010px;max-width:100%;}" +
          "#XRO_Aguante table.xro-aguante{width:100%;max-width:760px;}" +
          "#XRO_Aguante .xro-aguante td,#XRO_Aguante .xro-aguante th{" +
          "padding:3px 6px;text-align:left;vertical-align:top;}" +
          "#XRO_Aguante input[type=number]{width:60px;text-align:center;}" +
          // La página se ensancha con su contenido: esta sección no cuenta.
          "#XRO_Aguante{contain:inline-size;}" +
          "#XRO_Atacantes{width:100%;max-width:760px;margin-top:10px;}" +
          "#XRO_Atacantes table{width:100%;}" +
          "#XRO_Esclavos button{margin:0 4px 4px 0;}" +
          "#XRO_RivalPanel{margin-top:10px;}" +
          "#XRO_RivalUrl{width:460px;max-width:100%;}" +
          "#XRO_RivalEspejo>table{margin:0 0 8px;max-width:100%;}" +
          "#XRO_RivalEspejo [data-xro-id=t_stats]{font-weight:bold;}" +
          "#XRO_RivalEspejo [data-xro-id=XRO_StatBoard]{" +
          "display:flex;align-items:flex-start;width:100%;}" +
          "#XRO_RivalEspejo [data-xro-id=XRO_StatBoard]>table{flex:1 1 0;}" +
          "#XRO_RivalPanel>div{margin-bottom:8px;}" +
          "#XRO_RivalEspejo [data-xro-id=leftweapon]{" +
          "border-left:1px solid #999;border-right:1px solid #999;}",
      }),
    );

    // --- Interfaz ---------------------------------------------------------
    const miPoteo = crearPanelDePoteo({
      id: "XRO_Poteo",
      titulo: "Potions / HP and SP recovery",
      abierto: false,
      alCambiar: () => pintar(),
    });
    let despues = adicionales;
    while (
      despues.nextElementSibling &&
      despues.style.clear !== "both"
    ) {
      despues = despues.nextElementSibling;
    }
    despues.after(
      miPoteo.elemento,
      crear("div", { style: "clear: both;" }),
    );

    const suPoteo = crearPanelDePoteo({
      id: "XRO_RivalPoteo",
      titulo: "Custom Player: Potions / HP and SP recovery",
      abierto: true,
      alCambiar: () => pintar(),
    });
    const casilla = crear("input", {
      type: "checkbox",
      id: "XRO_RivalActivo",
    });
    const filaCasilla = crear(
      "div",
      { id: "XRO_RivalCasilla", hidden: true },
      casilla,
      crear(
        "label",
        { htmlFor: casilla.id },
        " Custom Player with its own equipment, stats and resistances",
      ),
    );
    const copiarMia = crear("button", {
      type: "button",
      id: "XRO_RivalCopiar",
      textContent: "Copy my build",
    });
    const partidas = crear("select", {
      id: "XRO_RivalPartida",
      ariaLabel: "Saved build",
    });
    const cargarPartida = crear("button", {
      type: "button",
      id: "XRO_RivalCargar",
      textContent: "Load saved build",
    });
    const enlace = crear("input", {
      type: "text",
      id: "XRO_RivalUrl",
      ariaLabel: "Custom Player build URL",
      placeholder: "Paste a build URL (https://www.xatiyaro.net/sim/#...)",
    });
    const cargarEnlace = crear("button", {
      type: "button",
      id: "XRO_RivalCargarUrl",
      textContent: "Load URL",
    });
    const avisoEnlace = crear("span", { id: "XRO_RivalAviso", role: "status" });
    const espejo = crear("div", { id: "XRO_RivalEspejo" });
    const panelRival = crear(
      "div",
      { id: "XRO_RivalPanel", hidden: true },
      crear(
        "div",
        {},
        copiarMia,
        " ",
        partidas,
        " ",
        cargarPartida,
        " Manual Edits on Enemy are added on top.",
      ),
      crear("div", {}, enlace, " ", cargarEnlace, " ", avisoEnlace),
      espejo,
      suPoteo.elemento,
    );
    const intervalo = crear("input", {
      type: "number",
      id: "XRO_IntervaloEnemigo",
      min: 0.05,
      max: 60,
      step: 0.01,
    });
    const origen = crear("span", { id: "XRO_IntervaloOrigen" });
    const cuerpoAguante = crear("tbody");
    const cajaAtacantes = crear("td", { className: "xro-poteo" });
    const seccion = crear(
      "div",
      { className: "main", id: "XRO_Aguante" },
      crear(
        "table",
        { className: "tborder xro-aguante" },
        crear(
          "thead",
          {},
          crear(
            "tr",
            {},
            crear(
              "td",
              { className: "subheader", colSpan: 3 },
              "Recovery vs damage ",
              crear(
                "div",
                { className: "right" },
                crear("label", {}, "Enemy attacks every ", intervalo, " s "),
                origen,
              ),
            ),
          ),
        ),
        cuerpoAguante,
      ),
      crear(
        "table",
        { className: "tborder", id: "XRO_Atacantes" },
        crear(
          "tbody",
          {},
          crear(
            "tr",
            {},
            crear("td", { className: "subheader" }, "Enemies attacking you"),
          ),
          crear("tr", {}, cajaAtacantes),
        ),
      ),
      filaCasilla,
      panelRival,
    );
    combate.after(crear("br"), seccion);

    // --- Enemigo ----------------------------------------------------------
    function ponerFila() {
      fila.splice(0, fila.length, ...FILA_VACIA);
      if (!rival.activo || !rival.pj) {
        return;
      }
      const { pj } = rival;
      const valores = {
        3: 10 * pj.elemento + 1,
        4: pj.tamano,
        5: pj.nivel,
        6: pj.maxHp,
        7: pj.vit,
        8: pj.agi,
        9: pj.int,
        10: pj.dex,
        11: pj.luk,
        12: pj.atk[0],
        13: Math.max(...pj.atk),
        14: pj.def,
        15: pj.mdef,
        20: pj.conArco ? 1 : 0,
      };
      Object.assign(fila, valores);
    }

    const clickEnemigo = window.ClickB_Enemy;
    window.ClickB_Enemy = function (...args) {
      const id = Number(form.B_Enemy.value);
      const actual = monstruos[id];
      const cambiar = id === CUSTOM_PLAYER || id === ID_PVP_DEL_SIM;
      if (!cambiar) {
        return clickEnemigo.apply(this, args);
      }
      actual[0] = id === CUSTOM_PLAYER ? ID_PVP_DEL_SIM : -1;
      try {
        return clickEnemigo.apply(this, args);
      } finally {
        actual[0] = id;
        window.n_B[0] = id;
        if (enCombate()) {
          sumarHitYFlee();
        }
      }
    };

    // El sim saca HIT y FLEE del nivel y los stats: falta lo del equipo.
    function sumarHitYFlee() {
      const { pj } = rival;
      const { n_B: enemigo } = window;
      const hit = pj.hit - (pj.nivel + pj.dex);
      enemigo[26] += hit;
      enemigo[22] += hit;
      window.n_B_HIT += hit;
      // -19: no puede esquivar (Stun, Frozen...).
      if (window.n_B_FLEE > 0) {
        const flee = pj.flee - (pj.nivel + pj.agi);
        enemigo[27] += flee;
        enemigo[21] += flee;
        window.n_B_FLEE += flee;
      }
      window.myInnerHtml("B_21", enemigo[21], 0);
      window.myInnerHtml("B_22", enemigo[22], 0);
    }

    // Los bufos del rival, donde el sim mira los del enemigo.
    function conBufos(accion) {
      const { pj } = rival;
      const bufos = window.n_B_KYOUKA;
      const antes = [...bufos];
      bufos[1] = bufos[1] || pj.assumptio;
      bufos[11] = Math.max(Number(bufos[11]) || 0, pj.autoGuard);
      bufos[13] = Math.max(Number(bufos[13]) || 0, pj.defender);
      try {
        return accion();
      } finally {
        bufos.splice(0, bufos.length, ...antes);
      }
    }
    const recortar = window.tPlusDamCut;
    window.tPlusDamCut = function (dano) {
      return enCombate()
        ? reducirPorRival(conBufos(() => recortar(dano)), rival.pj)
        : recortar(dano);
    };
    const autoGuard = window.tPlusAG;
    window.tPlusAG = function () {
      return enCombate() ? conBufos(() => autoGuard()) : autoGuard();
    };
    const esquivar = window.tPlusLucky;
    window.tPlusLucky = function (dano) {
      if (!enCombate()) {
        return esquivar(dano);
      }
      // El sim cuenta LUK / 10: falta el 1 de base y lo del equipo.
      const { esquiva, luk } = rival.pj;
      const falta = Math.max(0, esquiva - luk / 10);
      return (esquivar(dano) * (100 - Math.min(100, falta))) / 100;
    };
    // Su ataque básico va con el elemento de su arma.
    const danoRecibido = window.BattleHiDam;
    window.BattleHiDam = function (...args) {
      const select = form.B_AtkElem;
      if (
        !enCombate() ||
        Number(form.B_AtkSkill.value) !== 0 ||
        select.value !== "10"
      ) {
        return danoRecibido.apply(this, args);
      }
      select.value = String(rival.pj.elementoDelArma);
      try {
        return danoRecibido.apply(this, args);
      } finally {
        select.value = "10";
      }
    };

    // --- Página prestada --------------------------------------------------
    // Los datos del rival no llevan enemigo, debuffs ni ajustes de la página.
    function limpiarDatos(datos, mios) {
      const limpios = datos.slice(0, SAVE_SLOT_MIN_LENGTH);
      for (let i = 238; i < 420; i++) {
        // 303-362: "Manual Edits on Player" es del personaje.
        if (i < 303 || i > 362) {
          limpios[i] = 0;
        }
      }
      for (const i of [237, 239, 240, 425, 426, 427, 428, 429, 430, 431, 432]) {
        limpios[i] = mios[i];
      }
      limpios[246] = CUSTOM_PLAYER;
      limpios[434] = 0;
      limpios[435] = 10;
      limpios[SAVE_SLOT.instanceDifficulty] = 0;
      limpios[SAVE_SLOT.statBonusKnown] = 0;
      limpios[SAVE_SLOT.rivalBuild] = 0;
      limpios[SAVE_SLOT.rivalPoteo] = 0;
      limpios[SAVE_SLOT.poteo] = 0;
      return limpios;
    }

    const paginaNueva = (datos) => ({
      datos,
      secciones: SECCIONES.map(() => 0),
      pestana: { valor: PESTANA_DE_RESISTENCIAS, campos: [] },
      bonos: null,
    });

    // Carga al rival en la página, hace algo, lo mide, lo copia abajo y deja la
    // página como estaba. Todo seguido: no se llega a pintar.
    function conRival(accion = () => {}) {
      window.clearTimeout(pendiente);
      prestada = true;
      const mia = guardarPagina(form);
      const [ventanaX, ventanaY] = [window.scrollX, window.scrollY];
      const foco = document.activeElement?.dataset?.xroControl;
      try {
        if (!rival.pagina) {
          window.ResetState();
          rival.pagina = paginaNueva(window.SaveDataToArray());
        }
        rival.pagina.datos = limpiarDatos(rival.pagina.datos, mia.datos);
        ponerPagina(form, rival.pagina);
        accion();
        window.calc();
        rival.pagina = guardarPagina(form);
        rival.pagina.bonos = null;
        rival.pj = leerRival(form);
        espejo.replaceChildren(
          ...tablasDelPersonaje(form).map(copiarTabla),
        );
      } finally {
        ponerPagina(form, mia);
        prestada = false;
      }
      if (foco) {
        espejo
          .querySelector(`[data-xro-control="${foco}"]`)
          ?.focus({ preventScroll: true });
      }
      window.scrollTo(ventanaX, ventanaY);
      ponerFila();
      window.calc();
      pintar();
    }

    espejo.addEventListener("change", ({ target }) => {
      const control = target.dataset.xroControl;
      if (control) {
        const cambio = { valor: target.value, marcado: target.checked };
        conRival(() => repetirEnLaPagina(form, control, cambio));
      }
    });
    espejo.addEventListener("click", ({ target }) => {
      if (target.closest("select, input:not([type=button])")) {
        return;
      }
      const control = target.closest("[data-xro-control]")?.dataset.xroControl;
      if (control) {
        conRival(() => repetirEnLaPagina(form, control, {}));
      }
    });

    function activar(activo) {
      rival.activo = activo;
      casilla.checked = activo;
      mostrar();
      if (activo) {
        conRival();
      } else {
        ponerFila();
        window.calc();
      }
    }
    casilla.addEventListener("change", () => activar(casilla.checked));
    copiarMia.addEventListener("click", () => {
      rival.pagina = paginaNueva(window.SaveDataToArray());
      suPoteo.poner(cargarPoteo(guardarPoteo(miPoteo.leer())));
      conRival();
    });
    const leerPartida = (nombre) => {
      try {
        const datos = JSON.parse(window.localStorage.getItem(`Slot${nombre}`));
        return Array.isArray(datos) ? datos : null;
      } catch {
        return null;
      }
    };
    function listarPartidas() {
      const antes = partidas.value;
      partidas.replaceChildren(
        ...[...form.A_SaveSlotLocal.options]
          .filter(({ value }) => leerPartida(value))
          .map(({ text, value }) => new Option(text, value)),
      );
      partidas.value = antes;
      if (partidas.selectedIndex < 0) {
        partidas.selectedIndex = 0;
      }
      cargarPartida.disabled = !partidas.options.length;
      if (!partidas.options.length) {
        partidas.append(new Option("No saved builds", ""));
      }
    }
    partidas.addEventListener("pointerdown", listarPartidas);
    function cargarRival(datos) {
      suPoteo.poner(cargarPoteo(datos[SAVE_SLOT.poteo]));
      rival.pagina = paginaNueva(ensureSaveSlots(datos));
      conRival();
    }
    cargarPartida.addEventListener("click", () => {
      const datos = leerPartida(partidas.value);
      if (datos) {
        cargarRival(datos);
      }
    });

    // Vale el enlace entero o solo lo que va detrás de la almohadilla.
    function leerEnlace(texto) {
      const codigo = texto.trim().split(/[#?]/).pop().replace(/%3D/gi, "=");
      try {
        const datos = JSON.parse(
          window.JSONCrush.uncrush(window.atob(codigo)),
        );
        // Los primeros son nivel y clase: sin ellos no es una build.
        return Array.isArray(datos) && datos.length > 200 ? datos : null;
      } catch {
        return null;
      }
    }
    function ponerEnlace() {
      const datos = leerEnlace(enlace.value);
      avisoEnlace.textContent = datos ? "" : "That is not a build URL.";
      if (datos) {
        cargarRival(datos);
        enlace.value = "";
        avisoEnlace.textContent = "Build loaded.";
      }
    }
    cargarEnlace.addEventListener("click", ponerEnlace);
    enlace.addEventListener("input", () => {
      avisoEnlace.textContent = "";
    });
    enlace.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") {
        evento.preventDefault();
        ponerEnlace();
      }
    });

    function mostrar() {
      filaCasilla.hidden = !elegido();
      panelRival.hidden = !elegido() || !rival.activo;
      if (!panelRival.hidden) {
        listarPartidas();
      }
    }

    // --- Más enemigos encima ----------------------------------------------
    // Además del elegido: [{ id, cuantos, ms, esclavo }].
    let otros = [];
    // De quién son los esclavos puestos: al cambiar de enemigo se van con él.
    let amo = null;
    const cuantosOtros = () => otros.reduce((n, { cuantos }) => n + cuantos, 0);
    const TOPE_DEL_SIM = form.B_num.options.length;

    // El sim cuenta un solo tipo de enemigo; para la DEF y el FLEE que se
    // pierden al estar rodeado cuentan todos.
    function conAtacantes(total, accion) {
      const antes = form.B_num.selectedIndex;
      form.B_num.selectedIndex = Math.min(TOPE_DEL_SIM, total) - 1;
      try {
        return accion();
      } finally {
        form.B_num.selectedIndex = antes;
      }
    }

    // Otro monstruo pega con su ataque básico. Los debuffs, buffs y Manual Edits
    // on Enemy son del enemigo elegido; la dificultad de instancia, de todos.
    function comoEnemigo(id, accion) {
      const campos = [
        ["B_AtkSkill", "0"],
        ["B_AtkRange", "0"],
        ["B_AtkElem", "10"],
      ];
      const antes = campos.map(([nombre]) => form[nombre].value);
      const enemigo = form.B_Enemy.value;
      const listas = [window.n_B_IJYOU, window.n_B_KYOUKA, window.n_B_manual];
      const copias = listas.map((lista) => [...lista]);
      const secciones = ["n_IjyouSW", "n_KyoukaSW", "n_Skill10SW"];
      const abiertas = secciones.map((nombre) => window[nombre]);
      // Puede no estar en el desplegable si hay una región elegida.
      const opcion = new Option("", id);
      form.B_Enemy.append(opcion);
      try {
        form.B_Enemy.selectedIndex = opcion.index;
        campos.forEach(([nombre, valor]) => {
          form[nombre].value = valor;
        });
        listas.forEach((lista) => lista.fill(0));
        secciones.forEach((nombre) => {
          window[nombre] = 0;
        });
        return accion();
      } finally {
        opcion.remove();
        form.B_Enemy.value = enemigo;
        campos.forEach(([nombre], i) => {
          form[nombre].value = antes[i];
        });
        listas.forEach((lista, i) =>
          lista.splice(0, lista.length, ...copias[i]),
        );
        secciones.forEach((nombre, i) => {
          window[nombre] = abiertas[i];
        });
      }
    }

    const segundosDe = ({ id, ms }) => (ms || 1000 * retardoDe(id) || 1000) / 1000;

    // 120. Lo que pega el enemigo puesto con una skill, sin contar los golpes que
    // no dan: { medio, maximo }. `poder`: con Power Up (ATK x3 y HIT x2).
    const PRECISAS = new Set([444, 445, 475, 476, 481]);
    const VARIAS_VECES = { 125: 2, 131: 3 };
    // calc() las lee antes de que BattleHiDam las ponga: valen las de la vez
    // anterior, así que medir no puede cambiarlas.
    const DEL_ULTIMO_GOLPE = [
      "n_B_AtkSkill",
      "n_B_rangedAtk",
      "n_B_rangedMAtk",
      "n_B_ignoreFlee",
      "BskillHitNum",
      "n_B_HIT",
    ];
    // Con una skill puesta, calc() deja el Perfect Dodge en 0.
    let suerte = 0;
    const estado = window.StAllCalc;
    window.StAllCalc = function (...args) {
      const resultado = estado.apply(this, args);
      suerte = window.n_A_LUCKY;
      return resultado;
    };
    function golpeDeSkill([skill, nivel, magica], poder) {
      if (skill === -1) {
        return { medio: nivel, maximo: nivel };
      }
      const { B_AtkSkill: lista } = form;
      const filaPuesta = monstruos[window.n_B[0]];
      const elegida = lista.selectedIndex;
      const elemento = form.B_AtkElem.value;
      const enemigo = [...window.n_B];
      const antes = filaPuesta[24];
      const hit = window.n_B_HIT;
      const ultimo = DEL_ULTIMO_GOLPE.map((nombre) => window[nombre]);
      const opcion = new Option("", skill);
      // El sim lee el nivel en la fila del monstruo, según el puesto en la lista.
      lista.add(opcion, 1);
      const campo = document.createElement("input");
      campo.type = "hidden";
      campo.name = "BSkillSubNum";
      campo.value = VARIAS_VECES[skill] ?? 1;
      const suyo = document.getElementsByName(campo.name)[0];
      suyo?.removeAttribute("name");
      form.append(campo);
      try {
        lista.selectedIndex = skill ? 1 : 0;
        if (skill) {
          // El elemento elegido a mano es el del golpe básico.
          form.B_AtkElem.value = "10";
        }
        filaPuesta[24] = nivel;
        if (poder) {
          window.n_B[12] *= 3;
          window.n_B[13] *= 3;
        }
        const golpe = window.BattleHiDam();
        const porCien = skill ? 100 : nivel;
        const veces = Math.max(1, Number(window.BskillHitNum) || 1);
        const deMagia = !!Number(window.n_B_rangedMAtk) || !!magica;
        const maximo = (Math.max(0, window.w_HiDam[6]) * veces * porCien) / 100;
        let medio = (Math.max(0, golpe) * veces * porCien) / 100;
        if (!deMagia) {
          let flee = window.n_A_FLEE + 20 - hit * (poder ? 2 : 1);
          flee = Math.min(95, Math.max(5, flee));
          if (PRECISAS.has(skill)) {
            flee = 0;
          }
          if (window.n_A_Buf6[3] && window.n_B_rangedAtk) {
            flee = 75;
          }
          medio *= (100 - flee) / 100;
          if (!skill && porCien === 100) {
            medio *= (100 - Math.min(100, suerte)) / 100;
          }
          medio *= window.w_AG[window.n_A_Buf2[13] || 0] / 100;
          if (window.n_A_WeaponType === 3) {
            const parrying = window.SkillSearch(255);
            medio *= parrying ? (80 - 3 * parrying) / 100 : 1;
          }
          medio *= (100 - 7.5 * window.SkillSearch(287)) / 100;
        }
        return { medio, maximo };
      } finally {
        campo.remove();
        suyo?.setAttribute("name", "BSkillSubNum");
        opcion.remove();
        lista.selectedIndex = elegida;
        form.B_AtkElem.value = elemento;
        filaPuesta[24] = antes;
        window.n_B.splice(0, window.n_B.length, ...enemigo);
        DEL_ULTIMO_GOLPE.forEach((nombre, i) => {
          window[nombre] = ultimo[i];
        });
      }
    }

    const BASICO = [0, 100, 0];
    const nombreDeSkill = ([skill, nivel, , nombre]) =>
      nombre ?? `${window.Skill.m_Skill[skill][2].split(" / ").pop()} Lv ${nivel}`;

    // Lo que quita el enemigo puesto en cada tramo de su vida, golpe a golpe.
    // `segundos` solo cambia el ritmo de los golpes básicos.
    function tramosDe(id, segundos) {
      const { ms, tramos } = RITMO_DE_MONSTRUO.get(id);
      const medidos = new Map();
      const golpe = (skill, poder) => {
        const clave = `${skill}/${poder}`;
        if (!medidos.has(clave)) {
          const datos = skill ? SKILLS_DE_MONSTRUO[skill - 1] : BASICO;
          medidos.set(clave, golpeDeSkill(datos, poder));
        }
        return medidos.get(clave);
      };
      return tramos.map(([tope, ...usos], i) => {
        const partes = [];
        for (let j = 0; j < usos.length; j += 3) {
          const [skill, normales, fuertes] = usos.slice(j, j + 3);
          const ritmo = skill ? 1 : ms / (1000 * segundos);
          const suyos = [
            [normales, false],
            [fuertes, true],
          ].filter(([veces]) => veces);
          const dps = suyos.reduce(
            (suma, [veces, poder]) =>
              suma + (veces * ritmo * golpe(skill, poder).medio) / 1000,
            0,
          );
          partes.push({
            nombre: skill
              ? nombreDeSkill(SKILLS_DE_MONSTRUO[skill - 1])
              : "Basic attack",
            usos: ((normales + fuertes) * ritmo) / 1000,
            conPoder: fuertes / (normales + fuertes),
            maximo: Math.max(
              ...suyos.map(([, poder]) => golpe(skill, poder).maximo),
            ),
            dps,
          });
        }
        return {
          tope,
          ancho: tope - (tramos[i + 1]?.[0] ?? 0),
          partes,
          dps: partes.reduce((suma, parte) => suma + parte.dps, 0),
        };
      });
    }
    const tramoCon = (tramos, vida) =>
      tramos.findLast(({ tope }) => tope >= vida) ?? tramos[0];

    // De los que no hay datos se usa lo que las skills suben el daño, de media, a
    // los ocho de su clase con el nivel más parecido.
    const TRAMOS_TIPO = [100, 80, 50, 30];
    const clase = (monstruo) => (monstruo[19] ? 1 : 0);
    const parecidos = (id) => {
      const suyo = monstruos[id];
      return [...RITMO_DE_MONSTRUO.keys()]
        .filter(
          (otro) =>
            monstruos[otro] &&
            clase(monstruos[otro]) === clase(suyo) &&
            RITMO_DE_MONSTRUO.get(otro).tramos[0].length > 4,
        )
        .sort(
          (a, b) =>
            Math.abs(monstruos[a][5] - suyo[5]) -
              Math.abs(monstruos[b][5] - suyo[5]) || a - b,
        )
        .slice(0, 8);
    };
    let subidas = new Map();
    function subidaTipo(id) {
      if (!subidas.has(id)) {
        const suyos = parecidos(id).map((otro) =>
          comoEnemigo(otro, () => {
            window.ClickB_Enemy();
            const basico = golpeDeSkill(BASICO, false).medio;
            const { ms } = RITMO_DE_MONSTRUO.get(otro);
            const tramos = tramosDe(otro, ms / 1000);
            return TRAMOS_TIPO.map((vida) =>
              basico ? (tramoCon(tramos, vida).dps * ms) / 1000 / basico : 1,
            );
          }),
        );
        // La mediana: un solo monstruo desmedido no arrastra a los demás.
        subidas.set(
          id,
          TRAMOS_TIPO.map((_, i) => {
            const orden = suyos.map((uno) => uno[i]).sort((a, b) => a - b);
            const mitad = orden.length / 2;
            return (
              (orden[Math.floor(mitad)] + orden[Math.ceil(mitad) - 1]) / 2
            );
          }),
        );
        window.ClickB_Enemy();
      }
      return subidas.get(id);
    }

    // Lo que quita por segundo el enemigo puesto: ahora, en su último tramo
    // de vida (`alFinal`, desde `pocaVida` %; 100 si no cambia) y su golpe
    // más fuerte. Sin skills, o con una elegida a mano, solo ese ataque.
    let conSkills = true;
    let vidaElegida = 0; // 0: media de toda la pelea.
    function ritmoDe(id, segundos, medido, suelto) {
      const fijo = {
        dps: medido.medio / segundos,
        alFinal: medido.medio / segundos,
        pocaVida: 100,
        fuerte: { nombre: "Basic attack", maximo: medido.maximo },
        partes: [],
        origen: "",
      };
      if (!conSkills || suelto || id === CUSTOM_PLAYER) {
        return fijo;
      }
      if (!RITMO_DE_MONSTRUO.has(id)) {
        const subida = subidaTipo(id);
        const dps = (vida) =>
          fijo.dps * subida[TRAMOS_TIPO.findLastIndex((tope) => tope >= vida)];
        const media = TRAMOS_TIPO.reduce(
          (suma, tope, i) =>
            suma +
            (fijo.dps * subida[i] * (tope - (TRAMOS_TIPO[i + 1] ?? 0))) / 100,
          0,
        );
        return {
          ...fijo,
          dps: vidaElegida ? dps(vidaElegida) : media,
          alFinal: dps(1),
          pocaVida: TRAMOS_TIPO.at(-1),
          origen: "no data: average of similar monsters",
        };
      }
      const tramos = tramosDe(id, segundos);
      const media = tramos.reduce(
        (suma, { dps, ancho }) => suma + (dps * ancho) / 100,
        0,
      );
      const partes = tramos.flatMap((tramo) =>
        tramo.partes.map((parte) => ({ ...parte, tramo })),
      );
      return {
        dps: vidaElegida ? tramoCon(tramos, vidaElegida).dps : media,
        alFinal: tramoCon(tramos, 1).dps,
        pocaVida: tramoCon(tramos, 1).tope,
        fuerte: partes.reduce((a, b) => (b.maximo > a.maximo ? b : a)),
        partes: tramos,
        origen: RITMO_MEDIDO.has(id) ? "measured in replays" : "Hercules",
      };
    }

    // Lo que hace cada uno de los demás. El motor tiene que venir de un cálculo
    // con todos los atacantes; se le deja puesto el último.
    const medirOtros = () =>
      otros.map((otro) =>
        comoEnemigo(otro.id, () => {
          window.ClickB_Enemy();
          const golpe = golpeDeSkill(BASICO, false);
          return { ...golpe, ...ritmoDe(otro.id, segundosDe(otro), golpe, false) };
        }),
      );
    const porSegundo = (medidas, cual = "dps") =>
      otros.reduce(
        (suma, { cuantos }, i) => suma + cuantos * medidas[i][cual],
        0,
      );
    // El elegido, con todo lo que tenga puesto.
    function medirElegido(segundos) {
      const id = Number(form.B_Enemy.value);
      const medido = medirRecibido();
      const suelto = Number(form.B_AtkSkill.value) !== 0;
      return { ...medido, ...ritmoDe(id, segundos, medido, suelto) };
    }
    const deGolpe = (medidas) =>
      otros.reduce((suma, { cuantos }, i) => suma + cuantos * medidas[i].maximo, 0);

    const conNombre = monstruos
      .map((monstruo, id) => [id, monstruo?.[1]])
      .filter(([id, nombre]) => nombre && id !== CUSTOM_PLAYER)
      .sort(([, a], [, b]) => a.localeCompare(b));
    const plantillas = crear("div", { id: "XRO_Esclavos" });
    const filasOtros = crear("tbody");
    const anadirOtro = crear("button", {
      type: "button",
      id: "XRO_AtacanteAnadir",
      textContent: "Add enemy",
    });
    const vaciarOtros = crear("button", {
      type: "button",
      id: "XRO_AtacantesVaciar",
      textContent: "Remove all",
    });
    const casillaSkills = crear("input", {
      type: "checkbox",
      id: "XRO_ConSkills",
      checked: true,
    });
    casillaSkills.addEventListener("change", () => {
      conSkills = casillaSkills.checked;
      pintar();
    });
    const vidaEnemiga = crear("select", { id: "XRO_VidaEnemiga" });
    vidaEnemiga.append(
      new Option("average of the whole fight", 0),
      ...[100, 75, 50, 25, 10].map((vida) => new Option(`at ${vida}%`, vida)),
    );
    vidaEnemiga.addEventListener("change", () => {
      vidaElegida = Number(vidaEnemiga.value);
      pintar();
    });
    function ponerOpciones(skills, vida) {
      conSkills = skills;
      casillaSkills.checked = skills;
      vidaEnemiga.value = String(vida);
      if (vidaEnemiga.selectedIndex < 0) {
        vidaEnemiga.selectedIndex = 0;
      }
      vidaElegida = Number(vidaEnemiga.value);
    }
    const tablaSkills = crear("tbody");
    const detalleSkills = crear(
      "details",
      { id: "XRO_SkillsEnemigas" },
      crear("summary", {}, "Skills counted"),
      crear("table", {}, tablaSkills),
    );

    // Una fila por ataque y tramo de vida, del que más quita al que menos.
    function pintarSkills(todos) {
      const filas = todos.flatMap(([nombre, { partes, origen }]) => [
        crear(
          "tr",
          {},
          crear(
            "td",
            { colSpan: 5 },
            crear("b", {}, nombre),
            origen ? ` (${origen})` : " (basic attack only)",
          ),
        ),
        ...partes.flatMap(({ tope, ancho, partes: suyas }) =>
          [...suyas]
            .sort((a, b) => b.dps - a.dps)
            .map((parte) =>
              crear(
                "tr",
                {},
                crear("td", {}, `${tope}-${tope - ancho}%`),
                crear(
                  "td",
                  {},
                  parte.nombre +
                    (parte.conPoder >= 0.01
                      ? ` (Power Up ${cifra(100 * parte.conPoder)}% of the time)`
                      : ""),
                ),
                crear("td", {}, cifra(60 * parte.usos, 1)),
                crear("td", {}, cifra(parte.maximo)),
                crear("td", {}, cifra(parte.dps)),
              ),
            ),
        ),
      ]);
      tablaSkills.replaceChildren(
        crear(
          "tr",
          {},
          ...["Enemy HP", "Attack", "Per minute", "Hardest", "HP/s"].map(
            (titulo) => crear("th", {}, titulo),
          ),
        ),
        ...filas,
      );
    }

    cajaAtacantes.append(
      crear(
        "div",
        { className: "xro-campos" },
        crear("label", {}, casillaSkills, " Count their skills"),
        crear("label", {}, "Enemy HP ", vidaEnemiga),
      ),
      plantillas,
      crear("table", {}, filasOtros),
      crear("div", {}, anadirOtro, " ", vaciarOtros),
      detalleSkills,
    );
    let salidasOtros = [];

    function cambiarOtros(nuevos) {
      otros = nuevos.slice(0, ATACANTES_MAXIMOS);
      montarOtros();
      window.calc();
    }
    anadirOtro.addEventListener("click", () => {
      const id = elegido() ? conNombre[0][0] : Number(form.B_Enemy.value);
      cambiarOtros([...otros, { id, cuantos: 1, ms: 0, esclavo: false }]);
    });
    vaciarOtros.addEventListener("click", () => cambiarOtros([]));

    function campoDeAtacante(clase, opciones, valor, alCambiar) {
      const campo = crear("input", { type: "number", value: valor, ...opciones });
      campo.dataset.campo = clase;
      campo.addEventListener("change", () => {
        const numero = parseFloat(campo.value) || 0;
        alCambiar(Math.min(opciones.max, Math.max(0, numero)));
        window.calc();
      });
      return campo;
    }

    // La primera fila es el enemigo elegido, con el número de enemigos del sim.
    const cuantosIguales = crear("input", {
      type: "number",
      min: 1,
      max: TOPE_DEL_SIM,
      ariaLabel: "How many of the selected enemy",
    });
    cuantosIguales.dataset.campo = "iguales";
    cuantosIguales.addEventListener("change", () => {
      const n = Math.round(parseFloat(cuantosIguales.value)) || 1;
      form.B_num.selectedIndex = Math.min(TOPE_DEL_SIM, Math.max(1, n)) - 1;
      window.calc();
    });
    const nombreElegido = crear("b");
    const suSalida = {
      segundos: crear("td"),
      golpe: crear("td", { className: "xro-cura" }),
      dps: crear("td", { className: "xro-cura" }),
      alFinal: crear("td", { className: "xro-cura" }),
    };

    function montarOtros() {
      salidasOtros = [];
      const filas = otros.map((otro) => {
        const elegir = crear("select", { ariaLabel: "Enemy" });
        elegir.append(...conNombre.map(([id, nombre]) => new Option(nombre, id)));
        elegir.dataset.campo = "atacante";
        elegir.value = String(otro.id);
        elegir.addEventListener("change", () => {
          Object.assign(otro, { id: Number(elegir.value), ms: 0, esclavo: false });
          cambiarOtros(otros);
        });
        const cuantos = campoDeAtacante(
          "cuantos",
          { min: 1, max: 99, ariaLabel: "How many" },
          otro.cuantos,
          (n) => {
            otro.cuantos = Math.max(1, Math.round(n));
            cuantos.value = otro.cuantos;
          },
        );
        const segundos = campoDeAtacante(
          "segundos",
          { min: 0, max: 60, step: 0.01, ariaLabel: "Seconds between attacks" },
          otro.ms ? otro.ms / 1000 : "",
          (n) => {
            otro.ms = n && Math.max(50, Math.round(1000 * n));
            segundos.value = otro.ms ? otro.ms / 1000 : "";
          },
        );
        segundos.placeholder = cifra(segundosDe({ id: otro.id }), 2);
        if (!retardoDe(otro.id)) {
          segundos.title = "Unknown attack delay: 1 s assumed";
        }
        const quitar = crear("button", {
          type: "button",
          textContent: "×",
          title: "Remove",
          ariaLabel: "Remove enemy",
        });
        quitar.addEventListener("click", () =>
          cambiarOtros(otros.filter((uno) => uno !== otro)),
        );
        const golpe = crear("td", { className: "xro-cura" });
        const dps = crear("td", { className: "xro-cura" });
        const alFinal = crear("td", { className: "xro-cura" });
        salidasOtros.push({ golpe, dps, alFinal });
        return crear(
          "tr",
          {},
          crear("td", {}, elegir),
          crear("td", {}, cuantos),
          crear("td", {}, segundos),
          golpe,
          dps,
          alFinal,
          crear("td", {}, quitar),
        );
      });
      filasOtros.replaceChildren(
        crear(
          "tr",
          {},
          ...[
            "Enemy",
            "How many",
            "Seconds / attack",
            "Basic hit",
            "HP/s",
            "HP/s at low HP",
            "",
          ].map((titulo) => crear("th", {}, titulo)),
        ),
        crear(
          "tr",
          { id: "XRO_AtacanteElegido" },
          crear("td", {}, nombreElegido),
          crear("td", {}, cuantosIguales),
          suSalida.segundos,
          suSalida.golpe,
          suSalida.dps,
          suSalida.alFinal,
          crear("td"),
        ),
        ...filas,
      );
      anadirOtro.disabled = otros.length >= ATACANTES_MAXIMOS;
      vaciarOtros.disabled = !otros.length;
    }

    // Los botones de esclavos del enemigo elegido, uno por tanda.
    function ofrecerEsclavos() {
      const id = Number(form.B_Enemy.value);
      if (amo === id) {
        return;
      }
      const cambio = amo !== null;
      amo = id;
      const tandas = ESCLAVOS.get(id) ?? [];
      plantillas.replaceChildren(
        ...(tandas.length ? [`Slaves of ${nombreDe(id)}: `] : []),
        ...tandas.map((tanda) => {
          const esclavos = [];
          for (let i = 0; i < tanda.length; i += 2) {
            esclavos.push({
              id: tanda[i],
              cuantos: tanda[i + 1],
              ms: 0,
              esclavo: true,
            });
          }
          const boton = crear("button", {
            type: "button",
            textContent: `Add ${esclavos
              .map((uno) => `${uno.cuantos} ${nombreDe(uno.id)}`)
              .join(" + ")}`,
          });
          boton.addEventListener("click", () => {
            const nuevos = new Set(esclavos.map((uno) => uno.id));
            cambiarOtros([
              ...otros.filter((uno) => !uno.esclavo || !nuevos.has(uno.id)),
              ...esclavos.map((uno) => ({ ...uno })),
            ]);
          });
          return boton;
        }),
      );
      if (cambio && otros.some(({ esclavo }) => esclavo)) {
        cambiarOtros(otros.filter(({ esclavo }) => !esclavo));
      }
    }

    // --- Recuperación frente a daño ---------------------------------------
    let intervaloPropio = 0;
    const nombreDe = (id) => monstruos[id]?.[1];
    const retardoDe = (id) => (RITMO_DE_MONSTRUO.get(id)?.ms ?? 0) / 1000;
    function segundosDelEnemigo() {
      if (intervaloPropio) {
        return [intervaloPropio, "(yours; empty it for auto)"];
      }
      if (enCombate()) {
        return [rival.pj.segundosPorGolpe, "(its ASPD)"];
      }
      const retardo = retardoDe(Number(form.B_Enemy.value));
      return retardo
        ? [retardo, "(monster database)"]
        : [1, "(unknown: assumed, type it)"];
    }
    intervalo.addEventListener("change", () => {
      const valor = parseFloat(intervalo.value);
      intervaloPropio = valor > 0 ? Math.max(0.05, valor) : 0;
      pintar();
    });

    const leerNumero = (id) =>
      parseFloat(document.getElementById(id)?.textContent) || 0;
    // Daño por golpe con `n` enemigos encima: a partir de tres bajan DEF y Flee.
    const medirRecibido = () => ({
      medio: leerNumero("B_Ave2Atk"),
      maximo: leerNumero("B_MaxAtk"),
    });
    function cuantosAguanta(hp, segundos, maxHp) {
      const aparte = cuantosOtros();
      const medidas = new Map();
      const medir = (n) => {
        if (!medidas.has(n)) {
          conAtacantes(n + aparte, calcular);
          const uno = medirElegido(segundos);
          const suyas = medirOtros();
          medidas.set(n, {
            dps: n * uno.dps + porSegundo(suyas),
            maximo: n * uno.maximo + deGolpe(suyas),
          });
        }
        return medidas.get(n);
      };
      // El mayor número de enemigos que cumple algo que solo empeora con más.
      const mayor = (cumple) => {
        let [bien, mal] = [0, TOPE_DEL_SIM + 1];
        while (mal - bien > 1) {
          const medio = Math.floor((bien + mal) / 2);
          if (cumple(medio)) {
            bien = medio;
          } else {
            mal = medio;
          }
        }
        return bien;
      };
      try {
        return {
          seguido: mayor((n) => medir(n).dps <= hp),
          deGolpe: mayor((n) => medir(n).maximo < maxHp),
        };
      } finally {
        recalcular();
      }
    }
    const recalcular = () =>
      conAtacantes(form.B_num.selectedIndex + 1 + cuantosOtros(), calcular);

    const duracion = (segundos) =>
      segundos >= 3600 ? "more than 1 h" : `${cifra(segundos, 1)} s`;
    const linea = (id, titulo, ...textos) => {
      const celdas = textos.map((texto) => crear("td", {}, texto));
      return crear("tr", { id }, crear("th", {}, titulo), ...celdas);
    };

    function pintar() {
      window.clearTimeout(pendiente);
      if (prestada) {
        return;
      }
      mostrar();
      ofrecerEsclavos();
      const mio = calcularPoteo(miPoteo.leer(), leerPersonaje());
      miPoteo.pintar(mio);
      const [segundos, texto] = segundosDelEnemigo();
      if (document.activeElement !== intervalo) {
        intervalo.value = intervaloPropio || "";
      }
      intervalo.placeholder = cifra(segundos, 2);
      origen.textContent = texto;

      const encima = form.B_num.selectedIndex + 1;
      const total = encima + cuantosOtros();
      // Antes de medir a los demás: usa lo que el sim ha dejado en la página.
      const tuDps = window.n_Delay[0] ? 0 : leerNumero("AveSecondATK");
      const espera = Number(window.wDelay) || 0;
      const especial = !!window.n_Delay[0];
      subidas = new Map();
      const elegidoAhora = medirElegido(segundos);
      const medidas = medirOtros();
      if (otros.length || conSkills) {
        recalcular();
      }
      const recibido = encima * elegidoAhora.dps + porSegundo(medidas);
      const alFinal =
        encima * elegidoAhora.alFinal + porSegundo(medidas, "alFinal");
      // Por debajo de este % están todos en su último tramo.
      const pocaVida = Math.min(
        elegidoAhora.pocaVida,
        ...medidas.map((medida) => medida.pocaVida),
      );
      const neto = mio.hp - recibido;
      const enemigos = total === 1 ? "1 enemy" : `${total} enemies`;
      nombreElegido.textContent = nombreDe(Number(form.B_Enemy.value));
      if (document.activeElement !== cuantosIguales) {
        cuantosIguales.value = encima;
      }
      suSalida.segundos.textContent = cifra(segundos, 2);
      const escribir = (salida, cuantos, medida) => {
        salida.golpe.textContent = cifra(medida.medio);
        salida.dps.textContent = cifra(cuantos * medida.dps);
        salida.alFinal.textContent =
          medida.pocaVida < 100
            ? `${cifra(cuantos * medida.alFinal)} (HP ≤ ${medida.pocaVida}%)`
            : "-";
      };
      escribir(suSalida, encima, elegidoAhora);
      salidasOtros.forEach((salida, i) =>
        escribir(salida, otros[i].cuantos, medidas[i]),
      );
      const todos = [
        [nombreDe(Number(form.B_Enemy.value)), elegidoAhora],
        ...otros.map(({ id }, i) => [nombreDe(id), medidas[i]]),
      ];
      pintarSkills(todos);
      const [quien, { fuerte }] = todos.reduce((a, b) =>
        b[1].fuerte.maximo > a[1].fuerte.maximo ? b : a,
      );
      // Medirlo son varios cálculos: solo si hay algo con lo que potear.
      const aguanta = mio.potea
        ? cuantosAguanta(mio.hp, segundos, mio.pj.maxHp)
        : null;
      const tope = (n) => (n >= TOPE_DEL_SIM ? `${TOPE_DEL_SIM} or more` : String(n));

      const su = enCombate()
        ? calcularPoteo(suPoteo.leer(), rival.pj)
        : null;
      let columna = Array(5).fill(null);
      if (su) {
        suPoteo.pintar(su);
        const efectivo = tuDps - su.hp;
        columna = especial
          ? [
              `${cifra(su.hp)} HP/s, ${cifra(su.sp, 1)} SP/s`,
              "The simulator gives no DPS for this skill",
              "-",
              "-",
              "-",
            ]
          : [
              `${cifra(su.hp)} HP/s, ${cifra(su.sp, 1)} SP/s`,
              `${cifra(tuDps)} HP/s (your DPS)`,
              efectivo > 0
                ? `Loses ${cifra(efectivo)} HP/s`
                : `Loses nothing: recovers ${cifra(-efectivo)} HP/s more than you deal`,
              efectivo > 0
                ? `Dies in ${duracion(rival.pj.maxHp / efectivo)}`
                : "Only dies to a burst",
              `${cifra(tuDps * espera)} per hit every ${cifra(espera, 2)} s, ` +
                `heals ${cifra(su.hp * espera)}: ` +
                `${cifra(Math.max(0, efectivo * espera))} effective`,
            ];
      }
      const filas = [
        [
          "XRO_AguanteCura",
          "Recovery",
          `${cifra(mio.hp)} HP/s, ${cifra(mio.sp, 1)} SP/s`,
          columna[0],
        ],
        [
          "XRO_AguanteDano",
          "Damage received",
          `${cifra(recibido)} HP/s from ${enemigos}` +
            (alFinal > recibido * 1.02 && !vidaElegida
              ? ` (${cifra(alFinal)} with HP ≤ ${pocaVida}%)`
              : ""),
          columna[1],
        ],
        [
          "XRO_AguanteNeto",
          "Effective result",
          neto >= 0
            ? `Loses nothing: ${cifra(neto)} HP/s to spare`
            : `Loses ${cifra(-neto)} HP/s`,
          columna[2],
        ],
        [
          "XRO_AguanteFin",
          "Outcome",
          neto >= 0
            ? "You hold"
            : `You die in ${duracion(mio.pj.maxHp / -neto)}`,
          columna[3],
        ],
        [
          "XRO_AguanteFuerte",
          "Hardest hit you take",
          `${cifra(fuerte.maximo)}: ${quien}, ${fuerte.nombre}` +
            (fuerte.maximo >= mio.pj.maxHp ? " (kills you)" : ""),
          su ? "" : null,
        ],
        ...(su
          ? [["XRO_AguanteGolpe", "Your average hit", "-", columna[4]]]
          : []),
        [
          "XRO_AguanteCuantos",
          "Equal enemies you can hold",
          !aguanta
            ? "Add consumables or pitchers in “Potions / HP and SP recovery”"
            : `${tope(aguanta.seguido)}` +
              (otros.length ? ` besides the other ${cuantosOtros()}` : "") +
              (aguanta.deGolpe < aguanta.seguido
                ? ` on average, but if they all hit for the maximum at once, only ${aguanta.deGolpe}`
                : ""),
          su ? "" : null,
        ],
      ];
      cuerpoAguante.replaceChildren(
        crear(
          "tr",
          {},
          crear("th"),
          crear("th", {}, "You"),
          ...(su ? [crear("th", {}, "Custom Player")] : []),
        ),
        ...filas.map(([id, titulo, ...textos]) =>
          linea(id, titulo, ...textos.filter((celda) => celda !== null)),
        ),
      );
    }

    // Va aparte y tras una pausa: "Auto adjust stats" encadena miles de calc().
    let pendiente = 0;
    const calcular = window.calc;
    window.calc = function (...args) {
      const accion = () => calcular.apply(this, args);
      if (prestada) {
        return accion();
      }
      const resultado = otros.length
        ? conAtacantes(form.B_num.selectedIndex + 1 + cuantosOtros(), accion)
        : accion();
      window.clearTimeout(pendiente);
      pendiente = window.setTimeout(pintar, 150);
      return resultado;
    };
    montarOtros();

    // --- Guardado ---------------------------------------------------------
    // Casi todo son ceros: solo se guarda [posición, valor, ...].
    const comprimir = (datos) =>
      datos.flatMap((valor, i) =>
        Number(valor) || typeof valor === "string" ? [i, Number(valor) || 0] : [],
      );
    function descomprimir(guardado) {
      const datos = ensureSaveSlots([]);
      for (let i = 0; i + 1 < guardado.length; i += 2) {
        const posicion = Number(guardado[i]);
        if (Number.isInteger(posicion) && posicion >= 0 && posicion < datos.length) {
          datos[posicion] = Number(guardado[i + 1]) || 0;
        }
      }
      return datos;
    }

    const guardar = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const datos = ensureSaveSlots(guardar.apply(this, args));
      if (!prestada) {
        datos[SAVE_SLOT.poteo] = guardarPoteo(miPoteo.leer());
        const conBuild = rival.activo && rival.pagina;
        datos[SAVE_SLOT.rivalBuild] = conBuild
          ? comprimir(rival.pagina.datos)
          : 0;
        datos[SAVE_SLOT.rivalPoteo] = conBuild
          ? guardarPoteo(suPoteo.leer())
          : 0;
        // Con lo de siempre, los datos siguen midiendo lo de siempre.
        const opciones = [
          [SAVE_SLOT.sinSkills, conSkills ? 0 : 1],
          [SAVE_SLOT.vidaEnemiga, vidaElegida],
        ];
        for (const [posicion, valor] of opciones.filter(([, valor]) => valor)) {
          while (datos.length <= posicion) {
            datos.push(0);
          }
          datos[posicion] = valor;
        }
        if (otros.length) {
          while (datos.length < SAVE_SLOT.atacantes) {
            datos.push(0);
          }
          datos.splice(
            SAVE_SLOT.atacantes,
            ATACANTES_MAXIMOS * DATOS_POR_ATACANTE,
            ...otros.flatMap(({ id, cuantos, ms, esclavo }) => [
              id,
              cuantos,
              ms,
              esclavo ? 1 : 0,
            ]),
          );
        }
      }
      return datos;
    };

    function leerOtros(datos) {
      const leidos = [];
      for (let i = 0; i < ATACANTES_MAXIMOS; i++) {
        const desde = SAVE_SLOT.atacantes + i * DATOS_POR_ATACANTE;
        const [id, cuantos, ms, esclavo] = (datos ?? [])
          .slice(desde, desde + DATOS_POR_ATACANTE)
          .map((valor) => Math.max(0, Math.round(Number(valor)) || 0));
        if (cuantos && nombreDe(id)) {
          leidos.push({
            id,
            cuantos: Math.min(99, cuantos),
            ms: Math.min(60_000, ms || 0),
            esclavo: !!esclavo,
          });
        }
      }
      return leidos;
    }

    function restaurar(datos) {
      otros = leerOtros(datos);
      ponerOpciones(
        !Number(datos?.[SAVE_SLOT.sinSkills]),
        Number(datos?.[SAVE_SLOT.vidaEnemiga]) || 0,
      );
      amo = null;
      montarOtros();
      miPoteo.poner(cargarPoteo(datos?.[SAVE_SLOT.poteo]));
      suPoteo.poner(cargarPoteo(datos?.[SAVE_SLOT.rivalPoteo]));
      const build = datos?.[SAVE_SLOT.rivalBuild];
      rival.activo = Array.isArray(build);
      rival.pagina = rival.activo ? paginaNueva(descomprimir(build)) : null;
      rival.pj = null;
      intervaloPropio = 0;
      casilla.checked = rival.activo;
      ponerFila();
      window.clearTimeout(restaurar.espera);
      if (rival.activo) {
        // Cuando el sim acabe de cargar la tuya: aún le queda pintar paneles.
        restaurar.espera = window.setTimeout(() => {
          if (rival.activo && !rival.pj) {
            conRival();
          }
        }, 0);
      }
    }
    const cargar = window.LoadDataFromArray;
    window.LoadDataFromArray = function (datos, ...args) {
      if (!prestada) {
        restaurar(datos);
      }
      return cargar.call(this, datos, ...args);
    };
    const reiniciar = window.ResetState;
    window.ResetState = function (...args) {
      if (!prestada) {
        restaurar(null);
      }
      return reiniciar.apply(this, args);
    };
  }

  function addPetLoyaltySupport(form) {
    if (
      !form ||
      !window.Item?.j_Items?.pets ||
      typeof window.Item.GetItemBonuses !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.calc !== "function"
    ) {
      throw new Error("[XatiyaRO] Could not find the Pet loyalty helpers.");
    }

    const pets = window.Item.j_Items.pets;
    const sortPets = window.Item.j_Items.sort_pets;
    const MENBLATT_ID = 2363;
    const loyaltyOptions = [
      { value: PET_INTIMACY.awkward, label: "Awkward" },
      { value: PET_INTIMACY.shy, label: "Shy" },
      { value: PET_INTIMACY.neutral, label: "Neutral" },
      { value: PET_INTIMACY.cordial, label: "Cordial" },
      { value: PET_INTIMACY.loyal, label: "Loyal" },
    ];

    // Efectos según https://www.xatiyaro.net/db/item/9114/ (Menblatt Egg),
    // salvo Awkward: en server no da Flee (solo desde Shy).
    // Kyrie Eleison Lv10 permanente no se simula.
    const menblattScript = [
      ".@intimacy = getpetinfo(PETINFO_INTIMACY);",
      "if (.@intimacy >= PET_INTIMACY_LOYAL) {",
      "bonus bAgi, 4;",
      "bonus bFlee, 20;",
      "bonus bFlee2, 2;",
      "} else if (.@intimacy >= PET_INTIMACY_CORDIAL) {",
      "bonus bAgi, 1;",
      "bonus bFlee, 15;",
      "bonus bFlee2, 1;",
      "} else if (.@intimacy >= PET_INTIMACY_NEUTRAL) {",
      "bonus bFlee, 10;",
      "} else if (.@intimacy >= PET_INTIMACY_SHY) {",
      "bonus bFlee, 5;",
      "}",
    ].join("\n");

    if (!pets[MENBLATT_ID]) {
      pets[MENBLATT_ID] = {
        id: MENBLATT_ID,
        name: "Menblatt",
        script: menblattScript,
      };
    } else {
      pets[MENBLATT_ID].name = pets[MENBLATT_ID].name || "Menblatt";
      pets[MENBLATT_ID].script = menblattScript;
    }
    if (
      Array.isArray(sortPets) &&
      !sortPets.some((id) => Number(id) === MENBLATT_ID)
    ) {
      const insertAt = sortPets.findIndex((id) => {
        const name = pets[id]?.name || "";
        return (
          Number(id) !== 0 &&
          name.localeCompare("Menblatt", undefined, {
            sensitivity: "base",
          }) > 0
        );
      });
      if (insertAt < 0) {
        sortPets.push(MENBLATT_ID);
      } else {
        sortPets.splice(insertAt, 0, MENBLATT_ID);
      }
    }

    function selectedPetId() {
      const petSelect = form.elements.namedItem("A8_Pet");
      if (petSelect) {
        return Number(petSelect.value) || 0;
      }
      return Number(window.n_A_Pet) || 0;
    }

    function syncLoyaltyControlState() {
      const select = document.getElementById("XRO_PetLoyalty");
      if (!select) {
        return;
      }
      select.value = String(petLoyaltyIntimacy);
      select.disabled = selectedPetId() <= 0;
    }

    function ensureMenblattOption() {
      const petSelect = form.elements.namedItem("A8_Pet");
      if (!petSelect || petSelect.tagName !== "SELECT") {
        return;
      }
      const exists = [...petSelect.options].some(
        (option) => Number(option.value) === MENBLATT_ID,
      );
      if (exists) {
        return;
      }
      const option = new Option("Menblatt", MENBLATT_ID);
      const names = [...petSelect.options];
      const insertBefore = names.find(
        (entry, index) =>
          index > 0 &&
          entry.text.localeCompare("Menblatt", undefined, {
            sensitivity: "base",
          }) > 0,
      );
      if (insertBefore) {
        petSelect.add(option, insertBefore);
      } else {
        petSelect.add(option);
      }
    }

    function ensureLoyaltyUi() {
      const host = document.getElementById("EN800");
      const petSelect =
        form.elements.namedItem("A8_Pet") ||
        document.querySelector('select[name="A8_Pet"]');
      if (!host || !petSelect || petSelect.tagName !== "SELECT") {
        return false;
      }
      ensureMenblattOption();
      document.getElementById("XRO_PetLoyaltyRow")?.remove();

      // Como en 0.2.0: el desplegable del pet y, debajo, Loyalty en la misma celda.
      let wrap = document.getElementById("XRO_PetLoyaltyWrap");
      if (wrap && wrap.parentElement !== host) {
        wrap.remove();
        wrap = null;
      }
      if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "XRO_PetLoyaltyWrap";
        wrap.style.marginTop = "6px";
        const label = document.createElement("label");
        label.htmlFor = "XRO_PetLoyalty";
        label.textContent = "Loyalty: ";
        label.style.marginRight = "4px";
        const select = document.createElement("select");
        select.id = "XRO_PetLoyalty";
        select.name = "XRO_PetLoyalty";
        for (const option of loyaltyOptions) {
          select.add(new Option(option.label, String(option.value)));
        }
        select.value = String(petLoyaltyIntimacy);
        select.addEventListener("change", () => {
          petLoyaltyIntimacy =
            Number(select.value) || PET_INTIMACY.loyal;
          window.calc();
        });
        wrap.append(label, select);
        host.append(wrap);
      }

      if (!petSelect.dataset.xroLoyaltyBound) {
        petSelect.dataset.xroLoyaltyBound = "1";
        petSelect.addEventListener("change", () => {
          syncLoyaltyControlState();
          window.setTimeout(() => ensureLoyaltyUi(), 0);
        });
      }
      syncLoyaltyControlState();
      return true;
    }

    function scheduleLoyaltyUi() {
      window.setTimeout(() => {
        if (!ensureLoyaltyUi()) {
          window.setTimeout(() => ensureLoyaltyUi(), 50);
        }
      }, 0);
    }

    // Item.GetItemBonuses es solo getter (webpack): no redefinir. Parcheamos el
    // script del pet activo antes de CalcEquipmentBonuses.
    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    if (typeof originalCalcEquipmentBonuses === "function") {
      window.CalcEquipmentBonuses = function (...args) {
        const petId =
          Number(window.n_A_Pet) || selectedPetId() || 0;
        const pet = pets[petId];
        let previousScript = null;
        if (
          pet &&
          typeof pet.script === "string" &&
          pet.script.includes("getpetinfo")
        ) {
          previousScript = pet.script;
          const intimacy =
            petId > 0 ? getPetLoyaltyIntimacy() : 0;
          pet.script = previousScript.replace(
            /getpetinfo\s*\(\s*PETINFO_INTIMACY\s*\)/gi,
            String(intimacy),
          );
        }
        try {
          return originalCalcEquipmentBonuses.apply(this, args);
        } finally {
          if (previousScript !== null) {
            pet.script = previousScript;
          }
        }
      };
    }

    const originalBuf8SW = window.Buf8SW;
    if (typeof originalBuf8SW === "function") {
      window.Buf8SW = function (...args) {
        const result = originalBuf8SW.apply(this, args);
        scheduleLoyaltyUi();
        return result;
      };
    }

    // Mismo factor f con el que StAllCalc escala el ATK. El %ATK (tok[23])
    // es el primer término; el resto son buffs que el cliente sí mete en el panel.
    function atkDisplayFactor() {
      const rate = Number(window.n_tok?.[23]) || 0;
      let factor = (100 + rate) / 100;
      const skill = (id) => Number(window.SkillSearch(id)) || 0;
      const buf2 = window.n_A_Buf2 || [];
      const buf6 = window.n_A_Buf6 || [];
      const buf7 = window.n_A_Buf7 || [];
      if (skill(342)) {
        factor *=
          skill(380) <= 1 ? 1 : 1 + 0.02 * skill(342) * skill(380);
      }
      if (skill(256)) {
        factor *= 1 + 0.05 * skill(256);
      }
      if (skill(12)) {
        factor *= 1.32;
      } else if (buf6[5]) {
        factor *= 1.02 + 0.03 * Number(buf6[5]);
      } else if (buf7[31]) {
        factor *= 1.05;
      }
      if (buf2[19]) {
        factor *= 2;
      }
      if (buf6[2]) {
        factor *= 1.1;
      }
      if (buf6[22]) {
        factor *= 0.75;
      }
      return factor;
    }

    function unscaleAtk(scaled, factor, factorWithoutRate) {
      const shown = Math.floor(Number(scaled) || 0);
      if (!(factor > 0)) {
        return shown;
      }
      const start = Math.max(0, Math.floor(shown / factor) - 1);
      const end = Math.ceil((shown + 1) / factor) + 1;
      let raw = null;
      for (let base = start; base <= end; base++) {
        if (Math.floor(base * factor) === shown) {
          raw = Math.floor(base * factorWithoutRate);
        }
      }
      return raw === null ? shown : raw;
    }

    function rawAtkLabel() {
      const left =
        (Number(window.wImp) || 0) +
        unscaleAtk(window.n_A_Weapon_ATK, atkDisplayFactor(), rawAtkFactor()) +
        unscaleAtk(window.n_A_Weapon2_ATK, atkDisplayFactor(), rawAtkFactor()) +
        unscaleAtk(window.n_A_ATK, atkDisplayFactor(), rawAtkFactor());
      const right =
        (Number(window.n_A_WeaponLV_refineATK) || 0) +
        (Number(window.n_A_Weapon2LV_refineATK) || 0);
      return `${left}+${right}`;
    }

    function rawAtkFactor() {
      const rate = Number(window.n_tok?.[23]) || 0;
      const factor = atkDisplayFactor();
      const rateFactor = (100 + rate) / 100;
      return rateFactor === 0 ? factor : factor / rateFactor;
    }

    function renderRawAtk() {
      document.getElementById("XRO_RawAtkRow")?.remove();
      window.XRO_ensureStatBoard?.();
      const atk = document.getElementById("A_ATK2");
      const shown = atk?.querySelector(".xro-atk-value")?.textContent;
      if (atk && shown) {
        atk.textContent = shown.trim();
      }
      const raw = document.getElementById("XRO_RawATK");
      if (raw) {
        raw.textContent = rawAtkLabel();
      }
    }
    window.XRO_renderRawAtk = renderRawAtk;
    renderRawAtk();

    // Buf8SW reconstruye EN800 vía myInnerHtml; reinyectar Loyalty al hacerlo.
    // Además: con SRV<50 el sim resta LUK/5 del ATK mostrado; Xatiya no.
    const originalMyInnerHtml = window.myInnerHtml;
    if (typeof originalMyInnerHtml === "function") {
      window.myInnerHtml = function (targetId, ...rest) {
        if (
          (targetId === "A_ATK2" || targetId === "A_RealATK") &&
          Number(window.SRV) < 50 &&
          typeof rest[0] === "string"
        ) {
          const lukPart = Math.floor(Number(window.n_A_LUK) / 5) || 0;
          if (lukPart > 0) {
            if (targetId === "A_ATK2") {
              rest[0] = rest[0].replace(/^\d+/, (n) =>
                String(Number(n) + lukPart),
              );
            } else {
              rest[0] = rest[0].replace(/\d+/g, (n) =>
                String(Number(n) + lukPart),
              );
            }
          }
        }
        const result = originalMyInnerHtml.call(this, targetId, ...rest);
        if (targetId === "A_ATK2") {
          renderRawAtk();
        }
        if (targetId === "EN800" || targetId === "ID_ETC") {
          scheduleLoyaltyUi();
        }
        return result;
      };
    }

    const originalA8 = window.A8;
    if (typeof originalA8 === "function") {
      window.A8 = function (...args) {
        const result = originalA8.apply(this, args);
        scheduleLoyaltyUi();
        return result;
      };
    }

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(
        originalSaveDataToArray.apply(this, args),
      );
      data[SAVE_SLOT.petLoyalty] = getPetLoyaltyIntimacy();
      const shieldSkill = Number(window.n_A_ActiveSkill);
      if (shieldSkill === 159 || shieldSkill === 384 || shieldSkill === 324) {
        data[SAVE_SLOT.shieldWeight] =
          Number(form.elements.namedItem("SkillSubNum")?.value) || 0;
      }
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const result = originalLoadDataFromArray.call(this, data, ...args);
      const saved = Number(readSaveSlot(data, "petLoyalty"));
      const valid = loyaltyOptions.some(
        (option) => option.value === saved,
      );
      petLoyaltyIntimacy = valid ? saved : PET_INTIMACY.loyal;
      syncLoyaltyControlState();
      const shieldWeight = Number(readSaveSlot(data, "shieldWeight"));
      const shieldSkill = Number(Array.isArray(data) ? data[243] : 0);
      const weightField = form.elements.namedItem("SkillSubNum");
      if (
        shieldWeight > 0 &&
        weightField &&
        (shieldSkill === 159 || shieldSkill === 384 || shieldSkill === 324)
      ) {
        weightField.value = String(shieldWeight);
        window.calc();
      }
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        if (Array.isArray(data)) {
          const saved = Number(readSaveSlot(data, "petLoyalty"));
          if (loyaltyOptions.some((option) => option.value === saved)) {
            petLoyaltyIntimacy = saved;
          }
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore pet loyalty from the URL.",
          error,
        );
      }
    }

    scheduleLoyaltyUi();
    // Si Additional Effects ya está abierto, forzar un refresh del bloque pets.
    if (window.n_Skill8SW && typeof window.Buf8SW === "function") {
      window.Buf8SW(1);
    }
  }

  function addHerculesSkillFormulaFixes(form) {
    if (
      !form ||
      typeof window.BattleCalc999 !== "function" ||
      typeof window.BattleCalc !== "function" ||
      typeof window.BattleCalc2 !== "function" ||
      typeof window.ATKbai02 !== "function" ||
      typeof window.CastAndDelay !== "function" ||
      typeof window.SkillSearch !== "function" ||
      typeof window.CalculateCastTime !== "function" ||
      typeof window.ApplyModifiers !== "function" ||
      typeof window.applyPercentageModifier !== "function" ||
      typeof window.ClickB_Enemy !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Hercules skill formula helpers.",
      );
    }

    // 40. Cardfix pre-re: un entero a escala 1000, un solo floor sobre el daño.
    // Con arco, el bono de daño crítico ya va en la base (punto 89).
    let critRateInBase = false;
    if (!window.ApplyModifiers.xroCardfix1000) {
      const originalApplyModifiers = window.ApplyModifiers;
      const cardfixPercent = (pcts) => {
        let cardfix = 1000;
        for (let i = 0; i < pcts.length; i++) {
          const pct = Number(pcts[i]) || 0;
          if (!pct) {
            continue;
          }
          cardfix = Math.floor((cardfix * (100 + pct)) / 100);
        }
        return cardfix;
      };
      const ridingSizeBonus = () => {
        const spear = window.SkillSearch(354);
        const sword = window.SkillSearch(352);
        const axe = window.SkillSearch(353);
        const withStr =
          window.n_A_BaseLV + window.n_A_STR + window.n_A_LUK + window.n_A_DEX;
        const noStr = window.n_A_BaseLV + window.n_A_LUK + window.n_A_DEX;
        if (window.PvP === 0) {
          if (spear && window.SkillSearch(365)) {
            return withStr / (12 - 3 * spear);
          }
          if (spear && window.n_B[4] === 2 && window.n_B[6] >= 17392) {
            return withStr / (12 - 3 * spear);
          }
          if (sword && window.n_B[4] === 0) {
            return noStr / (12 - 3 * sword);
          }
          if (axe && window.n_B[4] === 1 && window.n_B[6] >= 5218) {
            return noStr / (12 - 3 * axe);
          }
          return 0;
        }
        if (spear) {
          return withStr / (12 - 3 * spear);
        }
        if (sword) {
          return noStr / (12 - 3 * sword);
        }
        if (axe) {
          return noStr / (12 - 3 * axe);
        }
        return 0;
      };
      const attackCardPercents = () => {
        const pcts = [
          window.Etc.GetValueByTargetRace(window.n_tok[32], window.n_B),
          window.Etc.GetValueByTargetElement(window.n_tok[50], window.n_B),
          window.Etc.GetValueByTargetSize(window.n_tok[60], window.n_B),
          window.Etc.GetValueByTargetBossType(window.n_tok[32], window.n_B),
        ];
        if (window.n_rangedAtk === 1 && window.TyouEnkakuSousa3dan !== -1) {
          pcts.push(window.n_tok[25]);
        }
        if (
          window.wCriTyuu === 1 &&
          window.n_A_ActiveSkill !== 401 &&
          !critRateInBase
        ) {
          pcts.push(window.n_tok[70]);
        }
        const monsterId = window.n_B[0];
        const sub = (id) =>
          window.Etc.GetValueBySubRace(window.n_tok[34], id);
        if ((monsterId >= 108 && monsterId <= 115) || monsterId === 319) {
          pcts.push(sub(window.Etc.RC2_Goblin));
        }
        if (monsterId >= 116 && monsterId <= 120) {
          pcts.push(sub(window.Etc.RC2_Kobold));
        }
        if (
          (monsterId >= 49 && monsterId <= 52) ||
          monsterId === 55 ||
          monsterId === 221
        ) {
          pcts.push(sub(window.Etc.RC2_Orc));
        }
        if (monsterId === 6 || monsterId === 73) {
          pcts.push(sub(window.Etc.RC2_Ninja));
        }
        if (
          monsterId === 106 ||
          monsterId === 152 ||
          monsterId === 308 ||
          monsterId === 32 ||
          monsterId === 541
        ) {
          pcts.push(sub(window.Etc.RC2_Golem));
        }
        pcts.push(window.Etc.GetValueByKey(window.n_tok[116], monsterId));
        return pcts;
      };
      const applyCardfix = function (damage) {
        if (window.wBCEDPch || window.not_use_card) {
          return originalApplyModifiers(damage);
        }
        const cardfix = cardfixPercent(attackCardPercents());
        let next = Math.floor((Number(damage) * cardfix) / 1000);
        if (window.SkillSearch(258)) {
          next *= 2;
        }
        const edp = window.SkillSearch(266);
        if (edp) {
          next = window.applyPercentageModifier(next, 50 + 50 * edp);
        }
        if (
          window.n_A_ActiveSkill === 86 &&
          window.n_B[3] >= 50 &&
          window.n_B[3] < 60
        ) {
          next = window.applyPercentageModifier(
            next,
            30 * window.n_A_ActiveSkillLV,
          );
        }
        if (window.n_A_WeaponType === 11 && window.SkillSearch(262)) {
          const katar = window.SkillSearch(262);
          next = window.applyPercentageModifier(next, 10 + 2 * katar);
        }
        next = window.applyPercentageModifier(next, ridingSizeBonus());
        const previous = window.not_use_card;
        window.not_use_card = 1;
        try {
          return originalApplyModifiers(next);
        } finally {
          window.not_use_card = previous;
        }
      };
      applyCardfix.xroCardfix1000 = true;
      window.ApplyModifiers = applyCardfix;
    }

    // 41. rnd(0 .. (VIT/20)^2) inclusive. El sim paraba en el cuadrado menos 1.
    if (!window.ClickB_Enemy.xroVitDefInclusive) {
      const originalClickBEnemy = window.ClickB_Enemy;

      // 108. El sim redondea la mitad de la DEF hacia arriba y parte también la
      // VIT. La DEF de antes de Stone (9) o Frozen (4) se saca calculando el
      // monstruo una vez sin ellos.
      const PETRIFICAN = [4, 9];
      const ponerEstado = (indice, activo) => {
        window.n_B_IJYOU[indice] = activo;
        const control = document.forms.calcForm?.[`B_IJYOU${indice}`];
        if (window.n_IjyouSW && control) {
          control.checked = !!activo;
        }
      };
      const defensaSinPetrificar = (self, args) => {
        if (!window.SRV || !window.n_B_IJYOU) {
          return null;
        }
        const puestos = PETRIFICAN.map((indice) => {
          const control = document.forms.calcForm?.[`B_IJYOU${indice}`];
          return window.n_IjyouSW && control
            ? control.checked
            : window.n_B_IJYOU[indice];
        });
        if (!puestos.some(Boolean)) {
          return null;
        }
        PETRIFICAN.forEach((indice) => ponerEstado(indice, 0));
        try {
          originalClickBEnemy.apply(self, args);
          return {
            veces: puestos.filter(Boolean).length,
            elemento: Number(window.n_B[3]),
            def: Number(window.n_B[14]),
            vit: [Number(window.n_B[23]), Number(window.n_B[24])],
          };
        } finally {
          PETRIFICAN.forEach((indice, i) => ponerEstado(indice, puestos[i]));
        }
      };
      const corregirDefensaPetrificada = (antes) => {
        const n_B = window.n_B;
        // Ni los boss ni los Undead se petrifican.
        if (Number(n_B[19]) !== 0 || antes.elemento >= 90) {
          return;
        }
        [n_B[23], n_B[24]] = antes.vit;
        window.n_B_DEF2 = [
          n_B[24],
          Math.floor((n_B[23] + n_B[24]) / 2),
          n_B[23],
        ];
        // Lo que cambia la DEF después de petrificar se deja como lo da el sim.
        const despues =
          window.n_B_IJYOU[12] ||
          window.n_B_IJYOU[20] ||
          [7, 8, 9].some((indice) => window.n_B_KYOUKA?.[indice]);
        if (!despues) {
          n_B[14] = Math.floor(antes.def / 2 ** antes.veces);
        }
        for (const indice of [14, 23]) {
          const normal = window.n_B2?.[indice];
          const color =
            n_B[indice] < normal ? "blue" : n_B[indice] > normal ? "red" : "";
          window.myInnerHtml(
            `B_${indice}`,
            color
              ? `<B style='color:${color}'>${n_B[indice]}</B>`
              : n_B[indice],
            0,
          );
        }
      };

      const clickBEnemy = function (...args) {
        if (window.g_loadingData && window.n_IjyouSW && window.n_B_IJYOU) {
          const formulario = document.forms.calcForm;
          for (let indice = 0; indice <= 24; indice += 1) {
            const control = formulario?.[`B_IJYOU${indice}`];
            if (!control) {
              continue;
            }
            if (control.type === "checkbox") {
              control.checked = !!window.n_B_IJYOU[indice];
            } else if ("value" in control) {
              control.value = String(window.n_B_IJYOU[indice] ?? 0);
            }
          }
        }
        const sinPetrificar = defensaSinPetrificar(this, args);
        const result = originalClickBEnemy.apply(this, args);
        if (window.PvP || !window.n_B) {
          return result;
        }
        if (sinPetrificar) {
          corregirDefensaPetrificada(sinPetrificar);
        }
        const vit = Number(window.n_B[7]) || 0;
        const span = Math.floor(vit / 20) * Math.floor(vit / 20);
        const maxDef = vit + span;
        if (span > 1 && Number(window.n_B[24]) === maxDef - 1) {
          window.n_B[24] = maxDef;
          if (window.n_B_DEF2) {
            window.n_B_DEF2[2] = window.n_B[23];
            window.n_B_DEF2[0] = window.n_B[24];
            window.n_B_DEF2[1] = Math.floor(
              (Number(window.n_B[23]) + maxDef) / 2,
            );
          }
        }
        return result;
      };
      clickBEnemy.xroVitDefInclusive = true;
      window.ClickB_Enemy = clickBEnemy;
    }

    // Hercules pre-re MO_EXTREMITYFIST:
    // ratio = skillratio + 100*(8 + sp/10); if (ratio > 60000) ratio = 60000.
    const ASURA_SP_RATIO_CAP = 5910;
    const ASURA_SKILLS = new Set([197, 321]);
    const SHIELD_SKILLS = new Set([159, 384, 324]);
    const TWO_ARROW_SKILLS = new Set([40, 391]);
    const SONIC_SKILLS = new Set([83, 388]);
    const ISSEN_SKILLS = new Set([405, 438]);
    const MUSICAL_SKILLS = new Set([199, 207]);
    const NO_SHIELD_ITEM = 305;
    // URLIN corre antes del userscript: el peso del enlace (slot 977) se
    // recupera aquí y calcShieldSkills lo escribe en SkillSubNum.
    try {
      const encoded = enlaceCodificado();
      if (encoded && window.JSONCrush) {
        const saved = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encoded)),
        );
        const savedSkill = Number(saved?.[243]);
        const savedWeight = Number(saved?.[SAVE_SLOT.shieldWeight]) || 0;
        if (
          savedWeight > 0 &&
          (savedSkill === 159 || savedSkill === 384 || savedSkill === 324)
        ) {
          window.XRO_shieldWeight = savedWeight;
        }
        const blessing = Number(saved?.[73]) || 0;
        const blessingField = form.elements.namedItem("A2_Skill0");
        if (blessing > 0 && blessingField) {
          blessingField.value = String(blessing);
          if (window.n_A_Buf2) {
            window.n_A_Buf2[0] = blessing;
          }
        }
      }
    } catch (error) {
      console.error("[XatiyaRO] No se pudo leer el peso del escudo.", error);
    }
    // Hits negativos en skill_db: el |div| multiplica star crumbs / spheres.
    const NEGATIVE_HIT_MULT = {
      83: 8,
      388: 8,
      188: 4,
      161: 2,
      428: 9,
    };

    const originalGetWeaponStarCrumbsBonus =
      window.GetWeaponStarCrumbsBonus;
    if (typeof originalGetWeaponStarCrumbsBonus === "function") {
      window.GetWeaponStarCrumbsBonus = function (...args) {
        const skill = Number(window.n_A_ActiveSkill);
        if (skill === 159 || skill === 384) {
          return 0;
        }
        let bonus = originalGetWeaponStarCrumbsBonus.apply(this, args);
        const hitMult = NEGATIVE_HIT_MULT[skill];
        if (hitMult) {
          bonus *= hitMult;
        }
        return bonus;
      };
    }

    // Backstab + arco (n_A_WeaponType 10):
    // - Ratio: Hercules 06aed58 = 100+(200+40·lv)/2 → 200+20·lv (Xatiya).
    //   Master/b2b7cff (2023) usa 150+20·lv (mitad del skillratio entero); ese
    //   cambio NO cuadra con Burning/Orc empíricos de Xatiya.
    // - ATK: el sim aplica fórmula de arco (watk²/100) + ATK de flecha porque
    //   el arma es bow. En juego Backstab se comporta como melee: watk plano,
    //   sin ATK de flecha (Steel=Poison) y solo over-refine como RNG.
    // - Se deshace el floor(a/2) del sim; refineATK post-DEF se mantiene.
    function isBowBackstab() {
      return (
        Number(window.n_A_ActiveSkill) === 169 &&
        Number(window.n_A_WeaponType) === 10
      );
    }

    function applyBowBackstabMeleeBaseDamage() {
      if (!isBowBackstab() || !Array.isArray(window.n_A_DMG)) {
        return;
      }
      const weaponAtk = Number(window.n_A_Weapon_ATK) || 0;
      const statusAtk = Number(window.n_A_ATK) || 0;
      const overMin = Number(window.n_A_WeaponLV_Minplus) || 0;
      const overMax = Number(window.n_A_WeaponLV_Maxplus) || 0;
      window.n_A_DMG[0] = statusAtk + weaponAtk + overMin;
      window.n_A_DMG[2] = statusAtk + weaponAtk + overMax;
      window.n_A_DMG[1] = (window.n_A_DMG[0] + window.n_A_DMG[2]) / 2;
    }

    // Arcos, battle_calc_base_damage2 (pre-re). El ATK del arma (Impositio
    // incluido) es a la vez tirada y tope: mín = min(DEX·nivel, ATK)·ATK/100, y
    // si pasa del ATK sube también el máximo, en el golpe normal y en el crítico.
    // El crítico usa el máximo y la flecha entera; el normal, flecha-1.
    function bowBaseDamage() {
      const num = (value) => Number(value) || 0;
      const size = Number(window.wCSize);
      if (
        !window.SRV ||
        Number(window.n_A_WeaponType) !== 10 ||
        !Number.isFinite(size) ||
        isBowBackstab()
      ) {
        return null;
      }
      const f = simAtkFactor();
      const atkRate = num(window.n_tok?.[23]);
      const statusFactor = f / ((100 + atkRate) / 100);
      const raw = (value) =>
        unscaleFloor(num(value), f) ?? Math.round(num(value) / f);
      const apply = (value) => Math.floor(value * statusFactor + 1e-9);

      const statusAtk = apply(raw(window.n_A_ATK));
      const watk = apply(raw(window.n_A_Weapon_ATK) + num(window.wImp));
      const arrow = num(window.m_Arrow?.[window.n_A_Arrow]?.atk);
      const maximize = window.SkillSearch(155) > 0;
      const roll = maximize ? watk : Math.min(num(window.n_A_workDEX), watk);
      const top = Math.max(watk, Math.floor((roll * watk) / 100));
      const low = maximize ? top : Math.floor((roll * watk) / 100);
      const high = top > low ? top - 1 : top;
      const overMin = num(window.n_A_WeaponLV_Minplus);
      const overMax = raw(window.n_A_WeaponLV_Maxplus);
      // El ATK% (atk_rate) va al final: multiplica también flecha y over-refine.
      const total = (weapon, over) =>
        Math.floor(
          ((statusAtk + Math.floor(weapon * size + 1e-9) + over) *
            (100 + atkRate)) /
            100,
        );
      const min = total(low, overMin);
      const max = total(high + Math.max(0, arrow - 1), overMax);
      const critRate = num(window.n_tok?.[70]);
      const critTotal = (over) =>
        Math.floor((total(top + arrow, over) * (100 + critRate)) / 100);
      const critMin = critTotal(overMin);
      const critMax = critTotal(overMax);
      return {
        normal: [min, (min + max) / 2, max],
        crit: [critMin, (critMin + critMax) / 2, critMax],
      };
    }

    // True Sight es ATK_ADDRATE: va después del ratio y del redondeo del ratio.
    // El sim lo aplica en ATKbai01, antes del ratio. Se guarda la base sin él
    // para que ATKbai02 lo ponga en su sitio.
    let bowBase = null;
    // 107. Las dos flechas ya van sumadas en n_A_DMG.
    let arrowsJoined = false;
    const withTrueSight = (value) =>
      (value * (100 + 2 * window.SkillSearch(270))) / 100;

    const originalATKbai01 = window.ATKbai01;
    if (typeof originalATKbai01 === "function") {
      window.ATKbai01 = function (...args) {
        bowBase = bowBaseDamage();
        arrowsJoined = false;
        if (bowBase) {
          for (let i = 0; i < 3; i++) {
            window.n_A_DMG[i] = bowBase.normal[i];
            window.n_A_CriATK[i] = bowBase.crit[i];
          }
        }
        return originalATKbai01.apply(this, args);
      };
    }

    function applyBowRatio(self, modifier, critFlag) {
      if (critFlag === 1) {
        critRateInBase = false;
      }
      const target = critFlag === 1 ? window.n_A_CriATK : window.n_A_DMG;
      const source = critFlag === 1 ? bowBase?.crit : bowBase?.normal;
      if (!source) {
        return false;
      }
      if (critFlag === 1) {
        // Con ratio, solo Sharp Shooting: el sim copia antes n_A_DMG en n_A_CriATK.
        if (modifier !== 1 && Number(window.n_A_ActiveSkill) !== 272) {
          return false;
        }
      } else if (source.some((value, i) => target[i] !== withTrueSight(value))) {
        // Otra función ya ha tocado la base: se deja como está.
        return false;
      }
      for (let i = 0; i < 3; i++) {
        target[i] = source[i];
      }
      originalATKbai02.call(self, modifier, critFlag);
      arrowsJoined =
        critFlag !== 1 && TWO_ARROW_SKILLS.has(Number(window.n_A_ActiveSkill));
      const arrows = arrowsJoined ? 2 : 1;
      for (let i = 0; i < 3; i++) {
        target[i] = Math.floor(withTrueSight(arrows * target[i]));
      }
      if (critFlag === 1) {
        critRateInBase = true;
      }
      return true;
    }

    // Fighting Chant (342) ya va en n_A_ATK y en el ATK del arma (StAllCalc):
    // ATKbai02 no puede volver a sumarlo.
    const simATKbai02 = window.ATKbai02;
    const originalATKbai02 =
      typeof simATKbai02 === "function"
        ? function (...args) {
            const search = window.SkillSearch;
            window.SkillSearch = (id) => (id === 342 ? 0 : search(id));
            try {
              return simATKbai02.apply(this, args);
            } finally {
              window.SkillSearch = search;
            }
          }
        : undefined;
    if (originalATKbai02) {
      window.ATKbai02 = function (modifier, critFlag) {
        if (isBowBackstab()) {
          applyBowBackstabMeleeBaseDamage();
          const lv = Number(window.n_A_ActiveSkillLV) || 0;
          modifier = (200 + 20 * lv) / 100;
        }
        if (applyBowRatio(this, modifier, critFlag)) {
          return undefined;
        }
        return originalATKbai02.call(this, modifier, critFlag);
      };
    }

    const originalBattleCalc2 = window.BattleCalc2;
    if (typeof originalBattleCalc2 === "function") {
      window.BattleCalc2 = function (damage) {
        const bowBackstab = isBowBackstab();
        let result = originalBattleCalc2.call(this, damage);
        if (bowBackstab) {
          // Deshacer el floor(a/2) del sim; el ratio ya viene de ATKbai02.
          result *= 2;
        }
        return result;
      };
    }

    function asuraRemainingSp(skill) {
      if (skill === 197) {
        return Math.max(0, Number(form.SkillSubNum?.value) || 0);
      }
      return Math.max(0, (Number(window.n_A_MaxSP) || 0) - 1);
    }

    function overthrustModifierBonus() {
      if (window.SkillSearch(327)) {
        return 0.2 * window.SkillSearch(327);
      }
      if (window.SkillSearch(154)) {
        return 0.05 * window.SkillSearch(154);
      }
      return 0;
    }

    function clearCritUi() {
      if (typeof window.myInnerHtml !== "function") {
        return;
      }
      window.myInnerHtml("CRIATK", "", 0);
      window.myInnerHtml("CRInum", "", 0);
      window.myInnerHtml("CRIATKname", "", 0);
      window.myInnerHtml("bSUB3name", "", 0);
      window.myInnerHtml("bSUB3", "", 0);
    }

    function resetDamageSlots() {
      window.w_DMG = [0, 0, 0];
      for (let a = 0; a < 3; a++) {
        window.Last_DMG_A[a] = 0;
        window.Last_DMG_B[a] = 0;
      }
    }

    function scaleDamageTriplet(scale) {
      if (!Number.isFinite(scale) || Math.abs(scale - 1) < 1e-12) {
        return;
      }
      for (let a = 0; a < 3; a++) {
        window.w_DMG[a] = Math.floor(Number(window.w_DMG[a]) * scale);
        window.Last_DMG_A[a] = Math.floor(
          Number(window.Last_DMG_A[a]) * scale,
        );
        window.Last_DMG_B[a] = Math.floor(
          Number(window.Last_DMG_B[a]) * scale,
        );
        if (
          typeof window.InnStr[a] === "string" &&
          /^\d+$/.test(window.InnStr[a])
        ) {
          window.InnStr[a] = String(window.Last_DMG_A[a]);
        }
      }
    }

    function rebuildInnStrFromLast(multiHitLabel) {
      for (let a = 0; a < 3; a++) {
        if (multiHitLabel) {
          window.InnStr[a] =
            window.Last_DMG_A[a] +
            " (" +
            window.Last_DMG_B[a] +
            multiHitLabel +
            ")";
        } else {
          window.InnStr[a] = String(window.Last_DMG_A[a]);
        }
      }
    }

    // Base de Asura (battle_calc_base_damage2, flag 8, y el ATK% de después):
    // (batk + tirada del arma con Impositio + over-refine) × (1 + ATK%).
    // Sin size ni refine. El sim guarda batk, arma y over-refine ya
    // multiplicados: se deshace para aplicar el ATK% una vez y a la suma.
    // Provoke y similares sí multiplican batk y arma por separado.
    function asuraBaseDamage() {
      const f = simAtkFactor();
      const atkRate = Number(window.n_tok?.[23]) || 0;
      const statusFactor = f / ((100 + atkRate) / 100);
      const raw = (value) => {
        const scaled = Number(value) || 0;
        return unscaleFloor(scaled, f) ?? Math.round(scaled / f);
      };
      const apply = (value) => Math.floor(value * statusFactor + 1e-9);

      const statusAtk = apply(raw(window.n_A_ATK));
      const weaponAtk = apply(
        raw(window.n_A_Weapon_ATK) + (Number(window.wImp) || 0),
      );
      const overrefine = raw(window.n_A_WeaponLV_Maxplus);
      const maximize = window.SkillSearch(155) > 0;
      const roll = maximize
        ? weaponAtk
        : Math.min(Math.floor(Number(window.n_A_workDEX) || 0), weaponAtk);

      const min = statusAtk + roll + (overrefine > 0 ? 1 : 0);
      const max =
        statusAtk + (weaponAtk > roll ? weaponAtk - 1 : weaponAtk) + overrefine;
      return [min, Math.floor((min + max) / 2), max].map((base) =>
        Math.floor((base * (100 + atkRate)) / 100),
      );
    }

    // Mismo factor con el que StAllCalc pasa de ATK crudo a n_A_ATK_wo_atkRateBonus.
    function statusAtkMultiplier() {
      const rate = Number(window.n_tok?.[23]) || 0;
      let factor = (100 + rate) / 100;
      const skill = (id) => Number(window.SkillSearch(id)) || 0;
      const buf2 = window.n_A_Buf2 || [];
      const buf6 = window.n_A_Buf6 || [];
      const buf7 = window.n_A_Buf7 || [];
      if (skill(342)) {
        factor *=
          skill(380) <= 1 ? 1 : 1 + 0.02 * skill(342) * skill(380);
      }
      if (skill(256)) {
        factor *= 1 + 0.05 * skill(256);
      }
      if (skill(12)) {
        factor *= 1.32;
      } else if (buf6[5]) {
        factor *= 1.02 + 0.03 * Number(buf6[5]);
      } else if (buf7[31]) {
        factor *= 1.05;
      }
      if (buf2[19]) {
        factor *= 2;
      }
      if (buf6[2]) {
        factor *= 1.1;
      }
      if (buf6[22]) {
        factor *= 0.75;
      }
      return factor - rate / 100;
    }

    function baseBeforeStatusMultiplier(shown, multiplier) {
      const value = Math.floor(Number(shown) || 0);
      if (!(multiplier > 0)) {
        return value;
      }
      const start = Math.max(0, Math.floor(value / multiplier) - 1);
      const end = Math.ceil((value + 1) / multiplier) + 1;
      let raw = value;
      for (let base = start; base <= end; base++) {
        if (Math.floor(base * multiplier) === value) {
          raw = base;
        }
      }
      return raw;
    }

    // bonus bAtk del pet (Picky leal: +5). No es batk: en Hercules va al arma.
    function petWeaponAtk() {
      const list = window.n_A_PetBonus;
      if (!Array.isArray(list)) {
        return 0;
      }
      let flat = 0;
      for (const bonus of list) {
        if (Array.isArray(bonus) && Number(bonus[0]) === 17) {
          flat += Number(bonus[1]) || 0;
        }
      }
      return flat;
    }

    function shieldBaseAtk() {
      const multiplier = statusAtkMultiplier();
      let atk = Number(window.n_A_ATK_wo_atkRateBonus) || 0;
      const petFlat = petWeaponAtk();
      // 38. Quitar el bAtk del pet ya multiplicado dentro del ATK de estado.
      if (petFlat > 0 && multiplier > 0) {
        const raw = baseBeforeStatusMultiplier(atk, multiplier);
        atk = Math.floor(Math.max(0, raw - petFlat) * multiplier);
      }
      const provoke = Number(window.n_A_Buf2?.[8]) || 0;
      if (provoke) {
        atk += 0.05 * atk * provoke;
      }
      // 37. Auto Berserk (skill 12) ya va en n_A_ATK_wo_atkRateBonus.
      // No repetir aquí el +32%: en la build linkeada pasaba el golpe de ~7300 a 9144.
      const blessingLike = Number(window.n_A_Buf6?.[5]) || 0;
      const gloom = Number(window.n_A_Buf7?.[31]) || 0;
      if (blessingLike && !gloom) {
        atk += Math.floor(atk * (0.02 + 0.03 * blessingLike));
      } else if (gloom && !blessingLike) {
        atk += Math.floor(0.05 * atk);
      }
      return atk;
    }

    function calcShieldSkillsHercules(skill) {
      window.wSkillModifier = 1;
      window.wCast = 0;
      window.wHITsuu = 1;
      window.wLAch = 0;
      window.n_rangedAtk = 1;
      window.n_PerHIT_DMG = 0;
      window.n_A_Weapon_element = 0;
      resetDamageSlots();
      clearCritUi();

      let shieldWeight = Number(form.SkillSubNum?.value) || 0;
      if (shieldWeight <= 0) {
        shieldWeight = Number(window.XRO_shieldWeight) || 0;
      }
      // 40. El enlace de Shield Boomerang deja SkillSubNum a 0. El sim
      // vanilla, al elegir la skill, copia el peso del escudo (weight/10).
      if (shieldWeight <= 0) {
        const shieldId = Number(window.n_A_Equip?.[5]);
        const shieldItem = window.Item?.j_Items?.items?.[shieldId];
        const itemWeight = Number(shieldItem?.weight) || 0;
        if (itemWeight > 0) {
          shieldWeight = itemWeight / 10;
        }
      }
      if (
        shieldWeight > 0 &&
        form.SkillSubNum &&
        String(form.SkillSubNum.value) !== String(shieldWeight)
      ) {
        form.SkillSubNum.value = String(shieldWeight);
      }
      const skillLv = Number(window.n_A_ActiveSkillLV) || 0;
      const refineBonus = 10 * (Number(window.n_A_LEFT_REFINE) || 0);
      let skillModifier2 = 1 + 0.3 * skillLv;
      if (skill === 384) {
        window.n_Delay[2] = 0.35;
        skillModifier2 *= 2;
      } else if (skill === 159) {
        window.n_Delay[2] = 0.7;
      } else {
        window.wCast = window.CalculateCastTime(1);
        window.n_Delay[2] = 1;
      }

      const baseAtk = shieldBaseAtk();
      const hits = skill === 324 ? 5 : 1;
      const noShield = Number(window.n_A_Equip?.[5]) === NO_SHIELD_ITEM;
      const elementRate = Number(window.Etc.element[window.n_B[3]][0]);

      for (let a = 0; a < 3; a++) {
        let perHit = Math.floor(
          (baseAtk + shieldWeight) * window.wSkillModifier * skillModifier2,
        );
        // BattleCalc sin elemento de arma (ya Neutral); sin star crumbs en Boom.
        perHit = window.BattleCalc(perHit, a, 1);
        if (perHit < 1) {
          perHit = 1;
        }
        if (noShield) {
          window.w_DMG[a] = 0;
          window.InnStr[a] +=
            skill === 324 ? "0 (no shield equiped)" : "0";
          continue;
        }
        // Hercules: refine tras cartas/elementos; por hit.
        perHit = Math.floor(perHit * elementRate) + refineBonus;
        const total = hits * perHit;
        window.w_DMG[a] = total;
        if (skill === 324) {
          window.Last_DMG_B[a] = perHit;
          window.Last_DMG_A[a] = total;
          window.InnStr[a] +=
            total +
            " (" +
            perHit +
            window.SubName[8] +
            "5 hits)";
        } else {
          window.Last_DMG_A[a] = total;
          window.Last_DMG_B[a] = total;
          window.InnStr[a] += total;
        }
      }
      window.w_DMG[1] = (window.w_DMG[1] * window.w_HIT) / 100;
      window.CastAndDelay();
    }

    function calcAsuraHercules(skill) {
      window.wCast = 0;
      window.wHITsuu = 1;
      window.wLAch = 0;
      window.n_rangedAtk = 0;
      window.n_PerHIT_DMG = 0;
      window.w_HIT_HYOUJI = 100;
      window.n_A_Weapon_element = 0;
      resetDamageSlots();
      clearCritUi();

      let sp = asuraRemainingSp(skill);
      if (sp > ASURA_SP_RATIO_CAP) {
        sp = ASURA_SP_RATIO_CAP;
      }
      const spTerm = Math.floor(sp / 10);
      window.wSkillModifier = 1 + 8 + spTerm + overthrustModifierBonus();
      if (window.wSkillModifier > 600) {
        window.wSkillModifier = 600;
      }

      const flatBonus =
        250 + 150 * (Number(window.n_A_ActiveSkillLV) || 0);
      const starBonus =
        typeof originalGetWeaponStarCrumbsBonus === "function"
          ? originalGetWeaponStarCrumbsBonus.call(window)
          : 0;
      // Las esferas no suman: Asura las gasta antes de pegar.
      const flatExtras = flatBonus + starBonus;
      const base = asuraBaseDamage();

      window.wCast = window.CalculateCastTime(
        4.5 - 0.5 * (Number(window.n_A_ActiveSkillLV) || 0),
      );
      window.n_Delay[2] =
        3.5 - 0.5 * (Number(window.n_A_ActiveSkillLV) || 0);

      for (let a = 0; a <= 2; a++) {
        let damage =
          Math.floor(base[a] * window.wSkillModifier + 1e-9) + flatExtras;
        if (typeof window.ApplySkillDamageBonus === "function") {
          damage = window.ApplySkillDamageBonus(damage);
        }
        damage = applyAzureOath(damage);
        damage += demonBaneFlat() + ironHandFlat();
        if (typeof window.ApplyModifiers === "function") {
          damage = window.ApplyModifiers(damage);
        }
        damage = Math.floor(
          damage * Number(window.Etc.element[window.n_B[3]][0]),
        );
        damage = Math.floor(
          (damage * (100 + costumePhysicalDamagePercent())) / 100,
        );
        const edp =
          typeof window.EDP_DMG === "function" ? window.EDP_DMG(a) : 0;
        window.w_DMG[a] = damage;
        window.Last_DMG_A[a] = damage + edp;
        window.Last_DMG_B[a] = window.Last_DMG_A[a];
        window.InnStr[a] += window.Last_DMG_A[a];
      }
      if (typeof window.EDPplus === "function") {
        window.EDPplus(1);
      }
      window.CastAndDelay();
    }

    // Réplica del multiplicador de ATK del sim (StAllCalc), mismo orden de
    // operaciones para que Math.floor(x * f) dé los mismos enteros.
    function simAtkFactor() {
      const ss = (id) => Number(window.SkillSearch(id)) || 0;
      const buf2 = window.n_A_Buf2 || [];
      const buf6 = window.n_A_Buf6 || [];
      const buf7 = window.n_A_Buf7 || [];
      let f = (100 + (Number(window.n_tok[23]) || 0)) / 100;
      if (ss(342)) {
        f *= ss(380) <= 1 ? 1 : 1 + 0.02 * ss(342) * ss(380);
      }
      if (ss(256)) {
        f *= 1 + 0.05 * ss(256);
      }
      if (ss(12)) {
        f *= 1.32;
      } else if (buf6[5]) {
        f *= 1.02 + 0.03 * buf6[5];
      } else if (buf7[31]) {
        f *= 1.05;
      }
      if (buf2[19]) {
        f *= 2;
      }
      if (buf6[2]) {
        f *= 1.1;
      }
      if (buf6[22]) {
        f *= 0.75;
      }
      return f;
    }

    function unscaleFloor(value, factor) {
      const guess = Math.round(value / factor);
      for (let x = Math.max(0, guess - 2); x <= guess + 2; x++) {
        if (Math.floor(x * factor) === value) {
          return x;
        }
      }
      return null;
    }

    const FIELD_ENCHANT_BONUS = [10, 14, 17, 19, 20];
    const FIELD_WEAPON_ELEMENT = [3, 1, 4];
    const SONIC_HITS = 8;

    function sonicCardfix(costumePct) {
      const n_B = window.n_B;
      const Etc = window.Etc;
      const tok = window.n_tok;
      let cardfix = 1000;
      for (const pct of [
        Etc.GetValueByTargetRace(tok[32], n_B),
        Etc.GetValueByTargetElement(tok[50], n_B),
        Etc.GetValueByTargetSize(tok[60], n_B),
        sonicSubRaceBonus(),
        Etc.GetValueByTargetBossType(tok[32], n_B),
        Etc.GetValueByKey(tok[116], n_B[0]),
        costumePct,
      ]) {
        cardfix = Math.floor((cardfix * (100 + (Number(pct) || 0))) / 100);
      }
      return cardfix;
    }

    function sonicSubRaceBonus() {
      const id = Number(window.n_B[0]);
      const Etc = window.Etc;
      const tok34 = window.n_tok[34];
      if ((id >= 108 && id <= 115) || id === 319) {
        return Etc.GetValueBySubRace(tok34, Etc.RC2_Goblin);
      }
      if (id >= 116 && id <= 120) {
        return Etc.GetValueBySubRace(tok34, Etc.RC2_Kobold);
      }
      if ((id >= 49 && id <= 52) || id === 55 || id === 221) {
        return Etc.GetValueBySubRace(tok34, Etc.RC2_Orc);
      }
      if (id === 6 || id === 73) {
        return Etc.GetValueBySubRace(tok34, Etc.RC2_Ninja);
      }
      if ([106, 152, 308, 32, 541].includes(id)) {
        return Etc.GetValueBySubRace(tok34, Etc.RC2_Golem);
      }
      return 0;
    }

    // Demon Bane: solo contra raza Demon o elemento Undead.
    function demonBaneFlat() {
      const n_B = window.n_B;
      if (n_B[2] !== 6 && !(n_B[3] >= 90 && n_B[3] <= 99)) {
        return 0;
      }
      const level = Number(window.SkillSearch(24)) || 0;
      return Math.floor((3 + 0.05 * Number(window.n_A_BaseLV)) * level);
    }

    // MO_IRONHAND (183 en el sim): puño (0) y knuckle (13).
    function ironHandFlat() {
      const type = Number(window.n_A_WeaponType);
      if (type !== 0 && type !== 13) {
        return 0;
      }
      return 3 * (Number(window.SkillSearch(183)) || 0);
    }

    function sonicMasteryFlat() {
      const ss = (id) => Number(window.SkillSearch(id)) || 0;
      const n_B = window.n_B;
      let flat = 3 * ss(81);
      const buf3_10 = Number(window.n_A_Buf3?.[10]) || 0;
      if (buf3_10 && Number(window.n_A_WeaponLV) === 4) {
        flat += 50 + 25 * buf3_10;
      }
      flat += demonBaneFlat();
      if (n_B[2] === 2 || n_B[2] === 4) {
        flat += 4 * ss(116);
        if (ss(390) > 0) {
          flat += Number(window.n_A_STR) || 0;
        }
      }
      return flat;
    }

    // Sonic Blow con el orden pre-re de Hercules (battle_calc_weapon_attack):
    // base (arma con size + batk + overrefine) → ATK% → ratio → EDP → Soul
    // Link → Sonic Acceleration → bSkillAtk → DEF → refine → masteries →
    // Advanced Katar Mastery → elemento (+suelo) → star crumbs → cartas (el
    // Wavelength Visor entra como un factor más del cardfix) → Lex/reducciones.
    // El servidor no reparte el daño: el total real va en Last_DMG/w_DMG. El
    // cliente muestra floor(total/8)×8, y eso es lo que enseña InnStr.
    // Devuelve false si la build tiene algo que esta réplica no cubre.
    function calcSonicHercules(skill) {
      const ss = (id) => Number(window.SkillSearch(id)) || 0;
      const n_B = window.n_B;
      const tok = window.n_tok;
      const buf6 = window.n_A_Buf6;
      if (
        Number(window.n_A_WeaponType) !== 11 ||
        Number(buf6?.[7]) ||
        window.Etc.GetValueByTargetRace(tok[31], n_B) ||
        window.Etc.GetValueByTargetBossType(tok[31], n_B) ||
        window.Etc.GetValueByTargetElement(tok[53], n_B)
      ) {
        return false;
      }

      const f = simAtkFactor();
      const atkRate = Number(tok[23]) || 0;
      const statusAtk = unscaleFloor(Number(window.n_A_ATK), f);
      const weaponAtk = unscaleFloor(Number(window.n_A_Weapon_ATK), f);
      const maxplus = Number(window.n_A_WeaponLV_Maxplus) || 0;
      const overrefine = maxplus > 0 ? unscaleFloor(maxplus, f) : 0;
      if (statusAtk === null || weaponAtk === null || overrefine === null) {
        return false;
      }
      const otherAtkFactor = f / ((100 + atkRate) / 100);

      const lv = Number(window.n_A_ActiveSkillLV) || 0;
      const watk = weaponAtk + (Number(window.wImp) || 0);
      let atkMin = Math.floor(
        ((Number(window.n_A_DEX) || 0) * (80 + 20 * Number(window.n_A_WeaponLV))) /
          100,
      );
      if (ss(155) > 0 || atkMin > watk) {
        atkMin = watk;
      }
      const atkMax = watk > atkMin ? watk - 1 : watk;
      const sizePct = Math.round(Number(window.wCSize) * 100);
      const baseMin =
        Math.floor((atkMin * sizePct) / 100) + statusAtk + (overrefine ? 1 : 0);
      const baseMax =
        Math.floor((atkMax * sizePct) / 100) + statusAtk + overrefine;
      const bases = [
        baseMin,
        Math.floor((baseMin + baseMax) / 2),
        baseMax,
      ];

      const ratioExtras =
        Number(window.wA02) - 100 * Number(window.wSkillModifier);
      const ratio = 400 + 40 * lv + (Number.isFinite(ratioExtras) ? ratioExtras : 0);
      const edpPct = ss(266) ? 50 * (ss(266) + 1) : 0;
      const soulLinkPct =
        skill === 388
          ? Number(window.PvP) === 1 && window.n_WoE
            ? 25
            : 100
          : 0;
      const accelPct = ss(381) ? 10 : 0;
      const skillAtkPct =
        Number(
          window.Etc.GetValueByKey(
            tok[114],
            window.Item.GetCalculatorCanonicalSkillId(skill),
          ),
        ) || 0;
      const ignoreDef =
        window.Etc.GetValueByTargetRace(tok[30], n_B) ||
        window.Etc.GetValueByTargetBossType(tok[30], n_B) ||
        ss(364);
      const def1 = Number(n_B[14]) || 0;
      const costumePct = costumePhysicalDamagePercent();
      const masteryFlat = sonicMasteryFlat();
      const akmPct = ss(262) ? 10 + 2 * ss(262) : 0;

      const weaponElement = Number(window.n_A_Weapon_element);
      let elementRatio = Math.round(
        Number(window.Etc.element[n_B[3]][weaponElement]) * 100,
      );
      const fieldType = Number(buf6?.[0]);
      const fieldLv = Number(buf6?.[1]) || 0;
      if (fieldLv >= 1 && FIELD_WEAPON_ELEMENT[fieldType] === weaponElement) {
        elementRatio += FIELD_ENCHANT_BONUS[fieldLv - 1];
      }
      const cardfix = sonicCardfix(costumePct);

      const totals = bases.map((base, index) => {
        let d = base;
        if (Math.abs(otherAtkFactor - 1) > 1e-12) {
          d = Math.floor(d * otherAtkFactor);
        }
        d += Math.floor((d * atkRate) / 100);
        d = Math.floor((d * ratio) / 100);
        d += Math.floor((d * edpPct) / 100);
        d += Math.floor((d * soulLinkPct) / 100);
        d += Math.floor((d * accelPct) / 100);
        d += Math.floor((d * skillAtkPct) / 100);
        d = applyAzureOath(d);
        if (!ignoreDef) {
          d =
            window.SRV < 50
              ? Math.floor((d * (100 - def1)) / 100)
              : Math.floor(d * window.defReduction(def1));
          d -= Number(window.n_B_DEF2[index]) || 0;
        }
        d = Math.max(1, d);
        d += Number(window.n_A_WeaponLV_refineATK) || 0;
        d += masteryFlat;
        d += Math.floor((d * akmPct) / 100);
        d += 2 * ss(148);
        d = elementRatio > 0 ? Math.floor((d * elementRatio) / 100) : 0;
        if (d > 0) {
          d += 3 * (Number(window.n_A_Buf2?.[12]) || 0);
          d += 3 * ss(416);
          d += 20 * ss(254);
          d += Number(window.GetWeaponStarCrumbsBonus()) || 0;
        }
        d = Math.floor((d * cardfix) / 1000);
        if (
          window.n_A_Buf7?.[20] &&
          typeof window.MANUKU_MONSTER === "function" &&
          window.MANUKU_MONSTER()
        ) {
          d = Math.floor((d * 110) / 100);
        }
        if (
          window.n_A_Buf7?.[23] &&
          typeof window.SUPURE_MONSTER === "function" &&
          window.SUPURE_MONSTER()
        ) {
          d = Math.floor((d * 110) / 100);
        }
        // El suelo ya está en elementRatio: tPlusDamCut no debe repetirlo.
        const savedField = buf6[1];
        buf6[1] = 0;
        try {
          d = window.tPlusDamCut(d);
        } finally {
          buf6[1] = savedField;
        }
        return Math.floor(d);
      });

      const hit = Number(window.w_HIT);
      const missDamage = Number(window.BattleCalc2(0)) || 0;
      for (let a = 0; a < 3; a++) {
        window.Last_DMG_A[a] = totals[a];
        window.Last_DMG_B[a] = totals[a];
        window.w_DMG[a] = totals[a];
      }
      window.w_DMG[1] = (totals[1] * hit + missDamage * (100 - hit)) / 100;
      rebuildInnStrFromLast();
      screenMaxDamage = {
        perHit: Math.floor(totals[2] / SONIC_HITS),
        hits: SONIC_HITS,
      };
      return true;
    }

    // El cliente reparte el total en hits iguales (truncando) y enseña
    // hit × nº de hits; el daño real del servidor no se trunca.
    let screenMaxDamage = null;

    function renderScreenMaxDamage() {
      let row = document.getElementById("XRO_ScreenMaxRow");
      if (!row) {
        const maxRow = document.getElementById("nm057")?.closest("tr");
        if (!maxRow) {
          return;
        }
        row = document.createElement("tr");
        row.id = "XRO_ScreenMaxRow";
        const label = document.createElement("td");
        label.className = "right";
        label.textContent = "Maximum Damage (screen)";
        const value = document.createElement("td");
        value.id = "XRO_ScreenMax";
        row.append(label, value);
        maxRow.after(row);
      }
      // En el combo son dos skills: no hay un máximo por golpe que enseñar.
      if (
        !screenMaxDamage ||
        Number(window.n_A_ActiveSkill) === STRAFE_COMBO
      ) {
        row.style.display = "none";
        return;
      }
      const { perHit, hits } = screenMaxDamage;
      document.getElementById("XRO_ScreenMax").textContent =
        `${perHit * hits} (${perHit} × ${hits})`;
      row.style.display = "";
    }

    function pintarDanoVisible() {
      if (typeof window.myInnerHtml === "function" && window.InnStr) {
        for (let index = 0; index < 3; index += 1) {
          if (window.InnStr[index] != null) {
            window.myInnerHtml("strID_" + index, window.InnStr[index], 0);
          }
        }
      }
      const celdaDef = document.getElementById("B_23");
      const vitDef = window.n_B?.[23];
      if (celdaDef && vitDef != null) {
        const texto = celdaDef.textContent.trim();
        if (!texto || texto === "undefined") {
          celdaDef.textContent = String(vitDef);
        }
      }
    }

    // Réplica del final de BattleCalc998, que el sim ejecuta antes de las
    // correcciones de daño de BetterSim.
    function actualizarGolpesParaMatar() {
      const hp = Number(window.n_B?.[6]);
      const dano = window.w_DMG;
      const nombres = window.SubName;
      if (!(hp > 0) || !Array.isArray(dano) || !nombres) {
        return;
      }
      const escribir = (id, valor) => window.myInnerHtml(id, valor, 0);
      const golpes = (porGolpe) => Math.ceil(hp / Number(porGolpe));

      // "1 (x% Chance)" es el reparto propio de las skills de varios golpes.
      const celdaMin = document.getElementById("MinATKnum");
      if (celdaMin && !celdaMin.textContent.includes("Chance")) {
        const n = golpes(dano[2]);
        escribir("MinATKnum", n < 10000 ? n : nombres[5]);
      }

      const fallando = window.w_HIT_HYOUJI < 100;
      if (fallando && window.n_PerHIT_DMG == 0) {
        escribir("MaxATKnum", "Infinite (no 100% hit)");
      } else {
        const n = golpes(fallando ? window.n_PerHIT_DMG : dano[0]);
        escribir("MaxATKnum", n < 10000 ? n : nombres[5]);
      }

      const media = golpes(dano[1]);
      const alcanzable = media < 10000;
      if (Number(window.PvP) === 0) {
        for (const [id, index] of [
          ["AtkBaseExp", 16],
          ["AtkJobExp", 17],
        ]) {
          escribir(
            id,
            alcanzable
              ? `${Math.round(window.n_B[index] / media)} exp`
              : nombres[7],
          );
        }
      }

      const especial = Boolean(window.n_Delay?.[0]);
      escribir("AveATKnum", alcanzable ? media : nombres[5]);
      if (alcanzable) {
        window.n_AveATKnum = media;
        const segundos = Math.floor(100 * window.wDelay * media) / 100;
        escribir("BattleTime", especial ? "Special" : `${segundos} seconds`);
      } else {
        escribir("BattleTime", nombres[6]);
      }
      const dps = Math.round((100 / window.wDelay) * dano[1]) / 100;
      escribir("AveSecondATK", especial ? "Special" : dps);
    }

    function filaRefresh(id, texto, anterior) {
      let row = document.getElementById(`${id}Row`);
      if (!row) {
        row = document.createElement("tr");
        row.id = `${id}Row`;
        const label = document.createElement("td");
        label.className = "right";
        label.textContent = texto;
        const value = document.createElement("td");
        value.id = id;
        row.append(label, value);
        anterior.after(row);
      }
      return row;
    }

    // La espera sin forced motion, con los demás límites de CastAndDelay (todos
    // menos n_Delay[3]); 0 si la skill no lo tiene.
    function esperaConRefresh() {
      const nDelay = window.n_Delay;
      const forced = document
        .getElementById("bSUB2name")
        ?.textContent.includes("Forced Motion");
      return forced && nDelay && !nDelay[0]
        ? Math.max(
            nDelay[1],
            nDelay[4],
            window.wCast + nDelay[2],
            window.wCast + nDelay[6],
          )
        : 0;
    }

    // 100. Con un bono de mascota promediado se calcula todo dos veces, con él y
    // sin él, y se mezcla: el mínimo es el de sin bono, el máximo el de con
    // bono, y la media pesa cada uno por los golpes que da en su parte del
    // ciclo. Así daño medio / espera es el DPS medio de verdad. Lo demás de la
    // página (stats, ASPD, HIT...) queda como sin el bono.
    let mezclaMascota = null;
    function calcularConMascota(calcular) {
      mezclaMascota = null;
      const ciclo = bonoPromediado.ciclo();
      if (!ciclo) {
        return calcular();
      }
      const medir = () => {
        const resultado = calcular();
        return {
          resultado,
          dano: [...window.w_DMG],
          total: [...window.Last_DMG_A],
          texto: [...window.InnStr],
          pantalla: screenMaxDamage,
          critico: document.getElementById("CRIATK")?.textContent ?? "",
          espera: Number(window.wDelay) || 0,
          refresh: esperaConRefresh(),
        };
      };
      let con;
      bonoPromediado.activo = true;
      try {
        con = medir();
      } finally {
        bonoPromediado.activo = false;
      }
      const sin = medir();

      const parte = ciclo.dura / (ciclo.dura + ciclo.pausa);
      const conTiempo =
        !window.n_Delay[0] && con.espera > 0 && sin.espera > 0;
      const golpes = conTiempo
        ? [parte / con.espera, (1 - parte) / sin.espera]
        : [parte, 1 - parte];
      const ritmo = golpes[0] + golpes[1];
      const media = (a, b) => (a * golpes[0] + b * golpes[1]) / ritmo;
      const mezclar = (a, b) => [
        Math.min(a[0], b[0]),
        media(a[1], b[1]),
        Math.max(a[2], b[2]),
      ];
      const alto = con.total[2] >= sin.total[2] ? con : sin;
      const bajo = con.total[0] < sin.total[0] ? con : sin;
      const visible = Math.round(
        media(parseFloat(con.texto[1]) || 0, parseFloat(sin.texto[1]) || 0),
      );
      window.w_DMG = mezclar(con.dano, sin.dano);
      window.Last_DMG_A = mezclar(con.total, sin.total);
      window.InnStr[0] = bajo.texto[0];
      window.InnStr[1] =
        `${visible} (${parseFloat(sin.texto[1])} / ${parseFloat(con.texto[1])})`;
      window.InnStr[2] = alto.texto[2];
      screenMaxDamage = alto.pantalla;
      const criticos = [sin, con].flatMap(({ critico }) =>
        (critico.split(" (")[0].match(/\d+/g) ?? []).map(Number),
      );
      if (criticos.length) {
        const [menor, mayor] = [Math.min(...criticos), Math.max(...criticos)];
        window.myInnerHtml(
          "CRIATK",
          menor === mayor ? menor : `${menor}~${mayor}`,
          0,
        );
      }
      const porSegundo = (campo) =>
        parte * (con.dano[1] / con[campo]) +
        (1 - parte) * (sin.dano[1] / sin[campo]);
      if (conTiempo) {
        window.wDelay = 1 / ritmo;
      }
      const redondo = (valor) => Math.round(100 * valor) / 100;
      mezclaMascota = {
        titulo: `Pet Bonus (${ciclo.dura} of every ${ciclo.dura + ciclo.pausa} s)`,
        texto: conTiempo
          ? `${redondo(sin.dano[1] / sin.espera)} / ${redondo(con.dano[1] / con.espera)} DPS`
          : "Averaged",
        // La espera que da el DPS medio con refresh.
        refresh:
          con.refresh > 0 && sin.refresh > 0
            ? window.w_DMG[1] / porSegundo("refresh")
            : 0,
      };
      return sin.resultado;
    }

    function renderDpsRefresh() {
      const dpsRow = document.getElementById("AveSecondATK")?.closest("tr");
      if (!dpsRow) {
        return;
      }
      const delayRow = filaRefresh("XRO_DelayRefresh", "Delay (refresh)", dpsRow);
      const row = filaRefresh(
        "XRO_DpsRefresh",
        "Damage Per Second (refresh)",
        delayRow,
      );
      const mascota = filaRefresh("XRO_PetAverage", "", row);
      mascota.style.display = mezclaMascota ? "" : "none";
      mascota.title = "Without / with the pet bonus";
      mascota.cells[0].textContent = mezclaMascota?.titulo ?? "";
      mascota.cells[1].textContent = mezclaMascota?.texto ?? "";
      const resto = mezclaMascota ? mezclaMascota.refresh : esperaConRefresh();
      const average = Number(window.w_DMG?.[1]);
      const visible = resto > 0 && resto < window.wDelay && average > 0;
      delayRow.style.display = row.style.display = visible ? "" : "none";
      if (!visible) {
        return;
      }
      document.getElementById("XRO_DelayRefresh").textContent =
        `${Math.floor(1000 * resto) / 1000} seconds`;
      document.getElementById("XRO_DpsRefresh").textContent = String(
        Math.round((100 / resto) * average) / 100,
      );
    }

    const originalCalcForScreenMax = window.calc;
    window.calc = function (...args) {
      screenMaxDamage = null;
      try {
        return calcularConMascota(() =>
          originalCalcForScreenMax.apply(this, args),
        );
      } finally {
        pintarDanoVisible();
        actualizarGolpesParaMatar();
        renderScreenMaxDamage();
        renderDpsRefresh();
        window.XRO_renderRawAtk?.();
        window.XRO_renderStatusExtras?.();
      }
    };

    function fixSoulDestroyerFlat() {
      // Hercules misc: 500+rnd%500 + 5*lv*INT — sin restar DEF/MDEF ahí.
      const lv = Number(window.n_A_ActiveSkillLV) || 0;
      const intStat = Number(window.n_A_INT) || 0;
      const d = 5 * intStat * lv;
      const wrong = [
        d + 500 - Math.floor(
          (Number(window.n_B[14]) +
            Number(window.n_B[15]) +
            Number(window.n_B_MDEF2) +
            Number(window.n_B_DEF2[0])) /
            2,
        ),
        d + 750 - Math.floor(
          (Number(window.n_B[14]) +
            Number(window.n_B[15]) +
            Number(window.n_B_MDEF2) +
            Number(window.n_B_DEF2[1])) /
            2,
        ),
        d + 1000 - Math.floor(
          (Number(window.n_B[14]) +
            Number(window.n_B[15]) +
            Number(window.n_B_MDEF2) +
            Number(window.n_B_DEF2[2])) /
            2,
        ),
      ];
      const correct = [d + 500, d + 750, d + 1000].map((value) =>
        typeof window.tPlusDamCut === "function"
          ? window.tPlusDamCut(value)
          : value,
      );
      for (let a = 0; a < 3; a++) {
        const delta = correct[a] - wrong[a];
        window.w_DMG[a] = Number(window.w_DMG[a]) + delta;
        window.Last_DMG_A[a] = Number(window.Last_DMG_A[a]) + delta;
        window.Last_DMG_B[a] = Number(window.Last_DMG_B[a]) + delta;
        const weaponPart = window.Last_DMG_A[a] - correct[a];
        window.InnStr[a] =
          window.Last_DMG_A[a] +
          " (" +
          weaponPart +
          " + " +
          correct[a] +
          ")";
      }
      if (Number(window.n_B[19]) === 5) {
        for (let a = 0; a < 3; a++) {
          window.w_DMG[a] = 1;
          window.Last_DMG_A[a] = 1;
          window.Last_DMG_B[a] = 1;
          window.InnStr[a] = "1";
        }
      }
    }

    function fixKatarMasteryDisplayBug() {
      if (Number(window.n_A_WeaponType) !== 11) {
        return;
      }
      if (typeof window.SkillSearch !== "function") {
        return;
      }
      // Formula del sim: segundo hit de katar = floor(hit * (1% + 2%·Katar Mastery)).
      const ratio = 0.01 + 0.02 * (Number(window.SkillSearch(13)) || 0);
      let fixed = false;
      for (let index = 0; index < 3; index++) {
        const right = Number(window.Last_DMG_B[index]);
        const total = Number(window.Last_DMG_A[index]);
        const inn = String(window.InnStr[index] || "");
        if (!Number.isFinite(right)) {
          continue;
        }
        if (Number.isFinite(total) && !inn.includes("undefined")) {
          continue;
        }
        const extra = Math.floor(right * ratio);
        window.Last_DMG_A[index] = right + extra;
        window.InnStr[index] =
          window.Last_DMG_A[index] + " (" + right + "+" + extra + ")";
        fixed = true;
      }
      if (fixed && typeof window.myInnerHtml === "function") {
        for (let index = 0; index < 3; index++) {
          window.myInnerHtml("strID_" + index, window.InnStr[index], 0);
        }
      }
    }

    function estinEstunHerculesMultiplier(skill) {
      // Hercules BF_MAGIC skillratio parte de 100:
      // Estin: +10·lv si Small, si no -99 → 1%.
      // Estun: +5·lv si no Large, si Large -99 → 1%.
      // Sim: Estin .1·lv / .01; Estun siempre .05·lv (sin tamaño).
      if (Number(window.PvP) === 1) {
        return null;
      }
      const lv = Number(window.n_A_ActiveSkillLV) || 0;
      const size = Number(window.n_B[4]);
      let simMult;
      let herculesMult;
      if (skill === 373) {
        simMult = size === 0 ? 0.1 * lv : 0.01;
        herculesMult = size === 0 ? 1 + 0.1 * lv : 0.01;
      } else if (skill === 374) {
        simMult = 0.05 * lv;
        herculesMult = size !== 2 ? 1 + 0.05 * lv : 0.01;
      } else {
        return null;
      }
      if (!(simMult > 0) || Math.abs(herculesMult - simMult) < 1e-12) {
        return null;
      }
      return herculesMult / simMult;
    }

    // Corregir MATK*modifier ANTES de MDEF (escalar el daño final rompe
    // valores negativos / floors del sim).
    // El servidor trunca tras el ratio y tras el bono de la skill. El sim hace
    // ese bono dentro de BattleMagicCalc sin truncar: se le entrega el valor
    // que, con el bono, da el entero.
    function truncarComoElServidor(damage) {
      const bono =
        Number(
          window.Etc.GetValueByKey(
            window.n_tok[114],
            window.Item.GetCalculatorCanonicalSkillId(window.n_A_ActiveSkill),
          ),
        ) || 0;
      const trasRatio = Math.floor(damage + 1e-6);
      const trasBono = Math.floor((trasRatio * (100 + bono)) / 100);
      return ((trasBono + 1e-7) * 100) / (100 + bono);
    }

    const originalBattleMagicCalc = window.BattleMagicCalc;
    if (typeof originalBattleMagicCalc === "function") {
      window.BattleMagicCalc = function (damage) {
        const skill = Number(window.n_A_ActiveSkill);
        const scale = estinEstunHerculesMultiplier(skill);
        // Punto 86 (provisional): solo cuando lo que llega es el MATK por el
        // ratio de la skill. El resto de llamadas se quedan como estaban.
        const ratio = Number(window.wSkillModifier);
        const esMatk =
          Array.isArray(window.n_A_MATK) &&
          window.n_A_MATK.some((matk) => Math.abs(matk * ratio - damage) < 1e-6);
        if (esMatk) {
          damage += ratio;
        }
        if (scale) {
          damage *= scale;
        }
        // Los bolts de Hindsight son la misma skill en el servidor. El sim les
        // da otro id y perdían los bonos por skill y por elemento.
        window.n_A_ActiveSkill = HINDSIGHT_BOLTS[skill] || skill;
        try {
          if (esMatk) {
            damage = truncarComoElServidor(damage);
          }
          return originalBattleMagicCalc.call(this, damage);
        } finally {
          window.n_A_ActiveSkill = skill;
        }
      };
    }

    function fixIssenHercules() {
      // 40*STR + lv*(hp/10+35); sin DEF; sin restar Meditation (404).
      const lv = Number(window.n_A_ActiveSkillLV) || 0;
      const skill = Number(window.n_A_ActiveSkill);
      const hp =
        skill === 405
          ? Number(form.SkillSubNum?.value) || 0
          : Math.max(0, (Number(window.n_A_MaxHP) || 0) - 1);
      const str = Number(window.n_A_STR) || 0;
      let damage = 40 * str + lv * (hp / 10 + 35);
      if (typeof window.ApplySkillDamageBonus === "function") {
        damage = window.ApplySkillDamageBonus(damage);
      }
      damage = applyAzureOath(damage);
      if (typeof window.ApplyModifiers === "function") {
        damage = window.ApplyModifiers(damage);
      }
      damage = Math.floor(
        damage * Number(window.Etc.element[window.n_B[3]][0]),
      );
      window.n_A_Weapon_element = 0;
      damage = Math.floor(
        (damage * (100 + costumePhysicalDamagePercent())) / 100,
      );
      for (let a = 0; a < 3; a++) {
        window.w_DMG[a] = damage;
        window.Last_DMG_A[a] = damage;
        window.Last_DMG_B[a] = damage;
        window.InnStr[a] = String(damage);
      }
      window.w_HIT_HYOUJI = 100;
    }

    function fixSpiralPierceRefine() {
      // Quitar el +10+1.5*refine del path SRV (no existe en Hercules pre-re).
      const refine = Number(window.n_A_Weapon_refine) || 0;
      const extra = 10 + 1.5 * refine;
      if (extra <= 0) {
        return;
      }
      const elementRate = Number(
        window.Etc.element[window.n_B[3]][Number(window.n_A_Weapon_element)] ||
          1,
      );
      // extra se suma antes del elemento y luego ×5 hits en el total mostrado.
      const perHitExtra = Math.floor(extra * elementRate);
      // ApplySkillDamageBonus/Modifiers también afectaron el bloque: aproximación
      // directa sobre el per-hit ya elementado.
      for (let a = 0; a < 3; a++) {
        const perHit = Number(window.Last_DMG_B[a]) - perHitExtra;
        const total = 5 * perHit;
        window.Last_DMG_B[a] = perHit;
        window.Last_DMG_A[a] = total;
        window.w_DMG[a] = total;
        window.InnStr[a] =
          total +
          " (" +
          perHit +
          window.SubName[8] +
          "5 hits)";
      }
      window.w_DMG[1] =
        (window.w_DMG[1] * window.w_HIT) / 100 +
        (Number(window.n_PerHIT_DMG) * (100 - window.w_HIT)) / 100;
    }

    // 104. Nepenthes, Hillslion, Tatacho, Centipede Larva, Centipede, Hardrock
    // Mammoth y Bradium Golem.
    const MANUK_MONSTERS = new Set([524, 527, 528, 530, 531, 534, 541]);
    // Pinguicula, Luciola Vespa, Cornus, Naga, Tendrillion y Dark Pinguicula.
    const SPLENDIDE_MONSTERS = new Set([525, 526, 529, 532, 533, 537]);
    window.MANUKU_MONSTER = () =>
      MANUK_MONSTERS.has(Number(window.n_B[0])) ? 1 : 0;
    window.SUPURE_MONSTER = () =>
      SPLENDIDE_MONSTERS.has(Number(window.n_B[0])) ? 1 : 0;

    // 91, 101 y 107. BattleCalc4 aplica la DEF y suma el refine. En las dos
    // skills de dos flechas recibe el doble (ya sumado tras el ratio, salvo que
    // la base no sea la de bowBaseDamage) y devuelve el total: la defensa, el
    // refine, la mastery, el elemento y las cartas van una sola vez.
    const originalBattleCalc4 = window.BattleCalc4;
    window.BattleCalc4 = function (damage, index, refineMode) {
      if (
        !window.SRV ||
        !TWO_ARROW_SKILLS.has(Number(window.n_A_ActiveSkill))
      ) {
        return originalBattleCalc4.call(this, damage, index, refineMode);
      }
      // El sim multiplicaría otra vez por los golpes al volver.
      window.wHITsuu = 1;
      const total = arrowsJoined ? damage : 2 * damage;
      return originalBattleCalc4.call(this, total, index, refineMode);
    };

    // 103. Dentro de BattleCalc, la STR solo la usa Beast Bane con el espíritu
    // de Hunter (390), y es la base.
    const battleCalcConStrTotal = window.BattleCalc;
    window.BattleCalc = function (...args) {
      if (!window.SRV || !(Number(window.SkillSearch(390)) > 0)) {
        return battleCalcConStrTotal.apply(this, args);
      }
      const total = window.n_A_STR;
      window.n_A_STR = Number(window.n_A_BaseSTR) || 0;
      try {
        return battleCalcConStrTotal.apply(this, args);
      } finally {
        window.n_A_STR = total;
      }
    };

    const originalBattleCalc999 = window.BattleCalc999;
    window.BattleCalc999 = function (...args) {
      const skill = Number(window.n_A_ActiveSkill);

      if (SHIELD_SKILLS.has(skill) && window.SRV) {
        calcShieldSkillsHercules(skill);
        return;
      }
      if (ASURA_SKILLS.has(skill) && window.SRV) {
        calcAsuraHercules(skill);
        return;
      }

      let restoreElement = null;
      if (skill === 307 || skill === 158) {
        // Phantasmic / Shield Charge: Neutral en Hercules skill_db sin Ele_Weapon.
        const previous = window.n_A_Weapon_element;
        window.n_A_Weapon_element = 0;
        restoreElement = () => {
          window.n_A_Weapon_element = previous;
        };
      }

      try {
        const result = originalBattleCalc999.apply(this, args);

        // Katar: bug del minificado (independiente de SRV).
        fixKatarMasteryDisplayBug();

        if (!window.SRV) {
          return result;
        }

        // 91. El cliente reparte el total entre las dos flechas.
        if (TWO_ARROW_SKILLS.has(skill)) {
          for (let a = 0; a < 3; a++) {
            window.Last_DMG_B[a] = Math.floor(window.Last_DMG_A[a] / 2);
          }
          rebuildInnStrFromLast(window.SubName[8] + "2 hits");
          screenMaxDamage = { perHit: window.Last_DMG_B[2], hits: 2 };
        }

        // Sonic Blow: cálculo Hercules completo; si no aplica, solo el ratio
        // 400+40·lv% (sim 300+50·lv%).
        if (SONIC_SKILLS.has(skill) && !calcSonicHercules(skill)) {
          const lv = Number(window.n_A_ActiveSkillLV) || 0;
          const simMult = 3 + 0.5 * lv;
          const herculesMult = 4 + 0.4 * lv;
          if (simMult > 0) {
            scaleDamageTriplet(herculesMult / simMult);
            rebuildInnStrFromLast();
          }
        }

        // Musical Strike / Throw Arrow: 125+25·lv% vs sim 60+40·lv%.
        if (MUSICAL_SKILLS.has(skill)) {
          const lv = Number(window.n_A_ActiveSkillLV) || 0;
          const simMult = 0.6 + 0.4 * lv;
          const herculesMult = 1.25 + 0.25 * lv;
          if (simMult > 0) {
            scaleDamageTriplet(herculesMult / simMult);
            rebuildInnStrFromLast();
          }
        }

        // Bull's Eye: sin ×5 a bosses.
        if (skill === 419) {
          const race = Number(window.n_B[2]);
          const isBoss = Number(window.n_B[19]) === 1;
          if (isBoss && (race === 2 || race === 7)) {
            scaleDamageTriplet(1 / 5);
            rebuildInnStrFromLast();
          }
        }

        // Envenom: el sim aplica elemento Poison dos veces.
        if (skill === 17) {
          const poisonRate = Number(window.Etc.element[window.n_B[3]][5]);
          if (poisonRate && poisonRate !== 1) {
            scaleDamageTriplet(1 / poisonRate);
            rebuildInnStrFromLast();
          }
        }

        // Magical Bullet: +MATK (pre-re).
        if (skill === 423) {
          const matk = Number(window.n_A_MATK?.[1]) || 0;
          if (matk) {
            for (let a = 0; a < 3; a++) {
              const add = Number(window.n_A_MATK?.[a]) || matk;
              window.w_DMG[a] = Number(window.w_DMG[a]) + add;
              window.Last_DMG_A[a] = Number(window.Last_DMG_A[a]) + add;
              window.Last_DMG_B[a] = Number(window.Last_DMG_B[a]) + add;
              window.InnStr[a] = String(window.Last_DMG_A[a]);
            }
          }
        }

        // Soul Destroyer: quitar resta de DEF al flat misc.
        if (skill === 263) {
          fixSoulDestroyerFlat();
        }

        // Spiral Pierce: sin bonus refine SRV.
        if (skill === 259) {
          fixSpiralPierceRefine();
        }

        // Final Strike / Issen.
        if (ISSEN_SKILLS.has(skill)) {
          fixIssenHercules();
        }

        return result;
      } finally {
        if (typeof restoreElement === "function") {
          restoreElement();
        }
      }
    };

    const originalClickActiveSkill = window.ClickActiveSkill;
    if (typeof originalClickActiveSkill === "function") {
      window.ClickActiveSkill = function (...args) {
        const result = originalClickActiveSkill.apply(this, args);
        if (
          Number(window.n_A_ActiveSkill) === 197 &&
          form.SkillSubNum
        ) {
          const sp = Number(form.SkillSubNum.value);
          if (Number.isFinite(sp) && sp > ASURA_SP_RATIO_CAP) {
            form.SkillSubNum.value = String(ASURA_SP_RATIO_CAP);
          }
          const label = document.getElementById("AASkill");
          if (label && !label.querySelector("[data-xro-asura-cap]")) {
            label.insertAdjacentHTML(
              "beforeend",
              ' <span data-xro-asura-cap style="opacity:.75">(SP ratio cap ' +
                ASURA_SP_RATIO_CAP +
                ")</span>",
            );
          }
        }
        return result;
      };
    }
  }

  // 99. Double Strafe seguido de Beast Strafing, repetido. Menor de 2000: los
  // 2xxx, 3xxx y 5xxx son skills de equipo y de scroll.
  const STRAFE_COMBO = 976;

  function addStrafeComboSkill(form) {
    const DOUBLE_STRAFE = 40;
    const BEAST_STRAFING = 391;
    const NOMBRE = "Double Strafe + Beast Strafing";
    const { m_Skill: skills, m_JobAtkSkill: porClase } = window.Skill ?? {};
    if (
      !form?.A_ActiveSkill ||
      !skills?.[BEAST_STRAFING] ||
      !Array.isArray(porClase) ||
      typeof window.Askill !== "function" ||
      typeof window.BattleCalc998 !== "function" ||
      typeof window.BattleCalc999 !== "function"
    ) {
      throw new Error("[XatiyaRO] Could not find the strafe skill helpers.");
    }

    skills[STRAFE_COMBO] = [
      STRAFE_COMBO,
      skills[DOUBLE_STRAFE][1],
      NOMBRE,
    ];
    for (const lista of porClase) {
      const n = Array.isArray(lista) ? lista.indexOf(BEAST_STRAFING) : -1;
      if (n >= 0 && !lista.includes(STRAFE_COMBO)) {
        lista.splice(n + 1, 0, STRAFE_COMBO);
      }
    }
    // Con "all damage skills" la lista del sim es otra, fija.
    const ponerOpcion = () => {
      const opciones = [...form.A_ActiveSkill.options];
      const beast = opciones.find(
        ({ value }) => Number(value) === BEAST_STRAFING,
      );
      if (
        beast &&
        !opciones.some(({ value }) => Number(value) === STRAFE_COMBO)
      ) {
        beast.after(new Option(NOMBRE, STRAFE_COMBO));
      }
    };
    const originalAskill = window.Askill;
    window.Askill = function (...args) {
      const result = originalAskill.apply(this, args);
      ponerOpcion();
      return result;
    };
    ponerOpcion();

    const originalBattleCalc999 = window.BattleCalc999;
    window.BattleCalc999 = function (...args) {
      if (Number(window.n_A_ActiveSkill) !== STRAFE_COMBO) {
        return originalBattleCalc999.apply(this, args);
      }
      const nivel = window.n_A_ActiveSkillLV;
      const esperas = [...window.n_Delay];
      // El sim multiplica el ATK por el ratio de la skill ahí mismo.
      const atk = [...window.n_A_DMG];
      const cerrar = window.BattleCalc998;
      // Cada skill, como si se eligiera sola, sin el cierre de BattleCalc998,
      // que se hace una vez con la suma.
      const medir = (skill, nivelSkill) => {
        window.n_A_ActiveSkill = skill;
        window.n_A_ActiveSkillLV = nivelSkill;
        esperas.forEach((espera, i) => {
          window.n_Delay[i] = espera;
        });
        window.n_A_DMG = [...atk];
        window.InnStr.fill("");
        originalBattleCalc999.apply(this, args);
        return {
          dano: [...window.w_DMG],
          total: [...window.Last_DMG_A],
          espera: Number(window.wDelay) || 0,
        };
      };
      // Lex Aeterna la gasta el primer golpe, el de Double Strafe.
      const lex = window.n_B_IJYOU[6];
      let beast;
      let doble;
      window.BattleCalc998 = () => {};
      try {
        window.n_B_IJYOU[6] = 0;
        beast = medir(BEAST_STRAFING, 1);
        window.n_B_IJYOU[6] = lex;
        // La segunda: lo que queda en la página (precisión, tipo) es lo suyo.
        doble = medir(DOUBLE_STRAFE, nivel);
      } finally {
        window.n_B_IJYOU[6] = lex;
        window.BattleCalc998 = cerrar;
        window.n_A_ActiveSkill = STRAFE_COMBO;
        window.n_A_ActiveSkillLV = nivel;
      }

      window.n_Delay[0] = 0;
      if (beast.total[2] > 0) {
        for (let a = 0; a < 3; a++) {
          window.w_DMG[a] = doble.dano[a] + beast.dano[a];
          window.Last_DMG_A[a] = doble.total[a] + beast.total[a];
          window.Last_DMG_B[a] = window.Last_DMG_A[a];
          window.InnStr[a] =
            `${window.Last_DMG_A[a]} (${doble.total[a]} + ${beast.total[a]})`;
        }
        window.wHITsuu = 1;
        window.wDelay = doble.espera + beast.espera;
      } else {
        // Contra otras razas no se puede lanzar: se repite Double Strafe.
        window.str_bSUBname += "Beast Strafing<BR>";
        window.str_bSUB += "Only on Brute and Insect<BR>";
      }
      window.BattleCalc998();

      const ciclo = `${Math.floor(1e3 * window.wDelay) / 1e3} seconds<BR>`;
      if (beast.total[2] > 0) {
        window.myInnerHtml("bSUB2name", "Combo Cycle (both skills)<BR>", 0);
        window.myInnerHtml("bSUB2", ciclo, 0);
      }
      window.myInnerHtml("SkillReuseTime", ciclo, 0);
    };
  }

  function addSoulLinkerComboSkills(form) {
    if (
      !form ||
      !form.A_ActiveSkill ||
      !window.Skill?.m_Skill ||
      !Array.isArray(window.Skill.m_JobAtkSkill?.[43]) ||
      typeof window.Askill !== "function" ||
      typeof window.ClickActiveSkill !== "function" ||
      typeof window.BattleCalc999 !== "function" ||
      typeof window.myInnerHtml !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Soul Linker combo skill helpers.",
      );
    }

    const ESTIN = 373;
    const ESTUN = 374;
    const ESMA = 375;
    // IDs < 2000: ClickActiveSkill remapea 2xxx/3xxx/5xxx como scroll skills.
    const COMBO_ESTIN_ESMA = 973;
    const COMBO_ESTUN_ESMA = 974;
    const SOUL_LINKER_JOB = 43;
    const comboSkills = new Set([COMBO_ESTIN_ESMA, COMBO_ESTUN_ESMA]);

    window.Skill.m_Skill[COMBO_ESTIN_ESMA] = [
      COMBO_ESTIN_ESMA,
      7,
      "Estin + Esma",
    ];
    window.Skill.m_Skill[COMBO_ESTUN_ESMA] = [
      COMBO_ESTUN_ESMA,
      7,
      "Estun + Esma",
    ];
    if (window.Skill.m_IsPcDamageSkill) {
      window.Skill.m_IsPcDamageSkill[COMBO_ESTIN_ESMA] = true;
      window.Skill.m_IsPcDamageSkill[COMBO_ESTUN_ESMA] = true;
    }

    function ensureJobAtkList() {
      const list = window.Skill.m_JobAtkSkill[SOUL_LINKER_JOB];
      if (!Array.isArray(list) || list.includes(COMBO_ESTIN_ESMA)) {
        return;
      }
      const end = list.indexOf(999);
      if (end >= 0) {
        list.splice(end, 0, COMBO_ESTIN_ESMA, COMBO_ESTUN_ESMA);
      } else {
        list.push(COMBO_ESTIN_ESMA, COMBO_ESTUN_ESMA);
      }
    }

    function ensureSkillOptions() {
      const skillSelect = form.A_ActiveSkill;
      const job = Number(window.n_A_JOB);
      const showAll = Boolean(form.all_dmgSkills?.checked);
      if (job !== SOUL_LINKER_JOB && !showAll) {
        return;
      }
      const entries = [
        [COMBO_ESTIN_ESMA, "Estin + Esma"],
        [COMBO_ESTUN_ESMA, "Estun + Esma"],
      ];
      let insertAfter = [...skillSelect.options].find(
        (entry) => Number(entry.value) === ESMA,
      );
      for (const [id, name] of entries) {
        let option = [...skillSelect.options].find(
          (entry) => Number(entry.value) === id,
        );
        if (!option) {
          option = new Option(name, id);
          if (insertAfter?.nextSibling) {
            skillSelect.add(option, insertAfter.nextSibling);
          } else {
            skillSelect.add(option);
          }
        }
        insertAfter = option;
      }
    }

    function setupEsmaLvUi(preferredLv) {
      const maxEsma = Number(window.Skill.m_Skill[ESMA]?.[1]) || 10;
      const lv = Math.min(
        maxEsma,
        Math.max(1, Number(preferredLv) || maxEsma),
      );
      window.myInnerHtml(
        "AASkill",
        'Esma Lv: <select name="SkillSubNum" onChange="calc()"></select>',
        0,
      );
      for (let i = 1; i <= maxEsma; i++) {
        form.SkillSubNum.options[i - 1] = new Option(String(i), i);
      }
      form.SkillSubNum.value = String(lv);
    }

    ensureJobAtkList();

    const originalAskill = window.Askill;
    window.Askill = function (...args) {
      ensureJobAtkList();
      const previousSkill = Number(form.A_ActiveSkill.value);
      const result = originalAskill.apply(this, args);
      ensureSkillOptions();
      if (
        comboSkills.has(previousSkill) &&
        [...form.A_ActiveSkill.options].some(
          (option) => Number(option.value) === previousSkill,
        )
      ) {
        form.A_ActiveSkill.value = String(previousSkill);
        window.ClickActiveSkill();
      }
      return result;
    };

    const originalClickActiveSkill = window.ClickActiveSkill;
    window.ClickActiveSkill = function (...args) {
      const selected = Number(form.A_ActiveSkill.value);
      if (!comboSkills.has(selected)) {
        return originalClickActiveSkill.apply(this, args);
      }
      const previousEsmaLv = form.SkillSubNum
        ? Number(form.SkillSubNum.value)
        : Number(window.Skill.m_Skill[ESMA]?.[1]) || 10;
      const result = originalClickActiveSkill.apply(this, args);
      setupEsmaLvUi(previousEsmaLv);
      return result;
    };

    const originalBattleCalc999 = window.BattleCalc999;
    window.BattleCalc999 = function (...args) {
      const skill = Number(window.n_A_ActiveSkill);
      if (!comboSkills.has(skill)) {
        return originalBattleCalc999.apply(this, args);
      }

      const firstSkill = skill === COMBO_ESTIN_ESMA ? ESTIN : ESTUN;
      const firstLv = Number(window.n_A_ActiveSkillLV) || 1;
      const maxEsma = Number(window.Skill.m_Skill[ESMA]?.[1]) || 10;
      const esmaLv = Math.min(
        maxEsma,
        Math.max(1, Number(form.SkillSubNum?.value) || maxEsma),
      );
      const aspdDelay = Number(window.n_Delay?.[1]) || 0;

      function captureSkill(skillId, skillLv) {
        window.n_A_ActiveSkill = skillId;
        window.n_A_ActiveSkillLV = skillLv;
        if (Array.isArray(window.n_Delay)) {
          window.n_Delay[1] = aspdDelay;
        }
        for (let a = 0; a < 3; a++) {
          window.InnStr[a] = "";
        }
        window.str_bSUBname = "";
        window.str_bSUB = "";
        originalBattleCalc999.apply(window, args);
        return {
          w_DMG: [...window.w_DMG],
          Last_A: [...window.Last_DMG_A],
          Last_B: [...window.Last_DMG_B],
          wCast: Number(window.wCast) || 0,
          wDelay: Number(window.wDelay) || 0,
        };
      }

      const first = captureSkill(firstSkill, firstLv);
      const second = captureSkill(ESMA, esmaLv);
      const firstName = firstSkill === ESTIN ? "Estin" : "Estun";

      window.n_A_ActiveSkill = skill;
      window.n_A_ActiveSkillLV = firstLv;

      for (let a = 0; a < 3; a++) {
        window.w_DMG[a] = first.w_DMG[a] + second.w_DMG[a];
        window.Last_DMG_A[a] = first.Last_A[a] + second.Last_A[a];
        window.Last_DMG_B[a] = first.Last_B[a] + second.Last_B[a];
        window.InnStr[a] =
          window.Last_DMG_A[a] +
          " (" +
          firstName +
          " " +
          first.Last_A[a] +
          " + Esma " +
          second.Last_A[a] +
          ")";
      }

      window.wCast = first.wCast + second.wCast;
      window.wDelay = first.wDelay + second.wDelay;
      window.n_Delay[0] = 0;
      window.wHITsuu = 1;

      const castLabel = window.SubName?.[9] || "Cast Time";
      const secondsLabel = window.SubName?.[1] || " seconds";
      window.str_bSUBname = "";
      window.str_bSUB = "";
      if (first.wCast) {
        window.str_bSUBname += castLabel + "<BR>";
        window.str_bSUB +=
          Math.floor(1e3 * first.wCast) / 1e3 + secondsLabel + "<BR>";
      }
      if (second.wCast) {
        window.str_bSUBname += castLabel + "<BR>";
        window.str_bSUB +=
          Math.floor(1e3 * second.wCast) / 1e3 + secondsLabel + "<BR>";
      }

      // BattleCalc999 llama a BattleCalc998 al terminar cada skill; la captura
      // de Esma deja AveSecondATK en "Special". Recalcular con el ciclo sumado.
      if (typeof window.BattleCalc998 === "function") {
        window.BattleCalc998();
      }

      const cycle = Math.floor(1e3 * window.wDelay) / 1e3;
      window.myInnerHtml("bSUB2name", "Combo Cycle (interleaved)<BR>", 0);
      window.myInnerHtml("bSUB2", cycle + " seconds<BR>", 0);
      window.myInnerHtml("SkillReuseTimeName", "Total Skill Reuse Time", 0);
      window.myInnerHtml("SkillReuseTime", cycle + " seconds<BR>", 0);
    };

    ensureSkillOptions();
    if (
      Number(window.n_A_JOB) === SOUL_LINKER_JOB ||
      Boolean(form.all_dmgSkills?.checked)
    ) {
      const selected = Number(form.A_ActiveSkill.value);
      ensureSkillOptions();
      if (comboSkills.has(selected)) {
        window.ClickActiveSkill();
      }
    }
  }

  function addInstanceDifficultySupport(itemData, form) {
    if (
      !form ||
      !form.A8_Skill14 ||
      typeof window.CalcEquipmentBonuses !== "function" ||
      typeof window.StAllCalc !== "function" ||
      typeof window.ClickB_Enemy !== "function" ||
      typeof window.BattleHiDam !== "function" ||
      typeof window.SaveDataToArray !== "function" ||
      typeof window.LoadDataFromArray !== "function" ||
      typeof window.Item.GetItemBonuses !== "function" ||
      typeof window.calc !== "function" ||
      typeof window.myInnerHtml !== "function"
    ) {
      throw new Error(
        "[XatiyaRO] Could not find the Instance Difficulty calculation helpers.",
      );
    }

    const saveIndex = SAVE_SLOT.instanceDifficulty;
    const modes = {
      normal: {
        value: "0",
        label: "Normal",
        playerScript: "",
        mdefRate: 0,
        monsterHp: 1,
        monsterDamage: 1,
        monsterExp: 1,
        monsterDrop: 1,
      },
      hard: {
        value: "1",
        label: "Hard",
        playerScript:
          "bonus bMaxSPrate,-25; bonus bDefRate,-5; bonus bCritical,-5; " +
          "bonus bFlee2,-5; bonus2 bSubEle,Ele_All,-5; " +
          "bonus2 bResEff,Eff_Stone,-100; bonus2 bResEff,Eff_Freeze,-100; " +
          "bonus2 bResEff,Eff_Stun,-100; bonus2 bResEff,Eff_Sleep,-100; " +
          "bonus2 bResEff,Eff_Poison,-100; bonus2 bResEff,Eff_Curse,-100; " +
          "bonus2 bResEff,Eff_Silence,-100; bonus2 bResEff,Eff_Blind,-100; " +
          "bonus2 bResEff,Eff_Confusion,-100; bonus2 bResEff,Eff_Bleeding,-100; " +
          "bonus2 bResEff,Eff_DPoison,-100;",
        mdefRate: -5,
        monsterHp: 2,
        monsterDamage: 2,
        monsterExp: 2,
        monsterDrop: 3,
      },
      inferno: {
        value: "2",
        label: "Inferno",
        playerScript:
          "bonus bMaxSPrate,-50; bonus bDefRate,-20; bonus bCritical,-20; " +
          "bonus bFlee2,-20; bonus2 bSubEle,Ele_All,-25; " +
          "bonus2 bResEff,Eff_Stone,-500; bonus2 bResEff,Eff_Freeze,-500; " +
          "bonus2 bResEff,Eff_Stun,-500; bonus2 bResEff,Eff_Sleep,-500; " +
          "bonus2 bResEff,Eff_Poison,-500; bonus2 bResEff,Eff_Curse,-500; " +
          "bonus2 bResEff,Eff_Silence,-500; bonus2 bResEff,Eff_Blind,-500; " +
          "bonus2 bResEff,Eff_Confusion,-500; bonus2 bResEff,Eff_Bleeding,-500; " +
          "bonus2 bResEff,Eff_DPoison,-500;",
        mdefRate: -20,
        monsterHp: 4,
        monsterDamage: 4,
        monsterExp: 4,
        monsterDrop: 6,
      },
    };
    const modeByValue = new Map(
      Object.values(modes).map((mode) => [mode.value, mode]),
    );
    const scriptTemplate =
      itemData[1232] ||
      Object.values(itemData).find(
        (item) => item && typeof item.script === "string",
      );
    if (!scriptTemplate) {
      throw new Error(
        "[XatiyaRO] Could not find an item template for Instance Difficulty.",
      );
    }

    let selectedDifficulty = modes.normal.value;

    function isPvmEnvironment() {
      return Number(form.A8_Skill14.value) === 0;
    }

    function getSelectedMode() {
      return modeByValue.get(selectedDifficulty) || modes.normal;
    }

    function getActiveMode() {
      const mode = getSelectedMode();
      if (mode.value === modes.normal.value) {
        return modes.normal;
      }
      // Hard e Inferno solo aplican en Environment PvM / PvP.
      return isPvmEnvironment() ? mode : modes.normal;
    }

    function syncDifficultySelect() {
      const select = document.getElementById("XRO_InstanceDifficulty");
      if (!select) {
        return;
      }
      select.value = getSelectedMode().value;
    }

    function addDifficultyControl() {
      if (document.getElementById("XRO_InstanceDifficulty")) {
        syncDifficultySelect();
        return;
      }

      const environmentSelect = form.A8_Skill14;
      const anchor = environmentSelect.nextSibling;
      const label = document.createTextNode("Instance Difficulty: ");
      const select = document.createElement("select");
      select.id = "XRO_InstanceDifficulty";
      select.name = "XRO_InstanceDifficulty";
      select.style.backgroundColor = "#ffcc88";
      for (const mode of Object.values(modes)) {
        select.add(new Option(mode.label, mode.value));
      }
      select.value = selectedDifficulty;
      select.addEventListener("change", () => {
        selectedDifficulty = select.value;
        window.ClickB_Enemy();
        window.calc();
      });

      const lineBreakBefore = document.createElement("br");
      const lineBreakAfter = document.createElement("br");
      environmentSelect.parentElement.insertBefore(lineBreakBefore, anchor);
      environmentSelect.parentElement.insertBefore(label, anchor);
      environmentSelect.parentElement.insertBefore(select, anchor);
      environmentSelect.parentElement.insertBefore(lineBreakAfter, anchor);

      form.A8_Skill14.addEventListener("change", () => {
        window.ClickB_Enemy();
      });
      syncDifficultySelect();
    }

    function applyMdefRatePenalty(ratePercent) {
      if (!ratePercent) {
        return;
      }
      const factor = (100 + ratePercent) / 100;
      window.n_A_MDEF = Math.floor(Number(window.n_A_MDEF) * factor);
      window.n_A_INTMDEF = Math.floor(Number(window.n_A_INTMDEF) * factor);
      window.n_A_softMDEF = Math.floor(Number(window.n_A_softMDEF) * factor);

      const hard = Number(window.n_A_MDEF) || 0;
      const soft = Number(window.n_A_INTMDEF) || 0;
      const reduction = window.mdefReduction
        ? window.mdefReduction(hard)
        : (100 - hard) / 100;
      const reducedPercent = Math.floor((1 - reduction) * 100);
      window.myInnerHtml(
        "A_MDEF",
        `${hard}+${soft} (-${reducedPercent} % dmg)`,
        0,
      );
    }

    function scaleEnemyStatDisplays(mode) {
      const mappings = [
        ["B_6", mode.monsterHp],
        ["B_12", mode.monsterDamage],
        ["B_13", mode.monsterDamage],
        ["B_16", mode.monsterExp],
        ["B_17", mode.monsterExp],
      ];
      for (const [id, multiplier] of mappings) {
        if (multiplier === 1) {
          continue;
        }
        const value = Number(window.n_B && window.n_B[Number(id.slice(2))]);
        if (!Number.isFinite(value)) {
          continue;
        }
        window.myInnerHtml(id, String(value), 0);
      }
    }

    const originalCalcEquipmentBonuses = window.CalcEquipmentBonuses;
    window.CalcEquipmentBonuses = function (...args) {
      const result = originalCalcEquipmentBonuses.apply(this, args);
      const mode = getActiveMode();
      if (!mode.playerScript) {
        return result;
      }

      const difficultyItem = {
        ...scriptTemplate,
        id: 990001,
        name_japanese: `Instance Difficulty (${mode.label})`,
        script: mode.playerScript,
      };
      const bonuses = window.Item.GetItemBonuses(difficultyItem, undefined);
      const extraEffectBonuses = window.n_A_EquipBonus[20];
      if (!Array.isArray(extraEffectBonuses)) {
        throw new Error(
          "[XatiyaRO] Could not apply Instance Difficulty player bonuses.",
        );
      }
      extraEffectBonuses.push(...bonuses);
      return result;
    };

    const originalStAllCalc = window.StAllCalc;
    window.StAllCalc = function (...args) {
      const result = originalStAllCalc.apply(this, args);
      applyMdefRatePenalty(getActiveMode().mdefRate);
      return result;
    };

    // Hercules pre-re: el % de ignorar DEF recorta def1 y def2. El sim vanilla
    // solo toca n_B[14] (tok[37]). Estas skills anulan ese % en el propio sim.
    const SKILLS_SIN_IGNORAR_DEF = [324, 159, 384, 162, 193, 405, 438];

    function applyIgnoreDefToVitDef() {
      if (Number(window.SRV) >= 50 || !window.n_B || !window.n_tok) {
        return;
      }
      const skill = Number(window.n_A_ActiveSkill) || 0;
      if (SKILLS_SIN_IGNORAR_DEF.includes(skill)) {
        return;
      }
      let rate =
        (Number(
          window.Etc.GetValueByTargetRace(window.n_tok[37], window.n_B),
        ) || 0) +
        (Number(
          window.Etc.GetValueByTargetBossType(window.n_tok[37], window.n_B),
        ) || 0);
      rate = Math.max(0, Math.min(100, rate));
      if (!rate) {
        return;
      }
      const cut = (value) => {
        const amount = Number(value) || 0;
        return amount - Math.floor((amount * rate) / 100);
      };
      window.n_B[23] = cut(window.n_B[23]);
      window.n_B[24] = cut(window.n_B[24]);
      if (window.n_B[23] > window.n_B[24]) {
        window.n_B[24] = window.n_B[23];
      }
      if (Array.isArray(window.n_B_DEF2)) {
        window.n_B_DEF2[2] = window.n_B[23];
        window.n_B_DEF2[0] = window.n_B[24];
        window.n_B_DEF2[1] = Math.floor(
          (Number(window.n_B_DEF2[2]) + Number(window.n_B_DEF2[0])) / 2,
        );
      }
      const cell = document.getElementById("B_23");
      if (!cell) {
        return;
      }
      const shown = window.n_B[23];
      const base = Array.isArray(window.n_B2) ? window.n_B2[23] : shown;
      cell.innerHTML =
        shown < base
          ? `<B style="color:blue">${shown}</B>`
          : shown > base
            ? `<B style="color:red">${shown}</B>`
            : String(shown);
    }

    // 0.3.5 (entrada 64): HIT/FLEE del enemigo sin color. El sim pinta en rojo
    // n_B[21]/[22] (con +20/+75) porque los compara con n_B2 (valor crudo).
    const originalCalcEnemyHitFleeColor = window.calc;
    window.calc = function (...args) {
      const result = originalCalcEnemyHitFleeColor.apply(this, args);
      if (Array.isArray(window.n_B)) {
        for (const [id, index] of [
          ["B_21", 21],
          ["B_22", 22],
        ]) {
          const cell = document.getElementById(id);
          if (cell) {
            cell.textContent = String(window.n_B[index]);
          }
        }
      }
      return result;
    };

    const originalClickB_Enemy = window.ClickB_Enemy;
    window.ClickB_Enemy = function (...args) {
      const result = originalClickB_Enemy.apply(this, args);
      applyIgnoreDefToVitDef();
      const mode = getActiveMode();
      if (
        !window.n_B ||
        (mode.monsterHp === 1 &&
          mode.monsterDamage === 1 &&
          mode.monsterExp === 1)
      ) {
        return result;
      }

      window.n_B[6] = Math.floor(Number(window.n_B[6]) * mode.monsterHp);
      window.n_B[12] = Math.floor(Number(window.n_B[12]) * mode.monsterDamage);
      window.n_B[13] = Math.floor(Number(window.n_B[13]) * mode.monsterDamage);
      window.n_B[16] = Math.floor(Number(window.n_B[16]) * mode.monsterExp);
      window.n_B[17] = Math.floor(Number(window.n_B[17]) * mode.monsterExp);
      if (Array.isArray(window.n_B2)) {
        window.n_B2[6] = window.n_B[6];
        window.n_B2[12] = window.n_B[12];
        window.n_B2[13] = window.n_B[13];
        window.n_B2[16] = window.n_B[16];
        window.n_B2[17] = window.n_B[17];
      }
      scaleEnemyStatDisplays(mode);
      return result;
    };

    const originalBattleHiDam = window.BattleHiDam;
    window.BattleHiDam = function (...args) {
      const mode = getActiveMode();
      // El ATK físico ya va multiplicado en n_B[12]/13]; el matk enemigo usa INT
      // + n_B_manual[43]%, así que aquí solo compensamos habilidades mágicas.
      const magicDamageBonus = (mode.monsterDamage - 1) * 100;
      if (!Array.isArray(window.n_B_manual)) {
        return originalBattleHiDam.apply(this, args);
      }
      window.n_B_manual[43] =
        (Number(window.n_B_manual[43]) || 0) + magicDamageBonus;
      try {
        return originalBattleHiDam.apply(this, args);
      } finally {
        window.n_B_manual[43] =
          (Number(window.n_B_manual[43]) || 0) - magicDamageBonus;
      }
    };

    const originalSaveDataToArray = window.SaveDataToArray;
    window.SaveDataToArray = function (...args) {
      const data = ensureSaveSlots(originalSaveDataToArray.apply(this, args));
      data[saveIndex] = Number(selectedDifficulty) || 0;
      return data;
    };

    const originalLoadDataFromArray = window.LoadDataFromArray;
    window.LoadDataFromArray = function (data, ...args) {
      const savedDifficulty = String(readSaveSlot(data, "instanceDifficulty"));
      if (modeByValue.has(savedDifficulty)) {
        selectedDifficulty = savedDifficulty;
      } else {
        selectedDifficulty = modes.normal.value;
      }
      const result = originalLoadDataFromArray.call(this, data, ...args);
      addDifficultyControl();
      syncDifficultySelect();
      try {
        window.ClickB_Enemy();
        window.calc();
      } catch (error) {
        console.error(
          "[XatiyaRO] calc() after restoring Instance Difficulty failed.",
          error,
        );
      }
      return result;
    };

    const encodedState = enlaceCodificado();
    if (encodedState && window.JSONCrush) {
      try {
        const data = JSON.parse(
          window.JSONCrush.uncrush(window.atob(encodedState)),
        );
        const savedDifficulty = String(
          readSaveSlot(data, "instanceDifficulty"),
        );
        if (Array.isArray(data) && modeByValue.has(savedDifficulty)) {
          selectedDifficulty = savedDifficulty;
        }
      } catch (error) {
        console.error(
          "[XatiyaRO] Could not restore Instance Difficulty from the URL.",
          error,
        );
      }
    }

    addDifficultyControl();
  }

  function addHerculesStatusResistanceSupport(form) {
    if (typeof window.CalcOtherInfoTab !== "function" || !window.Etc) {
      throw new Error(
        "[XatiyaRO] Could not find the Player Resistance calculator.",
      );
    }

    function clampPercent(value) {
      return Math.max(0, Math.min(100, Math.floor(Number(value) || 0)));
    }

    function formatDurationMs(durationMs) {
      if (durationMs == null || !Number.isFinite(durationMs)) {
        return "—";
      }
      if (durationMs <= 0) {
        return "—";
      }
      if (durationMs >= 1000) {
        const seconds = durationMs / 1000;
        const rounded = Math.round(seconds * 100) / 100;
        return `${rounded}s`;
      }
      return `${Math.max(1, Math.floor(durationMs))}ms`;
    }

    function reduceHerculesDuration(baseTick, tickDef, tickDef2) {
      let tick = Number(baseTick) || 0;
      tick -= Math.floor((tick * (Number(tickDef) || 0)) / 10000);
      tick -= Number(tickDef2) || 0;
      return Math.max(1, tick);
    }

    function computeHerculesStatusInfo() {
      const vit = Number(window.n_A_VIT) || 0;
      const intStat = Number(window.n_A_INT) || 0;
      const str = Number(window.n_A_STR) || 0;
      const luk = Number(window.n_A_LUK) || 0;
      const mdef = Number(window.n_A_MDEF) || 0;
      const undeadArmor = Number(window.n_A_Bodyelement) === 9;
      const resistances = [];
      const durationsMs = [];

      // Pre-renewal Hercules sc_def (10000 = 100%) → porcentaje natural.
      resistances[window.Etc.Eff_Poison] = clampPercent(vit);
      resistances[window.Etc.Eff_Stun] = clampPercent(vit);
      resistances[window.Etc.Eff_Silence] = clampPercent(vit);
      resistances[window.Etc.Eff_Bleeding] = clampPercent(vit);
      resistances[window.Etc.Eff_Freeze] = clampPercent(mdef);
      resistances[window.Etc.Eff_Stone] = clampPercent(mdef);
      resistances[window.Etc.Eff_Curse] =
        luk <= 0 ? 100 : clampPercent(luk);
      resistances[window.Etc.Eff_Blind] = clampPercent((vit + intStat) / 2);
      resistances[window.Etc.Eff_Sleep] = clampPercent(intStat);
      resistances[window.Etc.Eff_Confusion] = clampPercent(
        (str + intStat) / 2,
      );

      // Duraciones base típicas + tick_def / tick_def2 de status_get_sc_def.
      // Sin caster (src LUK/nivel = 0). bResEff no reduce duración.
      durationsMs[window.Etc.Eff_Stun] = reduceHerculesDuration(
        5000,
        vit * 100,
        luk * 10,
      );
      durationsMs[window.Etc.Eff_Silence] = reduceHerculesDuration(
        30000,
        vit * 100,
        luk * 10,
      );
      durationsMs[window.Etc.Eff_Bleeding] = reduceHerculesDuration(
        120000,
        vit * 100,
        luk * 10,
      );
      durationsMs[window.Etc.Eff_Sleep] = reduceHerculesDuration(
        30000,
        intStat * 100,
        luk * 10,
      );
      durationsMs[window.Etc.Eff_Blind] = reduceHerculesDuration(
        30000,
        (vit + intStat) * 50,
        luk * 10,
      );
      durationsMs[window.Etc.Eff_Confusion] = reduceHerculesDuration(
        30000,
        (str + intStat) * 50,
        luk * 10,
      );
      durationsMs[window.Etc.Eff_Curse] =
        luk <= 0
          ? null
          : reduceHerculesDuration(30000, vit * 100, luk * 10);
      durationsMs[window.Etc.Eff_Freeze] = reduceHerculesDuration(
        12000,
        mdef * 100,
        0,
      );
      durationsMs[window.Etc.Eff_Stone] = 20000;
      // Poison en jugadores: 60000 - 450*VIT - 100*LUK
      durationsMs[window.Etc.Eff_Poison] = reduceHerculesDuration(
        60000,
        vit * 75,
        luk * 100,
      );

      if (undeadArmor) {
        resistances[window.Etc.Eff_Freeze] = 100;
        resistances[window.Etc.Eff_Bleeding] = 100;
        resistances[window.Etc.Eff_Stone] = 100;
        durationsMs[window.Etc.Eff_Freeze] = null;
        durationsMs[window.Etc.Eff_Bleeding] = null;
        durationsMs[window.Etc.Eff_Stone] = null;
      }

      // bResEff (n_tok[110]): se aplica sobre la chance restante, como Hercules.
      for (
        let effectId = window.Etc.Eff_Stone;
        effectId <= window.Etc.Eff_Bleeding;
        effectId += 1
      ) {
        const itemResist = Number(
          window.Etc.GetValueByKey(window.n_tok[110], effectId),
        ) || 0;
        resistances[effectId] += Math.floor(
          ((100 - resistances[effectId]) * itemResist) / 100,
        );
        resistances[effectId] = Math.floor(resistances[effectId] * 100) / 100;
        if (resistances[effectId] > 100) {
          resistances[effectId] = 100;
        }
      }

      return { resistances, durationsMs };
    }

    function patchPlayerResistanceDisplay() {
      const container = document.getElementById("A_KakutyouData");
      if (!container) {
        return;
      }
      const { resistances, durationsMs } = computeHerculesStatusInfo();
      const effectIds = [
        window.Etc.Eff_Poison,
        window.Etc.Eff_Stun,
        window.Etc.Eff_Freeze,
        window.Etc.Eff_Curse,
        window.Etc.Eff_Blind,
        window.Etc.Eff_Sleep,
        window.Etc.Eff_Silence,
        window.Etc.Eff_Confusion,
        window.Etc.Eff_Bleeding,
        window.Etc.Eff_Stone,
      ];

      for (const effectId of effectIds) {
        const effectName = window.Etc.v_Effect[effectId];
        if (!effectName) {
          continue;
        }
        const label = [...container.querySelectorAll("td.center b")].find(
          (node) => node.textContent.trim() === effectName,
        );
        const valueCell = label && label.closest("td")?.nextElementSibling;
        const valueNode = valueCell && valueCell.querySelector("b");
        if (valueNode) {
          valueNode.textContent = `${resistances[effectId]} % · ${formatDurationMs(
            durationsMs[effectId],
          )}`;
        }
      }
    }

    const originalCalcOtherInfoTab = window.CalcOtherInfoTab;
    window.CalcOtherInfoTab = function (...args) {
      const result = originalCalcOtherInfoTab.apply(this, args);
      if (Number(form.A_Kakutyou.value) === 12) {
        patchPlayerResistanceDisplay();
      }
      return result;
    };
  }

  // "Delete selected save" del sim guarda 0 en el slot; al cargarlo después
  // LoadDataFromArray(0) revienta y deja el formulario vacío.
  function fixDeleteLocalSave() {
    const saveKey = (slot) => "Slot" + slot;
    const isSavedBuild = (raw) => {
      try {
        return Array.isArray(JSON.parse(raw));
      } catch {
        return false;
      }
    };
    const dropBrokenSave = (slot) => {
      const raw = localStorage.getItem(saveKey(slot));
      if (raw !== null && !isSavedBuild(raw)) {
        localStorage.removeItem(saveKey(slot));
      }
    };

    for (let a = 0; a < 30; a++) {
      dropBrokenSave(a < 10 ? "num0" + a : "num" + a);
    }

    window.delLocal = function () {
      if (!window.confirm("Do you want to delete selected saved data?")) {
        return;
      }
      const slotSelect = document.calcForm.A_SaveSlotLocal;
      const slot = slotSelect.value;
      localStorage.removeItem(saveKey(slot));
      window.LoadLocal3();
      slotSelect.value = slot;
    };

    const originalLoadLocal = window.LoadLocal;
    window.LoadLocal = function (...args) {
      dropBrokenSave(document.calcForm.A_SaveSlotLocal.value);
      return originalLoadLocal.apply(this, args);
    };
  }

  // 65. ResetState fija B_Enemy=144 y Bskill() lee Monster[B_Enemy.value]. Si
  // el filtro de región (ENEMY_SORT2) deja fuera ese monstruo, el select queda
  // vacío, Bskill revienta y LoadLocal deja todo a 1. Se quita el filtro antes.
  function fixResetStateEnemigo() {
    if (typeof window.ResetState !== "function") {
      return;
    }
    const originalResetState = window.ResetState;
    window.ResetState = function (...args) {
      const form = document.calcForm;
      const enemigo = form && form.B_Enemy;
      if (
        enemigo &&
        ![...enemigo.options].some((option) => option.value === "144")
      ) {
        if (form.ENEMY_SORT2) {
          form.ENEMY_SORT2.value = "0";
        }
        if (typeof window.EnemySort === "function") {
          window.EnemySort();
        }
      }
      return originalResetState.apply(this, args);
    };
  }

  function arrancarInterfaz() {
    if (
      typeof window.LoadLocal !== "function" ||
      !document.getElementById("changelog")
    ) {
      window.setTimeout(arrancarInterfaz, 50);
      return;
    }
    try {
      fixDeleteLocalSave();
      fixResetStateEnemigo();
    } catch (error) {
      console.error(error);
    }
  }

  arrancarInterfaz();
  addMonsters();

  function fixAspdKatar() {
    if (typeof window.StAllCalc !== "function" || typeof window.Etc === "undefined") {
      window.setTimeout(fixAspdKatar, 50);
      return;
    }
    if (window.__xatiyaAspdKatar) {
      return;
    }
    window.__xatiyaAspdKatar = true;
    patchRuneStrawberryCake();

    const KATAR = 11;
    const previo = window.StAllCalc;

    function aspdDelCliente(valor) {
      return Math.floor(Number(valor) + 0.1);
    }

    function mostrarAspdDeKatar() {
      if (Number(window.n_A_WeaponType) !== KATAR) {
        return;
      }
      const celda = document.getElementById("A_ASPD");
      if (!celda) {
        return;
      }
      const valor = Number(String(celda.textContent).trim().replace(",", "."));
      if (!Number.isFinite(valor)) {
        return;
      }
      const mostrado = aspdDelCliente(valor);
      celda.textContent = String(mostrado);
      const retraso = (200 - mostrado) / 50;
      window.n_A_ASPD = retraso;
      if (window.n_Delay) {
        window.n_Delay[1] = Math.floor(retraso * 1000) / 1000;
      }
    }

    window.StAllCalc = function (...args) {
      const resultado = previo.apply(this, args);
      mostrarAspdDeKatar();
      return resultado;
    };

    if (typeof window.calc === "function") {
      window.calc();
    }
  }

  fixAspdKatar();
})();
