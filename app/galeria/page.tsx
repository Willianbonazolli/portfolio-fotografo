"use client";

import Link from "next/link";
import Image from "next/image";
import { works, backgrounds } from "../data/works";

export default function GaleriaPage() {

  const allImages = [
    ...works.map(work => ({ 
      ...work, 
      type: 'work',
      displayAlt: work.alt 
    })),
    ...backgrounds.map((bg, index) => ({
      id: works.length + index + 1,
      src: bg.src,
      alt: `Background ${index + 1}`,
      displayAlt: `Imagem de Background ${index + 1}`,
      artist: bg.artist,
      source: bg.source,
      artistLink: bg.artistLink,
      sourceLink: bg.sourceLink,
      type: 'background'
    }))
  ];

  return (
    <main className="min-h-screen bg-black">
      <div className="sticky top-0 bg-black/95 backdrop-blur-sm z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/" 
              className="group inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm tracking-wider"
            >
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Voltar ao início
            </Link>
            
            <div className="text-center">
              <h1 className="text-xl font-light text-white tracking-wider">GALERIA COMPLETA</h1>
              <p className="text-xs text-white/50 mt-1">
                {allImages.length} imagens ({works.length} trabalhos + {backgrounds.length} backgrounds)
              </p>
            </div>
            
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allImages.map((image) => (
            <div key={image.id} className="group">
              <div className="relative aspect-square overflow-hidden rounded-lg mb-4 bg-gray-900">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  quality={90}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                
                <div className="absolute top-3 left-3 bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                  <span>#{image.id}</span>
                  <span className={`w-2 h-2 rounded-full ${image.type === 'background' ? 'bg-red-500' : 'bg-blue-500'}`}></span>
                </div>
                
                <div className="absolute top-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {image.type === 'background' ? 'Background' : 'Trabalho'}
                </div>
              </div>
              
              <div className="p-2">
                <h3 className="text-white text-lg font-light tracking-wide mb-3">
                  {image.displayAlt}
                </h3>
                
                <div className="text-white/60 text-sm leading-relaxed">
                  {image.artist && image.artistLink && image.sourceLink ? (
                    <>
                      Foto de{" "}
                      <a 
                        href={image.artistLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-400 hover:text-red-300 underline"
                      >
                        {image.artist}
                      </a>
                      {" "}na{" "}
                      <a 
                        href={image.sourceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-400 hover:text-red-300 underline"
                      >
                        {image.source}
                      </a>
                    </>
                  ) : image.artist ? (
                    <p>Foto por {image.artist}</p>
                  ) : (
                    <p className="text-white/40">Créditos não disponíveis</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-white/60 text-sm">Trabalhos ({works.length})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-white/60 text-sm">Backgrounds ({backgrounds.length})</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-white/50 text-sm mb-4">
              Total de {allImages.length} imagens na galeria
            </p>
            
            <div className="mt-4">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-sm tracking-wider rounded-full transition-all hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Voltar à página principal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}