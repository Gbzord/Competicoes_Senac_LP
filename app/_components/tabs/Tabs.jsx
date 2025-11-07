'use client';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TabsContents,
} from '../../../components/ui/shadcn-io/tabs';

import Image from 'next/image';

import logoAplicacaoWebMobile from '@/assets/ocupacao/aplicacaowebmobile/logo/webp/logo-ocupacao.webp'
import ModuloAplicacoesWebMobile from '../aplicacaowebmobile/ModuloAplicacoesWebMobile';
import SobreAplicacoesWebMobile from '../aplicacaowebmobile/SobreAplicacoesWebMobile';

import logoDesenvolvimentoSistemas from '@/assets/ocupacao/desenvolvimentosistemas/logo/webp/logo-ocupacao.webp'
import ModuloDesenvolvimentoSistemas from '../desenvolvimentosistemas/ModuloDesenvolvimentoSistemas';
import SobreDesenvolvimentoSistemas from '../desenvolvimentosistemas/SobreDesenvolvimentoSistemas';
import ImagensOcupacaoAplicacoesWebMobile from '../aplicacaowebmobile/ImagensOcupacaoAplicacoesWebMobile';
import ImagensOcupacaoDesenvolvimentoDeSistemas from '../desenvolvimentosistemas/ImagensOcupacaoDesenvolvimentoDeSistemas';

import logoFlorista from '@/assets/ocupacao/florista/logo/png/logo.png'
import SobreFlorista from '../florista/SobreFlorista';
import ModuloFlorista from '../florista/ModuloFlorista';
import ImagensOcupacaoFlorista from '../florista/ImagensOcupacaoFlorista';

import logoServicosRestaurante from '@/assets/ocupacao/servicorestaurante/logo/png/logo.png'
import SobreServicoRestaurante from '../servicorestaurante/SobreServicoRestaurante';
import ModuloServicoRestaurante from '../servicorestaurante/ModuloServicoRestaurante';
import ImagensOcupacaoServicoRestaurante from '../servicorestaurante/ImagensOcupacaoServicoRestaurante';

import logoSaudeApoioSocial from '@/assets/ocupacao/saudeapoiosocial/logo/png/logo.png'
import SobreSaudeApoioSocial from '../saudeapoiosocial/SobreSaudeApoioSocial';
import ModuloSaudeApoioSocial from '../saudeapoiosocial/ModuloSaudeApoioSocial';
import ImagensOcupacaoSaudeApoioSocial from '../saudeapoiosocial/ImagensOcupacaoSaudeApoioSocial';

import logoEstetica from '@/assets/ocupacao/estetica/logo/png/logo.png'
import SobreEstetica from '../estetica/SobreEstetica';
import ModuloEstetica from '../estetica/ModuloEstetica';
import ImagensOcupacaoEstetica from '../estetica/ImagensOcupacaoEstetica';

