import styled from "styled-components";

const Containter = styled.div`
  height: 100px;
  width: 100px;
  background-color: ${props=>props.theme.bgColor};
`
const H1 = styled.h1`
  font-size: 20px;
  color: ${props=>props.theme.textColor};
`

function App() {
  

  return (
    <Containter>
      <H1>protected</H1>
   </Containter>
  );
}

export default App;
