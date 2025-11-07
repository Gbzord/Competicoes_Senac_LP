import Image from 'next/image'
import React from 'react'
import image from '@/assets/ocupacao/servicorestaurante/jpeg/1.jpeg'
export default function SobreServicoRestaurante() {
    return (
        <section className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
                <Image src={image} priority={true} alt="Imagem do ambiente de prova de florista" className='p-0 m-0 rounded-[10px]' />
            </div>
            <div className='flex flex-col gap-5'>
                <h3 className='subtitulo max-[770px]:text-center'>Sobre</h3>
                <p className='text-left md:text-justify'>
                    A arte de oferecer serviços de alimentação e bebidas em hotéis e restaurantes, com atenção aos detalhes e foco em superar as necessidades e expectativas de cada cliente. A ocupação engloba os cursos de Garçom, Bartender, Barista e Sommelier de Vinhos, que desenvolvem competências voltadas para o atendimento, a preparação e o serviço de bebidas e alimentos, preparando cada profissional para atuar em diferentes contextos da hospitalidade e gastronomia.
                </p>
            </div>
        </section>
    )
}
