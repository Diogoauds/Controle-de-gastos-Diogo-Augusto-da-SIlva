export type TipoTransacao = 'receita' | 'despesa'

export type CategoriaTransacao =
  | 'salario'
  | 'transporte'
  | 'lanche'
  | 'games'
  | 'moradia'
  | 'outros'

export type FiltroTipo = 'todas' | TipoTransacao

export type FiltroCategoria = 'todas' | CategoriaTransacao

export type Transacao = {
  id: string
  descricao: string
  valor: number
  tipo: TipoTransacao
  categoria: CategoriaTransacao
  paga: boolean
}