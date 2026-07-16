// import Home from "./pages/Home";

// function App() {
//   return <Home />;
// }

// export default App;

import { useState } from "react";

import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import Footer from "./components/Footer";

import studentsData from "./data/students";


function App() {


const [students,setStudents] = useState(studentsData);


const [search,setSearch] = useState("");



const [form,setForm] = useState({

name:"",
age:"",
filiere:"",
image:""

});



// Recherche

const filteredStudents = students.filter((student)=>

student.name
.toLowerCase()
.includes(search.toLowerCase())

);



// Gestion formulaire

function handleChange(e){

setForm({

...form,

[e.target.name]:e.target.value

});

}



// Ajouter étudiant

function addStudent(e){

e.preventDefault();


const newStudent={

id:Date.now(),

...form,

age:Number(form.age)

};


setStudents([

...students,

newStudent

]);


setForm({

name:"",
age:"",
filiere:"",
image:""

});


}



// Supprimer étudiant

function deleteStudent(id){


setStudents(

students.filter(
(student)=>student.id !== id
)

);


}



return (

<div className="min-h-screen bg-gray-100">


<Header />



<main className="max-w-6xl mx-auto px-5 py-10">


<h2 className="
text-3xl
font-bold
text-center
mb-8
">

Gestion des étudiants

</h2>



{/* Recherche */}

<input

type="text"

placeholder="Rechercher un étudiant..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

className="
w-full
p-3
rounded-xl
border
mb-8
focus:outline-none
focus:ring-2
focus:ring-blue-500
"

/>





{/* Formulaire */}


<div className="
bg-white
p-6
rounded-2xl
shadow-lg
mb-10
">


<h3 className="
text-xl
font-bold
mb-5
">

Ajouter un étudiant

</h3>



<form 
onSubmit={addStudent}
className="grid gap-4"
>



<input

name="name"

value={form.name}

onChange={handleChange}

placeholder="Nom"

className="p-3 border rounded-xl"

/>



<input

name="age"

value={form.age}

onChange={handleChange}

placeholder="Age"

className="p-3 border rounded-xl"

/>




<input

name="filiere"

value={form.filiere}

onChange={handleChange}

placeholder="Filière"

className="p-3 border rounded-xl"

/>




<input

name="image"

value={form.image}

onChange={handleChange}

placeholder="Lien image"

className="p-3 border rounded-xl"

/>



<button

className="
bg-blue-600
text-white
py-3
rounded-xl
hover:bg-blue-700
transition
"

>

Ajouter

</button>



</form>


</div>





{/* Liste étudiants */}



<div className="
grid
md:grid-cols-3
gap-8
">


{

filteredStudents.map((student)=>(


<StudentCard

key={student.id}

student={student}

deleteStudent={deleteStudent}

/>


))


}



</div>



</main>




<Footer />


</div>


)


}


export default App;