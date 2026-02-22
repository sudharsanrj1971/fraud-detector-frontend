import { Card, Timeline, Typography, Badge } from 'antd';
import { FlagOutlined, ExclamationCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export default function RedFlags({ flags }) {
    if (!flags || flags.length === 0) return null;

    return (
        <Card
            className="glass-card"
            styles={{ body: { padding: '24px 28px' } }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <FlagOutlined style={{ fontSize: 20, color: '#ef4444' }} />
                <Title level={5} style={{ margin: 0, fontWeight: 700 }}>
                    Red Flags Detected
                </Title>
                <Badge
                    count={flags.length}
                    style={{
                        backgroundColor: '#ef4444',
                        fontWeight: 700,
                        fontSize: 12,
                        boxShadow: '0 2px 8px rgba(239,68,68,0.3)',
                    }}
                />
            </div>

            <Timeline
                items={flags.map((flag, index) => ({
                    color: 'red',
                    dot: <ExclamationCircleOutlined style={{ fontSize: 16, color: '#ef4444' }} />,
                    children: (
                        <div
                            className="red-flag-item"
                            style={{ animationDelay: `${index * 0.08}s` }}
                            key={index}
                        >
                            <Text style={{ fontWeight: 500, color: '#334155' }}>{flag}</Text>
                        </div>
                    ),
                }))}
            />
        </Card>
    );
}
