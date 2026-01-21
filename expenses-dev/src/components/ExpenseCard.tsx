import type { IExpense } from "../App"

// I для интерфейсов, T для типов
// IExpenseCardProps это расширение интерфейса IExpense
interface IExpenseCardProps extends IExpense {
// ? = необязательный
    necessary?: boolean
    handleDelete: (id: number) => void
}



export const ExpenseCard = ({id, title, category, amount, necessary, handleDelete}: IExpenseCardProps) => {


    return (
        // ? = then
        // : = else
        // пробел перед expense чтобы не было expenseexpense--necessary
        <div onClick={() => handleDelete(id)} className={`expense${necessary ? " expense--necessary" : ""}`}>
            <div>
                {title}
                <div className="category">{category}</div>
            </div>
            <div className="amount">{amount}</div>
        </div>
    )
}