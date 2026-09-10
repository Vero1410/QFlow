import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import StudentHome from "./pages/student/StudentHome";
import ServiceDetails from "./pages/student/ServiceDetails";
import MyQueue from "./pages/student/MyQueue";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<StudentHome />}
        />

        <Route
          path="/service/:serviceId"
          element={<ServiceDetails />}
        />

        <Route
          path="/my-queue"
          element={<MyQueue />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;