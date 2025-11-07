import Image from 'next/image'
import React from 'react'
import image from '@/assets/ocupacao/saudeapoiosocial/jpeg/1.jpeg'
export default function SobreSaudeApoioSocial() {
    return (
        <section className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
                <Image src={image} priority={true} alt="Imagem do ambiente de prova de saúde e apoio social" className='p-0 m-0 rounded-[10px]' />
            </div>
            <div className='flex flex-col gap-5'>
                <h3 className='subtitulo max-[770px]:text-center'>Sobre</h3>
                <p className='text-left md:text-justify'>
                    Para os jovens profissionais que trabalham em estreita colaboração na promoção de cuidados, recuperação e reabilitação, sob a supervisão do(a) enfermeiro(a), trazendo bem-estar físico e psicossocial aos clientes em todo os ciclos de vida. Engloba os cursos Técnico em Enfermagem e Cuidador de Idoso.
                </p>
            </div>
        </section>
    )
}
