"use client";
import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import Chat from "./Chat";
import { FiMessageCircle } from "react-icons/fi";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        {!open && (
          <SheetTrigger asChild>
            <Button
              className="fixed bottom-5 right-6 z-[100] w-[72px] h-[72px] rounded-full p-0 shadow-xl bg-white"
              variant="outline"
              aria-label="Abrir chat"
              title="Abrir chat"
            >
              <FiMessageCircle size={34} className="text-cyan-600" />
            </Button>
          </SheetTrigger>
        )}
        <SheetContent
          side="bottom"
          className="!p-0 z-[100] h-[100vh] w-full md:max-w-none md:rounded-t-lg overflow-hidden"
        >
          <SheetHeader>
            <VisuallyHidden>
              <SheetTitle>Assistente Sam IA</SheetTitle>
            </VisuallyHidden>
          </SheetHeader>

          <div className="w-full h-full">
            <Chat />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
