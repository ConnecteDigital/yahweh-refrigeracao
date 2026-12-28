import React from 'react';
import { CheckCircle, MessageCircle } from 'lucide-react';
import { fotos } from '../data/fotos';
import { waLink } from '../config/site';

const modelos = ['Frost free', 'Duplex', 'Inverse', 'Side by side', 'Inverter', 'Freezer'];

const servicos = [
  'Geladeira que não gela ou gela pouco',
  'Recarga de gás e conserto de vazamentos',
  'Troca de termostato e sensores',
  'Reparo de placa eletrônica',
  'Troca de borracha de vedação',
  'Manutenção preventiva',
];

const garantias = ['Peças originais', 'Garantia de 90 dias', 'Atendimento no mesmo dia'];

const Services = () => {
  const whatsappUrl = waLink('Olá! Gostaria de solicitar um orçamento para conserto de geladeira.');

  return (
    <section id="servicos" className="py-16 bg-white">
      <div className="site-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Conserto de Geladeiras
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Diagnosticamos e consertamos geladeiras de todas as marcas e modelos, na sua casa.
          </p>
        </div>

        <div className="grid items-center gap-10 overflow-hidden rounded-2xl bg-white shadow-lg lg:grid-cols-2 lg:gap-0">
          <img
            src={fotos.geladeiraSideBySide.src}
            alt={fotos.geladeiraSideBySide.alt}
            style={{ objectPosition: fotos.geladeiraSideBySide.posicao }}
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
            className="h-72 w-full object-cover sm:h-96 lg:h-full lg:min-h-[32rem]"
          />

          <div className="px-6 pb-8 lg:p-12">
            <h3 className="text-2xl font-bold text-gray-900">Modelos que atendemos</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {modelos.map((modelo) => (
                <li key={modelo} className="rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
                  {modelo}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-2xl font-bold text-gray-900">O que fazemos</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {servicos.map((servico) => (
                <li key={servico} className="flex items-start space-x-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <span className="text-gray-700">{servico}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-gray-600">
              {garantias.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center space-x-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 sm:w-auto"
            >
              <MessageCircle size={18} />
              <span>Solicitar Orçamento</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
