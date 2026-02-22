import { useState } from 'react';
import { Card, Tabs, Input, Button, Space, Typography, Divider } from 'antd';
import {
    GlobalOutlined,
    FileTextOutlined,
    SearchOutlined,
    ThunderboltOutlined,
} from '@ant-design/icons';
import axios from 'axios';
import ResultDisplay from '../components/ResultDisplay';
import RedFlags from '../components/RedFlags';

const { TextArea } = Input;
const { Title, Paragraph } = Typography;

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function ScannerPage() {
    const [activeTab, setActiveTab] = useState('url');
    const [url, setUrl] = useState('');
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleScan = async () => {
        const content = activeTab === 'text' ? text : '';
        const scanUrl = activeTab === 'url' ? url : '';

        if (!content && !scanUrl) return;

        setLoading(true);
        setResult(null);

        try {
            const response = await axios.post(`${API_URL}/api/verify`, {
                content,
                url: scanUrl,
            });
            setResult(response.data);

            // Save to history
            const history = JSON.parse(localStorage.getItem('scanHistory') || '[]');
            history.unshift({
                id: Date.now(),
                timestamp: new Date().toISOString(),
                input_type: activeTab === 'url' ? 'URL' : 'Text',
                raw_content: activeTab === 'url' ? scanUrl : content.substring(0, 100),
                ...response.data,
            });
            localStorage.setItem('scanHistory', JSON.stringify(history.slice(0, 50)));
        } catch (error) {
            console.error('Scan failed:', error);
            // Fallback: local analysis when backend is unavailable
            const localResult = performLocalAnalysis(content, scanUrl);
            setResult(localResult);

            const history = JSON.parse(localStorage.getItem('scanHistory') || '[]');
            history.unshift({
                id: Date.now(),
                timestamp: new Date().toISOString(),
                input_type: activeTab === 'url' ? 'URL' : 'Text',
                raw_content: activeTab === 'url' ? scanUrl : content.substring(0, 100),
                ...localResult,
            });
            localStorage.setItem('scanHistory', JSON.stringify(history.slice(0, 50)));
        } finally {
            setLoading(false);
        }
    };

    const performLocalAnalysis = (content, url) => {
        const scamPatterns = [
            { pattern: /urgent(ly)?[\s-]*(pay|send|transfer)/i, label: '⚠️ Urgent Payment Request' },
            { pattern: /no\s*interview\s*(required|needed)/i, label: '⚠️ No Interview Required' },
            { pattern: /registration\s*fee/i, label: '💰 Registration Fee Demanded' },
            { pattern: /whatsapp[\s-]*only/i, label: '📱 WhatsApp-Only Communication' },
            { pattern: /guarantee[d]?\s*(admission|job|placement)/i, label: '🎯 Guaranteed Admission/Job' },
            { pattern: /pay\s*(now|immediately|today)/i, label: '⏰ Immediate Payment Pressure' },
            { pattern: /limited\s*(seats?|spots?|time)/i, label: '⏳ False Scarcity Tactics' },
            { pattern: /100%\s*(free|scholarship|placement)/i, label: '🎁 Too Good To Be True Offer' },
            { pattern: /western\s*union|money\s*gram|bitcoin|crypto/i, label: '💳 Suspicious Payment Method' },
            { pattern: /click\s*(here|below|now)\s*(to\s*apply)?/i, label: '🔗 Suspicious Call-to-Action' },
            { pattern: /congratulations\s*!?\s*you\s*(have\s*been|are)\s*(selected|chosen)/i, label: '🎉 Unsolicited Selection Claim' },
            { pattern: /processing\s*fee/i, label: '💰 Processing Fee Required' },
            { pattern: /send\s*(your\s*)?(documents?|id|passport)/i, label: '📄 Personal Document Request' },
        ];

        const suspiciousTLDs = ['.xyz', '.top', '.work', '.click', '.buzz', '.gq', '.ml', '.tk', '.cf', '.ga'];
        const shortenedDomains = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly'];

        let flaggedKeywords = [];
        let score = 0;

        // Text analysis
        const textToAnalyze = content || '';
        scamPatterns.forEach(({ pattern, label }) => {
            if (pattern.test(textToAnalyze)) {
                flaggedKeywords.push(label);
                score += 0.15;
            }
        });

        // URL analysis
        if (url) {
            const lowerUrl = url.toLowerCase();
            suspiciousTLDs.forEach((tld) => {
                if (lowerUrl.includes(tld)) {
                    flaggedKeywords.push(`🌐 Suspicious Domain Extension (${tld})`);
                    score += 0.2;
                }
            });
            shortenedDomains.forEach((domain) => {
                if (lowerUrl.includes(domain)) {
                    flaggedKeywords.push(`🔗 Shortened URL Detected (${domain})`);
                    score += 0.15;
                }
            });
            if (/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(url)) {
                flaggedKeywords.push('🖥️ IP-Based URL (No Domain Name)');
                score += 0.25;
            }
            if (!/^https:\/\//i.test(url) && /^http:\/\//i.test(url)) {
                flaggedKeywords.push('🔓 Insecure HTTP Connection');
                score += 0.1;
            }
        }

        score = Math.min(score, 1.0);

        let verdict = 'Safe';
        if (score > 0.7) verdict = 'Fraudulent';
        else if (score > 0.3) verdict = 'Suspicious';

        return {
            risk_score: parseFloat(score.toFixed(2)),
            verdict,
            flagged_keywords: flaggedKeywords,
        };
    };

    const tabItems = [
        {
            key: 'url',
            label: (
                <span>
                    <GlobalOutlined style={{ marginRight: 8 }} />
                    URL Scanner
                </span>
            ),
            children: (
                <div style={{ padding: '8px 0' }}>
                    <Paragraph style={{ color: '#64748b', marginBottom: 16 }}>
                        Paste a suspicious scholarship or job posting URL to analyze it for fraud indicators.
                    </Paragraph>
                    <Input
                        id="url-input"
                        size="large"
                        placeholder="https://suspicious-scholarship-offer.xyz/apply"
                        prefix={<GlobalOutlined style={{ color: '#94a3b8' }} />}
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onPressEnter={handleScan}
                        style={{ fontSize: 15 }}
                    />
                </div>
            ),
        },
        {
            key: 'text',
            label: (
                <span>
                    <FileTextOutlined style={{ marginRight: 8 }} />
                    Text Analysis
                </span>
            ),
            children: (
                <div style={{ padding: '8px 0' }}>
                    <Paragraph style={{ color: '#64748b', marginBottom: 16 }}>
                        Paste the content of a suspicious email, message, or job/scholarship description.
                    </Paragraph>
                    <TextArea
                        id="text-input"
                        rows={6}
                        placeholder="Paste suspicious scholarship offer, job posting, or email content here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        style={{ fontSize: 14, resize: 'vertical' }}
                    />
                </div>
            ),
        },
    ];

    return (
        <div className="animate-fade-in-up">
            <div className="page-header">
                <Title level={2} style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>
                    <ThunderboltOutlined style={{ marginRight: 10, color: '#3b82f6' }} />
                    Fraud Detection Scanner
                </Title>
                <Paragraph style={{ color: '#64748b', marginTop: 8, fontSize: 15 }}>
                    AI-powered analysis to detect fake scholarships, fraudulent job offers, and scam communications.
                </Paragraph>
            </div>

            <Card
                style={{ maxWidth: 780 }}
                styles={{ body: { padding: '24px 28px' } }}
            >
                <Tabs
                    activeKey={activeTab}
                    onChange={setActiveTab}
                    items={tabItems}
                    size="large"
                />

                <Divider style={{ margin: '16px 0' }} />

                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    <Button
                        id="scan-button"
                        type="primary"
                        icon={<SearchOutlined />}
                        size="large"
                        block
                        loading={loading}
                        onClick={handleScan}
                        disabled={activeTab === 'url' ? !url.trim() : !text.trim()}
                    >
                        {loading ? 'Analyzing...' : 'Check for Fraud'}
                    </Button>
                </Space>
            </Card>

            {result && (
                <div className="result-section" style={{ maxWidth: 780, marginTop: 24 }}>
                    <ResultDisplay result={result} />
                    {result.flagged_keywords?.length > 0 && (
                        <div style={{ marginTop: 20 }}>
                            <RedFlags flags={result.flagged_keywords} />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
