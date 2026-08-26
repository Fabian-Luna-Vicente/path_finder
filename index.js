
const tabla = document.getElementById("tabla")
const mensaje=document.getElementById("mensaje")
const cantidadx=10
const cantidady=10
let casillaEnemiga= "3_3"
let casillaJugador

function borrarColor(){
   for(let i=0; i<cantidady;i++){
        for(let j=0;j<cantidadx;j++){

           const id= i.toString()+"_"+ j.toString()
           if (id!=casillaEnemiga) {
                document.getElementById(id).style.backgroundColor="rgb(7, 95, 98)"
           } 
        }
       
   }
      
    }

function  seleccionarCasilla (id){
    casillaJugador=id
    console.log(id)
    mensaje.innerText=""
    if (casillaEnemiga != id){
    borrarColor()
    const casilla=document.getElementById(id)
    
    casilla.style.backgroundColor="black"
    }

    buscarCamino(id)
}

function añadir_enemigo(){
    const casilla=document.getElementById(casillaEnemiga)
    casilla.style.backgroundColor="white"
}

function crear_camino() {
   for(let i =0 ; i<cantidady;i++){
    const fila= document.createElement("tr")

    for (let j = 0; j < cantidadx; j++) {
        const columna= document.createElement("td")
        const id=  (j).toString()+"_"+(cantidady-i-1).toString() 
        columna.id=id

        columna.style.backgroundColor="rgb(7, 95, 98)"
        columna.style.height="20px"
        columna.style.width="20px"



        columna.onclick =()=>{
            seleccionarCasilla(id)
        }

        fila.appendChild(columna)
    }
    tabla.appendChild(fila)

   }
    añadir_enemigo()
}

function buscarCamino(casillaJugador){
    let m
    let b

    const x1=casillaJugador.split("_")[0]
    const y1=casillaJugador.split("_")[1]

    const x2=casillaEnemiga.split("_")[0]
    const y2=casillaEnemiga.split("_")[1]

    if(x1==x2){
    vertical(x1,y1,y2)

    }else{
        m= (y1-y2)/(x1-x2)
        b=y1-(m*x1)
        
        console.log(m)
        console.log(b)
        if (Number.isInteger(b) && Number.isInteger(m)) {
           GraficarCamino(m,b,x1,x2)   
        }else{
            mensaje.innerText="Punto Ciego"
        }
          
      
        
    }



}

function vertical(x,y1,y2){
    for(let i =0; i<cantidady;i++){

        if(i!=y1 && i!=y2){
         document.getElementById(x.toString() + "_"+i.toString()).style.backgroundColor="rgba(233, 133, 18, 0.85)"   
        }
       
    }
}

function GraficarCamino(m,b,x1,x2){

    for (let x = 0; x < cantidadx; x++) {
       
        if (x!=x1 && x!=x2) {

            const y = m*x +b
            console.log(y)
            if ((!Number.isInteger(y) || y<0 || y>10)&&x<=1) {
                console.log(y)
                cancelar(x1)
                break;
            }

            const id= x.toString() + "_" + y.toString()

            const casilla=document.getElementById(id)

            casilla.style.backgroundColor="rgba(233, 133, 18, 0.85)"
        }
        
    }

}

function cancelar(){
    borrarColor()
    document.getElementById(casillaJugador).style.backgroundColor="black"
    mensaje.innerText="Punto Ciego"
}

function buscarEjex(X){

}



crear_camino()


