import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";
const Tbar = () => {
  return (
    <div className="container">
        <div className="contenido_wrapper">
            <div className="contenido">
                <div className="redes_wrapper">
                    <ul className="redes" role="list">
                        <a href=""><li className="redes_icono"><FaXTwitter /></li></a>
                        <a href=""><li className="redes_icono"><FaFacebook /></li></a>
                        <a href=""><li className="redes_icono"><FaInstagram /></li></a>
                        <a href=""><li className="redes_icono"><FaYoutube /></li></a>
                    </ul>
                    </div>
                    <div className="cuotas_tbar-wrapper">
                        <div className="cuotas_tbar">💳 3 cuotas sin interés</div>
                    </div>
                </div>
            </div>
    </div>
  )
}
export default Tbar