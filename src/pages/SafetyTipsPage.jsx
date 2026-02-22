import { Card, Collapse, Typography, Tag, Space, Alert } from 'antd';
import {
    SafetyCertificateOutlined,
    BulbOutlined,
    MailOutlined,
    LinkOutlined,
    DollarOutlined,
    PhoneOutlined,
    UserOutlined,
    LockOutlined,
    BankOutlined,
    WarningOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const tips = [
    {
        key: '1',
        icon: <BankOutlined style={{ color: '#3b82f6' }} />,
        label: 'Verify Through Official Channels',
        tag: 'Essential',
        tagColor: 'blue',
        children: (
            <div>
                <Paragraph>Always verify scholarships and job offers directly through official websites:</Paragraph>
                <ul style={{ paddingLeft: 20, lineHeight: 2 }}>
                    <li>Visit the university or company website directly — don't use links from emails.</li>
                    <li>Call the institution's official phone number to confirm.</li>
                    <li>Check with your school's financial aid office for scholarship legitimacy.</li>
                    <li>Verify company registration numbers with government databases.</li>
                </ul>
            </div>
        ),
    },
    {
        key: '2',
        icon: <DollarOutlined style={{ color: '#ef4444' }} />,
        label: 'Never Pay for Scholarships or Jobs',
        tag: 'Critical',
        tagColor: 'red',
        children: (
            <div>
                <Alert
                    type="error"
                    showIcon
                    message="Legitimate scholarships and employers NEVER ask for money."
                    style={{ marginBottom: 16 }}
                />
                <Paragraph>Red flags for payment scams:</Paragraph>
                <ul style={{ paddingLeft: 20, lineHeight: 2 }}>
                    <li><strong>"Registration fee"</strong> or <strong>"processing fee"</strong> requests.</li>
                    <li>Requests to pay via gift cards, cryptocurrency, or wire transfer.</li>
                    <li>Fees for "guaranteed placement" or "guaranteed interview."</li>
                    <li>Requests for bank account details for "direct deposit setup" before hiring.</li>
                </ul>
            </div>
        ),
    },
    {
        key: '3',
        icon: <MailOutlined style={{ color: '#f59e0b' }} />,
        label: 'Spot Phishing Emails',
        tag: 'Important',
        tagColor: 'orange',
        children: (
            <div>
                <Paragraph>Common signs of phishing emails:</Paragraph>
                <ul style={{ paddingLeft: 20, lineHeight: 2 }}>
                    <li>Generic greetings like "Dear Applicant" instead of your name.</li>
                    <li>Spelling and grammar errors in official-looking correspondence.</li>
                    <li>Sender email doesn't match the organization's domain.</li>
                    <li>Creates urgency: "Apply within 24 hours or lose your spot!"</li>
                    <li>Attachments you weren't expecting — never open suspicious files.</li>
                </ul>
            </div>
        ),
    },
    {
        key: '4',
        icon: <LinkOutlined style={{ color: '#8b5cf6' }} />,
        label: 'Check URLs Carefully',
        tag: 'Technical',
        tagColor: 'purple',
        children: (
            <div>
                <Paragraph>How to spot suspicious URLs:</Paragraph>
                <ul style={{ paddingLeft: 20, lineHeight: 2 }}>
                    <li>Hover over links before clicking to see the actual destination.</li>
                    <li>Watch for misspelled domains: <code>universlty.edu</code> vs <code>university.edu</code>.</li>
                    <li>Be wary of unusual TLDs: <code>.xyz</code>, <code>.top</code>, <code>.work</code>, <code>.click</code>.</li>
                    <li>Shortened URLs (bit.ly, tinyurl) can hide malicious destinations.</li>
                    <li>Check for HTTPS — though scammers can use it too, its absence is a red flag.</li>
                </ul>
            </div>
        ),
    },
    {
        key: '5',
        icon: <PhoneOutlined style={{ color: '#10b981' }} />,
        label: 'WhatsApp & Social Media Scams',
        tag: 'Common',
        tagColor: 'green',
        children: (
            <div>
                <Paragraph>Scammers increasingly use messaging apps:</Paragraph>
                <ul style={{ paddingLeft: 20, lineHeight: 2 }}>
                    <li>Legitimate employers rarely conduct the entire process on WhatsApp.</li>
                    <li>Be cautious of "job offers" received in WhatsApp groups.</li>
                    <li>Don't trust social media ads promising high-paying, remote jobs.</li>
                    <li>Verify recruiter profiles on LinkedIn — look for connections and history.</li>
                </ul>
            </div>
        ),
    },
    {
        key: '6',
        icon: <UserOutlined style={{ color: '#ec4899' }} />,
        label: 'Protect Your Personal Information',
        tag: 'Privacy',
        tagColor: 'magenta',
        children: (
            <div>
                <Paragraph>Guard your sensitive data:</Paragraph>
                <ul style={{ paddingLeft: 20, lineHeight: 2 }}>
                    <li>Never share your SSN, Aadhaar, or national ID via email or messaging apps.</li>
                    <li>Don't send copies of your passport or driver's license to unknown parties.</li>
                    <li>Be cautious of forms asking for bank details before you're officially hired.</li>
                    <li>Use a dedicated email for job applications to limit exposure.</li>
                </ul>
            </div>
        ),
    },
    {
        key: '7',
        icon: <LockOutlined style={{ color: '#0ea5e9' }} />,
        label: 'What To Do If You\'ve Been Scammed',
        tag: 'Recovery',
        tagColor: 'cyan',
        children: (
            <div>
                <Alert
                    type="warning"
                    showIcon
                    message="Act quickly if you suspect you've been scammed."
                    style={{ marginBottom: 16 }}
                />
                <ul style={{ paddingLeft: 20, lineHeight: 2 }}>
                    <li>Report to your local cybercrime cell or FTC (Federal Trade Commission).</li>
                    <li>Contact your bank immediately if you shared financial information.</li>
                    <li>Change passwords on any accounts where you reused credentials.</li>
                    <li>File a report with the National Cyber Crime Reporting Portal.</li>
                    <li>Warn others by reporting the scam to the platform it was posted on.</li>
                </ul>
            </div>
        ),
    },
];

export default function SafetyTipsPage() {
    return (
        <div className="animate-fade-in-up">
            <div className="page-header">
                <Title level={2} style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>
                    <SafetyCertificateOutlined style={{ marginRight: 10, color: '#3b82f6' }} />
                    Safety Tips
                </Title>
                <Paragraph style={{ color: '#64748b', marginTop: 8, fontSize: 15 }}>
                    Learn how to identify and protect yourself from scholarship and job fraud.
                </Paragraph>
            </div>

            <Card className="glass-card" styles={{ body: { padding: '24px' } }} style={{ maxWidth: 800 }}>
                <div style={{
                    background: 'linear-gradient(135deg, #eff6ff, #f5f3ff)',
                    borderRadius: 12,
                    padding: '20px 24px',
                    marginBottom: 24,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                }}>
                    <BulbOutlined style={{ fontSize: 24, color: '#f59e0b' }} />
                    <div>
                        <Text strong style={{ fontSize: 15 }}>Knowledge is your best defense</Text>
                        <br />
                        <Text style={{ color: '#64748b', fontSize: 13 }}>
                            Familiarize yourself with these patterns to stay safe from scammers.
                        </Text>
                    </div>
                </div>

                <Collapse
                    className="safety-collapse"
                    accordion
                    expandIconPosition="end"
                    items={tips.map((tip) => ({
                        key: tip.key,
                        label: (
                            <Space>
                                {tip.icon}
                                <span>{tip.label}</span>
                                <Tag color={tip.tagColor} bordered={false} style={{ fontWeight: 600, fontSize: 11 }}>
                                    {tip.tag}
                                </Tag>
                            </Space>
                        ),
                        children: tip.children,
                    }))}
                />
            </Card>
        </div>
    );
}
