import type { FiltroCategoria, FiltroTipo } from '../types/transacao'

type Props = {
  filtroTipo: FiltroTipo
  filtroCategoria: FiltroCategoria
  onChangeTipo: (tipo: FiltroTipo) => void
  onChangeCategoria: (categoria: FiltroCategoria) => void
}

const TIPOS: { valor: FiltroTipo; rotulo: string }[] = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'receita', rotulo: 'Receitas' },
  { valor: 'despesa', rotulo: 'Despesas' },
]

const CATEGORIAS: FiltroCategoria[] = [
  'todas',
  'salario',
  'transporte',
  'lanche',
  'games',
  'moradia',
  'outros',
]

export function FiltrosTransacoes({
  filtroTipo,
  filtroCategoria,
  onChangeTipo,
  onChangeCategoria,
}: Props) {
  return (
    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-400">Tipo:</span>
        {TIPOS.map((t) => (
          <button
            key={t.valor}
            type="button"
            onClick={() => onChangeTipo(t.valor)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filtroTipo === t.valor
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {t.rotulo}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-400">Categoria:</span>
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onChangeCategoria(cat)}
            className={`rounded-full px-3 py-1 text-xs capitalize transition ${
              filtroCategoria === cat
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}