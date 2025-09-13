function convertir(){
    const f1 = document.getElementById('temperatura').value;
    const resultado = (parseInt(f1)-32)*5/9;
    alert("La temperatura calculada es: "+resultado+" °C");
}