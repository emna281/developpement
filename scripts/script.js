
const corrections={
    q1:"1",
    q2:"3",
    q3:"1",
    q4:"2",
    q5:"3",
    q6:"2",
    q7:"1",
    q8:"2",
    q9:"1",
    q10:"3"
}


function  choixprop(idForm) {
    let score=0;
    for(const nom in corrections){
        const radios =document.getElementsByName(nom);
        for (let i = 0; i < radios.length; i++) {
            if (radios[i].checked) {
                if (radios[i].value ===corrections[nom]) {
                    score++;
                }
                break;
            }
            
        }
    }
    alert("score:"+score+"/"+Object.keys(corrections).length);
    
    
    
}