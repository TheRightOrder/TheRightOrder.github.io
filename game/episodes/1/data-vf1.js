var overlay = "Episode 1 : Chapardeur en fuite - Images générées par IA";
var intro = `<span style="color:#BAF6FF;">Choisis une première carte.</span>`;
//Lqst Sentence -> [0]: no / [1] : yes / [2] : win
var LastSentence = [`<span style="color:#FFBABA;">Cherche une autre combinaison. [+ 1 erreur]</span>`, `<span style="color:#BAF6FF;">Choisis la prochaine carte.</span>`, `<span style="color:#FFFAB0;">Bravo, tu as trouvé le bon ordre.</span>`];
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
var oiseau = "Tu n'es pas un oiseau. Le lieu où se déroule la carte suivante doit se trouver dans un quartier jouxtant le quartier précédent.";
var poisson = "Face au courant, tu ne fais pas le poids. Il t'est impossible de remonter le canal jusqu'à ce quartier.";
var avance = "Tu arrives devant ta résidence, le vendeur du Kiosque n'est pas là. Tu te rapproches du balcon de ton appartement, vises, puis lances le sac de patates jusqu'à lui. Puis tu reprends ta course. Grâce à ton avance, tes poursuivants n'ont rien vu.";
//----
var data = 
[
// 1 TOITS DEBUT
[
[["r","!",3,-1],["r","!",2,-1],["r","!",5,-1],["r","!",6,-1],["r","!",4,-1],[oiseau,true,5]],
[["r","=",4,-1],["r","!",6,-2],["r","!",3,-2],[poisson,true,3]],
//inutile [["a","=",1,1],["Les toitures sont encore mouillées, et malheureusement tu finis par glisser...",true,1]],
[["r","=",4,-1],["Jouer aux acrobates juste après avoir fait trempette n'est pas très prudent. Tes bottes sont encore mouillées, et malheureusement tu finis par glisser...",true,1]],
[["a","=",6,1],["r","=",6,-1],["Le parc était gadouilleux quand tu y es passé. Or, la boue sur tes bottes n'a pas encore séché, et malheureusement tu finis par glisser...",true,2]],
[["a","=",1,6],["Les toits des manufactures ne sont pas une bonne cachette finale. Tu es à découvert, et les policiers seront là d'un instant à l'autre",true,1]],
[["v"],["Tu grimpes une façade d'un entrepôt, cours aussi vite que tu peux et sautes de toit en toit. Puis, tu te diriges vers une gouttière dont tu pourrais lentement glisser le long.",false,1]]
],
//   TOITS FIN
// 2 RUELLES DEBUT
[
[["r","!",3,-1],["r","!",1,-1],["r","!",5,-1],["r","!",6,-1],["r","!",4,-1],["a","!",2,1],[oiseau,true,6]],
[["r","=",4,-1],["r","!",1,-2],["r","!",6,-2],["r","!",3,-2],[poisson,true,4]],
[["r","!",5,-1],["r","!",5,-2],["r","!",5,-3],["r","!",5,-4],["r","!",5,-5],["Tu cours sous les yeux envieux de misérables qui traînent dans les ruelles. Et tout d'un coup, un voyou se jette sur toi, et t'arrache ta prise. Tu te ramasses sur le sol. Quand tu te relèves, la police t'encercle, tandis que l'autre a disparu.",true,5]], 
[["a","=",2,6],["Les ruelles ne sont pas une bonne cachette finale. Ton camouflage de fortune dans un tas de détritus ne vaut rien, et les voyous t'ont vu t'y mettre. La police va arriver dans un instant et, ne te voyant pas, elle va les cuisiner jusqu'à ce qu'ils parlent...",true,1]],
[["v"],["Tu cours à travers les ruelles. Tu tournes à chaque croisement, tant et si bien que tes poursuivants commencent à te perdre de vue par intermittence. Tu prends de l'avance.",false,1]]
], 
//   RUELLES FIN
// 3 CATACOMBES DEBUT
[
/*[["r","!",5,-1],["r","!",5,-2],["r","!",5,-3],["r","!",5,-4],["r","!",5,-5],["2N coincé : votre prise vous gène",true,5]],*/
[["v"],["Tu descends quatre par quatre les marches de l'escalier d'un sous-sol abandonné menant aux souterrains. Tu cours dans ce dédale obscur qui est le tien. Enfin, tu empruntes une vieille échelle de fer pour rejoindre la surface. La police a peiné à te suivre. Tu as pris de l'avance.",false,1]]
], 
//   CATACOMBES FIN
// 4 FLEUVE DEBUT
[
//[["a","=",4,6],["r","!",1,-1],["4N pas une bonne cachette",true,2]],
[["r","=",1,-1],["Au dernier moment, plutôt que de glisser le long de la gouttière, tu prends appui sur le rebord du toit, sautes et plonges dans le canal en contrebas. Tes poursuivants n'ont pas ton audace. Tu as pris de l'avance.",false,1]],
[["v"],["Tu cours vers le canal et sautes à l'eau.",false,1]]
], 
//   FLEUVE FIN
// 5 DOMICILE DEBUT
[
[["r","!",3,-1],["r","!",1,-1],["r","!",2,-1],["r","!",4,-1],["a","!",5,1],[oiseau,true,5]],
[["r","=",4,-1],["r","!",1,-2],["r","!",2,-2],["r","!",6,-2],["a","!",5,2],["r","!",3,-2],[poisson,true,6]],
[["a","!",5,4],["a","!",5,5],["Tu arrives devant ta résidence, seulement le vendeur du Kiosque est là et te dévisage. Quand il verra les policiers arriver, il va les renseigner à coup sûr... Tu es cuit.",true,2]],
//inutile [["a","=",5,6],["5N pas une bonne cachette",true,1]],
[["r","=",3,-1],[avance,false,1]], //avance catacombes
[["r","=",2,-1],[avance,false,1]], //avance ruelles
[["r","=",6,-1],["a","!",6,1],[avance,false,2]],//avance bosquet sec
[["r","=",1,-2],["r","=",4,-1],[avance,false,2]],//avance plogeont
[["v"],["Tu arrives devant ta résidence, le vendeur du Kiosque n'est pas là. Tu te rapproches du balcon de ton appartement, vises, puis lances le sac de patates jusqu'à lui. Seulement tu n'as pas assez d'avance sur tes poursuivants, qui viennent de te rattraper, et désormais t'encerclent...",true,1]]
], 
//   DOMICILE FIN
// 6 BOSQUET DEBUT
[
/*[["a","!",6,4],["r","!",2,-1],["6N : le gardien est là, et tu n'es pas passé par derrière depuis la ruelle",true,2]],*/
[["r","!",3,-1],["r","!",1,-1],["r","!",2,-1],["r","!",4,-1],["a","!",6,1],[oiseau,true,5]],
[["r","=",4,-1],["r","!",3,-2],[poisson,true,2]],
[["a","=",6,6],["Tu cours à travers le parc, et à un moment tu bifurques à travers les buissons. Les policiers te perdent vue un court instant. Tu en profites pour t'allonger dans un taillis touffu. Tu restes là, caché. Tes poursuivants te cherchent un moment, puis, épuisés par cette longue course poursuite, abandonnent.",false,1]],
//inutile[["a","=",6,1],["Tu cours à travers le parc, et à un moment tu bifurques à travers les buissons. Les policiers te perdent vu un court instant, mais suivent tes empreintes dans la terre boueuse. Ils sont toujours sur tes talons.",false,1]],
[["v"],["Tu cours à travers le parc, et à un moment tu bifurques à travers les buissons. Les policiers te perdent vu un court instant. Tu as pris de l'avance.",false,1]]
]
//   BOSQUET FIN
];