import { useState, type FormEvent } from 'react'
import type {
  CategoriaTransacao,
  TipoTransacao,
  Transacao,
} from '../types/transacao'

type Props = {
  onAdicionar: (nova: Transacao) => void
}

const CATEGORIAS: { valor: CategoriaTransacao; rotulo: string }[] = [
  { valor: 'salario', rotulo: 'Salário / Bolsa' },
  { valor: 'transporte', rotulo: 'Transporte' },
  { valor: 'lanche', rotulo: 'Lanche' },
  { valor: 'games', rotulo: 'Games' },
  { valor: 'moradia', rotulo: 'Moradia' },
  { valor: 'outros', rotulo: 'Outros' },
]

export function FormTransacao({ onAdicionar }: Props) {
  const [descricao, setDescricao] = useState('')
  const [valorTexto, setValorTexto] = useState('')
  const [categoria, setCategoria] = useState<CategoriaTransacao>('lanche')
  const [tipo, setTipo] = useState<TipoTransacao>('despesa')
  const [erros, setErros] = useState<{ descricao?: string; valor?: string }>({})

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const novosErros: { descricao?: string; valor?: string } = {}
    const descricaoLimpa = descricao.trim()
    const valorNumerico = Number(valorTexto.replace(',', '.'))

    if (descricaoLimpa.length < 3) {
      novosErros.descricao = 'A descrição deve ter pelo menos 3 letras.'
    }

    if (Number.isNaN(valorNumerico) || valorNumerico <= 0) {
      novosErros.valor = 'Informe um valor maior que R$ 0,00.'
    }

    if (novosErros.descricao || novosErros.valor) {
      setErros(novosErros)
      return
    }

    onAdicionar({
      id: crypto.randomUUID(),
      descricao: descricaoLimpa,
      valor: valorNumerico,
      tipo,
      categoria,
      paga: true,
    })

    setDescricao('')
    setValorTexto('')
    setErros({})
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
    >
      <h2 className="text-lg font-semibold text-emerald-400">Nova transação</h2>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Descrição</label>
        <input
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Ex.: Passe de ônibus, Bolsa..."
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
        />
        {erros.descricao && (
          <p className="mt-1 text-xs text-red-400">{erros.descricao}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Valor (R$)</label>
        <input
          type="number"
          step="0.01"
          value={valorTexto}
          onChange={(e) => setValorTexto(e.target.value)}
          placeholder="0,00"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
        />
        {erros.valor && (
          <p className="mt-1 text-xs text-red-400">{erros.valor}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Categoria</label>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value as CategoriaTransacao)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
        >
          {CATEGORIAS.map((cat) => (
            <option key={cat.valor} value={cat.valor}>
              {cat.rotulo}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-200">
          <input
            type="radio"
            name="tipo"
            checked={tipo === 'receita'}
            onChange={() => setTipo('receita')}
            className="accent-emerald-500"
          />
          Receita
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-200">
          <input
            type="radio"
            name="tipo"
            checked={tipo === 'despesa'}
            onChange={() => setTipo('despesa')}
            className="accent-rose-500"
          />
          Despesa
        </label>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-500"
      >
        Adicionar
      </button>
    </form>
  )
}