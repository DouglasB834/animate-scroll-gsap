import React from "react";
import { Logo } from "./Logo";
import { CONTENT } from "@/constants/content";

export const Footer = () => {
  return (
    <footer className="bg-foreground py-16 px-6 text-white">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Logo className="invert brightness-0" />
            <p className="max-w-xs text-center md:text-left text-white/60">
              {CONTENT.company.description}
            </p>
          </div>
          
          <div className="flex gap-8">
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-primary">Produto</h4>
              <a href="#" className="text-white/60 hover:text-white transition-colors">App</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Novidades</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Parceiros</a>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-primary">Empresa</h4>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Sobre</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Carreiras</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Contato</a>
            </div>
          </div>
        </div>
        
        <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          © {new Date().getFullYear()} {CONTENT.company.name}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};
