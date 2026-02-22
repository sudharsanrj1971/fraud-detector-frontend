import { useState } from 'react';
import { Card, Form, Input, Select, Button, Typography, Result, Space, Alert } from 'antd';
import {
    AlertOutlined,
    SendOutlined,
    GlobalOutlined,
    FileTextOutlined,
    WarningOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

export default function ReportPage() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (values) => {
        setLoading(true);
        // Simulate submission (in production, this would call a backend endpoint)
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="animate-fade-in-up">
                <Card className="glass-card" style={{ maxWidth: 600, margin: '40px auto' }} styles={{ body: { padding: 48 } }}>
                    <Result
                        status="success"
                        title="Report Submitted Successfully"
                        subTitle="Thank you for helping keep others safe. Your report will be reviewed and used to improve our detection algorithms."
                        extra={
                            <Button type="primary" onClick={() => setSubmitted(false)}>
                                Submit Another Report
                            </Button>
                        }
                    />
                </Card>
            </div>
        );
    }

    return (
        <div className="animate-fade-in-up">
            <div className="page-header">
                <Title level={2} style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>
                    <AlertOutlined style={{ marginRight: 10, color: '#ef4444' }} />
                    Report a Scam
                </Title>
                <Paragraph style={{ color: '#64748b', marginTop: 8, fontSize: 15 }}>
                    Help protect others by reporting suspicious scholarships, job offers, or communications.
                </Paragraph>
            </div>

            <Card className="glass-card" style={{ maxWidth: 680 }} styles={{ body: { padding: '28px 32px' } }}>
                <Alert
                    type="info"
                    showIcon
                    icon={<WarningOutlined />}
                    message="Your identity remains anonymous"
                    description="We do not collect any personally identifiable information. Your report is used solely to improve fraud detection."
                    style={{ marginBottom: 28, borderRadius: 10 }}
                />

                <Form
                    layout="vertical"
                    className="report-form"
                    onFinish={handleSubmit}
                    requiredMark="optional"
                >
                    <Form.Item
                        label="Scam Type"
                        name="scam_type"
                        rules={[{ required: true, message: 'Please select the scam type' }]}
                    >
                        <Select
                            size="large"
                            placeholder="Select the type of scam"
                            options={[
                                { value: 'fake_scholarship', label: '🎓 Fake Scholarship' },
                                { value: 'fake_job', label: '💼 Fake Job Offer' },
                                { value: 'phishing', label: '🎣 Phishing Email/Website' },
                                { value: 'payment_scam', label: '💳 Payment/Fee Scam' },
                                { value: 'identity_theft', label: '🕵️ Identity Theft Attempt' },
                                { value: 'other', label: '📋 Other' },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Suspicious URL"
                        name="url"
                    >
                        <Input
                            size="large"
                            placeholder="https://example.com/suspicious-page"
                            prefix={<GlobalOutlined style={{ color: '#94a3b8' }} />}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[{ required: true, message: 'Please describe the scam' }]}
                    >
                        <TextArea
                            rows={5}
                            placeholder="Describe the scam: What happened? What were they asking for? How did you encounter it?"
                            style={{ fontSize: 14 }}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Additional Evidence"
                        name="evidence"
                    >
                        <TextArea
                            rows={3}
                            placeholder="Paste any email content, message screenshots text, or additional details..."
                            style={{ fontSize: 14 }}
                        />
                    </Form.Item>

                    <Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
                        <Button
                            type="primary"
                            htmlType="submit"
                            icon={<SendOutlined />}
                            size="large"
                            block
                            loading={loading}
                        >
                            {loading ? 'Submitting Report...' : 'Submit Report'}
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}
