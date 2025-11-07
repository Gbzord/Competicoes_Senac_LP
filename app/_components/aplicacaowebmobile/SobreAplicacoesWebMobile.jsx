import Image from 'next/image'
import React from 'react'
import image from '@/assets/ocupacao/aplicacaowebmobile/webp/1.jpg'
export default function SobreAplicacoesWebMobile() {
    return (
        <section className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
                <Image src={image} priority={true}  alt="Imagem do ambiente de prova de aplicações Web e Mobile" className='p-0 m-0' />
            </div>
            <div className='flex flex-col gap-5'>
                <h3 className='subtitulo max-[770px]:text-center'>Sobre</h3>
                <p className='text-left md:text-justify'>
                    A ocupação de Aplicações Web e Mobile nas Competições Senac representa a união entre tecnologia, design e inovação. Nela, os competidores desenvolvem soluções completas que funcionam em navegadores e dispositivos móveis, aplicando conceitos de acessibilidade, usabilidade e boas práticas de programação.
                    O foco é transformar ideias em aplicações funcionais e intuitivas, promovendo inclusão digital e demonstrando o potencial da nova geração de desenvolvedores que utilizam a tecnologia para impactar positivamente a sociedade.
                </p>
            </div>
        </section>
    )
}
