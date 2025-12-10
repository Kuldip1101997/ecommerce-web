import React, { useState, useEffect } from 'react';

function securitypoliciy(props) {

    return (
        <section className="bg-white text-black w-full flex flex-col justify-center items-center">
            <div className="max-w-7xl mx-auto w-full md:px-5 px-8 md:pt-10 pt-5 md:pb-10 pb-5 md:min-h-screen">

                <p className='font-semibold text-[18px] mb-4 mt-6'> Políticas de Seguridad </p>

                <p className='text-[17px] mb-6 ms-6'>{` WEBSITE Tomamos todas las medidas y precauciones razonables para proteger tu información personal y seguimos las mejores prácticas de la industria para asegurar que tu información no sea utilizada de
                    manera inapropiada, alterada o destruida. Ciframos la información de tu tarjeta de crédito utilizando la tecnología de capa de puertos seguros
                    o Secur Sockets Layer (SSL), y la almacenamos con el cifrado AES-256. También, seguimos todos los
                    requerimientos del PCI-DSS.`}</p>

                <p className='text-[17px] mb-6 ms-6'> {`PAGOS Los métodos de pago utilizados por LA EMPRESA son servicios de terceros. Estos servicios de terceros (AZUL), cumplen con todos los estándares de seguridad y cifrado para mantener tu
                información segura. Solo utilizarán la información necesaria para completar el proceso requerido.`}</p>

                <p className='text-[17px] mb-6 ms-6'> {`También recomendamos leer las Políticas de Privacidad de estos proveedores, para entender mejor
                cómo manejan la información suministrada.`}</p>


            </div>
        </section>
    );
}

export default securitypoliciy;
