var overlay = "Episode 2 : Bagnoles et joutes clandestines";
var intro = `<br>Match 1 : D. ➝ X (30 décimètres avant la collision) vs ALT ➝ V.<br>Match 2 : [?] vs [?]<br>Match 3 : [?] vs [?]<br>Match 4 : [?] vs [?]<br><br><span style="color:#BAF6FF;">Choisis une première carte.</span>`;
//Lqst Sentence ➝ [0]: no / [1] : yes / [2] : win
var LastSentence = [`<span style="color:#FFBABA;">Cherche une autre combinaison. [+ 1 erreur]</span>`, `<span style="color:#BAF6FF;">Choisis la prochaine carte.</span>`, `<span style="color:#FFFAB0;">Bravo, tu as trouvé le bon ordre.</span>`];
//Les conditions contiennent chacunes une ou plusieurs portes logiques. Les conditions se succède comme des esle if (la condition suivante n'est examinée que si la précédente ne s'est pas vérifié)
//----
//Chaque porte se compose de 2 indicateur, comme suit :
//"une condition js écris en string sans la partie if()"
//----
//Enfin le dernier tableau d'une condition n'est pas une porte mais :
//[nombre] ➝ nombre de porte minimum devant être vérifier pour que la condition soit remplie
//ItsOver true / false selon si la combinaison échoue / peut continuée | nul si la condition n'empeche pas l'examen d'autre cdt pour cette meme carte
//"text {dico[x]["fsqd"]} dedans pour appeler des variable" (optionnel : laisser vide si nul)
//liste d'action tel que : ['dico[NC[1]["babar] = "feur"'] pour allimenter le dico (optionnel : laisser vide si nul)
//pour les dicos ils est important de raisonner par position de carte pour permettre les retrours en arrières en deselectionnant une carte
//----
//var pour les "textes" qui reviennent régulièrement
dico["POS"] = [];
dico["AURA"] = [];
dico["NAMES"] = [];
dico["M"] = [];
dico["AURA2"] = [];
dico["SEED"] = [];
dico["M2"] = [];
dico["AURA3"] = [];
dico["M3"] = [];
dico["print"] = [];

