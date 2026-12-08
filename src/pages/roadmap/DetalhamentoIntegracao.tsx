import React, { useState } from 'react'
import { Info, ChevronDown, Target, Database, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  modulosData,
  propositoSecao,
  glossario,
  legendaConfiabilidade,
  naturezaStyles,
  tipoRequisitoStyles,
  type ModuloIntegracao,
} from './detalhamentoData'

/**
 * Seção de detalhamento técnico-integrativo por módulo, para a página Roadmap.
 * Material de alinhamento com o parceiro — requisitos de API propostos (a validar
 * com a I3Tech), nunca APIs existentes. Sem backend, sem conexão real.
 */

const getIconeModulo = (id: string) => {
  if (id === 'modulo-sales') return <Target className="w-3.5 h-3.5 text-blue-600" />
  if (id === 'modulo-finance') return <Database className="w-3.5 h-3.5 text-emerald-600" />
  return <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
}

const getFrenteBadge = (frente: ModuloIntegracao['frente']) => {
  switch (frente) {
    case 'P1 — Primeiro MVP':
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-600 text-white shadow-xs">
          P1 — Primeiro MVP
        </span>
      )
    case 'P2 — Segunda onda':
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
          P2 — Segunda onda
        </span>
      )
    case 'Quick Win — Escopo reduzido':
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-[#8B5CF6] border border-purple-300">
          Quick Win — Escopo reduzido
        </span>
      )
  }
}

const getCorFrente = (frente: ModuloIntegracao['frente']) => {
  if (frente === 'P1 — Primeiro MVP') return 'border-blue-600 ring-2 ring-blue-50'
  if (frente === 'P2 — Segunda onda') return 'border-emerald-300'
  return 'border-purple-300'
}

