import React, { useEffect, useState } from 'react';

const App = () => {
  const [sysInfo, setSysInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/info')
      .then(res => res.json())
      .then(data => {
        setSysInfo(data);
        setLoading(false);
      })
      .catch(err => console.error("Server connection failed", err));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚀 CI/CD Pipeline Demo</h1>
        <hr style={styles.divider} />
        
        {loading ? <p>Checking System Status...</p> : (
          <div style={styles.stats}>
            <div style={styles.statItem}>
              <strong>Build Version:</strong> 
              <span style={styles.badgeBlue}>{sysInfo.version}</span>
            </div>
            <div style={styles.statItem}>
              <strong>Environment:</strong> 
              <span style={styles.badgeGreen}>{sysInfo.environment}</span>
            </div>
            <div style={styles.statItem}>
              <strong>System Status:</strong> 
              <span style={styles.textGreen}>● Healthy (Online)</span>
            </div>
          </div>
        )}
        
        <p style={styles.footer}>
          This build was automatically deployed via Pipeline.
        </p>
      </div>
    </div>
  );
};

// Simple inline styles so you don't need extra CSS files
const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0f2f5', fontFamily: 'Arial' },
  card: { backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', width: '400px' },
  title: { color: '#1a73e8', marginBottom: '10px' },
  divider: { margin: '20px 0', borderColor: '#eee' },
  stats: { textAlign: 'left', lineHeight: '2.5' },
  statItem: { display: 'flex', justifyContent: 'space-between' },
  badgeBlue: { backgroundColor: '#e8f0fe', color: '#1967d2', padding: '2px 10px', borderRadius: '4px', fontSize: '14px' },
  badgeGreen: { backgroundColor: '#e6f4ea', color: '#137333', padding: '2px 10px', borderRadius: '4px', fontSize: '14px' },
  textGreen: { color: '#1e8e3e', fontWeight: 'bold' },
  footer: { marginTop: '20px', fontSize: '12px', color: '#777' }
};

export default App;