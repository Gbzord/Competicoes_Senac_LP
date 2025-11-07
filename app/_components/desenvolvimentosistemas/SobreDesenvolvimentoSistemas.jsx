import Image from 'next/image'
import React from 'react'
import image from '@/assets/ocupacao/desenvolvimentosistemas/webp/1.jpg'
export default function SobreDesenvolvimentoSistemas() {
    return (
        <section className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
                <Image src={image} priority={true} alt="Imagem sobre a aplicação" className='p-0 m-0'/>
            </div>
            <div className='flex flex-col gap-5'>
                <h3 className='subtitulo max-[770px]:text-center'>Sobre</h3>
                <p className='text-justify md:text-justify'>A ocupação de <strong>Desenvolvimento de Sistemas </strong>nas Competições Senac representa a excelência em arquitetura de software corporativo e soluções B2B. Nela, os competidores projetam e implementam sistemas escaláveis que integram processos de negócio, gerenciam dados críticos e automatizam operações complexas, aplicando padrões de projeto e engenharia de software. O foco é criar aplicações empresariais robustas que otimizem a eficiência organizacional, garantindo segurança da informação, integridade de dados e alta disponibilidade, demonstrando o potencial da nova geração de desenvolvedores em impulsionar a transformação digital das organizações através de soluções tecnológicas estratégicas.
                </p>
            </div>
        </section>
    )
}
