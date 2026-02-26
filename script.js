let infos =  document.querySelector("section")
var capitalDiv = document.createElement('div');
var countryDiv = document.createElement('div');
var continentDiv = document.createElement('div');
function search(){
    let textcountry = document.querySelector(".text").value
    countryDiv.innerHTML = `<span>Pays</span><br><p>${textcountry}</p>`
    let url = `https://restcountries.com/v3.1/name/` + textcountry;
    fetch(url)
    .then(response =>
        response.json()
        .then(data => {
           const country = data[0];
           const capital = country.capital;
           const continent = country.continents;
           capitalDiv.innerHTML = `<span>Capital</span><br><p>${capital}</p>`
           continentDiv.innerHTML = `<span>Continent</span><br><p>${continent}</p>`
           infos.appendChild(countryDiv)
           infos.appendChild(continentDiv)
           infos.appendChild(capitalDiv)
          
        })
    )   
}