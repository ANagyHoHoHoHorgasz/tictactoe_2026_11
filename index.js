const jatekNegyzetek = document.getElementsByClassName("ize")
let hanyadikKor = 1
let vanNyeres = false
const melyikJon = document.getElementsByTagName("p")
const main = document.getElementsByTagName("main")
const button = document.getElementsByTagName("button")
const nyeresKiIras = document.getElementsByTagName("h2")
let vanMarBeNyomva = false
let tudszNyomni = true

for (let index = 0; index < jatekNegyzetek.length; index++) {
    const element = jatekNegyzetek[index];
        jatekNegyzetek[index].addEventListener("click", function raKatt(){
            if(jatekNegyzetek[index].textContent == ""){
                if (hanyadikKor % 2 == 0) {
                    jatekNegyzetek[index].textContent = "O"
                    hanyadikKor++;
                    melyikJon[0].textContent = "Az X következik"
                    
                } else {
                    jatekNegyzetek[index].textContent = "X"
                    hanyadikKor++;  
                    melyikJon[0].textContent = "Az O következik"      
                    
                }}
            
    
        const nyeroKombinaciok = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        for (let [a, b, c] of nyeroKombinaciok) {
            if (
                jatekNegyzetek[a].textContent &&
                jatekNegyzetek[a].textContent === jatekNegyzetek[b].textContent &&
                jatekNegyzetek[a].textContent === jatekNegyzetek[c].textContent
            ) {
                main[0].style.visibility = "hidden";
                if (hanyadikKor % 2 == 0){
                    nyeresKiIras[0].textContent = "Az X nyert"
                }else{
                    nyeresKiIras[0].textContent = "Az O nyert"
            }
        }
        }
        button[0].addEventListener("click", function gombKatt(){
            jatekNegyzetek[index].textContent = ""
            tudszNyomni = true
            main[0].style.visibility = "visible";
        })
        })}