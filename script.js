
function check() {
    let devhavecontact = true ;
    let xhavecontact = false;
    let callsperweek = 2;
    let call_duration = 5;
    let TARGET = "GF"
    let CALLERGENDER = "FEMALE"
    const result = devhavecontact && xhavecontact && callsperweek > 3 && call_duration > 5 && (TARGET === "GF" && CALLERGENDER !== "FEMALE" || TARGET === "BF" && CALLERGENDER !== "MALE") ;
    if (result){
        const ID = document.getElementById("result") ;
        ID.innerHTML = "cheating you"
    }
    else if (! result){
        const ID = document.getElementById("result") ;
        ID.innerHTML = "Not cheating on you"

    }
}