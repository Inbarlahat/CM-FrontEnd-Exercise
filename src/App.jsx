import React, { useState, useEffect, useMemo } from 'react';
import {
    Select,
    Input,
    Table,
    Card,
    Space,
    Typography,
    notification,
    Spin,
} from 'antd';
import { getAccounts, getAccountDetail } from './actions';
import { SearchOutlined } from '@ant-design/icons';
import { getColumns } from './utils/columns';

const { Title } = Typography;
const { Option } = Select;

const App = () => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [rawData, setRawData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState([]);

    useEffect(() => {
        getAccounts()
            .then(setAccounts)
            .catch((err) => {
                console.error('Failed to load accounts:', err);
                notification.error({
                    message: 'Connection Error',
                    description:
                        'Failed to load accounts. Please refresh the page.',
                    placement: 'topRight',
                });
            });
    }, []);

    const handleAccountChange = async (accountId) => {
        setLoading(true);
        try {
            const details = await getAccountDetail(accountId);
            console.log('Account Details:', details);

            if (!details || !Array.isArray(details) || details.length === 0) {
                throw new Error('No data found for this account');
            }

            // Group by namespace to find max cost stack per namespace
            const namespaceMap = {};

            details.forEach((item) => {
                const nsId = item.namespaceId;
                if (
                    !namespaceMap[nsId] ||
                    item.cost > namespaceMap[nsId].cost
                ) {
                    namespaceMap[nsId] = item;
                }
            });

            // Transform the map back into an array for the table
            const transformedData = Object.values(namespaceMap).map((item) => ({
                key: `${item.namespaceId}-${item.stackName}`,
                namespace: item.namespaceName,
                stack: item.stackName,
                resourceCount: item.resourceCount,
                cost: item.cost,
                status: item.status,
                managedResources: item.managedResources,
            }));

            setRawData(transformedData);
        } catch (error) {
            console.error('Failed to fetch account details', error);
            setRawData([]);
            notification.error({
                message: 'Data Error',
                description: error.message || 'Failed to load account details.',
                placement: 'topRight',
            });
        } finally {
            setLoading(false);
        }
    };

    // Logic for Search and Status filter
    const filteredData = useMemo(() => {
        return rawData.filter((item) => {
            const matchesSearch =
                item.namespace
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                item.stack.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus =
                statusFilter.length === 0 || statusFilter.includes(item.status);

            return matchesSearch && matchesStatus;
        });
    }, [rawData, searchTerm, statusFilter]);

    return (
        <div
            style={{
                padding: '24px',
                paddingTop: '10px',
                background: '#f9f9f9',
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
            }}
        >
            <Title level={4}>Accounts Data</Title>

            <Card style={{ marginBottom: '20px', borderRadius: '8px' }}>
                <Typography.Text
                    strong
                    style={{ display: 'block', marginBottom: '8px' }}
                >
                    Account
                </Typography.Text>
                <Select
                    placeholder="Select Account"
                    style={{ width: '100%', maxWidth: '240px' }}
                    onChange={handleAccountChange}
                >
                    {accounts.map((acc) => (
                        <Option key={acc.id} value={acc.id}>
                            {acc.name}
                        </Option>
                    ))}
                </Select>
            </Card>

            <Card
                bordered={true}
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}
            >
                <Space
                    wrap
                    size="middle"
                    style={{
                        marginBottom: '20px',
                        width: '100%',
                        justifyContent: 'start',
                    }}
                >
                    <Input
                        placeholder="Search"
                        prefix={
                            <SearchOutlined
                                style={{ color: 'rgba(0,0,0,.45)' }}
                            />
                        }
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            flex: '1 1 250px',
                            minWidth: '240px',
                            maxWidth: '400px',
                        }}
                    />
                    <Select
                        mode="multiple"
                        placeholder="Status"
                        allowClear
                        onChange={(values) => setStatusFilter(values)}
                        style={{
                            flex: '1 1 250px',
                            minWidth: '240px',
                            maxWidth: '400px',
                        }}
                    >
                        <Option value="In Sync">In Sync</Option>
                        <Option value="Drifted">Drifted</Option>
                        <Option value="Error">Error</Option>
                    </Select>
                </Space>

                <Card>
                    <Spin spinning={loading} tip="Loading account data...">
                        <Table
                            columns={getColumns()}
                            dataSource={filteredData}
                            loading={false}
                            scroll={{ x: 800, y: 'calc(100vh - 450px)' }}
                            bordered={false}
                            size="middle"
                            rowClassName={() => 'custom-table-row'}
                            pagination={{
                                pageSize: 10,
                                hideOnSinglePage: true,
                                size: 'small',
                                position: ['bottomCenter'],
                            }}
                        />
                    </Spin>
                </Card>
            </Card>
        </div>
    );
};

export default App;
