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
						NumOnCard = [-10, -10, -10, -10, -10, -10];
						TheTryOrder = [];
						var NCard = 0;
						for (const cc of combinaison) { //test de la combinaison
							NCard += 1;
							var n = cc -1;
							TheTryOrder.push(cc);
							NumOnCard[n] = TheTryOrder.length;
							for (const e1 of data[n]) {
								var NPorteV = 0;
								for (const e2 of e1.slice(0, -1)) {
									//console.log(e2);
									if (e2[0] == "v") {
										NPorteV +=1;
									}else if (e2[0] == "r") {		
										if(e2[1] == "=" && NumOnCard[e2[2]-1] == NumOnCard[n] + e2[3]) {
											NPorteV +=1;
										}else if(e2[1] == "!" && NumOnCard[e2[2]-1] != NumOnCard[n] + e2[3]) {
											NPorteV +=1;
										}
									}else if (e2[0] == "a") {
										if(e2[1] == "=" && NumOnCard[e2[2]-1] == e2[3]) {
											NPorteV +=1;
										}else if(e2[1] == "!" && NumOnCard[e2[2]-1] != e2[3]) {
											NPorteV +=1;
										}
									}
								}
								if(NPorteV >= e1[e1.length - 1][2]) {
									if(e1[e1.length - 1][1] == true) { //si c'est over, la combinaison n'est pas valide
										valide = false;
										console.log(NCard); //les éventuelles passage(s) bloquant de la combinaison
									}else { 						  //si une condition faisant continuée est validée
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