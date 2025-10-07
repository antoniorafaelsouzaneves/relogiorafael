


function horaatualizada(){
    let agora = new Date();
    let h = agora.getHours();
    let m = agora.getMinutes();
    let s = agora.getSeconds();

    if(h < 10){
        h ='0' + h
    } else if(m < 10){
        m ='0' + m
    } else if(s < 10){
        s ='0' + s
    } 

    let horas = document.getElementById('hora')
    let minutos = document.getElementById('min')
    let segundos = document.getElementById('seg')

    horas.innerText = h;
    minutos.innerText = m;
    segundos.innerText = s;
}
horaatualizada()
setInterval(horaatualizada, 1000)

