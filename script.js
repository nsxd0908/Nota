
const Inpu = document.getElementById("Inpu")

const nombres = document.getElementById("nombres")

const algo = ["algo"]




function AL() {

    nombres.innerHTML = ""
    algo.forEach((valor, indice) => {

        const Alfredo = document.createElement("div")
        Alfredo.className = "tarea"
        nombres.appendChild(Alfredo)
        

        const p = document.createElement("p")

        p.textContent = valor

        Alfredo.appendChild(p)


        const boton = document.createElement("button")
        boton.className = "Boton"
        Alfredo.appendChild(boton)

        const img = document.createElement("img")
        img.src = "./trash-x.png"
        boton.appendChild(img)

        
        boton.addEventListener("click", () =>{
            algo.splice(indice, 1)
            AL()
        })
    })
}


AL()

Inpu.addEventListener("keydown", (event) => {

    if (event.key == "Enter") {
        const texto = Inpu.value;



        if (texto.trim() !== "") {
            algo.push(texto);
            AL()
        }


    }

})