export default function TabsDemo() {
  return (
    <Tabs defaultValue="aplicacaoWebMobile" className="rounded-lg ">

      <TabsList className="grid w-auto grid-cols-2 h-auto bg-transparent gap-5 max-sm:grid-cols-1 mb-5 max-sm:mb-28">

        <TabsTrigger value="aplicacaoWebMobile" className="min-w-[219px] h-[43px]   bg-secondary text-third data-[state=active]:bg-white data-[state=active]:text-third shadow-2xl font-bold transition-colors">Aplicações Web e Mobile</TabsTrigger>
        <TabsTrigger value="desenvolvimentoSistemas" className="min-w-[219px] h-[43px]  bg-secondary text-fifth data-[state=active]:bg-white data-[state=active]:text-fifth shadow-2xl font-bold transition-colors">Desenvolvimento de Sistemas</TabsTrigger>
        <TabsTrigger value="florista" className="min-w-[219px] h-[43px]  bg-secondary text-yellow-500 data-[state=active]:bg-white data-[state=active]:text-fifth shadow-2xl font-bold transition-colors">Florista</TabsTrigger>
        <TabsTrigger value="servicorestaurante" className="min-w-[219px] h-[43px]  bg-secondary text-fifth data-[state=active]:bg-white data-[state=active]:text-fifth shadow-2xl font-bold transition-colors">Serviço de Restaurante</TabsTrigger>
        <TabsTrigger value="saudeapoiosocial" className="min-w-[219px] h-[43px]  bg-secondary text-fifth data-[state=active]:bg-white data-[state=active]:text-fifth shadow-2xl font-bold transition-colors">Cuidados de Saúde e Apoio Social</TabsTrigger>
        <TabsTrigger value="estetica" className="min-w-[219px] h-[43px]  bg-secondary text-fifth data-[state=active]:bg-white data-[state=active]:text-fifth shadow-2xl font-bold transition-colors">Estética e bem-estar</TabsTrigger>

      </TabsList>

      <TabsContents className="mx-1 mb-1 -mt-2 rounded-sm bg-background">

        <TabsContent value="aplicacaoWebMobile" className="space-y-6 md:space-y-10 p-6">

          <h3 className='subtitulo text-center'>Aplicações Web e Mobile</h3>

          <SobreAplicacoesWebMobile />

          <ModuloAplicacoesWebMobile />

          <ImagensOcupacaoAplicacoesWebMobile />

          <div className='flex justify-center items-center'>
            <Image src={logoAplicacaoWebMobile} alt='Logo da ocupação aplicação web e mobile' width={100} height={100} />
          </div>

        </TabsContent>

        <TabsContent value="desenvolvimentoSistemas" className="space-y-6 md:space-y-10 p-6">
          <h3 className='subtitulo text-center'>Desenvolvimento de Sistemas</h3>

          <SobreDesenvolvimentoSistemas />

          <ModuloDesenvolvimentoSistemas />

          <ImagensOcupacaoDesenvolvimentoDeSistemas />

          <div className='flex justify-center items-center'>
            <Image src={logoDesenvolvimentoSistemas} alt='Logo da ocupação desenvolvimento de sistemas' width={100} height={100} />
          </div>

        </TabsContent>


        <TabsContent value="florista" className="space-y-6 md:space-y-10 p-6">
          <h3 className='subtitulo text-center'>Florista</h3>

          <SobreFlorista />
          <ModuloFlorista />
          <ImagensOcupacaoFlorista />

          <div className='flex justify-center items-center'>
            <Image src={logoFlorista} alt='Logo da ocupação florista' width={100} height={100} />
          </div>
        </TabsContent>

        <TabsContent value="servicorestaurante" className="space-y-6 md:space-y-10 p-6">
          <h3 className='subtitulo text-center'>Serviço de Restaurante</h3>

          <SobreServicoRestaurante />
          <ModuloServicoRestaurante />
          <ImagensOcupacaoServicoRestaurante />

          <div className='flex justify-center items-center'>
            <Image src={logoServicosRestaurante} alt='Logo da ocupação serviço de restaurante' width={100} height={100} />
          </div>
        </TabsContent>

        <TabsContent value="saudeapoiosocial" className="space-y-6 md:space-y-10 p-6">
          <h3 className='subtitulo text-center'>Cuidados de Saúde e Apoio Social</h3>

          <SobreSaudeApoioSocial />
          <ModuloSaudeApoioSocial />
          <ImagensOcupacaoSaudeApoioSocial />

          <div className='flex justify-center items-center'>
            <Image src={logoSaudeApoioSocial} alt='Logo da ocupação saúde e apoio social' width={100} height={100} />
          </div>
        </TabsContent>

        <TabsContent value="estetica" className="space-y-6 md:space-y-10 p-6">
          <h3 className='subtitulo text-center'>Estética e bem-estar</h3>

          <SobreEstetica />
          <ModuloEstetica />
          <ImagensOcupacaoEstetica />

          <div className='flex justify-center items-center'>
            <Image src={logoEstetica} alt='Logo da ocupação estética' width={100} height={100} />
          </div>
        </TabsContent>


      </TabsContents>

    </Tabs>

    
  );
}