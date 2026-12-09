const jatekNegyzetek = document.getElementsByClassName("ize")
for (let index = 0; index < jatekNegyzetek.length; index++) {
    const element = jatekNegyzetek[index];
    jatekNegyzetek[index].addEventListener("click", function raKatt(){
        console.log("apa")
    })
}