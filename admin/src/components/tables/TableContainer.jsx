import React from "react";

function TableContainer({ children }) {
  return (
    <div className="overflow-x-auto bg-base-100 rounded-2xl border border-base-300">
      <table className="table">{children}</table>
    </div>
  );
}

export default TableContainer;
