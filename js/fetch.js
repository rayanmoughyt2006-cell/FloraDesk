async function weather(nameOfcity) {    
  try {
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nameOfcity}&count=5&language=fr&format=json`);
    if (!response.ok) throw new Error(response.status);
    let data = await response.json();
    return data.results;
  } catch (error) {
    console.log(error.message)
  }
}

