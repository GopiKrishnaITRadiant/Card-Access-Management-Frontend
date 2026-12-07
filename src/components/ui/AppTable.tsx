import { useState } from "react";
import type { ChangeEvent, CSSProperties, ReactNode } from "react";

import { DataTable, type DataTablePageEvent } from "primereact/datatable";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";

export type ColumnType<T> = {
  field: keyof T;
  header: string;
  sortable?: boolean;
  filter?: boolean;
  body?: (row: T) => ReactNode;
  style?: CSSProperties;
  headerClassName?: string;
  bodyClassName?: string;
};

type AppTableProps<T> = {
  data: T[];
  columns: ColumnType<T>[];
  loading?: boolean;
  rows?: number;
  totalRecords?: number;
  first?: number;
  lazy?: boolean;
  dataKey?: string;
  paginator?: boolean;
  footer?: ReactNode;
  selectable?: boolean;
  selectionMode?: "single" | "multiple";
  globalSearch?: boolean;
  searchClassName?: string;
  onSearchChange?: (value: string) => void;
  /** Extra content rendered beside the search box (e.g. a filter dropdown). */
  extraFilters?: ReactNode;
  onPageChange?: (event: DataTablePageEvent) => void;
  onSelectionChange?: (rows: T[]) => void;
  rowExpansionTemplate?: (row: T) => ReactNode;
  expandableWhen?: (row: T) => boolean;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
};

type SelectionChangeEvent = {
  value: unknown;
};

export default function AppTable<T extends object>({
  data,
  columns,
  loading = false,
  rows = 10,
  totalRecords,
  first = 0,
  lazy = false,
  dataKey = "id",
  paginator = true,
  footer,
  selectable = false,
  selectionMode = "multiple",
  globalSearch = true,
  searchClassName = "w-full md:w-56",
  extraFilters,
  onPageChange,
  onSearchChange,
  onSelectionChange,
  rowExpansionTemplate,
  expandableWhen,
  onView,
  onEdit,
  onDelete,
}: AppTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<T[] | T | null>(null);
  const [expandedRows, setExpandedRows] = useState<
    Record<string, boolean> | T[] | undefined
  >(undefined);
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const handleGlobalFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setGlobalFilterValue(value);
    onSearchChange?.(value);
  };

  const handleSelectionChange = (event: SelectionChangeEvent) => {
    const value = event.value as T | T[] | null;
    setSelectedRows(value);

    if (Array.isArray(value)) {
      onSelectionChange?.(value);
    } else {
      onSelectionChange?.(value ? [value as T] : []);
    }
  };

  const hasActions = Boolean(onView || onEdit || onDelete);

  const actionTemplate = (row: T) => (
    <div className="flex items-center gap-0.5">
      {onView && (
        <Button
          type="button"
          icon="pi pi-eye"
          aria-label="View"
          rounded
          text
          severity="info"
          onClick={() => onView(row)}
          className="action-btn-sm"
        />
      )}
      {onEdit && (
        <Button
          type="button"
          icon="pi pi-pencil"
          aria-label="Edit"
          rounded
          text
          severity="warning"
          onClick={() => onEdit(row)}
          className="action-btn-sm"
        />
      )}
      {onDelete && (
        <Button
          type="button"
          icon="pi pi-trash"
          aria-label="Delete"
          rounded
          text
          severity="danger"
          onClick={() => onDelete(row)}
          className="action-btn-sm"
        />
      )}
    </div>
  );

  const header =
    globalSearch || extraFilters ? (
      <div className="flex items-center gap-3 flex-wrap">
        {extraFilters}
        {globalSearch && (
          <InputText
            value={globalFilterValue}
            onChange={handleGlobalFilterChange}
            placeholder="Search..."
            aria-label="Search table"
            className={searchClassName}
          />
        )}
      </div>
    ) : null;

  return (
    <div className="card">
      <DataTable
        value={data}
        dataKey={dataKey}
        paginator={paginator}
        lazy={lazy}
        rows={rows}
        {...(lazy ? { first } : {})}
        totalRecords={lazy ? totalRecords : data.length}
        onPage={onPageChange}
        loading={loading}
        header={header}
        footer={footer}
        selection={selectable ? selectedRows : null}
        onSelectionChange={handleSelectionChange}
        expandedRows={expandedRows}
        onRowToggle={(event) => setExpandedRows(event.data)}
        rowExpansionTemplate={rowExpansionTemplate}
        globalFilter={lazy ? undefined : globalFilterValue}
        globalFilterFields={columns.map((column) => String(column.field))}
        emptyMessage="No records found"
        removableSort
        className="app-table"
      >
        {rowExpansionTemplate && (
          <Column
            expander={(rowData: T) =>
              expandableWhen ? expandableWhen(rowData) : true
            }
            style={{ width: "2rem" }}
            bodyClassName="expander-col-sm"
          />
        )}

        {selectable && (
          <Column
            selectionMode={selectionMode}
            headerStyle={{ width: "2rem" }}
          />
        )}

        {columns.map((column, index) => (
          <Column
            key={`${String(column.field)}-${index}`}
            field={String(column.field)}
            header={column.header}
            sortable={column.sortable}
            filter={column.filter}
            body={column.body}
            filterPlaceholder={`Search ${column.header}`}
            showFilterMenu={false}
            style={column.style}
            headerClassName={column.headerClassName}
            bodyClassName={column.bodyClassName}
          />
        ))}

        {hasActions && (
          <Column
            header="Actions"
            body={actionTemplate}
            style={{ width: "140px" }}
          />
        )}
      </DataTable>
    </div>
  );
}