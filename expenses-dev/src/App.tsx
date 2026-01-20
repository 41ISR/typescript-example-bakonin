import { useState } from 'react'
import './App.css'
import { ExpenseCard } from './components/ExpenseCard'

// I для интерфейсов, T для типов
type TExpenseType = "food" | "transport" | "fun"

export interface IExpense {
  title: string, 
  amount: number,
  // в js нет int, только number
  category: TExpenseType
}

interface IData {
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
    category: 
  })

  const [expenses, setExpenses] = useState<IExpense[]>([
    {
    title: "Burgers",
    amount: 10.52,
    category: "food" 
  },
  {
    title: "fries",
    amount: 2.28,
    category: "fun"
  }

  ])
  return (
    <>
      <div className="app">
        <h1>Expense Tracker</h1>
        {/* Input Form */}
        {/* Expense List */}
        {/* поле food необязательное из за ? в expensecard.tsx */}
        {expenses.map((el) => <ExpenseCard necessary={el.category === "food"} {...el} />)}

      </div>

    </>
  )
}

