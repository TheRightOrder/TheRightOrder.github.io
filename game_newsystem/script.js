// Force le rechargement de la page à chaque changement du hash par l'utilisateur
window.addEventListener("hashchange", () => {
    location.reload();
});
// Récupère le hash dans l’URL (ex: "#1") auquel est retiré le "#"
const langHash = window.location.hash.substring(1);
const hash = window.location.hash.substring(3);
const ListOfAllEpisode = ["vf2"];
if(!ListOfAllEpisode.includes(langHash)) {
	document.querySelector(".text").innerHTML = `Welcome to the official website of The Right Order. To load an episode, add this to the URL of the page : <br><span style="color:#BAF6FF;">#[version][episode]</span><br><br>For example, to load the <span style="color:#BAF6FF;">French version</span> of <span style="color:#BAF6FF;">epidode 1</span>, the url must be :<br>therightorder.github.io<span style="color:#BAF6FF;">#vf1</span>`;
}
document.body.style.backgroundImage = `url("episodes/${hash}/background.png")`;
document.querySelector(".holder1").style.backgroundImage = `url("episodes/${hash}/c1.png")`;
document.querySelector(".holder2").style.backgroundImage = `url("episodes/${hash}/c2.png")`;
document.querySelector(".holder3").style.backgroundImage = `url("episodes/${hash}/c3.png")`;
document.querySelector(".holder4").style.backgroundImage = `url("episodes/${hash}/c4.png")`;
document.querySelector(".holder5").style.backgroundImage = `url("episodes/${hash}/c5.png")`;
document.querySelector(".holder6").style.backgroundImage = `url("episodes/${hash}/c6.png")`;

var nc = [-10, -10, -10, -10, -10, -10];
var TheTryOrder = [];
var ItsOver = false;

var dico = {};
dico[0] = {};
dico[1] = {};
dico[2] = {};
dico[3] = {};
dico[4] = {};
dico[5] = {};


function ClicOncard(n) {
    //console.log("Div cliqué :", n);
	if (nc[n] == -10 && !ItsOver) {
		TheTryOrder.push(n);
		nc[n] = TheTryOrder.length;
		document.querySelector(`.holder${n+1}`).innerText = TheTryOrder.length;
		IsItTheRightOrder(n);
	}else if (TheTryOrder[TheTryOrder.length - 1] == n) {
		nc[n] = -10;
		TheTryOrder.pop();
		document.querySelector(`.holder${n+1}`).innerText = "";
		if(TheTryOrder.length == 0) {
			location.reload();
		}else {
			IsItTheRightOrder(TheTryOrder[TheTryOrder.length - 1]);
		}
	}
}

function IsItTheRightOrder(n) {
	for (const e1 of data[n]) {
		var NPorteV = 0;
		//console.log("e1 : "+e1);
		for (const e2 of e1.slice(0, -1)) {
			//console.log(e2);
			if (eval(e2)) {
				NPorteV +=1;
			}
		}
		//console.log(NPorteV);
		//console.log(e1[e1.length - 1][0]);
		if(NPorteV >= e1[e1.length - 1][0]) {
			if (e1[e1.length - 1][3] !== undefined) {
				for (const e3 of e1[e1.length - 1][3]) {
					//console.log("e3: "+e3)
					eval(e3);
				}
			}
			//console.log(e1[e1.length - 1][2]);
			if (e1[e1.length - 1][1] !== undefined) {
				ItsOver = e1[e1.length - 1][1];
				if (e1[e1.length - 1][2] !== undefined) {
					let textt = e1[e1.length - 1][2].toString().replace(/\{([^}]+)\}/g, (match, expr) => { return eval(expr) });
					ChangeText(textt);
				}
				return;
			}
		}
	}
}

function ChangeText(text){
	//console.log("AURA2 :" + dico["AURA2"].toString());
	//console.log("POS :" + dico["POS"].toString());
	if (ItsOver) {
		document.querySelector(".text").innerHTML = text + "<br>" + LastSentence[0];
	}else if(TheTryOrder.length != 6) {
		document.querySelector(".text").innerHTML = text + "<br>" + LastSentence[1];
	}else {
		document.querySelector(".text").innerHTML = text + "<br>" + LastSentence[2];
	}
}

document.querySelector(".holder1").addEventListener("click", () => ClicOncard(0));
document.querySelector(".holder2").addEventListener("click", () => ClicOncard(1));
document.querySelector(".holder3").addEventListener("click", () => ClicOncard(2));
document.querySelector(".holder4").addEventListener("click", () => ClicOncard(3));
document.querySelector(".holder5").addEventListener("click", () => ClicOncard(4));
document.querySelector(".holder6").addEventListener("click", () => ClicOncard(5));

function loadData(file) {
    const script = document.createElement("script");
    script.src = file;
    script.onload = () => {
		document.querySelector(".text").innerHTML = intro;
		document.querySelector(".overlay").innerHTML = overlay;
    };
    document.body.appendChild(script);
}
loadData(`episodes/${hash}/data-${langHash}.js`); 

function devtool() {
    const script = document.createElement("script");
    script.src = `devtool.js`;
    document.body.appendChild(script);
}