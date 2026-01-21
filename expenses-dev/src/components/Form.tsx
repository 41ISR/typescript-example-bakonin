import type { ChangeEvent, FormEvent } from "react"
import type { IData } from "../App"

interface IFormProps {
  data: IData,
  handleFormChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void
}


export const Form = ({data, handleFormChange, handleSubmit}: IFormProps) => {
  return (
    <form onSubmit={handleSubmit} className="form">
            <div className="form">
          {/* вызывается в app.tsx const handleFormChange */}
          <input onChange={handleFormChange} value={data.title} name="title" type="text" placeholder="Expense title" />
          <input onChange={handleFormChange} value={data.amount} name="amount" type="number" placeholder="Amount" />
          <select onChange={handleFormChange} value={data.category} name="category">
            <option value="">Select category</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="fun">Fun</option>
          </select>
          <button>Add Expense</button>
        </div>
        </form>
  )
}
