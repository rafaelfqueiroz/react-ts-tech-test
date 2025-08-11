import { Component } from "react";
import HomePage from "./components/HomePage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { EstablishmentDetailPage } from "./components/EstablishmentDetailPage";

class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="establishments/:id" element={<EstablishmentDetailPage />}></Route>
        </Routes>
      </BrowserRouter>
    )
  }
}

export default App;
