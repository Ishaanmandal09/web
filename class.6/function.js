function add(x,y){
    return x+y;
}

function addnumber(){
    let x=Number(document.getElementById("x").value);
    let y=Number(document.getElementById("y").value);
    let result=add(x,y);
    document.getElementById("result").innerText="sum:"+result;
}