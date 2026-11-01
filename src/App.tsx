import { Route, Routes, useLocation } from "react-router-dom";
import AuroraBackground from "./components/AuroraBackground";
import ClassDetail from "./pages/ClassDetail";
import Home from "./pages/Home";
import Join from "./pages/Join";
import Login from "./pages/Login";
import Quiz from "./pages/Quiz";
import StudentHome from "./pages/StudentHome";
import Training from "./pages/Training";
import TeacherHome from "./pages/TeacherHome";

export default function App() {
  const location = useLocation();
  return (
    <>
      <AuroraBackground />
      <div key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/enseignant" element={<TeacherHome />} />
          <Route path="/enseignant/classe/:id" element={<ClassDetail />} />
          <Route path="/rejoindre" element={<Join />} />
          <Route path="/eleve" element={<StudentHome />} />
          <Route path="/eleve/test" element={<Quiz />} />
          <Route path="/eleve/entrainement" element={<Training />} />
        </Routes>
      </div>
    </>
  );
}
