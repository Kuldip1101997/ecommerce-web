import React from 'react';
import { useTranslation } from "react-i18next";
function AboutUs() {
    const { t } = useTranslation();

    return (
        <div className="bg-white w-full">
            <section className="bg-custom-lightGrayColor w-full relative flex flex-col justify-center items-center">
                <div className="max-w-7xl mx-auto w-full md:px-0 px-5 md:pt-10 pt-5 md:pb-10 pb-5 group">
                    <div className="relative overflow-hidden flex justify-center">
                        <img className="md:h-[562px] h-96 w-full md:w-[90%] flex justify-end items-end rounded-[10px] object-cover" src='/About-us.jpg' />
                        <div className="flex justify-center items-end w-md:[90%] w-[90%] h-[70px] rounded-[10px] rounded-t-[0px] absolute bottom-0 bg-[#00000050] group-hover:rounded-[20px] group-hover:rounded-t-[0px] group-hover:h-[70px] group-hover:-transition group-hover:duration-1000">
                            <p className='md:text-[40px] text-2xl text-white md:pb-5 pb-5 md:pt-5 font-bold'>{t("About us")}</p>
                        </div>
                    </div>

                    <div className=' text-start max-w-5xl'>
                        <p className='text-black md:text-xl text-lg font-normal md:pt-10 pt-5  md:ms-20'>
                            Bienvenido a <span className='font-bold'>Aneudy Cell</span>, Su destino único para productos electrónicos de primera calidad.
                            Nos comprometemos a ofrecerle la última tecnología para garantizar que se mantenga a la vanguardia en el mundo digital.
                        </p>


                        <h1 className='font-bold text-[28px] md:ms-20 mt-10 text-black'>Quienes somos</h1>
                        <p className="text-black md:text-xl md:ms-20 text-lg font-normal my-4 mb-10">
                            At <span className='font-bold'> Aneudy Cell,</span> Combinamos innovación y calidad para ofrecerte accesorios y dispositivos de última generación que mejoran tu experiencia digital.

                            Desde los últimos smartphones hasta los accesorios imprescindibles, te ofrecemos una amplia selección de productos de primera calidad a precios inmejorables.
                        </p>

                        <div className='md:ms-20 mb-10 '>
                            <h1 className='text-black font-bold text-[28px]'>Por qué elegirnos?</h1>

                            <ul className="list-disc list-inside text-black text-lg space-y-2">
                                <li> <span className='md:mr-2 font-bold'>Amplia selección de productos:</span>
                                    Ofrecemos una amplia gama de productos electrónicos de las mejores marcas.
                                </li>
                                <li> <span className='md:mr-2 font-bold text-black '>Precios asequibles: </span>
                                    Obtenga las mejores ofertas sin comprometer la calidad.</li>
                                <li> <span className='md:mr-2 font-bold'>Enfoque centrado en el cliente: </span> Su satisfacción es nuestra prioridad y siempre estamos aquí para ayudarle. </li>
                                <li> <span className='md:mr-2 font-bold'> Envío seguro y rápido: </span>Disfrute de compras sin complicaciones con entregas puntuales. </li>
                            </ul>


                        </div>
                        <div className='md:ms-20 mb-10'>

                            <h1 className='text-black font-bold text-[28px]'>Mantente conectado</h1>
                            <p className="text-black md:text-xl text-lg text-left font-normal">
                                Síguenos en las redes sociales o suscríbete a nuestro boletín para recibir las últimas actualizaciones tecnológicas y ofertas exclusivas.
                            </p>
                        </div>





                        <div className='md:ms-20'>


                            <p className="text-black md:text-xl text-xl mt-2 font-semibold mb-2">
                                Contáctenos hoy para darle vida a sus ideas!
                            </p>
                            <p className="text-black md:text-xl text-lg  mt-2 font-normal mb-6">
                                Si tiene alguna pregunta o necesita ayuda, no dude en contactarnos.
                            </p>
                            <p className='text-black md:text-xl text-lg  font-normal mb-1 mt-1'>
                                📞 Contacta con nosotros: (809)-564-0578</p>

                            <p className='text-black md:text-xl text-lg  font-normal mb-6 mt-1'>
                                🌐Sitio web: www.aneudycell.com
                            </p>



                            <p className='text-black md:text-xl text-lg  font-normal mb-1 mt-1'>
                                Dejar <span className='font-bold'> Aneudy Cell</span> Sea su tienda de referencia para todo lo relacionado con la electrónica!
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default AboutUs;
