"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { IExpense } from "@/models/Expense";
import { useCurrentUser } from "@/hooks/use-current-user";
import axios from "axios";
import ExpenseChart from "./_components/ExpenseChart";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { startOfMonth } from "date-fns";
import { DateRange } from "react-day-picker";
import { Terminal } from "lucide-react";
import ItemList from "../_components/ItemList";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface GroupedExpense {
  createdAt: string;
  totalAmount: number;
}

const ExpensesPage: React.FC = () => {
  const [expensesList, setExpensesList] = useState<IExpense[]>([]);
  const [dateRange, setDateRange] = useState<DateRange>({
    from: startOfMonth(new Date()),
    to: new Date(),
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const user = useCurrentUser();

  // Fetch expenses
  const getExpenseList = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get<IExpense[]>("/api/get-expenses", {
        params: {
          fromDate: dateRange.from?.toISOString(),
          toDate: dateRange.to?.toISOString(),
        },
      });
      setExpensesList(response.data);
    } catch (error: unknown) {
      const err = error as Error;
      console.error("Error fetching expenses:", err.message || error);
      setError("Failed to fetch expenses. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, [dateRange, user]);

  useEffect(() => {
    getExpenseList();
  }, [getExpenseList]);

  // Group expenses by date
  const groupExpensesByDate = useMemo((): GroupedExpense[] => {
    const grouped: Record<string, number> = {};

    expensesList.forEach((expense) => {
      const createdAt = new Date(expense.createdAt).toISOString().split("T")[0];
      grouped[createdAt] = (grouped[createdAt] || 0) + expense.amount;
    });

    return Object.entries(grouped)
      .map(([createdAt, totalAmount]) => ({
        createdAt,
        totalAmount,
      }))
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
  }, [expensesList]);

  return (
    <div className="p-10">
      <div className="flex flex-wrap justify-between mb-5">
        <h2 className="font-bold text-3xl">My Expenses</h2>
        <DateRangePicker
          initialDateFrom={dateRange.from}
          initialDateTo={dateRange.to}
          showCompare={false}
          onUpdate={(values) => {
            if (values.range.from && values.range.to) {
              setDateRange(values.range);
            }
          }}
        />
      </div>

      {/* Loading State */}
      {loading && (
        <div className="p-10 text-gray-500">Fetching expenses...</div>
      )}

      {/* Error State */}
      {error && (
        <div className="p-10 text-red-500">
          <h2>Error: {error}</h2>
        </div>
      )}

      {/* Expense Chart */}
      {!loading && !error && (
        <ExpenseChart groupedExpenses={groupExpensesByDate} />
      )}

      {/* Alert Message */}
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>Add Expense!</AlertTitle>
        <AlertDescription>
          You can add expenses by selecting a budget in the Budget&apos;s
          section.
        </AlertDescription>
      </Alert>

      {/* Expense List */}
      {!loading && !error && (
        <ItemList
          ItemList={expensesList}
          type="expense"
          refreshData={getExpenseList}
        />
      )}
    </div>
  );
};

export default ExpensesPage;
