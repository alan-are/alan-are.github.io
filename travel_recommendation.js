const btn_search = document.getElementById("btn-search");
const btn_clear = document.getElementById("btn-clear-search");

const mainHtml = document.getElementById("mainHtml");
const resultsContainer = document.getElementById("results-container"); 

async function fetchRecommendations() {
    try {
        const response = await fetch("travel_recommendation_api.json");
        
        const data = await response.json();

        return data;
    } catch (error) {
        console.error(error);
    }
}

async function search(){
    resultsContainer.innerHTML = "";
    const searchValue = document.getElementById("search-text").value.toLocaleLowerCase();
    const data = await fetchRecommendations();


    const results = data[searchValue];
    
    if (searchValue.trim() === "") {
        alert("Ingrese un valor valido");
        return;
    }

    if(!results) {
        alert("No se encontraron resultados")
        return;
    }

    mainHtml.style.display = "none";
    
    let resultsTitle = document.createElement("h1");
    resultsTitle.id = "results-title";
    resultsTitle.innerHTML= `<h1 id="results-title">RESULTADOS DE BUSQUEDA</h1>`
    resultsContainer.appendChild(resultsTitle);

    results.forEach(element => {

        if (element.cities) {
            element.cities.forEach(element => {
                let resultDiv = document.createElement("div");
                resultDiv.classList.add("result")

                resultDiv.innerHTML = `
                <img class="img-result" src="${element.imageUrl}">
                <p class="title-result">${element.name}</p>
                <p class="desc-result">${element.description}</p>`    

                resultsContainer.appendChild(resultDiv);
                searchValue.value= "";
            });
        } 
        else {
            let resultDiv = document.createElement("div");
            resultDiv.classList.add("result")
            resultDiv.innerHTML = `
            <img class="img-result" src="${element.imageUrl}">
            <p class="title-result">${element.name}</p>
            <p class="desc-result">${element.description}</p>`
            resultsContainer.appendChild(resultDiv);
            searchValue.value= "";
        }
        
    });

    resultsContainer.style.display = "grid";

}

function clear() {
    resultsContainer.style.display= "none";

    mainHtml.style.display = "flex";

    const searchValue = document.getElementById("search-text");

    searchValue.value= "";
}

btn_search.onclick = search;
btn_clear.onclick = clear;