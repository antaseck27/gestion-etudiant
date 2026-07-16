// function StudentCard({ nom, age, filiere }) {
//   return (
//     <div className="card">
//       <h2>{nom}</h2>

//       <p>Âge : {age} ans</p>

//       <p>Filière : {filiere}</p>
//     </div>
//   );
// }

// export default StudentCard;

function StudentCard({student,deleteStudent}){


let color="bg-blue-100 text-blue-700";


if(student.filiere==="Droit"){

color="bg-red-100 text-red-700";

}


if(student.filiere==="Marketing"){

color="bg-green-100 text-green-700";

}



return (

<div className="
bg-white
rounded-2xl
shadow-xl
p-6
hover:scale-105
transition
duration-300
">


<img

src={student.image}

alt={student.name}

className="
w-24
h-24
rounded-full
mx-auto
object-cover
"

/>




<h2 className="
text-center
font-bold
text-2xl
mt-4
">

{student.name}

</h2>




<p className="mt-4">

🎂 Age :
{student.age} ans

</p>




<p className="mt-3">

📚

<span className={`
ml-2
px-3
py-1
rounded-full
${color}
`}>

{student.filiere}

</span>


</p>





<button

onClick={()=>deleteStudent(student.id)}

className="
mt-5
w-full
bg-red-500
text-white
py-2
rounded-xl
hover:bg-red-600
"

>

Supprimer

</button>




</div>


)


}


export default StudentCard;