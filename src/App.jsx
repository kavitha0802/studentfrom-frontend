import { useState, useEffect } from "react";
import { getStudents, addStudent, updateStudent, deleteStudent } from "./api";

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", gender: "Male", course: "", email: "" });
  const [editingId, setEditingId] = useState(null);
  const [filterCourse, setFilterCourse] = useState("");

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.age || !form.course || !form.email) {
      alert("Please fill all required fields!");
      return;
    }
    if (editingId) {
      await updateStudent(editingId, form);
      setEditingId(null);
    } else {
      await addStudent(form);
    }
    setForm({ name: "", age: "", gender: "Male", course: "", email: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student._id);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure to delete this student?")) {
      await deleteStudent(id);
      fetchStudents();
    }
  };

  const filteredStudents = students.filter(s => 
    s.course.toLowerCase().includes(filterCourse.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Student Management System</h1>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-2 mb-4">
        <input type="text" placeholder="Name" value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
          className="border p-2 rounded"/>
        <input type="number" placeholder="Age" value={form.age} 
          onChange={e => setForm({...form, age: e.target.value})} 
          className="border p-2 rounded"/>
        <select value={form.gender} 
          onChange={e => setForm({...form, gender: e.target.value})} 
          className="border p-2 rounded">
          <option>Male</option>
          <option>Female</option>
        </select>
        <input type="text" placeholder="Course" value={form.course} 
          onChange={e => setForm({...form, course: e.target.value})} 
          className="border p-2 rounded"/>
        <input type="email" placeholder="Email" value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
          className="border p-2 rounded"/>
        <button onClick={handleSubmit} 
          className="bg-blue-600 text-white rounded px-4 hover:bg-blue-700">
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Filter */}
      <div className="mb-4">
        <input type="text" placeholder="Filter by course" value={filterCourse}
          onChange={e => setFilterCourse(e.target.value)} 
          className="border p-2 rounded w-1/3"/>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Name</th>
              <th className="border p-2">Age</th>
              <th className="border p-2">Gender</th>
              <th className="border p-2">Course</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student._id} className="hover:bg-gray-100">
                <td className="border p-2">{student.name}</td>
                <td className="border p-2">{student.age}</td>
                <td className="border p-2">{student.gender}</td>
                <td className="border p-2">{student.course}</td>
                <td className="border p-2">{student.email}</td>
                <td className="border p-2 space-x-2">
                  <button onClick={() => handleEdit(student)} 
                    className="bg-yellow-400 px-2 rounded hover:bg-yellow-500">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(student._id)} 
                    className="bg-red-500 text-white px-2 rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-4">No students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
