'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function LeadForm() {
    const [status, setStatus] = useState('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate submission
        setTimeout(() => setStatus('success'), 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                border: '1px solid var(--border)',
                maxWidth: '400px',
                width: '100%'
            }}
        >
            <h3 style={{ marginBottom: '0.5rem', fontWeight: 700, fontSize: '1.25rem' }}>Book a Free Demo</h3>
            <p style={{ color: 'var(--muted-foreground)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Get a callback from our expert counselors.
            </p>

            {status === 'success' ? (
                <div style={{ color: 'green', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>✓ Details sent successfully!</span>
                </div>
            ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                    <div>
                        <input
                            type="text"
                            placeholder="Your Name"
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                border: '1px solid var(--input)',
                                background: 'var(--muted)',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <div>
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                border: '1px solid var(--input)',
                                background: 'var(--muted)',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <div>
                        <select
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                border: '1px solid var(--input)',
                                background: 'var(--muted)',
                                outline: 'none',
                                color: 'var(--muted-foreground)'
                            }}
                        >
                            <option>Select Course</option>
                            <option>MS-CIT</option>
                            <option>AI & Machine Learning</option>
                            <option>Web Designing</option>
                            <option>Full Stack Development</option>
                            <option>Tally Prime</option>
                        </select>
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', justifyContent: 'center', gap: '0.5rem' }}
                        disabled={status === 'submitting'}
                    >
                        {status === 'submitting' ? 'Sending...' : 'Request Callback'} <Send size={16} />
                    </button>
                </form>
            )}
        </motion.div>
    );
}
