import BasicButton from "./UI/Button"
import SimpleBottomNavigation from "./UI/navbat"
import BasicModal from "./UI/modal"
import Container from "./UI/Container"
import "./index.css"
import CircularColor from "./UI/progress"

function App() {


  return (
    <>
      <main>
        <h1>Hello World</h1>
        <BasicButton></BasicButton>
        <BasicModal></BasicModal>
        <Container position="center"  >
          <SimpleBottomNavigation />
        </Container>
        <CircularColor></CircularColor>
      </main>
    </>
  )
}

export default App
