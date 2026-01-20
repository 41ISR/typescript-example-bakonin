
export const Form = () => {
  return (
    <form className="form">
            <div className="form">
          <input type="text" placeholder="Expense title" />
          <input type="number" placeholder="Amount" />
          <select>
            <option value="">Select category</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Fun</option>
          </select>
          <button>Add Expense</button>
        </div>
        <div className="total">Total: $42.50</div>
        </form>
  )
}
