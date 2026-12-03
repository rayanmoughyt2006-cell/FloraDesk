async function weather(nameOfcity) {    
  try {
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nameOfcity}&count=1&language=fr&format=json`);
    if (!response.ok) throw new Error(response.status);
    let data = await response.json();
    return data.results;
  } catch (error) {
    console.log(error.message)
  }
}

export async function buildweather(latitude, longitude) {
    try{
        let res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto`)
        if(!res.ok)throw new Error (res.status)
            let data = await res.json()
        return data.current;
    }catch(error){
        console.log(error.message)
    }    
}



export async function getwheather(){
    const form = document.getElementById("formweather")
     form.addEventListener("submit", async(e)=>{
        e.preventDefault();
        let result;
        const selctville = document.getElementById("selectville").value
        const inpville = document.getElementById("inpville").value.trim();
        if(!selctville){
            if(!inpville) return;
             result = await weather(inpville)
        }
        else{
             result = await weather(selctville)
        }
        buildweather(result[0].latitude , result[0].longitude)
       
    })
}
