import DemoBanner from '../components/DemoBanner'
import '../styles/globals.css'

const _app = ({Component, pageProps}) => {
  return (
    <><DemoBanner /><Component {...pageProps}/></>
  )
}

export default _app