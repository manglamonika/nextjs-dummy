import Link from "next/link";

const StudentList=()=>{
    const students=[
        { id: 1, name: "Monika" },
    { id: 2, name: "Mangla" },
    { id: 3, name: "Sourabh" },
    { id: 4, name: "Rahul" },
    { id: 5, name: "Priya" },
    ]
return(
    <div>
        <h1>Student List</h1>
        {students.map((student)=>(
            <li key={student.id}><Link href={`/studentlist/${student.name}`}>{student.name}</Link></li>
        ))}
       
    </div>
)
}
export default StudentList;