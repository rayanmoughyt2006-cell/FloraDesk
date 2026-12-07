export async function weather(nameOfcity) {   
  try {
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nameOfcity}&count=1&language=fr&format=json`);
    if (!response.ok) 
      {
        throw new Error(response.status)
      };
    let data = await response.json();
    return data.results;
  } catch (error) {
    console.log(error.message)
  }
}

export async function buildweather(latitude, longitude) {
       const text = document.getElementById("infrmation")

    try{
        let res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,precipitation_probability`)
        if(!res.ok){
          throw new Error (res.status)
        }
            let data = await res.json()
        return data.current;
    }catch(error){
        console.log(error.message)
    }    
}