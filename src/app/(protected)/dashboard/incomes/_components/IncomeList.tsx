"use client";

import React, { useEffect, useId, useRef, useState, useMemo } from "react";
import { GetFormatterForCurrency } from "@/lib/formatNumber";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { useCurrentUser } from "@/hooks/use-current-user";
import { IIncome } from "@/models/Income";
import axios from "axios";
import { Button } from "@/components/ui/button";
import EditItemDialog from "../../_components/EditItemDialog";

const IncomeList: React.FC = () => {
  const [incomeList, setIncomeList] = useState<IIncome[]>([]);
  const [active, setActive] = useState<IIncome | null>(null);
  const [editItemInfo, setEditItemInfo] = useState<IIncome | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const user = useCurrentUser();
  const id = useId();
  const userCurrency = "INR";

  useEffect(() => {
    if (user) {
      getIncomeList();
    }
  }, [user]);

  const getIncomeList = async (): Promise<void> => {
    try {
      const response = await axios.get<IIncome[]>("/api/get-incomes");
      setIncomeList(response.data);
    } catch (error) {
      console.error("Error fetching incomes:", error);
    }
  };

  const formatDate = (date?: string | Date): string => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatter = useMemo(
    () => GetFormatterForCurrency(userCurrency),
    [userCurrency]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        setShowEditDialog(false);
      }
    };

    document.body.style.overflow = active || showEditDialog ? "hidden" : "auto";

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, showEditDialog]);

  useOutsideClick(ref as React.RefObject<HTMLDivElement>, () => {
    setActive(null);
    setShowEditDialog(false);
  });

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-10"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 flex items-center justify-center z-[100] p-5">
            <motion.div
              layoutId={`item-${active.title}-${id}`}
              ref={ref}
              className="w-full max-w-[500px] p-6 bg-white dark:bg-neutral-900 rounded-2xl shadow-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">{active.title}</h2>
                <button
                  className="text-gray-500 hover:text-gray-800 dark:hover:text-white text-lg"
                  onClick={() => setActive(null)}
                >
                  ✖
                </button>
              </div>

              <p className="text-lg font-bold text-emerald-500">
                {formatter.format(active.amount)}
              </p>
              <p className="text-md text-gray-500 dark:text-gray-400">
                {formatDate(active.createdAt)}
              </p>
              <p className="mt-3 text-gray-700 dark:text-gray-300">
                {active.description}
              </p>

              <div className="flex justify-between mt-6">
                <Button
                  variant="outline"
                  onClick={() => {
                    setActive(null);
                    setTimeout(() => {
                      setEditItemInfo(active);
                      setShowEditDialog(true);
                    }, 300);
                  }}
                >
                  Edit
                </Button>
                <Button className="bg-red-500 hover:bg-red-600 text-white">
                  Delete
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ul className="w-full space-y-4">
        {incomeList.map((item) => (
          <motion.div
            layoutId={`item-${item.title}-${id}`}
            key={`item-${item.title}-${id}`}
            onClick={() => setActive(item)}
            className="p-5 bg-white dark:bg-neutral-800 shadow-md rounded-xl flex flex-col sm:flex-row items-start sm:items-center sm:justify-between hover:bg-gray-100 dark:hover:bg-neutral-700 cursor-pointer transition"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-gray-500 text-md sm:mt-0 mt-1">
              {formatDate(item.createdAt)}
            </p>
            <p className="text-lg font-bold text-emerald-500">
              {formatter.format(item.amount)}
            </p>
          </motion.div>
        ))}
      </ul>

      <EditItemDialog
        type="income"
        open={showEditDialog}
        onClose={() => setShowEditDialog(false)}
        editItemInfo={editItemInfo}
        refreshData={getIncomeList}
      />
    </>
  );
};

export default IncomeList;
