import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Post from "./pages/Post.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/post/:id" element={<Post />}/>
      </Routes>
    </BrowserRouter>
  );
}
