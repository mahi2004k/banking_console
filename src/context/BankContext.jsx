
import { createContext, useContext } from "react";

import { initialAccounts } from "../data/accountData";
import { initialTransactions } from "../data/transactionData";

import { useLocalStorage } from "../hooks/useLocalStorage";

const BankContext = createContext();

export function BankProvider({ children }) {
  const [accounts, setAccounts] = useLocalStorage(
    "banking_accounts",
    initialAccounts
  );

  const [transactions, setTransactions] = useLocalStorage(
    "banking_transactions",
    initialTransactions
  );

  return (
    <BankContext.Provider
      value={{
        accounts,
        setAccounts,
        transactions,
        setTransactions,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}

export function useBank() {
  return useContext(BankContext);
}
