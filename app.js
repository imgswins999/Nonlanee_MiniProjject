let score = prompt("คะแนนของคุณ")
if (score >= 80) {
    // ต้องมีเครื่องหมาย ` ครอบ HTML ไว้ทั้งหมด
    document.getElementById("result").innerHTML = `
        <h1>โหดว่ะน้อง</h1>
        <img src="https://img.salehere.co.th/p/1200x0/2021/04/12/qncbwapob7oc.jpg" width="300">
    `;
}