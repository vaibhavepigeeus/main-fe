import React, { useState, useEffect } from "react";
import { Stack, Input, Select, MenuItem } from "@mui/material";
import { DataGrid, GridToolbarContainer } from "@mui/x-data-grid";
import { useSelector } from "react-redux";
import { useStyles } from "./paymentUpdatesContainerStyles";
import { CommonPaginationContainer } from "../common";
import instance from "../../redux/api";
import { paymentTreasury } from "../../Services/api";
import {
  selectStyleObj,
} from "./PremiumBDX";

const TreasuryPartnerPayment = () => {
  const [wireNo, setWireNo] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [paginationCount, setPaginationCount] = useState(0);
  const toggle = useSelector((state) => state.toggleSideMenu);
  const currentSkipNumber = () => {
    return pageState?.page === 1
      ? 0
      : pageState?.page === 0
        ? pageState?.page
        : pageState?.page - 1;
  };
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    total: 0,
    page: 1,
    pageSize: 25,
  });

  useEffect(() => {
    if (pageState?.total >= 5) {
      setPaginationCount(Math.floor(pageState?.total / pageState?.pageSize));
    } else setPaginationCount(0);
  }, [pageState?.pageSize, pageState?.total]);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageState?.pageSize, pageState?.page]);

  //styles
  const classes = useStyles();

  const Container = {
    width: toggle?.isOpen ? "calc(100vw - 305px)" : "calc(100vw - 100px)",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };

  useEffect(() => {
    if (pageState?.total >= 5) {
      setPaginationCount(Math.floor(pageState.total / pageState?.pageSize));
    } else setPaginationCount(0);
  }, [pageState?.pageSize, pageState.total]);

  const loadData = async () => {
    try {
      setPageState((old) => ({
        ...old,
        isLoading: true,
      }));

      const response = await instance.get(
        `${paymentTreasury}?skip=${currentSkipNumber()}&pageSize=${pageState?.pageSize
        }`
      );

      console.log("response", response);

      setPageState((old) => ({
        ...old,
        isLoading: false,
      }));

      if (response.status === 200) {
        setPageState((old) => ({
          ...old,
          total: response?.data?.count,
          data: response?.data?.data ?? [],
        }));

        setPaginationCount(
          Math.floor(response?.data?.count / pageState.pageSize)
        );
      } else {
        setPageState((old) => ({
          ...old,
          isLoading: false,
          total: response?.data?.count,
          data: [],
        }));
        setPaginationCount(0);
      }
    } catch (err) {
      setPageState((old) => ({
        ...old,
        isLoading: false,
      }));
      setPaginationCount(0);
      console.error("err", err);
    }
  };

  const columns = [
    {
      field: "Payment_ID",
      headerName: "Payment ID",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Category",
      headerName: "Category",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "BDx_File_Name",
      headerName: "BDX File Name",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Policy_No",
      headerName: "Policy No",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Partner_Name",
      headerName: "Partner Name",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Coverholder_Name",
      headerName: "Coverholder Name",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Payment_Received_Bank_Number",
      headerName: "Payment Received Bank Number",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Payment_Received_Bank_Name",
      headerName: "Payment Received Bank Name",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Settlement_Currency",
      headerName: "Settlement Currency",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Net_Payment",
      headerName: "Net Payment",
      headerAlign: "center",
      width: 160,
    },
    {
      field: "Payment_Date",
      headerName: "Payment Date",
      headerAlign: "center",
      width: 160,
      renderCell: (params) => (
        <div>
          <Input
            name="paymentDate"
            onChange={(event) => setPaymentDate(event.target.value)}
            value={paymentDate}
            placeholder=""
            required
            disableUnderline={true}
            type="date"
          />
        </div>
      ),
    },
    {
      field: "Wire",
      headerName: "Wire #",
      headerAlign: "center",
      width: 160,
      renderCell: (params) => (
        <div>
          <Input
            name="wireNo"
            type="number"
            onChange={(event) => setWireNo(event.target.value)}
            value={wireNo}
            placeholder=""
            required
            disableUnderline={true}
          />
        </div>
      ),
    },
    {
      field: "Payment_Status",
      headerName: "Payment Status",
      headerAlign: "center",
      width: 160,
      renderCell: (params) => (
        <div>
          <Select
            style={{ ...selectStyleObj }}
            name="PaymentStatus"
            placeholder="Select Payment Status"
            value={paymentStatus}
            onChange={(event) => setPaymentStatus(event.target.value)}
          > <MenuItem value={"Paid"}>{"Paid"}</MenuItem>
            <MenuItem value={"Not Paid"}>{"Not Paid"}</MenuItem>
          </Select>
        </div>
      ),
    },
  ];

  const data = [{
    Payment_ID: "Test Payment Id",
    Category: "Category 1",
    BDx_File_Name: "BDX Test File Name",
    Policy_No: "PMA1353721AA",
    Partner_Name: "Test Partner Name",
    Coverholder_Name: "Test Coverholder",
    Payment_Received_Bank_Number: "Test Payment Received Bank Number",
    Payment_Received_Bank_Name: "Payment Received Bank Name",
    Settlement_Currency: "USD",
    Net_Payment: 10000,
    Payment_Date: "",
    Wire: "",
    Payment_Status: "",
  }];

  return (
    <div style={Container}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      ></div>
      <div
        style={{
          height: "calc(100vh - 293px)",
          position: "relative",
          display: "flex",
          flexDirection: "row-reverse",
        }}
      >
        <DataGrid
          className={classes.pagination}
          loading={false}
          rows={data}
          getRowId={(row) => data.indexOf(row)}
          rowCount={1}
          columns={columns}
          disableRowSelectionOnClick
          keepNonExistentRowsSelected
          pagination
          paginationMode="server"
          disableSelectionOnClick
          page={1}
          pageSize={pageState?.pageSize ?? 25}
          onPageSizeChange={(newPageSize) => {
            return setPageState((old) => {
              setPaginationCount(Math.floor(pageState.total / newPageSize));
              return { ...old, pageSize: newPageSize, page: 1 };
            });
          }}
          rowsPerPageOptions={[10, 25, 50, 100]}
          sx={{
            "& .MuiDataGrid-columnHeader[data-field='File_Name']": {
              minWidth: toggle?.isOpen
                ? "170.137px !important"
                : "198px !important",
            },
          }}
          components={{
            Toolbar: GridToolbarContainer,
            NoRowsOverlay: () => (
              <Stack height="100%" alignItems="center" justifyContent="center">
                No Uploaded Files
              </Stack>
            ),
          }}
        />
        <Stack
          style={{
            position: "absolute",
            bottom: "8px",
          }}
        >
          <CommonPaginationContainer
            count={paginationCount + 1}
            pageState={pageState}
            setPageState={setPageState}
          />
        </Stack>
      </div>
    </div>
  );
};

export default TreasuryPartnerPayment;