var coeur = [
////////////1111111111111
['true',[1,,'reset',[
'dico["POS"] = []',
'TheTryOrder.forEach((c, i) => { dico["POS"][c] = i + 1 })',
'dico["NAMES"] = [];',
'dico["M"] = [];',
'dico["AURA2"] = [];',
'dico["SEED"] = [];',
'dico["M2"] = [];',
'dico["AURA3"] = [];',
'dico["M3"] = [];',
'dico["print"] = [];'
]]],
['true','dico["POS"][0] % 2 > 0',[2,,'Impair LOKI',['dico["LOKI"] = 3.2 + 1 + dico["AURA"][dico["POS"][0]+1]']]],
['true','dico["POS"][0] % 2 === 0',[2,,'Pair LOKI',['dico["LOKI"] = 3.2 + dico["AURA"][dico["POS"][0]-1]']]],

['true','dico["POS"][1] % 2 > 0','dico["AURA"][dico["POS"][1]+1] > 0',[3,,'Impair JUPITER',['dico["JUPITER"] = 0 + 1 + dico["AURA"][dico["POS"][1]+1]']]],
['true','dico["POS"][1] % 2 > 0','dico["AURA"][dico["POS"][1]+1] == 0',[3,,'Impair JUPITER',['dico["JUPITER"] = 0']]],
['true','dico["POS"][1] % 2 === 0',[2,,'Pair JUPITER',['dico["JUPITER"] = 0 + dico["AURA"][dico["POS"][1]-1]']]],

['true','dico["POS"][2] % 2 > 0',[2,,'Impair CASSANDRE',['dico["CASSANDRE"] = 1.5 + 1 + dico["AURA"][dico["POS"][2]+1]']]],
['true','dico["POS"][2] % 2 === 0',[2,,'Pair CASSANDRE',['dico["CASSANDRE"] = 1.5 + dico["AURA"][dico["POS"][2]-1]']]],

['true','dico["POS"][3] % 2 > 0',[2,,'Impair GOLIATH',['dico["GOLIATH"] = 1.1 + 1']]],
['true','dico["POS"][3] % 2 === 0',[2,,'Pair GOLIATH',['dico["GOLIATH"] = 1.1']]],

['true','dico["POS"][4] % 2 > 0','dico["POS"][2] == dico["POS"][4] + 1',[3,,'Impair MORDRED',['dico["MORDRED"] = 0.4 + 1']]],
['true','dico["POS"][4] % 2 > 0','dico["POS"][2] != dico["POS"][4] + 1',[3,,'Impair MORDRED',['dico["MORDRED"] = 0.4 + 1 + dico["AURA"][dico["POS"][4]+1]']]],
['true','dico["POS"][4] % 2 === 0','dico["POS"][2] == dico["POS"][4] - 1',[3,,'Pair MORDRED',['dico["MORDRED"] = 0.4 + 4']]],
['true','dico["POS"][4] % 2 === 0','dico["POS"][2] != dico["POS"][4] - 1',[3,,'Pair MORDRED',['dico["MORDRED"] = 0.4 + 4 + dico["AURA"][dico["POS"][4]-1]']]],

['true','dico["POS"][5] % 2 > 0','dico["POS"][5] < 5',[3,,'Impair INTI',['dico["INTI"] = 0.3 + 2 + 0 + 1 ']]],
['true','dico["POS"][5] % 2 > 0','dico["POS"][5] >= 5',[3,,'Impair INTI',['dico["INTI"] = 0.3 + 2 + 0 + 1 ']]],
['true','dico["POS"][5] % 2 === 0','dico["POS"][5] < 5',[3,,'Pair INTI',['dico["INTI"] = 0.3 + 0 + 0 + dico["AURA"][dico["POS"][5]-1]']]],
['true','dico["POS"][5] % 2 === 0','dico["POS"][5] >= 5',[3,,'Pair INTI',['dico["INTI"] = 0.3 + 0 + 0 + dico["AURA"][dico["POS"][5]-1]']]],
/////////////////1111111111111
['true',[1,,'NAMES',['dico["NAMES"] = ["LOKI", "JUPITER", "CASSANDRE", "GOLIATH", "MORDRED", "INTI","D","ALT"]']]],
['true',[1,,'Pre match',[
'dico["M"][0] = [TheTryOrder[0], dico[dico["NAMES"][TheTryOrder[0]]]]',
'dico["M"][1] = [TheTryOrder[1], dico[dico["NAMES"][TheTryOrder[1]]]]',
'dico["M"][2] = [TheTryOrder[2], dico[dico["NAMES"][TheTryOrder[2]]]]',
'dico["M"][3] = [TheTryOrder[3], dico[dico["NAMES"][TheTryOrder[3]]]]',
'dico["M"][4] = [TheTryOrder[4], dico[dico["NAMES"][TheTryOrder[4]]]]',
'dico["M"][5] = [TheTryOrder[5], dico[dico["NAMES"][TheTryOrder[5]]]]'
]]],

['true','dico["M"][0][1] < dico["M"][1][1]',[2,,'seed',[
'dico["POS"][dico["M"][0][0]] = 2',
'dico["SEED"][0] = dico["M"][0][0]']]],
['true','dico["M"][0][1] > dico["M"][1][1]',[2,,'seed',['dico["POS"][dico["M"][1][0]] = 2','dico["SEED"][0] = dico["M"][1][0]']]],

['true','dico["M"][2][1] < dico["M"][3][1]',[2,,'seed',['dico["POS"][dico["M"][2][0]] = 3','dico["SEED"][1] = dico["M"][2][0]']]],
['true','dico["M"][2][1] > dico["M"][3][1]',[2,,'seed',['dico["POS"][dico["M"][3][0]] = 3','dico["SEED"][1] = dico["M"][3][0]']]],

['true','dico["M"][4][1] < dico["M"][5][1]',[2,,'seed',['dico["POS"][dico["M"][4][0]] = 4','dico["SEED"][2] = dico["M"][4][0]']]],
['true','dico["M"][4][1] > dico["M"][5][1]',[2,,'seed',['dico["POS"][dico["M"][5][0]] = 4','dico["SEED"][2] = dico["M"][5][0]']]],


['true','dico["M"][0][1] < dico["M"][1][1]',[2,,'seed',['dico["AURA2"][2] = dico["AURA"][nc[dico["M"][0][0]]+0]']]],
['true','dico["M"][0][1] > dico["M"][1][1]',[2,,'seed',['dico["AURA2"][2] = dico["AURA"][nc[dico["M"][1][0]]+0]']]],

['true','dico["M"][2][1] < dico["M"][3][1]',[2,,'seed',['dico["AURA2"][3] = dico["AURA"][nc[dico["M"][2][0]]+0]']]],
['true','dico["M"][2][1] > dico["M"][3][1]',[2,,'seed',['dico["AURA2"][3] = dico["AURA"][nc[dico["M"][3][0]]+0]']]],

['true','dico["M"][4][1] < dico["M"][5][1]',[2,,'seed',['dico["AURA2"][4] = dico["AURA"][nc[dico["M"][4][0]]+0]']]],
['true','dico["M"][4][1] > dico["M"][5][1]',[2,,'seed',['dico["AURA2"][4] = dico["AURA"][nc[dico["M"][5][0]]+0]']]],

['true',[1,,'seed',['dico["AURA2"][1] = 0']]],

//////////////2222222222222222
['true','dico["POS"][0] % 2 > 0',[2,,'Impair LOKI',['dico["LOKI"] = 3.2 + 1 + dico["AURA2"][dico["POS"][0]+1]']]],
['true','dico["POS"][0] % 2 === 0',[2,,'Pair LOKI',['dico["LOKI"] = 3.2 + dico["AURA2"][dico["POS"][0]-1]']]],

['true','dico["POS"][1] % 2 > 0','dico["AURA2"][dico["POS"][1]+1] > 0',[3,,'Impair JUPITER',['dico["JUPITER"] = 0 + 1 + dico["AURA2"][dico["POS"][1]+1]']]],
['true','dico["POS"][1] % 2 > 0','dico["AURA2"][dico["POS"][1]+1] == 0',[3,,'Impair JUPITER',['dico["JUPITER"] = 0']]],
['true','dico["POS"][1] % 2 === 0',[2,,'Pair JUPITER',['dico["JUPITER"] = 0 + dico["AURA2"][dico["POS"][1]-1]']]],

['true','dico["POS"][2] % 2 > 0',[2,,'Impair CASSANDRE',['dico["CASSANDRE"] = 1.5 + 1 + dico["AURA2"][dico["POS"][2]+1]']]],
['true','dico["POS"][2] % 2 === 0',[2,,'Pair CASSANDRE',['dico["CASSANDRE"] = 1.5 + dico["AURA2"][dico["POS"][2]-1]']]],

['true','dico["POS"][3] % 2 > 0',[2,,'Impair GOLIATH',['dico["GOLIATH"] = 1.1 + 1']]],
['true','dico["POS"][3] % 2 === 0',[2,,'Pair GOLIATH',['dico["GOLIATH"] = 1.1']]],

['true','dico["POS"][4] % 2 > 0','dico["POS"][2] == dico["POS"][4] + 1',[3,,'Impair MORDRED',['dico["MORDRED"] = 0.4 + 1']]],
['true','dico["POS"][4] % 2 > 0','dico["POS"][2] != dico["POS"][4] + 1',[3,,'Impair MORDRED',['dico["MORDRED"] = 0.4 + 1 + dico["AURA2"][dico["POS"][4]+1]']]],
['true','dico["POS"][4] % 2 === 0','dico["POS"][2] == dico["POS"][4] - 1',[3,,'Pair MORDRED',['dico["MORDRED"] = 0.4 + 4']]],
['true','dico["POS"][4] % 2 === 0','dico["POS"][2] != dico["POS"][4] - 1',[3,,'Pair MORDRED',['dico["MORDRED"] = 0.4 + 4 + dico["AURA2"][dico["POS"][4]-1]']]],

['true','dico["POS"][5] % 2 > 0','dico["POS"][5] < 3',[3,,'Impair INTI',['dico["INTI"] = 0.3 + 2 + 0 + 1 ']]],
['true','dico["POS"][5] % 2 > 0','dico["POS"][5] >= 3',[3,,'Impair INTI',['dico["INTI"] = 0.3 + 2 + 0 + 1 ']]],
['true','dico["POS"][5] % 2 === 0','dico["POS"][5] < 3',[3,,'Pair INTI',['dico["INTI"] = 0.3 + 0 + 0 + dico["AURA2"][dico["POS"][5]-1]']]],
['true','dico["POS"][5] % 2 === 0','dico["POS"][5] >= 3',[3,,'Pair INTI',['dico["INTI"] = 0.3 + 0 + 0 + dico["AURA2"][dico["POS"][5]-1]']]],


['true',[1,,'Impair Alt',['dico["ALT"] = 2.6 + 1 + dico["AURA2"][2]']]],


///////////////////22222222222222
['true',[1,,'Pre match',[
'dico["M2"][0] = [7, dico["ALT"]]',
'dico["M2"][1] = [dico["SEED"][0], dico[dico["NAMES"][dico["SEED"][0]]]]',
'dico["M2"][2] = [dico["SEED"][1], dico[dico["NAMES"][dico["SEED"][1]]]]',
'dico["M2"][3] = [dico["SEED"][2], dico[dico["NAMES"][dico["SEED"][2]]]]'
]]],

//LOKI CHEAT
['true',
'[dico["M2"][2][0],dico["M2"][3][0]].includes(1)',
[2,,'LOKI CHEAT',['dico["M2"][[dico["M2"][1][0],dico["M2"][2][0],dico["M2"][3][0]].indexOf(1)+1][1] += 7']]],
['true',
'[dico["M2"][2][0],dico["M2"][3][0]].includes(0)',
[2,,'LOKI CHEAT',['dico["M2"][[dico["M2"][1][0],dico["M2"][2][0],dico["M2"][3][0]].indexOf(1)+1][1] += 7']]],




['true','dico["M2"][0][1] < dico["M2"][1][1]',[2,,'seed',[
'dico["POS"][dico["M2"][0][0]] = 1',
'dico["SEED"][0] = dico["M2"][0][0]']]],
['true','dico["M2"][0][1] > dico["M2"][1][1]',[2,,'seed',['dico["POS"][dico["M2"][1][0]] = 1','dico["SEED"][0] = dico["M2"][1][0]']]],

['true','dico["M2"][2][1] < dico["M2"][3][1]',[2,,'seed',['dico["POS"][dico["M2"][2][0]] = 2','dico["SEED"][1] = dico["M2"][2][0]']]],
['true','dico["M2"][2][1] > dico["M2"][3][1]',[2,,'seed',['dico["POS"][dico["M2"][3][0]] = 2','dico["SEED"][1] = dico["M2"][3][0]']]],



['true','dico["M2"][0][1] < dico["M2"][1][1]',[2,,'seed',['dico["AURA3"][1] = dico["AURA2"][1]']]],
['true','dico["M2"][0][1] > dico["M2"][1][1]',[2,,'seed',['dico["AURA3"][1] = dico["AURA2"][2]']]],

['true','dico["M2"][2][1] < dico["M2"][3][1]',[2,,'seed',['dico["AURA3"][2] = dico["AURA2"][3]']]],
['true','dico["M2"][2][1] > dico["M2"][3][1]',[2,,'seed',['dico["AURA3"][2] = dico["AURA2"][4]']]],

////////////////////33333333333333333333333
['true','dico["POS"][0] % 2 > 0',[2,,'Impair LOKI',['dico["LOKI"] = 3.2 + 1 + dico["AURA3"][dico["POS"][0]+1]']]],
['true','dico["POS"][0] % 2 === 0',[2,,'Pair LOKI',['dico["LOKI"] = 3.2 + dico["AURA3"][dico["POS"][0]-1]']]],

['true','dico["POS"][1] % 2 > 0','dico["AURA3"][dico["POS"][1]+1] > 0',[3,,'Impair JUPITER',['dico["JUPITER"] = 0 + 1 + dico["AURA3"][dico["POS"][1]+1]']]],
['true','dico["POS"][1] % 2 > 0','dico["AURA3"][dico["POS"][1]+1] == 0',[3,,'Impair JUPITER',['dico["JUPITER"] = 0']]],
['true','dico["POS"][1] % 2 === 0',[2,,'Pair JUPITER',['dico["JUPITER"] = 0 + dico["AURA3"][dico["POS"][1]-1]']]],

['true','dico["POS"][2] % 2 > 0',[2,,'Impair CASSANDRE',['dico["CASSANDRE"] = 1.5 + 1 + dico["AURA3"][dico["POS"][2]+1]']]],
['true','dico["POS"][2] % 2 === 0',[2,,'Pair CASSANDRE',['dico["CASSANDRE"] = 1.5 + dico["AURA3"][dico["POS"][2]-1]']]],

['true','dico["POS"][3] % 2 > 0',[2,,'Impair GOLIATH',['dico["GOLIATH"] = 1.1 + 1']]],
['true','dico["POS"][3] % 2 === 0',[2,,'Pair GOLIATH',['dico["GOLIATH"] = 1.1']]],

['true','dico["POS"][4] % 2 > 0','dico["POS"][2] == dico["POS"][4] + 1',[3,,'Impair MORDRED',['dico["MORDRED"] = 0.4 + 1']]],
['true','dico["POS"][4] % 2 > 0','dico["POS"][2] != dico["POS"][4] + 1',[3,,'Impair MORDRED',['dico["MORDRED"] = 0.4 + 1 + dico["AURA3"][dico["POS"][4]+1]']]],
['true','dico["POS"][4] % 2 === 0','dico["POS"][2] == dico["POS"][4] - 1',[3,,'Pair MORDRED',['dico["MORDRED"] = 0.4 + 4']]],
['true','dico["POS"][4] % 2 === 0','dico["POS"][2] != dico["POS"][4] - 1',[3,,'Pair MORDRED',['dico["MORDRED"] = 0.4 + 4 + dico["AURA3"][dico["POS"][4]-1]']]],

['true','dico["POS"][5] % 2 > 0','dico["POS"][5] < 1',[3,,'Impair INTI',['dico["INTI"] = 0.3 + 2 + 0 + 1 ']]],
['true','dico["POS"][5] % 2 > 0','dico["POS"][5] >= 1',[3,,'Impair INTI',['dico["INTI"] = 0.3 + 2 + 0 + 1 ']]],
['true','dico["POS"][5] % 2 === 0','dico["POS"][5] < 1',[3,,'Pair INTI',['dico["INTI"] = 0.3 + 0 + 0 + dico["AURA3"][dico["POS"][5]-1]']]],
['true','dico["POS"][5] % 2 === 0','dico["POS"][5] >= 1',[3,,'Pair INTI',['dico["INTI"] = 0.3 + 0 + 0 + dico["AURA3"][dico["POS"][5]-1]']]],


['true',[1,,'Impair Alt',['dico["ALT"] = 2.6 + 1 + dico["AURA3"][2]']]],


/////////////////////33333333333333333
['true',[1,,'Pre match',[
'dico["M3"][0] = [dico["SEED"][0], dico[dico["NAMES"][dico["SEED"][0]]]]',
'dico["M3"][1] = [dico["SEED"][1], dico[dico["NAMES"][dico["SEED"][1]]]]'
]]],

['true','dico["M3"][0][1] < dico["M3"][1][1]',[2,,'seed',['dico["WINNER"] = dico["M3"][0][0]']]],
['true','dico["M3"][0][1] > dico["M3"][1][1]',[2,,'seed',['dico["WINNER"] = dico["M3"][1][0]']]],


['TheTryOrder.length == 1','TheTryOrder.length == 3','TheTryOrder.length == 5',[1,,'print',['dico["print"][0] = dico["NAMES"][TheTryOrder[TheTryOrder.length - 1]]+ " jouera le prochain match. Reste à décider contre qui."']]],
['TheTryOrder.length == 2','TheTryOrder.length == 4','TheTryOrder.length == 6',[1,,'print',['dico["print"][0] = ""']]],
['true',[1,,'match 1',['dico["print"][1] = "Match 1 : D. ➝ X (30 décimètres avant la collision) vs ALT ➝ V."']]],


['TheTryOrder.length >= 2','dico["M"][0][1] < dico["M"][1][1]',[2,,'match 2',['dico["print"][2] = "Match 2 : "+dico["NAMES"][dico["M"][0][0]]+" ➝ V vs "+dico["NAMES"][dico["M"][1][0]]+" ➝ D ("+dico["M"][1][1]*10+" décimètres)."']]],
['TheTryOrder.length >= 2','dico["M"][0][1] > dico["M"][1][1]',[2,,'match 2',['dico["print"][2] = "Match 2 : "+dico["NAMES"][dico["M"][0][0]]+" ➝ X ("+dico["M"][0][1]*10+" décimètres) vs "+dico["NAMES"][dico["M"][1][0]]+" ➝ V."']]],
['TheTryOrder.length < 2',[1,,'match 2',['dico["print"][2] = "Match 2 : [?] vs [?]"']]],

['TheTryOrder.length >= 4','dico["M"][2][1] < dico["M"][3][1]',[2,,'match 3',['dico["print"][3] = "Match 3 : "+dico["NAMES"][dico["M"][2][0]]+" ➝ V vs "+dico["NAMES"][dico["M"][3][0]]+" ➝ D ("+dico["M"][3][1]*10+" décimètres)."']]],
['TheTryOrder.length >= 4','dico["M"][2][1] > dico["M"][3][1]',[2,,'match 3',['dico["print"][3] = "Match 3 : "+dico["NAMES"][dico["M"][2][0]]+" ➝ X ("+dico["M"][2][1]*10+" décimètres) vs "+dico["NAMES"][dico["M"][3][0]]+" ➝ V."']]],
['TheTryOrder.length < 4',[1,,'match 3',['dico["print"][3] = "Match 3 : [?] vs [?]"']]],

['TheTryOrder.length >= 6','dico["M"][4][1] < dico["M"][5][1]',[2,,'match 4',['dico["print"][4] = "Match 4 : "+dico["NAMES"][dico["M"][4][0]]+" ➝ V vs "+dico["NAMES"][dico["M"][5][0]]+" ➝ D ("+dico["M"][5][1]*10+" décimètres)."']]],
['TheTryOrder.length >= 6','dico["M"][4][1] > dico["M"][5][1]',[2,,'match 4',['dico["print"][4] = "Match 4 : "+dico["NAMES"][dico["M"][4][0]]+" ➝ X ("+dico["M"][4][1]*10+" décimètres) vs "+dico["NAMES"][dico["M"][5][0]]+" ➝ V."']]],
['TheTryOrder.length < 6',[1,,'match 4',['dico["print"][4] = "Match 4 : [?] vs [?]"']]],


['TheTryOrder.length >= 6','dico["M2"][0][1] < dico["M2"][1][1]',[2,,'Demi-finale 1',['dico["print"][5] = "Demi-finale 1 : "+dico["NAMES"][dico["M2"][0][0]]+" ➝ V vs "+dico["NAMES"][dico["M2"][1][0]]+" ➝ D ("+dico["M2"][1][1]*10+" décimètres)."']]],
['TheTryOrder.length >= 6','dico["M2"][0][1] > dico["M2"][1][1]',[2,,'Demi-finale 1',['dico["print"][5] = "Demi-finale 1 : "+dico["NAMES"][dico["M2"][0][0]]+" ➝ X ("+dico["M2"][0][1]*10+" décimètres) vs "+dico["NAMES"][dico["M2"][1][0]]+" ➝ V."']]],

['TheTryOrder.length >= 6','dico["M2"][2][1] < dico["M2"][3][1]',[2,,'Demi-finale 2',['dico["print"][6] = "Demi-finale 2 : "+dico["NAMES"][dico["M2"][2][0]]+" ➝ V vs "+dico["NAMES"][dico["M2"][3][0]]+" ➝ D ("+dico["M2"][3][1]*10+" décimètres)."']]],
['TheTryOrder.length >= 6','dico["M2"][2][1] > dico["M2"][3][1]',[2,,'Demi-finale 2',['dico["print"][6] = "Demi-finale 2 : "+dico["NAMES"][dico["M2"][2][0]]+" ➝ X ("+dico["M2"][2][1]*10+" décimètres) vs "+dico["NAMES"][dico["M2"][3][0]]+" ➝ V."']]],


['TheTryOrder.length >= 6','dico["M3"][0][1] < dico["M3"][1][1]',[2,,'Finale',['dico["print"][7] = "Finale : "+dico["NAMES"][dico["M3"][0][0]]+" ➝ V vs "+dico["NAMES"][dico["M3"][1][0]]+" ➝ D ("+dico["M3"][1][1]*10+" décimètres)."']]],
['TheTryOrder.length >= 6','dico["M3"][0][1] > dico["M3"][1][1]',[2,,'Finale',['dico["print"][7] = "Finale : "+dico["NAMES"][dico["M3"][0][0]]+" ➝ X ("+dico["M3"][0][1]*10+" décimètres) vs "+dico["NAMES"][dico["M3"][1][0]]+" ➝ V."']]],




['TheTryOrder.length < 6',[1,false,'{dico["print"][0]}'+"<br>"+'{dico["print"][1]}'+"<br>"+'{dico["print"][2]}'+"<br>"+'{dico["print"][3]}'+"<br>"+'{dico["print"][4]}'+"<br>",[]]],

['TheTryOrder.length == 6','dico["WINNER"] == 7',[2,false,'{dico["print"][0]}'+"<br>"+'{dico["print"][1]}'+"<br>"+'{dico["print"][2]}'+"<br>"+'{dico["print"][3]}'+"<br>"+'{dico["print"][4]}'+"<br>"+'{dico["print"][5]}'+"<br>"+'{dico["print"][6]}'+"<br>"+'{dico["print"][7]}'+"<br>",[]]],

['TheTryOrder.length == 6','dico["WINNER"] != 7',[2,true,'{dico["print"][0]}'+"<br>"+'{dico["print"][1]}'+"<br>"+'{dico["print"][2]}'+"<br>"+'{dico["print"][3]}'+"<br>"+'{dico["print"][4]}'+"<br>"+"<br>"+'{dico["print"][5]}'+"<br>"+'{dico["print"][6]}'+"<br>"+"<br>"+'{dico["print"][7]}'+"<br>",[]]],
	
/*
['true','dico["WINNER"] == 7',[2,false,["PHASE 1 :",dico["M"],"PHASE 2 :",dico["M2"],"PHASE 3 :",dico["M3"],"WINNER :",dico["WINNER"]],[]]],
['true','dico["WINNER"] != 7',[2,true,["PHASE 1 :",dico["M"],"PHASE 2 :",dico["M2"],"PHASE 3 :",dico["M3"],"WINNER :",dico["WINNER"]],[]]]
*/

['true',[1,,'reset',[
'dico["POS"] = [];'
]]]
];

