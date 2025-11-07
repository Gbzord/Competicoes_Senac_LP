import Image from 'next/image'
import React from 'react'
import image from '@/assets/ocupacao/estetica/jpeg/1.jpeg'
export default function SobreEstetica() {
    return (
        <section className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
                <Image src={image} priority={true} alt="Imagem do ambiente de prova de estética" className='p-0 m-0 rounded-[10px]' />
            </div>
            <div className='flex flex-col gap-5'>
                <h3 className='subtitulo max-[770px]:text-center'>Sobre</h3>
                <p className='text-left md:text-justify'>
                    Profissionais dessa área proporcionam cuidados completos da cabeça aos pés, elevando a qualidade de vida de cada cliente ao realçar sua beleza e promover bem-estar físico e emocional. A ocupação engloba os cursos Técnico em Estética, Técnico em Massoterapia, Maquiador, Depilador e Manicure. 
                </p>
            </div>
        </section>
    )
}
