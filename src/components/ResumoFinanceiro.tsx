type Props = {
  receitas: number
  despesas: number
  saldo: number
}

const formatadorBRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function ResumoFinanceiro({ receitas, despesas, saldo }: Props) {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs uppercase tracking-wider text-slate-400">Receitas</p>
        <p className="mt-1 text-xl font-bold text-emerald-400">
          {formatadorBRL.format(receitas)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs uppercase tracking-wider text-slate-400">Despesas</p>
        <p className="mt-1 text-xl font-bold text-rose-400">
          {formatadorBRL.format(despesas)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs uppercase tracking-wider text-slate-400">Saldo</p>
        <p
          className={`mt-1 text-xl font-bold ${
            saldo < 0 ? 'text-red-500' : 'text-slate-100'
          }`}
        >
          {formatadorBRL.format(saldo)}
        </p>
      </div>
    </section>
  )
}