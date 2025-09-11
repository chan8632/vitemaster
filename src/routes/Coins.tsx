import { Link } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  width: full; //이게 맞나?
  height: 100vh;
  margin: 0 20px;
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
const CoinList = styled.ul``;
const Coin = styled.li`
  margin-bottom: 10px;
  background-color: ${(props) => props.theme.textColor};
  color: ${(props) => props.theme.bgColor};
  border-radius: 15px;
  a {
    padding: 20px;
    display: block;
    color: inherit;
    transition: 0.5 ease-in;
    &:hover {
      color: ${(props) => props.theme.accentColor};
    }
  }
`;

const coinData = [
  {
    id: "btc-bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    rank: 1,
    is_new: false,
    is_active: true,
    type: "coin",
  },
  {
    id: "eth-ethereum",
    name: "Ethereum",
    symbol: "ETH",
    rank: 2,
    is_new: false,
    is_active: true,
    type: "coin",
  },
  {
    id: "xrp-xrp",
    name: "XRP",
    symbol: "XRP",
    rank: 3,
    is_new: false,
    is_active: true,
    type: "coin",
  },
];
function Coins() {
  return (
    <Container>
      <Header>
        <Title>Coins</Title>
      </Header>
      <CoinList>
        {coinData.map((coin) => (
          <Coin key={coin.id}>
            <Link to={`/${coin.symbol}`}>{coin.name}</Link>
          </Coin>
        ))}
      </CoinList>
    </Container>
  );
}
export default Coins;
