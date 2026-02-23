function scoreGrade() {
  let score = prompt("คะแนนของคุณ");
  if (score >= 80) {
    document.getElementById("result").innerHTML = `
        <h1>โหดว่ะน้อง</h1>
        <img src="https://img.salehere.co.th/p/1200x0/2021/04/12/qncbwapob7oc.jpg" width="300">
    `;
  } else if (score >= 70) {
    document.getElementById("result").innerHTML = `
        <h1>ไม่เท่าไหร่นะ</h1>
        <img src="https://i.pinimg.com/originals/ed/97/f0/ed97f091801d013711f5a5c882e294ca.jpg" width="300">
    `;
  } else if (score >= 60) {
    document.getElementById("result").innerHTML = `
        <h1>ลองเรียนใหม่มั้ย</h1>
        <img src="https://s.isanook.com/ns/0/ud/1888/9443874/sweating-meme.jpg?ip/resize/w728/q80/jpg" width="300">
    `;
  } else {
    document.getElementById("result").innerHTML = `
        <h1>กินขี้</h1>
        <img src="https://i.pinimg.com/736x/90/a7/36/90a7361e68c98e25d2b12217e7f7b8ab.jpg" width="300">
    `;
  }
}
// scoreGrade()
function toCelsius(fahrenheit){
    let valueCelsius = ((fahrenheit-32)*5/9)
    return "ตอนนี้ "+fahrenheit+"°F เท่ากับ "+valueCelsius.toFixed(2)+"°C"
}
function toFahrenheit(celsius){
    let valueFahrenheit = (celsius*9/5)+32
    return "ตอนนี้ "+celsius+"°C เท่ากับ "+valueFahrenheit.toFixed(2)+"°F"
}
// toCelsius()

function convertCelsiusValue(value){
    document.getElementById("reusltConvert").innerHTML=toCelsius(value)
}
function convertFahrenheitValue(value){
      document.getElementById("reusltConvert").innerHTML=toFahrenheit(value)
}