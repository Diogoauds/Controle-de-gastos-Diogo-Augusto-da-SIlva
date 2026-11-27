import { useState } from 'react'
import { FiltrosTransacoes } from './components/FiltrosTransacoes'
import { FormTransacao } from './components/FormTransacao'
import { ListaTransacoes } from './components/ListaTransacoes'
import { ResumoFinanceiro } from './components/ResumoFinanceiro'
import type {
  FiltroCategoria,
  FiltroTipo,
  Transacao,
} from './types/transacao'

const DADOS_INICIAIS: Transacao[] = [
  {
    id: '1',
    descricao: 'Bolsa de estágio',
    valor: 1200,
    tipo: 'receita',
    categoria: 'salario',
    paga: true,
  },
  {
    id: '2',
    descricao: 'Passe de ônibus',
    valor: 220,
    tipo: 'despesa',
    categoria: 'transporte',
    paga: true,
  },
  {
    id: '3',
    descricao: 'Lanche cantina',
    valor: 25.5,
    tipo: 'despesa',
    categoria: 'lanche',
    paga: true,
  },
]

export function App() {
  const [transacoes, setTransacoes] = useState<Transacao[]>(DADOS_INICIAIS)
  const [filtroTipo, setFiltroTipo] = useState<FiltroTipo>('todas')
  const [filtroCategoria, setFiltroCategoria] = useState<FiltroCategoria>('todas')

  function adicionarTransacao(nova: Transacao) {
    setTransacoes((anteriores) => [nova, ...anteriores])
  }

  function alternarPaga(id: string) {
    setTransacoes((anteriores) =>
      anteriores.map((t) => (t.id === id ? { ...t, paga: !t.paga } : t)),
    )
  }

  function editarTransacao(id: string, novaDescricao: string, novoValor: number) {
    setTransacoes((anteriores) =>
      anteriores.map((t) =>
        t.id === id ? { ...t, descricao: novaDescricao, valor: novoValor } : t,
      ),
    )
  }

  function removerTransacao(id: string) {
    setTransacoes((anteriores) => anteriores.filter((t) => t.id !== id))
  }

  const receitas = transacoes
    .filter((t) => t.tipo === 'receita')
    .reduce((soma, t) => soma + t.valor, 0)

  const despesas = transacoes
    .filter((t) => t.tipo === 'despesa')
    .reduce((soma, t) => soma + t.valor, 0)

  const saldo = receitas - despesas

  const transacoesFiltradas = transacoes.filter((t) => {
    const passaTipo = filtroTipo === 'todas' || t.tipo === filtroTipo
    const passaCategoria =
      filtroCategoria === 'todas' || t.categoria === filtroCategoria
    return passaTipo && passaCategoria
  })

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <header>
          <h1 className="text-2xl font-bold text-slate-100">
            Controle de Gastos Pessoais
          </h1>
          <p className="text-sm text-slate-400">
            Diogo Augusto Da Silva · ADS — IFTM Uberaba
          </p>
        </header>

        <ResumoFinanceiro
          receitas={receitas}
          despesas={despesas}
          saldo={saldo}
        />

        <main className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <FormTransacao onAdicionar={adicionarTransacao} />
          </div>

          <div className="space-y-4 lg:col-span-8">
            <FiltrosTransacoes
              filtroTipo={filtroTipo}
              filtroCategoria={filtroCategoria}
              onChangeTipo={setFiltroTipo}
              onChangeCategoria={setFiltroCategoria}
            />

            <ListaTransacoes
              transacoes={transacoesFiltradas}
              onAlternarPaga={alternarPaga}
              onEditar={editarTransacao}
              onRemover={removerTransacao}
            />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App