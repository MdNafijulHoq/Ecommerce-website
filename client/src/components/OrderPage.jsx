import React from "react";
import RootLayout from "./RootLayout/RootLayout";
import InvoiceList from "../pages/InvoiceList";

const OrderPage = () => {
  return (
    <RootLayout>
      <InvoiceList />
    </RootLayout>
  );
};

export default OrderPage;
