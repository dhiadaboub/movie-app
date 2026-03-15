const movies = [
{
title:"Inception",
year:2010,
rating:"⭐ 8.8",
image:"https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg"
},

{
title:"Interstellar",
year:2014,
rating:"⭐ 8.6",
image:"https://m.media-amazon.com/images/I/71n58V0Y3PL._AC_SY679_.jpg"
},

{
title:"The Dark Knight",
year:2008,
rating:"⭐ 9.0",
image:"https://m.media-amazon.com/images/I/81AJdOIEIhL._AC_SY679_.jpg"
}
]

const container = document.getElementById("movies")

movies.forEach(movie => {

container.innerHTML += `
<div class="card">
<img src="${movie.image}">
<div class="card-content">
<h3>${movie.title}</h3>
<p>${movie.year}</p>
<p class="rating">${movie.rating}</p>
</div>
</div>
`

})