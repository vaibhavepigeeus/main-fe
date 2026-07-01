import { useCallback, useEffect, useState } from "react";
import instance from "../../redux/api";
import { parseDate } from "./utils";
import { formatDate } from "date-fns";
import { } from "../../utils/generalFunctions";

export const acctMonthToLabel = (acctDate) => {
  return formatDate(new Date(acctDate), "MMM-yyyy");
};

export const getAging = (daysDiff) => {
  if (isNaN(daysDiff)) return "Other";
  if (daysDiff <= 15) return "0 - 15";
  if (daysDiff <= 30) return "15 - 30";
  if (daysDiff <= 60) return "31 - 60";
  if (daysDiff <= 90) return "61 - 90";
  if (daysDiff <= 120) return "91 - 120";
  if (daysDiff <= 180) return "121 - 180";
  if (daysDiff <= 365) return "181 - 365";
  return "Over 365";
};

export const useSearchParams = (name) => {
  const search = new URLSearchParams(window.location.search);
  return search.get(name) || "";
};

export const useWriteOff = (allocation, id) => {
  const [history, setHistory] = useState([]);
  const [formData, setFormData] = useState({
    request_date: parseDate(new Date()),
    policy_id: allocation?.policy_id,
    system_id: allocation?.allocation_systemid,
    accounting_monthyear: allocation?.accounting_monthyear,
    approved_date: allocation?.approved_date,
    aprover_name: "",
  });
  const [isApiInProgress, setIsApiInProgress] = useState(false);

  const setCurrencies = () => { };

  const loadHistory = useCallback(() => {
    setIsApiInProgress(true);
    instance
      .get(
        `bankmanagement/get_writeoff_by_allocation_id?cashallocation_id=${allocation?.id}`
      )
      .then((response) => setHistory(response.data))
      .catch((error) =>
        console.error("Error fetching dropdown values:", error)
      );
    setIsApiInProgress(false);
  }, [allocation?.id]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const submit = useCallback(() => {
    return instance[id ? "put" : "post"](
      `bankmanagement/cash_allocation_writeoff/${id ? id : ""}`,
      {
        ...formData,
        bank_txn: allocation?.bank_txn?.id,
        cash_allocation: allocation?.id,
        aprover_name: formData.aprover_name || "_",
        policy_id: allocation?.policy_id,
        system_id: allocation?.allocation_systemid,
        accounting_monthyear: allocation?.accounting_monthyear,
        id: id || undefined,
      }
    )
      .then((response) => {
        setCurrencies(response.data);
        return loadHistory();
      })
      .catch((error) =>
        console.error("Error fetching dropdown values:", error)
      );
  }, [id, formData, allocation?.bank_txn?.id, allocation?.id, allocation?.policy_id, allocation?.allocation_systemid, allocation?.accounting_monthyear, loadHistory]);
  return {
    history,
    formData,
    setFormData,
    submit,
    isApiInProgress,
  };
};

