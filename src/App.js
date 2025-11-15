// function App() {
//   return (
//     <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
//       <h1 className="text-5xl font-bold text-white">Hello Tailwind 🚀</h1>
//       <p className="mt-3 text-gray-400">
//         Integrasi berhasil tanpa eror cihuyyy 😍
//       </p>
//     </div>
//   );
// }
// export default App;

import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Kartu Nama Mahasiswa Telkom University
      </h1>

      <div className="flex flex-wrap justify-center">
        <StudentCard
          name="Budi Santoso"
          nim="25102021"
          dob="10 Januari 2004"
          hobby="Bermain Futsal"
        />
        <StudentCard
          name="Sara Wijaya"
          nim="25102022"
          dob="15 Maret 2003"
          hobby="Membaca Novel dan Melukis"
        />
        <StudentCard
          name="Aji Perdana"
          nim="25102023"
          dob="22 September 2005"
          hobby="Coding dan Main Game"
        />
      </div>
    </div>
  );
}
export default App;
