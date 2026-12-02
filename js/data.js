 export async  function fetchjson() {
    let data;
    try{
        let res = await fetch("./data/planit.json")
        if(!res.ok)throw new Error('hHttp Error!Status' + res.status);
         data = await res.json()
    }catch(error){
        console.error('Http Error' + error)
    }
    return data.plants
}