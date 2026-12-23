let ism = prompt("Ismingiz nima?");
let sorov = confirm('Ismingiz  ' + ism +  ', togrimi?')
if(sorov === true){
    alert('Salom, ' + ism + '!')
}else{
    alert("Sahifani yangilab, qaytadan yozing")
}


let son = prompt("Birinchi sonni kiriting")
let sonn = prompt("Ikkinchi sonni kiriting")
let qoshish = confirm("Sonlarni qo'shaymi?")
if(qoshish === true){
    alert('Yigindi:' + son + sonn)
}else{
    alert("Bekor qilindi")
}

let juft = prompt("Son kiriting")
let toq = confirm( juft + ' sonini tekshiraymi?')
if(toq === true){
    alert("Juft")
}else{
    alert("Tekshirilmadi")
}


let yosh = prompt("Qaysi qilda tugilgansiz?")
let hisoblash = confirm("Yoshingizni hisoblaymi?")
if(hisoblash === true){
    alert("2026-yilda, yoshingiz:16")
}else{
    alert("Mayli, sir bolib qolsin")
}


let parol = prompt("Parol kiriting")
let savol = confirm("Tizimga kirmoqchimisiz?")
if(parol === '1234'){
    alert("Xush kelibsz!")
}else{
    alert("Parol xato")
}

