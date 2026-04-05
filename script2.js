
// declare les variables
let nom = document.getElementById("nom");
let prenom = document.getElementById("prenom");
let email = document.getElementById("email");
let password = document.getElementById("password");
let date = document.getElementById("date");
let err_nom= document.getElementById("errnom");
let err_prenom= document.getElementById("errprenom");
let err_email= document.getElementById("erremail");
let err_motpasse= document.getElementById("errmotpasse");
let err_date = document.getElementById("errdate");
let genre = document.getElementsByName("genre");
let genreValue = document.querySelector('input[name="genre"]:checked');
let ville = document.querySelector("select[name='ville']");
let conditions = document.querySelector("input[name='conditions']");

let err_genre = document.getElementById("errgenre");
let err_ville = document.getElementById("errville");
let err_conditions = document.getElementById("errcondition");




//fonction validerinput
nom.addEventListener('keyup',()=>validerInput(nom,err_nom,"le nom est obligatoire"))
prenom.addEventListener('keyup',()=>validerInput(prenom,err_prenom,"le prenom est obligatoire"))
email.addEventListener('keyup',()=>validerInput(email,err_email,"email est obligatoire"))
password.addEventListener('keyup',()=>{
  if(password.value.length<6){
      err_motpasse.textContent = "Mot de passe est incorrect saisir minimum 6 caracter";
        err_motpasse.style.color ="red";
   }else{
        err_motpasse.textContent ="";
    }
    });




  function validerInput(input,err,message){
    if(input.value.trim()===""){
        err.textContent = message;
        err.style.color ="red"
    }
    else{err.textContent ="";}
  }

  // fonction valider
date.addEventListener('input',()=> valider(date, err_date,"Date obligatoire"));


ville.addEventListener('change',()=> valider(ville, err_ville,"Choisir une ville"));


genre.forEach(radio=> radio.addEventListener('click',()=> valider(radio, err_genre,"Choisir un genre")));


conditions.addEventListener('click',()=> valider(conditions, err_conditions,"Accepter les conditions"));

function valider(champ, err, message) {

    let ok = true;

    if(champ.type === "checkbox"){      
        if(!champ.checked){
            err.textContent = message;
            err.style.color = "red";
            ok = false;
        }else{
            err.textContent = "";
        }
    } 
    else if(champ.tagName === "SELECT"){ 
        if(champ.value === ""){
            err.textContent = message;
            err.style.color = "red";
            ok = false;
        }else{
            err.textContent = "";
        }
    }
    else if(champ.type === "radio"){   
        let choix = document.querySelector('input[name="'+champ.name+'"]:checked');
        if(!choix){
            err.textContent = message;
            err.style.color = "red";
            ok = false;
        }else{
            err.textContent = "";
        }
    }
    else{                            
        if(champ.value.trim() === ""){
            err.textContent = message;
            err.style.color = "red";
            ok = false;
        }else{
            err.textContent = "";
        }
    }

    return ok;
}

 

var btn_inscr= document.getElementById('btn_inscr')
var table_body= document.getElementById('table_body')

var utilisateur =[]
btn_inscr.addEventListener('click',ajouter)

function ajouter(e){
    e.preventDefault();
    var user ={
        nom : nom.value,
        prenom : prenom.value,
        email :email.value,
        password : password.value,
        date :date.value,
       genre: genreValue ? genreValue.value : "",
        ville : ville.value,
        conditions: conditions.checked
    }
    utilisateur.push(user);
    Affchier();
}
function Affchier(){
    table_body.innerHTML =""// bax nhiydo tikrar
    utilisateur.forEach(
        function(u){
        let linge=`<tr>
        <td>${u.nom}</td>
        <td>${u.prenom}</td>
        <td>${u.email}</td>
        <td>${u.password}</td>
        <td>${u.date}</td>
        <td>${u.genre}</td>
        <td>${u.ville}</td>
        <td>${u.conditions}</td> 
        </tr>`;
        table_body.insertAdjacentHTML("beforeend",linge)
    }
)
}

