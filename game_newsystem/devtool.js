console.log("DevTool :");

function permutations() {
	var nombredecombinaison = 0;
	var combinaisonvalide = [];
	for (let i1 = 0; i1 < 6; i1++) {//positions du 1
		for (let i2 = 0; i2 < 5; i2++) {//positions du 2
			for (let i3 = 0; i3 < 4; i3++) {//positions du 3
				for (let i4 = 0; i4 < 3; i4++) {//positions du 4
					for (let i5 = 0; i5 < 2; i5++) {//positions du 5 (et 6 puisque forcée)
						var  combinaison = [false, false, false, false, false, false];
						//1
						var n = 0;
						var compteur = -1;
						while (compteur != i1) {
							if (!combinaison[n]) {
								compteur += 1;
							}
							n += 1;
						}
						combinaison[n - 1] = 1;
						//2
						n = 0;
						compteur = -1;
						while (compteur != i2) {
							if (!combinaison[n]) {
								compteur += 1;
							}
							n += 1;
						}
						combinaison[n - 1] = 2;
						//3
						n = 0;
						compteur = -1;
						while (compteur != i3) {
							if (!combinaison[n]) {
								compteur += 1;
							}
							n += 1;
						}
						combinaison[n - 1] = 3;
						//4
						n = 0;
						compteur = -1;
						while (compteur != i4) {
							if (!combinaison[n]) {
								compteur += 1;
							}
							n += 1;
						}
						combinaison[n - 1] = 4;
						//5
						n = 0;
						compteur = -1;
						while (compteur != i5) {
							if (!combinaison[n]) {
								compteur += 1;
							}
							n += 1;
						}
						combinaison[n - 1] = 5;
						//6
						n = 0;
						compteur = -1;
						while (compteur != 0) {
							if (!combinaison[n]) {
								compteur += 1;
							}
							n += 1;
						}
						combinaison[n - 1] = 6;
						console.log(combinaison);
						nombredecombinaison += 1;
						/// ---
						var valide = true;
						nc = [-10, -10, -10, -10, -10, -10];
						TheTryOrder = [];
						var NCard = 0;
						dico[1] = {};
						dico[2] = {};
						dico[3] = {};
						dico[4] = {};
						dico[5] = {};
						dico[6] = {};
						for (const cc of combinaison) { //test de la combinaison
							NCard += 1;
							var n = cc -1;
							TheTryOrder.push(cc-1);
							nc[n] = TheTryOrder.length;
							for (const e1 of data[n]) {
								var NPorteV = 0;
								for (const e2 of e1.slice(0, -1)) {
									//console.log(e2);
									if (eval(e2)) {
										NPorteV +=1;
									}
								}
								if(NPorteV >= e1[e1.length - 1][0]) {
									//console.log(e1);
									if (e1[e1.length - 1][3] !== undefined) {
										for (const e3 of e1[e1.length - 1][3]) {
											eval(e3);
										}
									}
									if(e1[e1.length - 1][1] !== undefined && e1[e1.length - 1][1] == true) { //si c'est over, la combinaison n'est pas valide
										//console.log("winner loose : "+dico["WINNER"]);
										if (e1[e1.length - 1][2] !== undefined) {
											let textt = e1[e1.length - 1][2].toString().replace(/\{([^}]+)\}/g, (match, expr) => { return eval(expr) });
											//console.log(textt);
										}
										valide = false;
										//console.log(NCard); //les éventuelles passage(s) bloquant de la combinaison
									}else if(e1[e1.length - 1][1] !== undefined && e1[e1.length - 1][1] == false){
										//console.log("winner win : "+dico["WINNER"]);
										if (e1[e1.length - 1][2] !== undefined) {
											let textt = e1[e1.length - 1][2].toString().replace(/\{([^}]+)\}/g, (match, expr) => { return eval(expr) });
											//console.log(textt);
										}
										//si une condition faisant continuée est validée
										break; // on sort du for testant les conditions venant apres
									}
								}
							}
			
						}
						console.log("-> " + valide + ".");
						// inventairement des combinaisons valides :
						if (valide) {
							combinaisonvalide.push(combinaison);
						}
						
					}
				}
			}
		}
	}
	console.log("Nombre de combinaison :" + nombredecombinaison);
	console.log("Nombre de combinaison(s) valide(s) :" + combinaisonvalide.length);
	console.log(combinaisonvalide);
}

permutations();