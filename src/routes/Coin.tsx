import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import styled from "styled-components";

type RouteParmas = {
  coinId: string;
};
interface RouteStates {
  name: string;
}
const Container = styled.div`
  padding: 0 20px;
  max-width: 480px;
  margin: 0 auto;
`;
const Header = styled.header`
  height: 20vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Title = styled.h1`
  color: ${(props) => props.theme.accentColor};
  font-size: 50px;
`;
const Loader = styled.span`
  text-align: center;
  display: block;
`;

function Coin() {
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState({});
  const [priceInfo, setPriceInfo] = useState({});

  const { coinId } = useParams<RouteParmas>();
  const { state } = useLocation();
  const locationState = state as RouteStates;
  useEffect(() => {
    (async () => {
      const info = await (
        await fetch(`https://api.coinpaprika.com/v1/coins/${coinId}`)
      ).json();
      const priceInfo = await (
        await fetch(`https://api.coinpaprika.com/v1/tickers/${coinId}`)
      ).json();
      setInfo(info);
      setPriceInfo(priceInfo);
    })();
    
  });
  return (
    <Container>
      <Header>
        <Title>{locationState?.name || "Loading"}</Title>
      </Header>
      {loading ? <Loader>loading</Loader> : <span>{info.hello}</span>}
    </Container>
  );
}
export default Coin;
