import React from 'react';
import { Table } from 'antd';
import type { TableProps } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import styles from './CommonTable.module.css';

interface CommonTableProps<T> extends Omit<TableProps<T>, 'columns'> {
  columns: ColumnsType<T>;
  data: T[];
  loading?: boolean;
  onRowClick?: (record: T) => void;
  pagination?: TablePaginationConfig | false;
  rowKey?: string | ((record: T) => string);
  showTotal?: boolean;
  enableRowSelection?: boolean;
  selectedRowKeys?: React.Key[];
  onSelectionChange?: (selectedKeys: React.Key[], selectedRows: T[]) => void;
}

function CommonTable<T extends object>({
  columns,
  data,
  loading = false,
  enableRowSelection=false,
  onRowClick,
  pagination = {
    pageSize: 10,
    showSizeChanger: true,
    pageSizeOptions: ['10', '20', '50', '100'],
  },
  rowKey = 'id',
  showTotal = true,
  selectedRowKeys,
  onSelectionChange,
  ...restProps
}: CommonTableProps<T>) {
  // Enhanced pagination config with total count
  const paginationConfig: TablePaginationConfig | false =
    pagination === false
      ? false
      : {
          ...pagination,
          showTotal: showTotal
            ? (total: number, range: [number, number]) =>
                `${range[0]}-${range[1]} of ${total} items`
            : undefined,
        };

  return (
    <div className={styles.customTable}>
      <Table<T>
        columns={columns}
        dataSource={data}
        loading={loading}
        
        pagination={paginationConfig}
        rowKey={rowKey}
        rowClassName={() => styles.customRow}
        onRow={
          onRowClick
            ? record => ({
                onClick: () => onRowClick(record),
                style: { cursor: 'pointer' },
              })
            : undefined
        }
        scroll={{ x: 'max-content' }}
        {...restProps}
      />
    </div>
  );
}

export default CommonTable;
