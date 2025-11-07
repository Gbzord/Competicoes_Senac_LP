import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Body() {
    return (
        <div>
            <div className='flex items-center justify-center h-screen'>
                <div class="bg-gray-300 text-dark p-8 rounded">
                    Conteúdo centralizado
                </div>
                <button></button>
            </div>

            <div className='flex items-center justify-center h-screen'>
                <div class="bg-gray-300 text-dark p-8 rounded">
                    Conteúdo centralizado
                    <button></button>
                </div>
            </div>

            <div className='flex items-center justify-center h-screen'>
                <div class="bg-gray-300 text-dark p-8 rounded">
                    Conteúdo centralizado
                </div>
            </div>

        </div>
    );

}












