import React, { useState, useEffect } from 'react';

function deliverypolicy(props) {

    return (
        <section className="bg-white text-black w-full flex flex-col justify-center items-center">
            <div className="max-w-7xl mx-auto w-full md:px-5 px-8 md:pt-10 pt-5 md:pb-10 pb-5 md:min-h-screen">

                <p className='font-semibold text-[18px] mb-4 mt-6'> POLÍTICA DE ENVÍO </p>

                <p className='text-[18px] mb-2 font-semibold'>1. Procesamiento de Envíos </p>
                <p className='text-[17px] mb-6 ms-6'> Todos los pedidos confirmados y pagados antes de las [hora límite, por ejemplo, 2:00 p.m.] serán procesados y enviados el mismo día. Los pedidos recibidos después de este horario serán enviados el siguiente día hábil. </p>

                <p className='text-[18px] mb-2 font-semibold'>2. Tiempos de Entrega </p>
                <p className='text-[17px] mb-6 ms-6'> El tiempo estimado de entrega es de 24 a 48 horas hábiles, dependiendo de la ubicación del destinatario y la disponibilidad del servicio de mensajería.</p>

                <p className='text-[18px] mb-2 font-semibold'>  3. Condiciones de Envío</p>

                <ul class="list-disc pl-5 space-y-2 md:ms-6 ms-4 mb-6">
                    <li class="text-base">
                        Los envíos se realizan únicamente después de la confirmación del pago.
                    </li>
                    <li class="text-base">
                        En caso de demoras por razones externas (clima, inconvenientes logísticos, entre otros), el cliente será notificado oportunamente.
                    </li>
                    <li class="text-base">
                        El cliente es responsable de proporcionar una dirección de entrega válida y asegurarse de que haya alguien disponible para recibir el paquete.
                    </li>
                </ul>
                <p className='text-[18px] mb-2 font-semibold'>4. Seguimiento y Atención al Cliente </p>
                <p className='text-[17px] mb-6 ms-6'>
                    Una vez enviado el pedido, se proporcionará un número de seguimiento para que el cliente pueda monitorear el estado de su paquete. Para cualquier consulta o inconveniente, puede contactarnos a [correo o teléfono de atención al cliente].</p>

            </div>
        </section>
    );
}

export default deliverypolicy;
