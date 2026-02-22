import { useState, useEffect } from 'react';
import { Card, List, Tag, Typography, Empty, Button, Popconfirm, Space, Progress } from 'antd';
import {
    HistoryOutlined,
    DeleteOutlined,
    ClockCircleOutlined,
    GlobalOutlined,
    FileTextOutlined,
    ClearOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const verdictConfig = {
    Safe: { color: 'success', textColor: '#10b981' },
    Suspicious: { color: 'warning', textColor: '#f59e0b' },
    Fraudulent: { color: 'error', textColor: '#ef4444' },
};

export default function HistoryPage() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('scanHistory') || '[]');
        setHistory(stored);
    }, []);

    const clearHistory = () => {
        localStorage.removeItem('scanHistory');
        setHistory([]);
    };

    const removeItem = (id) => {
        const updated = history.filter((item) => item.id !== id);
        localStorage.setItem('scanHistory', JSON.stringify(updated));
        setHistory(updated);
    };

    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="animate-fade-in-up">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <Title level={2} style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>
                        <HistoryOutlined style={{ marginRight: 10, color: '#3b82f6' }} />
                        Scan History
                    </Title>
                    <Paragraph style={{ color: '#64748b', marginTop: 8, fontSize: 15 }}>
                        Review your past fraud detection scans and their results.
                    </Paragraph>
                </div>
                {history.length > 0 && (
                    <Popconfirm
                        title="Clear all history?"
                        description="This action cannot be undone."
                        onConfirm={clearHistory}
                        okText="Clear"
                        okButtonProps={{ danger: true }}
                    >
                        <Button icon={<ClearOutlined />} danger type="text">
                            Clear All
                        </Button>
                    </Popconfirm>
                )}
            </div>

            {history.length === 0 ? (
                <Card className="glass-card" styles={{ body: { padding: '60px 32px' } }}>
                    <Empty
                        description={
                            <div>
                                <Text style={{ fontSize: 16, color: '#64748b' }}>No scans yet</Text>
                                <br />
                                <Text style={{ fontSize: 13, color: '#94a3b8' }}>
                                    Your scan results will appear here after you analyze URLs or text.
                                </Text>
                            </div>
                        }
                    />
                </Card>
            ) : (
                <List
                    dataSource={history}
                    renderItem={(item, index) => (
                        <div
                            key={item.id}
                            className="animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <Card
                                className="glass-card history-item"
                                style={{ marginBottom: 12 }}
                                styles={{ body: { padding: '18px 24px' } }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Space size="middle" style={{ flex: 1 }}>
                                        <div style={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 10,
                                            background: item.input_type === 'URL' ? '#eff6ff' : '#f5f3ff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                            {item.input_type === 'URL'
                                                ? <GlobalOutlined style={{ color: '#3b82f6', fontSize: 18 }} />
                                                : <FileTextOutlined style={{ color: '#8b5cf6', fontSize: 18 }} />}
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <Text strong style={{ display: 'block', fontSize: 14 }} ellipsis>
                                                {item.raw_content || 'N/A'}
                                            </Text>
                                            <Space size="small" style={{ marginTop: 4 }}>
                                                <ClockCircleOutlined style={{ fontSize: 11, color: '#94a3b8' }} />
                                                <Text style={{ fontSize: 12, color: '#94a3b8' }}>
                                                    {formatDate(item.timestamp)}
                                                </Text>
                                                <Tag bordered={false} style={{ fontSize: 11 }}>
                                                    {item.input_type}
                                                </Tag>
                                            </Space>
                                        </div>
                                    </Space>

                                    <Space size="middle" align="center">
                                        <Progress
                                            type="circle"
                                            percent={Math.round((item.risk_score || 0) * 100)}
                                            size={44}
                                            strokeColor={
                                                (item.risk_score || 0) > 0.7 ? '#ef4444'
                                                    : (item.risk_score || 0) > 0.3 ? '#f59e0b'
                                                        : '#10b981'
                                            }
                                            strokeWidth={6}
                                            format={(p) => <span style={{ fontSize: 12, fontWeight: 700 }}>{p}%</span>}
                                        />
                                        <Tag color={verdictConfig[item.verdict]?.color || 'default'} style={{ fontWeight: 600 }}>
                                            {item.verdict}
                                        </Tag>
                                        <Button
                                            type="text"
                                            size="small"
                                            icon={<DeleteOutlined />}
                                            onClick={() => removeItem(item.id)}
                                            style={{ color: '#94a3b8' }}
                                        />
                                    </Space>
                                </div>
                            </Card>
                        </div>
                    )}
                />
            )}
        </div>
    );
}
