"use client";

import React, { useState, useEffect, useCallback } from "react";
import ItemList from "../_components/ItemList";
import { IIncome } from "@/models/Income";
import { DateRange } from "react-day-picker";
import { startOfMonth } from "date-fns";
import { useCurrentUser } from "@/hooks/use-current-user";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import axios from "axios";

const IncomesPage: React.FC = () => {
  const [incomeList, setIncomeList] = useState<IIncome[]>([]);
  const [dateRange, setDateRange] = useState<DateRange>({
    from: startOfMonth(new Date()),
    to: new Date(),
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const user = useCurrentUser();

  // Fetch income list
  const getItemList = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get<IIncome[]>("/api/get-incomes", {
        params: {
          fromDate: dateRange.from?.toISOString(),
          toDate: dateRange.to?.toISOString(),
        },
      });
      setIncomeList(response.data);
    } catch (error: unknown) {
       const err = error as Error;
      console.error("Error fetching incomes:", error);
      setError(err.message || "Failed to fetch income data.");
    } finally {
      setLoading(false);
    }
  }, [dateRange, user]);

  useEffect(() => {
    getItemList();
  }, [getItemList]);

  return (
    <div className="p-10">
      <div className="flex flex-wrap justify-between mb-5">
        <h2 className="font-bold text-3xl">My Incomes</h2>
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
      {loading && <div className="p-10 text-gray-500">Fetching incomes...</div>}

      {/* Error State */}
      {error && (
        <div className="p-10 text-red-500">
          <h2>Error: {error}</h2>
        </div>
      )}

      {/* Income List */}
      {!loading && !error && (
        <ItemList ItemList={incomeList} type="income" refreshData={getItemList} />
      )}
    </div>
  );
};

export default IncomesPage;
