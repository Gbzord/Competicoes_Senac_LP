import Image from 'next/image'
import React from 'react'
import image from '@/assets/ocupacao/florista/jpeg/1.jpeg'
export default function SobreFlorista() {
    return (
        <section className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
                <Image src={image} priority={true} alt="Imagem do ambiente de prova de florista" className='p-0 m-0 rounded-[10px]' />
            </div>
            <div className='flex flex-col gap-5'>
                <h3 className='subtitulo max-[770px]:text-center'>Sobre</h3>
                <p className='text-left md:text-justify'>
                    Ocupação que exige sensibilidade e atenção aos detalhes para criar buquês, arranjos e decoração com flores. Os competidores terão suas habilidades técnicas e criatividade colocadas à prova. Engloba os cursos de Florista, Técnico em Design de Interiores e Tecnólogo em Design de Interiores.
                </p>
            </div>
        </section>
    )
}
