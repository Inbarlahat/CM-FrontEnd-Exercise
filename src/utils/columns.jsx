import React from 'react';
import { Tag } from 'antd';

const headerStyle = () => ({
    style: {
        backgroundColor: '#fff',
        color: '#1a3353',
        fontSize: '12px',
        borderBottom: '1px solid #f0f0f0',
    },
});

const cellStyle = () => ({
    style: {
        fontSize: '12px',
        color: '#4a5568',
    },
});

export const getColumns = () => [
    {
        title: 'Namespace',
        dataIndex: 'namespace',
        key: 'namespace',
        sorter: (a, b) => a.namespace.localeCompare(b.namespace),
        onHeaderCell: headerStyle,
        onCell: cellStyle,
    },
    {
        title: 'Stack',
        dataIndex: 'stack',
        key: 'stack',
        sorter: (a, b) => a.stack.localeCompare(b.stack),
        onHeaderCell: headerStyle,
        onCell: cellStyle,
    },
    {
        title: 'Resource Count',
        dataIndex: 'resourceCount',
        key: 'resourceCount',
        sorter: (a, b) => a.resourceCount - b.resourceCount,
        onHeaderCell: headerStyle,
        onCell: cellStyle,
    },
    {
        title: 'Cost',
        dataIndex: 'cost',
        key: 'cost',
        render: (val) => `$${val.toLocaleString()}`,
        onHeaderCell: headerStyle,
        onCell: cellStyle,
    },
    {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: (status) => {
            let color = 'blue';
            if (status === 'Error') color = 'red';
            if (status === 'Drifted') color = 'orange';
            if (status === 'In Sync') color = 'green';
            return <Tag color={color}>{status.toUpperCase()}</Tag>;
        },
        onHeaderCell: headerStyle,
        onCell: cellStyle,
    },
    {
        title: 'Coverage',
        key: 'coverage',
        onHeaderCell: headerStyle,
        onCell: cellStyle,
        render: (_, record) => {
            const percent =
                (record.managedResources / record.resourceCount) * 100;
            let emoji = '🔴';
            if (percent >= 75) emoji = '🟢';
            else if (percent >= 50) emoji = '🟡';

            return (
                <span>
                    {emoji} {percent.toFixed(0)}%
                </span>
            );
        },
    },
];
