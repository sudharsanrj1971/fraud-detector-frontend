import { Card, Progress, Typography, Tag, Space } from 'antd';
import {
    CheckCircleOutlined,
    WarningOutlined,
    CloseCircleOutlined,
    SafetyCertificateOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

const getConfig = (score) => {
    const pct = Math.round(score * 100);
    if (pct <= 30) {
        return {
            color: '#10b981',
            strokeColor: { '0%': '#34d399', '100%': '#10b981' },
            icon: <CheckCircleOutlined style={{ fontSize: 36, color: '#10b981' }} />,
            tagColor: 'success',
            label: 'Low Risk',
            message: 'This appears to be safe. No significant fraud indicators detected.',
            bg: 'rgba(16, 185, 129, 0.06)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
        };
    }
    if (pct <= 70) {
        return {
            color: '#f59e0b',
            strokeColor: { '0%': '#fbbf24', '100%': '#f59e0b' },
            icon: <WarningOutlined style={{ fontSize: 36, color: '#f59e0b' }} />,
            tagColor: 'warning',
            label: 'Suspicious',
            message: 'Some fraud indicators were found. Proceed with caution and verify through official channels.',
            bg: 'rgba(245, 158, 11, 0.06)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
        };
    }
    return {
        color: '#ef4444',
        strokeColor: { '0%': '#f87171', '100%': '#ef4444' },
        icon: <CloseCircleOutlined style={{ fontSize: 36, color: '#ef4444' }} />,
        tagColor: 'error',
        label: 'High Risk — Likely Fraudulent',
        message: 'Multiple fraud indicators detected! This is very likely a scam. Do NOT share personal information or make any payments.',
        bg: 'rgba(239, 68, 68, 0.06)',
        border: '1px solid rgba(239, 68, 68, 0.2)',
    };
};

export default function ResultDisplay({ result }) {
    if (!result) return null;

    const { risk_score, verdict } = result;
    const pct = Math.round(risk_score * 100);
    const config = getConfig(risk_score);

    return (
        <Card
            className="glass-card"
            style={{ background: config.bg, border: config.border }}
            styles={{ body: { padding: '36px 32px', textAlign: 'center' } }}
        >
            <Space direction="vertical" size="large" style={{ width: '100%' }} align="center">
                {config.icon}

                <div>
                    <Tag
                        color={config.tagColor}
                        style={{ fontSize: 14, padding: '4px 16px', fontWeight: 600, borderRadius: 20 }}
                    >
                        {verdict}
                    </Tag>
                </div>

                <div className="risk-progress">
                    <Progress
                        type="circle"
                        percent={pct}
                        size={160}
                        strokeColor={config.strokeColor}
                        strokeWidth={8}
                        format={(p) => (
                            <div>
                                <div style={{ fontSize: 36, fontWeight: 800, color: config.color }}>{p}%</div>
                                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500, marginTop: 2 }}>
                                    Risk Score
                                </div>
                            </div>
                        )}
                    />
                </div>

                <Title level={5} style={{ margin: 0, color: config.color, fontWeight: 700 }}>
                    {config.label}
                </Title>

                <Text style={{ color: '#64748b', fontSize: 14, maxWidth: 500, lineHeight: 1.6 }}>
                    {config.message}
                </Text>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    opacity: 0.5,
                    fontSize: 12,
                    color: '#94a3b8',
                }}>
                    <SafetyCertificateOutlined />
                    <span>Analysis powered by AI pattern detection</span>
                </div>
            </Space>
        </Card>
    );
}
