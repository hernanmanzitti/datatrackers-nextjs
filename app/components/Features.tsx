import styles from './Features.module.css'
import GeneraResenas from './features/GeneraResenas'
import RespuestasIA from './features/RespuestasIA'
import Analisis from './features/Analisis'
import Sucursales from './features/Sucursales'

export default function Features() {
  return (
    <>
      <GeneraResenas />
      <RespuestasIA />
      <Analisis />
      <Sucursales />
    </>
  )
}
