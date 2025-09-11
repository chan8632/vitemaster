import { useParams } from "react-router-dom";

type RouteParmas = {
  coinId: string;
}
function Coin() {
  const { coinId } = useParams<RouteParmas>();
  return <h1>Coin {coinId}</h1>;
}
export default Coin;
