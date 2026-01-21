import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'
import { ExpenseCard } from './components/ExpenseCard'
import { Form } from './components/Form'

// I для интерфейсов, T для типов
type TExpenseType = "food" | "transport" | "fun" | ""

export interface IExpense {
  id: number,
  title: string,
  amount: number,
  // в js нет int, только number
  category: TExpenseType
}

export interface IData {
  title: string,
  amount: string,
  category: TExpenseType
}

export const App = () => {

  //state - переменная, хук для её изменения
  // let data = {}
  // const setData = (el) => {
  //   data = el
  // }
  // тоже самое но страница должна обновиться
  const [data, setData] = useState<IData>({
    title: "",
    amount: "",
    category: ""
  })

  const [expenses, setExpenses] = useState<IExpense[]>([])
  // HTMLInputElement | HTMLSelectElement это элементы в form.tsx
  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    // вызывается хэндлер, потом функция setdata - hook for changing state, происходит ререндер страницы
    // data - state(вся инфа)
    // prev or old - старые значения
    // value - новое значение всех ключей
    setData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  //  handleSubmit это просто название функции
  // + превращает строку в число
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const expense: IExpense = {
      id: Date.now(),
      title: data.title,
      amount: +data.amount,
      category: data.category
    }
    setExpenses(prev => [...prev, expense])
  }

  const handleDelete = (id: number) => {
    setExpenses(prev => prev.filter(el => el.id !== id))
  }

  return (
    <>
      <div className="app">
        <h1>Expense Tracker</h1>
        {/* Input Form */}
        <Form handleSubmit={handleSubmit} handleFormChange={handleFormChange} data={data} />
        <div className='total'>Total: ${expenses.reduce((acc, el) => acc + el.amount, 0)}</div>
        {/* Expense List */}
        {/* поле food необязательное из за ? в expensecard.tsx */}
        {expenses.map((el) => 
        <ExpenseCard handleDelete={handleDelete} key={el.id} necessary={el.category === "food"} {...el} />)}

      </div>

    </>
  )
}


