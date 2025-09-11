import { BrowserRouter, Route, Routes } from "react-router-dom";
import Coin from "./routes/Coin";
import Coins from "./routes/Coins";

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Coins />} path="/"></Route>
        <Route element={<Coin />} path="/:coinId"></Route>
      </Routes>
    </BrowserRouter>
  );
}
export default Router;