//----
var data = 
[
//
// 1 DEBUT - LOKI
[
['true',[1,,'position',['dico["POS"][0] = TheTryOrder.length']]],
['true',[1,,'position',['dico["AURA"][TheTryOrder.length] = 0']]],
...coeur
],
//  	1 FIN - LOKI 
// 2 DEBUT - JUPITER
[
['true',[1,,'position',['dico["POS"][1] = TheTryOrder.length']]],
['true',[1,,'position',['dico["AURA"][TheTryOrder.length] = 2']]],
...coeur
], 
//  	2 FIN - JUPITER
// 3 DEBUT - CASSANDRE
[
['true',[1,,'position',['dico["POS"][2] = TheTryOrder.length']]],
['true',[1,,'position',['dico["AURA"][TheTryOrder.length] = 2']]],

...coeur
], 
//   	3 FIN - CASSANDRE
// 4 DEBUT - GOLIATH
[
['true',[1,,'position',['dico["POS"][3] = TheTryOrder.length']]],
['true',[1,,'position',['dico["AURA"][TheTryOrder.length] = 2']]],

...coeur
], 
//   	4 FIN - GOLIATH
// 5 DEBUT - MORDRED
[
['true',[1,,'position',['dico["POS"][4] = TheTryOrder.length']]],
['true',[1,,'position',['dico["AURA"][TheTryOrder.length] = 0']]],

...coeur
], 
//   	5 FIN - MORDRED
// 6 DEBUT - INTI
[
['true',[1,,'position',['dico["POS"][5] = TheTryOrder.length']]],
['true',[1,,'position',['dico["AURA"][TheTryOrder.length] = 0']]],

...coeur
]
//   	6 FIN - INTI
//
];