import React from 'react';
import './stats.css'

function Stats() {
    const countries = [
        { name: 'United States', value: 220 },
        { name: 'Nigeria', value: 50 },
        { name: 'Romania', value: 40 },
        { name: 'France', value: 20 },
        { name: 'United Arab Emirates', value: 20 }
    ];

    return (
        <div className="stats-dashboard">
            <div className="stats-header">
                <h1>Statistics</h1>
            </div>

            <div className="stats-cards">
                <div className="stat-card">
                    <p>Total Requests</p>
                    <h2>17k+</h2>
                </div>
                <div className="stat-card">
                    <p>Bandwidth</p>
                    <h2>144</h2>
                </div>
                <div className="stat-card">
                    <p>Unique Visitors</p>
                    <h2>17k+</h2>
                </div>
                <div className="stat-card">
                    <p>Through Cloudflare</p>
                    <h2>2.28k</h2>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stats-left">

                    <div className="countries-box">
                        <h3>Top Traffic Countries</h3>
                        {countries.map((c, i) => (
                            <div key={i} className="country-item">
                                <span>{c.name}</span>
                                <span>{c.value}+</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="stats-right">
                    <div className="chart-box">
                        <h3>Requests by Country</h3>
                        <div className="simple-chart">
                            {countries.map((c, i) => (
                                <div key={i} className="chart-point">
                                    <div className="point-line"></div>
                                    <div className="point-circle"></div>
                                    <span>{c.value}+</span>
                                </div>
                            ))}
                        </div>
                        <div className="chart-labels">
                            {countries.map((c, i) => (
                                <span key={i}>{c.name.split(' ').pop()}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Stats;