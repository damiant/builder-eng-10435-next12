import '../styles/globals.css'
import { init } from './builder-registry';
import BuilderPage from './builderpage'

function MyApp({ Component, pageProps }) {
  return <><div>
    <BuilderPage /></div></>
}

init();

export default MyApp
