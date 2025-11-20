const FULL_URL= "https://api.unsplash.com/search/photos?client_id=yWSwnD14O0liWG9ZG1QZoQyc5rck-5k6JI6IQbIrw7g&query="
const inputElem= document.getElementsByTagName("input")


inputElem[1].addEventListener("click",()=>{ 
let city = inputElem[0].value
city= encodeURIComponent(city)
const xhr = new XMLHttpRequest();
xhr.onreadystatechange = function() {
  if (xhr.readyState == 4 && xhr.status === 200) {
    createimages(JSON.parse(xhr.responseText))
  }
};
xhr.open('GET', FULL_URL+city, true);
xhr.send();
})

inputElem[2].addEventListener("click",()=>{ 
let city = inputElem[0].value
city= encodeURIComponent(city)
const requestOptions = { 
    method: "GET"
  };  
  fetch(FULL_URL+city, requestOptions)
    .then((response) => response.text())
    .then((result) => createimages(JSON.parse(result)))
})

inputElem[3].addEventListener("click",async()=>{ 
let city = inputElem[0].value
city= encodeURIComponent(city)
const response= await fetch(FULL_URL+city)
const body = await response.json()
createimages(body)

})





function createimages(results){
    const divResultElem = document.getElementById("result")
    let htmlForAddingImages="";
    results.results.forEach(element => {
       htmlForAddingImages +=`<image src="${element.urls.small}"/>` 
    })
    divResultElem.innerHTML=htmlForAddingImages
}