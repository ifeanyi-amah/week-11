function varScopeDemo(){
    for (var i = 0; i < 3; i++ ){}
    return i;
}

console.log(varScopeDemo());

function letScopeDemo(){
    for (let i = 0; i < 3; i++ ){}
    return i;
}

console.log(letScopeDemo());


