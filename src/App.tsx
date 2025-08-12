import { Component } from "react";
import HomePage from "./components/HomePage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { EstablishmentDetailPage } from "./components/EstablishmentDetailPage";
import { FavouritesProvider } from "./context/FavouritesContext";
import { FavouritesTable } from "./components/FavouritesTable";

class App extends Component {
  render() {
    return (
      <FavouritesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />}></Route>
            <Route path="establishments/:id" element={<EstablishmentDetailPage />}></Route>
          </Routes>
          <FavouritesTable />
        </BrowserRouter>
      </FavouritesProvider>
    )
  }
}

export default App;
