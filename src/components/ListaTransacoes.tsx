import { useState } from 'react'
import type { Transacao } from '../types/transacao'

type Props = {
  transacoes: Transacao[]
  onAlternarPaga: (id: string) => void
  onEditar: (id: string, novaDescricao: string, novoValor: number) => void
  onRemover: (id: string) => void
}

const formatadorBRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function ListaTransacoes({
  transacoes,
  onAlternarPaga,
  onEditar,
  onRemover,
}: Props) {
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const [descEdit, setDescEdit] = useState('')
  const [valorEdit, setValorEdit] = useState('')

  function iniciarEdicao(t: Transacao) {
    setEditandoId(t.id)
    setDescEdit(t.descricao)
    setValorEdit(String(t.valor))
  }

  function salvarEdicao(id: string) {
    const valorNum = Number(valorEdit.replace(',', '.'))
    if (descEdit.trim().length < 3 || Number.isNaN(valorNum) || valorNum <= 0) {
      return
    }
    onEditar(id, descEdit.trim(), valorNum)
    setEditandoId(null)
  }

  if (transacoes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-400">
        Nenhuma transação encontrada para os filtros selecionados.
      </div>
    )
  }

  return (
    <ul className="space-y-2.5">
      {transacoes.map((t) => (
        <li
          key={t.id}
          className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4 sm:flex-row sm:items-center"
        >
          {editandoId === t.id ? (
            <div className="flex flex-1 flex-col gap-2 sm:flex-row">
              <input
                value={descEdit}
                onChange={(e) => setDescEdit(e.target.value)}
                className="flex-1 rounded border border-slate-700 bg-slate-950 px-2.5 py-1 text-sm text-slate-100"
              />
              <input
                type="number"
                step="0.01"
                value={valorEdit}
                onChange={(e) => setValorEdit(e.target.value)}
                className="w-28 rounded border border-slate-700 bg-slate-950 px-2.5 py-1 text-sm text-slate-100"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => salvarEdicao(t.id)}
                  className="rounded bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-500"
                >
                  Salvar
                </button>
                <button
                  type="button"
                  onClick={() => setEditandoId(null)}
                  className="rounded bg-slate-800 px-3 py-1 text-xs text-slate-300 hover:bg-slate-700"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={t.paga}
                  onChange={() => onAlternarPaga(t.id)}
                  title="Marcar como paga/recebida"
                  className="mt-1 h-4 w-4 accent-emerald-500"
                />
                <div>
                  <p
                    className={`font-medium ${
                      t.paga ? 'text-slate-100' : 'text-slate-400 line-through'
                    }`}
                  >
                    {t.descricao}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-xs capitalize text-slate-300">
                      {t.categoria}
                    </span>
                    <span className="text-xs text-slate-500">
                      {t.paga
                        ? t.tipo === 'receita'
                          ? 'Recebida'
                          : 'Paga'
                        : 'Pendente'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span
                  className={`font-semibold ${
                    t.tipo === 'receita' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {t.tipo === 'receita' ? '+ ' : '− '}
                  {formatadorBRL.format(t.valor)}
                </span>

                <button
                  type="button"
                  onClick={() => iniciarEdicao(t)}
                  className="rounded bg-slate-800 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-700"
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => onRemover(t.id)}
                  aria-label={`Remover ${t.descricao}`}
                  className="rounded bg-rose-950/60 px-2.5 py-1 text-xs text-rose-400 hover:bg-rose-900/60"
                >
                  ✕
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}