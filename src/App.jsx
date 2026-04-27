import {Header, Container, Hero, MostPopular, GamingLibs, Footer} from "./components/index"

import "./App.css"

function App() {
  return(
    <>
      <Header />
      <Container>
        <Hero />
        <MostPopular />
        <GamingLibs />
      </Container>
      <Footer />
    </>
  )
}

export default App
