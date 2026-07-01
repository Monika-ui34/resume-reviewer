// ===============================
// AI Resume Analyzer
// ===============================

// PDF.js Worker
pdfjsLib.GlobalWorkerOptions.workerSrc =
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const fileInput = document.getElementById("resumeInput");
const analyzeBtn = document.getElementById("analyzeBtn");

const scoreElement = document.getElementById("score");
const resumeText = document.getElementById("resumeText");

const matchedSkills = document.getElementById("matchedSkills");
const missingSkills = document.getElementById("missingSkills");
const suggestions = document.getElementById("suggestions");

const themeBtn = document.querySelector(".theme-btn");

// ===============================
// Skill Database
// ===============================

const skills = [

"html",
"css",
"javascript",
"react",
"node",
"express",
"mongodb",
"mysql",
"python",
"java",
"c",
"c++",
"figma",
"github",
"git",
"sql",
"bootstrap",
"tailwind",
"firebase",
"next.js",
"typescript"

];

// ===============================
// Dark Mode
// ===============================

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

});

// ===============================
// Analyze Button
// ===============================

analyzeBtn.addEventListener("click", async () => {

if(fileInput.files.length===0){

alert("Please upload a PDF Resume.");

return;

}

const file=fileInput.files[0];

const reader=new FileReader();

reader.onload=async function(){

const typedarray=new Uint8Array(this.result);

const pdf=await pdfjsLib.getDocument(typedarray).promise;

let text="";

for(let i=1;i<=pdf.numPages;i++){

const page=await pdf.getPage(i);

const content=await page.getTextContent();

const strings=content.items.map(item=>item.str);

text+=strings.join(" ");

}

resumeText.value=text;

analyzeResume(text);

};

reader.readAsArrayBuffer(file);

});

// ===============================
// Resume Analysis
// ===============================

function analyzeResume(text){

text=text.toLowerCase();

matchedSkills.innerHTML="";
missingSkills.innerHTML="";
suggestions.innerHTML="";

let found=[];

let missing=[];

// Skill Matching

skills.forEach(skill=>{

if(text.includes(skill)){

found.push(skill);

}else{

missing.push(skill);

}

});

// Display Found Skills

found.forEach(skill=>{

const li=document.createElement("li");

li.innerHTML="✅ "+skill.toUpperCase();

matchedSkills.appendChild(li);

});

// Display Missing Skills

missing.forEach(skill=>{

const li=document.createElement("li");

li.innerHTML="❌ "+skill.toUpperCase();

missingSkills.appendChild(li);

});

// ATS Score

let score=Math.round((found.length/skills.length)*100);

scoreElement.innerHTML=score;

// Suggestions

let tips=[];

if(score<40){

tips.push("Add more technical skills.");

tips.push("Mention your academic projects.");

tips.push("Include internships.");

tips.push("Use professional formatting.");

}

else if(score<70){

tips.push("Add certifications.");

tips.push("Mention measurable achievements.");

tips.push("Include GitHub profile.");

tips.push("Add LinkedIn profile.");

}

else{

tips.push("Excellent Resume!");

tips.push("Keep updating new skills.");

tips.push("Customize resume for every job.");

tips.push("Maintain one-page format.");

}

if(!text.includes("experience")){

tips.push("Add an Experience section.");

}

if(!text.includes("education")){

tips.push("Add an Education section.");

}

if(!text.includes("projects")){

tips.push("Mention Projects.");

}

if(!text.includes("skills")){

tips.push("Create a Skills section.");

}

tips.forEach(tip=>{

const li=document.createElement("li");

li.innerHTML="💡 "+tip;

suggestions.appendChild(li);

});

}

// ===============================
// End
// ===============================