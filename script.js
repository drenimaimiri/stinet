var muaji = prompt ("shkruje ni numer te muajit nga 1-12")


if(muaji > 12 || muaji < 1) {
    alert("e ke shkru gabim")
}

else if (muaji <= 2 || muaji == 12){
    alert("je n dimer")
}

else if (muaji >= 3 && muaji <= 5){
    alert("je n pranvere")
}


else if (muaji >= 6 && muaji <= 8){
    alert("je n vere")
}


else if (muaji >= 9 && muaji <= 11){
    alert("je n vjeshte")
}