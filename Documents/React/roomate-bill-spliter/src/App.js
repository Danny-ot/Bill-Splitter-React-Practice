import { useState } from 'react';

function Button({ children, classN, onClick }) {
  return (
    <button className={`btn ${classN}`} onClick={onClick}>
      {children}
    </button>
  );
}

// const initialBills = [
//   {
//     id: 1,
//     name: 'Electricity',
//     price: 60,
//   },
//   {
//     id: 2,
//     name: 'Water',
//     price: 100,
//   },
// ];

// const initialFriends = [
//   // {
//   //   id: 1,
//   //   name: 'Daniel(You)',
//   //   bill: 0,
//   // },
// ];

function App() {
  const [friends, setFriends] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const totalBill = expenses.reduce(
    (total, expense) => total + expense.price,
    0,
  );
  const breakDownSplit = totalBill / friends.length;

  function handleAddExpenses(expense) {
    setExpenses((prevExpenses) => [...prevExpenses, expense]);
  }

  function handleAddFriend(friend) {
    setFriends((preFriends) => [...preFriends, friend]);
  }

  function handleDeleteExpense(id) {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id),
    );
  }
  function handleDeleteFriend(id) {
    setFriends((prevFriends) =>
      prevFriends.filter((friend) => friend.id !== id),
    );
  }
  return (
    <div className="container">
      <div className="main-card">
        <Header />
        <AddRoomateForm onAddFriend={handleAddFriend} />
        {friends.length > 0 ? (
          <>
            <AddExpense onAddExpense={handleAddExpenses} />
            <DisplayExpense
              expenses={expenses}
              onExpenseDelete={handleDeleteExpense}
            />
            <DisplayFriends
              friends={friends}
              breakDownSplit={breakDownSplit}
              onFriendDelete={handleDeleteFriend}
            />
            <Footer totalBills={totalBill} />
          </>
        ) : (
          ''
        )}
      </div>
    </div>
  );
}

function Header() {
  return (
    <header>
      <h1 className="page-title">Utility Splitter </h1>
      <p className="page-subtitle">
        Easily calculate who owes what this month.
      </p>
    </header>
  );
}

function AddRoomateForm({ onAddFriend }) {
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [nameInput, setNameInput] = useState('');

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!nameInput) return;
    const newFriend = {
      id: crypto.randomUUID(),
      name: nameInput,
    };
    onAddFriend(newFriend);
    setNameInput('');
    setShowAddFriend(false);
  }
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '2px solid var(--color-secondary)',
          paddingBottom: 'var(--space-sm)',
          marginBottom: 'var(--space-md)',
        }}
      >
        <h2
          className="section-title"
          style={{
            borderBottom: 'none',
            marginBottom: 0,
            paddingBottom: 0,
          }}
        >
          Roommates
        </h2>

        <Button
          className="btn-secondary"
          onClick={() => setShowAddFriend((prev) => !prev)}
        >
          + Add Roommate
        </Button>
      </div>

      {showAddFriend && (
        <form
          className="form-group"
          style={{
            backgroundColor: 'var(--color-background)',
            padding: 'var(--space-md)',
            borderRadius: 'var(--radius-md)',
            border: '1px dashed var(--color-border)',
            marginBottom: 'var(--space-lg)',
          }}
          onSubmit={handleFormSubmit}
        >
          <label className="form-label" htmlFor="new-roommate-name">
            New Roommate Name
          </label>
          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
            <input
              type="text"
              id="new-roommate-name"
              className="form-input"
              placeholder="e.g., Taylor"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <Button classN="btn-secondary">Add</Button>
          </div>
        </form>
      )}
    </div>
  );
}

function AddExpense({ onAddExpense }) {
  const [billName, setBillName] = useState('');
  const [billAmount, setBillAmount] = useState('');

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!billName || !billAmount) return;
    const expense = {
      id: crypto.randomUUID(),
      name: billName,
      price: billAmount,
    };

    onAddExpense(expense);
    setBillName('');
    setBillAmount('');
  }
  return (
    <form onSubmit={handleFormSubmit}>
      <h2 className="section-title">Add Expense</h2>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="expense-name">
            Bill Name
          </label>
          <input
            type="text"
            id="expense-name"
            className="form-input"
            placeholder="e.g., Electric, Internet"
            value={billName}
            onChange={(e) => setBillName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="expense-amount">
            Amount ($)
          </label>

          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
            <input
              type="number"
              id="expense-amount"
              className="form-input"
              placeholder="0.00"
              step="0.01"
              value={billAmount}
              onChange={(e) => setBillAmount(Number(e.target.value))}
            />

            <button className="btn btn-primary">Calculate Split</button>
          </div>
        </div>
      </div>
    </form>
  );
}

function DisplayExpense({ expenses, onExpenseDelete }) {
  return (
    <div>
      <h2 className="section-title">Added Bills</h2>
      <ul className="expense-list">
        {expenses.map((expense) => (
          <Expense
            expense={expense}
            key={expense.id}
            onExpenseDelete={onExpenseDelete}
          />
        ))}
      </ul>
    </div>
  );
}

function Expense({ expense, onExpenseDelete }) {
  return (
    <li className="expense-item">
      <div className="expense-info">
        <p className="expense-name">{expense.name}</p>
      </div>
      <div className="expense-actions">
        <span className="expense-amount-display">
          ${expense.price.toFixed(2)}
        </span>
        <Button
          classN="btn-danger btn-icon btn-icon-sm"
          onClick={() => onExpenseDelete(expense.id)}
        >
          ×
        </Button>
      </div>
    </li>
  );
}
function DisplayFriends({ friends, breakDownSplit, onFriendDelete }) {
  return (
    <div>
      <h2 className="section-title">Split Breakdown</h2>

      <div className="roommates-grid">
        {friends.map((friend) => (
          <Friend
            friend={friend}
            key={friend.id}
            breakDownSplit={breakDownSplit}
            onFriendDelete={onFriendDelete}
          />
        ))}
      </div>
    </div>
  );
}

function Friend({ friend, breakDownSplit, onFriendDelete }) {
  return (
    <div className="roommate-card">
      <div className="roommate-header">
        <h3 className="roommate-name">{friend.name}</h3>
        <button
          className="btn btn-danger btn-icon"
          title="Remove Roommate"
          onClick={() => onFriendDelete(friend.id)}
        >
          ×
        </button>
      </div>
      <span className="roommate-share-label">Owes</span>
      <p className="roommate-amount">${breakDownSplit}</p>
    </div>
  );
}

function Footer({ totalBills }) {
  return (
    <footer className="summary-box">
      <p className="summary-total">Total Bill:</p>
      <p className="roommate-amount">${totalBills}</p>
    </footer>
  );
}

export default App;
