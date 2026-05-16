var overlay = "Episode 1 : Chapardeur en fuite - AI-generated images";
var intro = `<span style="color:#BAF6FF;">Select the first card.</span>`;
//Lqst Sentence -> [0]: no / [1] : yes / [2] : win
var LastSentence = [`<span style="color:#FFBABA;">Find another combination. [+ 1 error]</span>`, `<span style="color:#BAF6FF;">Select the next card.</span>`, `<span style="color:#FFFAB0;">Well done, you found the right order.</span>`];
//Les conditions contiennent chacunes une ou plusieurs portes logiques. Les conditions se succède comme des esle if (la condition suivante n'est examinée que si la précédente ne s'est pas vérifié)
//----
//Chaque porte se compose de 4 indicateurs, comme suit :
//"a" -> position absolue | "r" -> position relative | "v" -> cdt rempli d'office
//"=" -> pour être vérifier doit correspondre | "!" -> pour etre vérifier ne doit pas correspondre
//carte n
//position
//----
//Enfin le dernier tableau d'une condition n'est pas une porte mais :
//"texte" print si la cdt est rempli
//ItsOver true / false selon si la combinaison échoue / peut continuée 
//[nombre] -> nombre de porte minimum devant être vérifier pour que la condition soit remplie
//----
//var pour les "textes" qui reviennent régulièrement
var oiseau = "You are not a bird. The location of the next card must be in a district adjacent to the previous district.";
var poisson = "You try to swim against the current to that district, but it's too strong.";
var avance = "You arrive in front of your residence, and the kiosk vendor isn't there. You throw the bag of potatoes onto the balcony of your apartment. Then you resume your run. Thanks to your head start, your pursuers haven't seen anything.";
//----
var data = 
[
// 1 TOITS DEBUT
[
[["r","!",3,-1],["r","!",2,-1],["r","!",5,-1],["r","!",6,-1],["r","!",4,-1],[oiseau,true,5]],
[["r","=",4,-1],["r","!",6,-2],["r","!",3,-2],[poisson,true,3]],
//inutile [["a","=",1,1],["Les toitures sont encore mouillées, et malheureusement tu finis par glisser...",true,1]],
[["r","=",4,-1],["Your boots are still wet, and unfortunately you slip and fall down from the roof.",true,1]],
[["a","=",6,1],["r","=",6,-1],["Your boots are still muddy, and unfortunately you slip and fall down from the roof.",true,2]],
[["a","=",1,6],["Factory roofs are not a good final hiding place. You are exposed.",true,1]],
[["v"],["You climb up the side of a warehouse, run as fast as you can, and jump from roof to roof. Then you find a gutter and slowly slide down along it.",false,1]]
],
//   TOITS FIN
// 2 RUELLES DEBUT
[
[["r","!",3,-1],["r","!",1,-1],["r","!",5,-1],["r","!",6,-1],["r","!",4,-1],["a","!",2,1],[oiseau,true,6]],
[["r","=",4,-1],["r","!",1,-2],["r","!",6,-2],["r","!",3,-2],[poisson,true,4]],
[["r","!",5,-1],["r","!",5,-2],["r","!",5,-3],["r","!",5,-4],["r","!",5,-5],["You're running through the alleys. Suddenly, an envious thug jumps on you and steals your bag of potatoes. You fall to the ground. When you get up, the police surround you, and the thug has disappeared.",true,5]], 
[["a","=",2,6],["The alleys are not a good final hiding place. The few crates are not enough to hide you.",true,1]],
[["v"],["You run through the alleys. You turn at every intersection, so that your pursuers begin to lose sight of you intermittently.",false,1]]
], 
//   RUELLES FIN
// 3 CATACOMBES DEBUT
[
/*[["r","!",5,-1],["r","!",5,-2],["r","!",5,-3],["r","!",5,-4],["r","!",5,-5],["2N coincé : votre prise vous gène",true,5]],*/
[["v"],["You run down the stairs of an abandoned basement. You run through the darkness. Finally, you climb an old iron ladder to reach the surface. The police have temporarily lost sight of you.",false,1]]
], 
//   CATACOMBES FIN
// 4 FLEUVE DEBUT
[
//[["a","=",4,6],["r","!",1,-1],["4N pas une bonne cachette",true,2]],
[["r","=",1,-1],["You slide down the gutter, then suddenly jump and dive into the canal below. Your pursuers don't have your courage and temporarily lose sight of you.",false,1]],
[["v"],["You run to the canal and jump into the water.",false,1]]
], 
//   FLEUVE FIN
// 5 DOMICILE DEBUT
[
[["r","!",3,-1],["r","!",1,-1],["r","!",2,-1],["r","!",4,-1],["a","!",5,1],[oiseau,true,5]],
[["r","=",4,-1],["r","!",1,-2],["r","!",2,-2],["r","!",6,-2],["a","!",5,2],["r","!",3,-2],[poisson,true,6]],
[["a","!",5,4],["a","!",5,5],["You arrive at your residence, but the kiosk vendor is there. He will surely reveal your identity to the police. You're done.",true,2]],
//inutile [["a","=",5,6],["5N pas une bonne cachette",true,1]],
[["r","=",3,-1],[avance,false,1]], //avance catacombes
[["r","=",2,-1],[avance,false,1]], //avance ruelles
[["r","=",6,-1],["a","!",6,1],[avance,false,2]],//avance bosquet sec
[["r","=",1,-2],["r","=",4,-1],[avance,false,2]],//avance plogeont
[["v"],["You arrive in front of your residence, and the kiosk vendor isn't there. You throw the bag of potatoes onto the balcony of your apartment. But you don't have enough distance between you and your pursuers, who are closing in and now surrounding you...",true,1]]
], 
//   DOMICILE FIN
// 6 BOSQUET DEBUT
[
/*[["a","!",6,4],["r","!",2,-1],["6N : le gardien est là, et tu n'es pas passé par derrière depuis la ruelle",true,2]],*/
[["r","!",3,-1],["r","!",1,-1],["r","!",2,-1],["r","!",4,-1],["a","!",6,1],[oiseau,true,5]],
[["r","=",4,-1],["r","!",3,-2],[poisson,true,2]],
[["a","=",6,6],["You run through the park, and suddenly you dive into the bushes. The police lose sight of you for a second. You take advantage of this to hide in the vegetation. Your pursuers look for you for a while, then, exhausted by this long chase, give up.",false,1]],
//inutile[["a","=",6,1],["Tu cours à travers le parc, et à un moment tu bifurques à travers les buissons. Les policiers te perdent vu un court instant, mais suivent tes empreintes dans la terre boueuse. Ils sont toujours sur tes talons.",false,1]],
[["v"],["You run through the park, and suddenly you dive into the bushes. The police temporarily lost sight of you.",false,1]]
]
//   BOSQUET FIN
];