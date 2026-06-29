let universities = [];

async function searchUniversity(){

const country=document.getElementById("country").value.trim();

const result=document.getElementById("result");
const status=document.getElementById("status");

result.innerHTML="";
status.innerHTML="";

if(country===""){
status.innerHTML="Please enter a country.";
return;
}

status.innerHTML="Loading...";

try{

const response=await fetch(`http://universities.hipolabs.com/search?country=${country}`);

const data=await response.json();

status.innerHTML="";

if(data.length===0){

status.innerHTML="No universities found.";

return;

}

universities=data;

displayUniversity(universities);

}

catch(error){

status.innerHTML="Something went wrong.";

}

}

function displayUniversity(list){

const result=document.getElementById("result");

result.innerHTML="";

list.forEach(university=>{

result.innerHTML+=`

<div class="card">

<h2>${university.name}</h2>

<p><b>Country:</b> ${university.country}</p>

<p><b>Domain:</b> ${university.domains[0]}</p>

<p>

<b>Website:</b>

<a href="${university.web_pages[0]}" target="_blank">

Visit Website

</a>

</p>

</div>

`;

});

}

function filterUniversity(){

const value=document.getElementById("filter").value.toLowerCase();

const filtered=universities.filter(item=>

item.name.toLowerCase().includes(value)

);

displayUniversity(filtered);

}