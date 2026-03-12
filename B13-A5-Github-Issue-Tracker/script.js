 // LOGIN FUNCTION

function login(){

const user = document.getElementById("username").value
const pass = document.getElementById("password").value

if(user === "admin" && pass === "admin123"){

document.getElementById("loginPage").classList.add("hidden")
document.getElementById("dashboard").classList.remove("hidden")

}
else{
alert("Wrong Username or Password")
}

}


 

const issues = [

{title:"Fix Navigation Menu On Mobile", status:"open", priority:"HIGH"},
{title:"Login Page Error", status:"closed", priority:"LOW"},
{title:"Improve UI Design", status:"open", priority:"MEDIUM"},
{title:"Button Alignment Bug", status:"open", priority:"HIGH"},
{title:"Fix Footer Layout", status:"closed", priority:"LOW"},

{title:"Add Dark Mode", status:"open", priority:"MEDIUM"},
{title:"Fix Responsive Grid", status:"open", priority:"HIGH"},
{title:"Profile Page Bug", status:"closed", priority:"LOW"},
{title:"Improve Form Validation", status:"open", priority:"MEDIUM"},
{title:"Fix Sidebar Collapse", status:"open", priority:"HIGH"},

{title:"Update Dashboard Widgets", status:"closed", priority:"LOW"},
{title:"Search Function Not Working", status:"open", priority:"HIGH"},
{title:"Add Loading Spinner", status:"open", priority:"MEDIUM"},
{title:"Fix Image Upload", status:"closed", priority:"LOW"},
{title:"Improve Accessibility", status:"open", priority:"MEDIUM"},

{title:"Fix Modal Overflow", status:"open", priority:"HIGH"},
{title:"Add Tooltip Support", status:"closed", priority:"LOW"},
{title:"Fix Navbar Spacing", status:"open", priority:"MEDIUM"},
{title:"Update Error Messages", status:"open", priority:"LOW"},
{title:"Improve Button Styles", status:"closed", priority:"MEDIUM"}

];



// DISPLAY ISSUES

function displayIssues(data){

const container = document.getElementById("issuesContainer")

container.innerHTML=""

data.forEach((issue,index)=>{

container.innerHTML += `

<div onclick="openModal(${index})"
class="bg-white p-4 rounded shadow cursor-pointer">

<h3 class="font-semibold mb-2">
${issue.title}
</h3>

<p class="text-sm text-gray-500">
Priority: ${issue.priority}
</p>

<span class="text-xs px-2 py-1 rounded
${issue.status==="open"
?"bg-green-100 text-green-600"
:"bg-red-100 text-red-600"}">

${issue.status}

</span>

</div>

`

})

}



 

function filterIssues(type){

if(type==="all"){
displayIssues(issues)
}
else{

const filtered = issues.filter(issue => issue.status===type)

displayIssues(filtered)

}

}



 

function openModal(index){

document.getElementById("modal").classList.remove("hidden")

document.getElementById("modalTitle").innerText =
issues[index].title

document.getElementById("modalStatus").innerText =
"Status: " + issues[index].status

}


function closeModal(){

document.getElementById("modal").classList.add("hidden")

}

 

displayIssues(issues)