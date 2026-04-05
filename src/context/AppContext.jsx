import { createContext, useReducer, useEffect } from "react";
import { initialTransactions } from "../data/mockData";

export const AppContext = createContext();

const initialState = {
  transactions: [],
  role: "viewer",
  filters: {
    search: "",
    typeFilter: "all",
    sortBy: "date",
    sortOrder: "desc"
  },
  editingId: null
};

const appReducer = (state, action) => {
  switch (action.type) {
    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };
    case "ADD_TRANSACTION":
      return { 
        ...state, 
        transactions: [action.payload, ...state.transactions],
        editingId: null 
      };
    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map(t => 
          t.id === action.payload.id ? action.payload : t
        ),
        editingId: null
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload)
      };
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "SET_EDITING":
      return { ...state, editingId: action.payload };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem("dashboardState");
    if (saved) {
      const parsed = JSON.parse(saved);
      dispatch({ type: "SET_TRANSACTIONS", payload: parsed.transactions || initialTransactions });
      dispatch({ type: "SET_ROLE", payload: parsed.role || "viewer" });
    } else {
      dispatch({ type: "SET_TRANSACTIONS", payload: initialTransactions });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("dashboardState", JSON.stringify({
      transactions: state.transactions,
      role: state.role
    }));
  }, [state.transactions, state.role]);

  const appValue = {
    ...state,
    dispatch,
    getSummary: () => {
      const income = state.transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);
      const expense = state.transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);
      return { balance: income - expense, income, expense };
    },
    getFilteredTransactions: () => {
      let filtered = [...state.transactions];
      
      // Search
      if (state.filters.search) {
        filtered = filtered.filter(t =>
          t.category.toLowerCase().includes(state.filters.search.toLowerCase()) ||
          t.date.includes(state.filters.search)
        );
      }
      
      // Type filter
      if (state.filters.typeFilter !== "all") {
        filtered = filtered.filter(t => t.type === state.filters.typeFilter);
      }
      
      // Sort
      filtered.sort((a, b) => {
        let aVal, bVal;
        if (state.filters.sortBy === "date") {
          aVal = new Date(a.date);
          bVal = new Date(b.date);
        } else {
          aVal = a.amount;
          bVal = b.amount;
        }
        if (state.filters.sortOrder === "desc") {
          return bVal - aVal;
        }
        return aVal - bVal;
      });
      
      return filtered;
    },
    getChartData: () => {
      const sorted = [...state.transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
      let cumulative = 0;
      return sorted.map(t => {
        const isIncome = t.type === "income";
        cumulative += isIncome ? t.amount : -t.amount;
        return { date: t.date, balance: cumulative };
      });
    },
    getCategoryExpenseData: () => {
      const expenses = state.transactions.filter(t => t.type === "expense");
      return Object.entries(
        expenses.reduce((acc, t) => {
          acc[t.category] = (acc[t.category] || 0) + t.amount;
          return acc;
        }, {})
      ).map(([name, value]) => ({ name, value }));
    }
  };

  return (
    <AppContext.Provider value={appValue}>
      {children}
    </AppContext.Provider>
  );
};

