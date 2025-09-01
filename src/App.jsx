import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";

import Reg from "./page/Reg";
import Login from "./page/Login";
import Home from "./page/Home";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Reg />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
    </>
  )
);

export default function App() {
  return <RouterProvider router={router} />;
}
