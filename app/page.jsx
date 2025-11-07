import Tabs from '@/app/_components/tabs/Tabs.jsx'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import logo from '@/assets/logo/webp/logo-branca.webp'

export default function page() {
    return (
        <section className='w-full min-h-screen flex-col imagemfundo '>
            <header className='flex justify-center items-center py-10'>
                <Image src={logo} alt='Logo competição senac' width={250} height={150}/>
            </header>
           <div className='flex justify-center items-center p-5 max-sm:p-0 max-sm:m-0 flex-col gap-10  '>
            <Card className="min-w-[250px] w-[90%]  lg:w-[70%] my-5 ">
                <CardHeader>
                    <div className='text-center w-full flex flex-col gap-10 titulo '>
                        <h2>Selecione uma ocupação</h2>
                    </div>
                </CardHeader>
                <CardContent>  
                        <Tabs/>
                </CardContent>
            </Card>
            <Card className="w-[90%] lg:w-[70%]">
                <CardHeader>
                    <div className='text-center w-full flex flex-col gap-10 titulo '>
                        <h2>Seja o próximo competidor</h2>
                    </div>
                </CardHeader>
                <CardContent className="flex justify-center items-center gap-6">
                    <ArrowRight/>
                    <Link href="/">
                       <Button variant="outline" className="text-secondary bg-white shadow-2xl font-bold">CLIQUE AQUI</Button>
                    </Link>
                    <ArrowLeft/>
                </CardContent>
            </Card>
           </div>
        </section>
    )
}
