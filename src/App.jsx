import './App.css'
import { Besic } from './besic/sometransition'
import { CustomCursor } from './customCursor/Cursor'
import { PlaySvg } from './playWithSVG/Svg'
import { ScrollText } from './scrollingInText/Text'
import { ScrollEffect } from './scrollwithgsap/Scroll'
import { PlayWithText } from './textAnime/Text'
function App() {


  return (
    <>
      <Besic/>
      <ScrollEffect/>
      <ScrollText/>
      <PlaySvg/>
      <CustomCursor/>
      <PlayWithText/>
    </>
  )
}

export default App
