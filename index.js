const jatekNegyzetek = document.getElementsByClassName("ize")
let hanyadikKor = 1
let vanNyeres = false
for (let index = 0; index < jatekNegyzetek.length; index++) {
    const element = jatekNegyzetek[index];
    jatekNegyzetek[index].addEventListener("click", function raKatt(){
        if (hanyadikKor % 2 == 0) {
            jatekNegyzetek[index].textContent = "O"
            hanyadikKor++;
        } else {
            jatekNegyzetek[index].textContent = "X"
            hanyadikKor++;        
        }
    for (let index = 0; index < array.length; index++) {
        const element = array[index];
        
    }
    })
}