const DetalhamentoModulo = ({ modulo }: { modulo: ModuloIntegracao }) => {
  const [aberto, setAberto] = useState(modulo.id === 'modulo-sales')
  const painelId = `painel-detalhamento-${modulo.id}`

  return (
    <div
      className={cn(
        'bg-white rounded-2xl border-2 shadow-subtle overflow-hidden',
        getCorFrente(modulo.frente),
      )}
    >
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        aria-controls={painelId}
        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 hover:bg-gray-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {getFrenteBadge(modulo.frente)}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-gray-100 text-gray-700 border border-gray-200">
              {getIconeModulo(modulo.id)}
              {modulo.nome}
            </span>
          </div>
          <p className="text-xs text-gray-500">
            Fonte de dados: <strong className="text-gray-700">{modulo.sistemaOrigem}</strong>
          </p>
        </div>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-gray-500 shrink-0 mt-1 transition-transform',
            aberto && 'rotate-180',
          )}
        />
      </button>

      {aberto && (
        <div id={painelId} className="border-t border-gray-100 p-4 sm:p-5 space-y-5 bg-gray-50/40">
          {/* 1. Objetivo e escopo do MVP */}
          <div className="space-y-2">
            <span className="font-bold uppercase tracking-wider text-[11px] text-blue-900 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              Objetivo do módulo e escopo do MVP
            </span>
            <p className="text-xs text-gray-700 leading-relaxed">{modulo.objetivo}</p>
            <ul role="list" className="space-y-1">
              {modulo.escopoMvp.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-xs text-gray-700 leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Dados necessários do CRM/ERP */}
          <div className="space-y-2">
            <span className="font-bold uppercase tracking-wider text-[11px] text-blue-900 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" />
              Dados necessários do CRM / ERP — entidades e campos
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {modulo.entidades.map((ent) => (
                <div
                  key={ent.nome}
                  className="p-2.5 rounded-lg bg-white border border-gray-200 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-bold text-xs text-gray-900">{ent.nome}</span>
                    <span
                      className={cn(
                        'text-[10px] font-bold px-1.5 py-0.5 rounded border',
                        naturezaStyles[ent.natureza],
                      )}
                    >
                      {ent.natureza}
                    </span>
                  </div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    {ent.sistema}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {ent.campos.map((campo) => (
                      <span
                        key={campo}
                        className="text-[11px] font-medium text-gray-600 bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded"
                      >
                        {campo}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Requisitos de API propostos */}
          <div className="space-y-2">
            <span className="font-bold uppercase tracking-wider text-[11px] text-amber-900 flex items-center gap-1.5">
              Requisitos de API propostos
            </span>
            <ul role="list" className="space-y-2">
              {modulo.requisitos.map((req) => (
                <li
                  key={req.descricao}
                  className="p-2.5 rounded-lg bg-amber-50/60 border border-amber-200/80 space-y-1"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border',
                        tipoRequisitoStyles[req.tipo],
                      )}
                    >
                      {req.tipo}
                    </span>
                    {req.questoesVinculadas.length > 0 && (
                      <span className="text-[10px] font-semibold text-gray-500">
                        vinculado à(s) questão(ões) {req.questoesVinculadas.join(', ')}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed">{req.descricao}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Dependências e questões em aberto */}
          <div className="space-y-2">
            <span className="font-bold uppercase tracking-wider text-[11px] text-indigo-900 flex items-center gap-1.5">
              Dependências e questões em aberto — Pauta de Validação Técnica
            </span>
            <ul role="list" className="space-y-1.5">
              {modulo.dependencias.map((dep) => (
                <li
                  key={dep.questao}
                  className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed"
                >
                  <span
                    className={cn(
                      'shrink-0 mt-0.5 inline-flex items-center justify-center text-[10px] font-bold px-1.5 w-7 rounded text-center',
                      dep.bloqueador
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : 'bg-gray-100 text-gray-600 border border-gray-200',
                    )}
                  >
                    Q{dep.questao}
                  </span>
                  <p>
                    <strong className="text-gray-900">{dep.tema}:</strong> {dep.porQueImporta}
                    {dep.bloqueador && (
                      <span className="ml-1.5 text-[10px] font-bold uppercase text-rose-700">
                        (bloqueador do MVP)
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Métrica de sucesso e papel da IA */}
          <div className="space-y-2">
            <span className="font-bold uppercase tracking-wider text-[11px] text-emerald-900 flex items-center gap-1.5">
              Métrica de sucesso e papel da IA
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-lg bg-white border border-gray-200 space-y-1">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Métrica de sucesso
                </span>
                <p className="text-xs text-gray-700 leading-relaxed">{modulo.metricaSucesso}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-gray-200 space-y-1">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Papel da automação e da IA — regras detectam, IA contextualiza, humano decide
                </span>
                <p className="text-xs text-gray-700 leading-relaxed">{modulo.papelIA}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function DetalhamentoIntegracao() {
  return (
    <section
      aria-labelledby="titulo-detalhamento-integracao"
      className="space-y-5 pt-6 border-t border-gray-200"
    >
      {/* Header da Seção */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-900 border border-indigo-200">
            Alinhamento Técnico com o Parceiro
          </span>
          <span className="text-xs text-gray-500">3 módulos · requisitos de API propostos</span>
        </div>

        <h2
          id="titulo-detalhamento-integracao"
          className="text-xl sm:text-2xl font-bold text-[#0E1B3D] tracking-tight"
        >
          Detalhamento por Módulo — Requisitos de Integração com o CRM
        </h2>

        <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="leading-relaxed">
              <strong>Propósito desta seção:</strong> {propositoSecao}
            </p>
            <p className="text-[11px] text-indigo-900/80 leading-relaxed">{glossario}</p>
          </div>
        </div>

        {/* Legenda de confiabilidade */}
        <div className="flex flex-wrap gap-2 text-[11px] text-gray-600">
          <span className="font-bold uppercase tracking-wider text-gray-500 mr-1">Legenda:</span>
          {legendaConfiabilidade.map((item) => (
            <span
              key={item.rotulo}
              className="inline-flex items-center gap-1 bg-white border border-gray-200 px-2 py-0.5 rounded"
            >
              <span className={cn('w-2 h-2 rounded-full shrink-0', item.cor)} aria-hidden="true" />
              {item.rotulo}
            </span>
          ))}
        </div>

        {/* Sumário visual: o que a API precisa expor por módulo */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block">
            Sumário — o que a API do CRM/ERP precisa expor por módulo (checklist de análise)
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
            {modulosData.map((modulo) => (
              <div
                key={modulo.id}
                className={cn(
                  'p-3 rounded-lg space-y-2',
                  modulo.id === 'modulo-sales'
                    ? 'bg-blue-50/60 border border-blue-100'
                    : modulo.id === 'modulo-finance'
                      ? 'bg-emerald-50/60 border border-emerald-100'
                      : 'bg-purple-50/60 border border-purple-100',
                )}
              >
                <span className="block font-bold text-gray-900">{modulo.nome}</span>
                <ul role="list" className="space-y-1">
                  {modulo.checklistApi.map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-gray-700 leading-snug">
                      <span
                        className="w-3 h-3 rounded border border-gray-400 bg-white shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Checklist de leitura rápida para o parceiro: cada item é um requisito de API proposto, a
            validar com a I3Tech — nenhum item afirma que a consulta, o evento ou o campo já estejam
            disponíveis.
          </p>
        </div>
      </div>

      {/* Cartões por módulo */}
      <div className="grid grid-cols-1 gap-5">
        {modulosData.map((modulo) => (
          <DetalhamentoModulo key={modulo.id} modulo={modulo} />
        ))}
      </div>
    </section>
  )
}
