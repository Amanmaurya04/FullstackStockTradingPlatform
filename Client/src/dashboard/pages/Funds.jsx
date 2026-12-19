import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { addFunds, getTransactions } from "../../services/userService";

const QUICK_AMOUNTS = [5000, 10000, 25000, 50000];

const Funds = () => {
  const { user, updateBalance } = useAuth();
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loadingTx, setLoadingTx] = useState(true);

  const loadTransactions = () => {
    setLoadingTx(true);
    getTransactions()
      .then((res) => setTransactions(res.transactions || []))
      .catch(() => {})
      .finally(() => setLoadingTx(false));
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleAddFunds = async (e) => {
    e.preventDefault();
    setMsg(null);

    if (!amount || Number(amount) <= 0) {
      setMsg({ type: "error", text: "Enter a valid amount" });
      return;
    }

    setSubmitting(true);

    try {
      const res = await addFunds(amount);
      updateBalance(res.balance);
      setMsg({ type: "success", text: res.message });
      setAmount("");
      loadTransactions();
    } catch (err) {
      setMsg({
        type: "error",
        text: err.response?.data?.message || "Failed to add funds",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="kite-page">
      <div className="kite-page-title">Funds</div>

      <div className="kite-cards-row">
        <div className="kite-card">
          <div className="card-label">Available Balance</div>
          <div className="card-value">
            ₹{(user?.balance ?? 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className="card-sub">Virtual funds — not real money</div>
        </div>
      </div>

      <div className="kite-card" style={{ maxWidth: "480px" }}>
        <div className="card-label" style={{ marginBottom: "12px" }}>
          Add Virtual Funds
        </div>

        <form className="funds-add-form" onSubmit={handleAddFunds}>
          <input
            type="number"
            min="1"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button type="submit" disabled={submitting}>
            {submitting ? "Adding..." : "Add Funds"}
          </button>
        </form>

        <div className="funds-quick-amounts">
          {QUICK_AMOUNTS.map((amt) => (
            <button key={amt} type="button" onClick={() => setAmount(String(amt))}>
              +₹{amt.toLocaleString("en-IN")}
            </button>
          ))}
        </div>

        {msg && <div className={`order-ticket-msg ${msg.type}`}>{msg.text}</div>}
      </div>

      <div className="section-heading">Transaction History</div>

      <div className="kite-table-wrap">
        {loadingTx ? (
          <div className="kite-empty-state">Loading transactions...</div>
        ) : transactions.length === 0 ? (
          <div className="kite-empty-state">No transactions yet.</div>
        ) : (
          <table className="kite-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx._id}>
                  <td>{tx.description}</td>
                  <td>
                    <span
                      className={`badge ${
                        tx.amount >= 0 ? "badge-buy" : "badge-sell"
                      }`}
                    >
                      {tx.type}
                    </span>
                  </td>
                  <td className={tx.amount >= 0 ? "up-text" : "down-text"}>
                    {tx.amount >= 0 ? "+" : ""}₹{tx.amount.toFixed(2)}
                  </td>
                  <td>{new Date(tx.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Funds;
