cat > src/App.jsx << 'ENDOFFILE'
import React, { useState } from 'react';
import { Upload, Download, FileText, Image, Video, Music, File, Copy, Check, ExternalLink } from 'lucide-react';

export default function ShelbyFileManager() {
  const [files, setFiles] = useState([
    { name: 'whitepaper.pdf', type: 'pdf', size: '2.4 MB', uploadedAt: '2024-01-20', merkleRoot: '0x7a3f9...c2d1' },
    { name: 'demo-video.mp4', type: 'video', size: '15.2 MB', uploadedAt: '2024-01-19', merkleRoot: '0x9b2e8...f4a3' },
  ]);
  const [uploading, setUploading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const getFileIcon = (type) => {
    const iconStyle = { width: '20px', height: '20px' };
    switch(type) {
      case 'pdf': return <FileText style={{...iconStyle, color: '#ef4444'}} />;
      case 'image': return <Image style={{...iconStyle, color: '#3b82f6'}} />;
      case 'video': return <Video style={{...iconStyle, color: '#a855f7'}} />;
      case 'audio': return <Music style={{...iconStyle, color: '#22c55e'}} />;
      default: return <File style={{...iconStyle, color: '#9ca3af'}} />;
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setTimeout(() => {
      const newFile = {
        name: file.name,
        type: file.type.split('/')[0] || 'file',
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        merkleRoot: '0x' + Math.random().toString(16).substr(2, 8) + '...' + Math.random().toString(16).substr(2, 4),
      };
      setFiles([newFile, ...files]);
      setUploading(false);
    }, 2000);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #0f172a, #581c87, #0f172a)',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    },
    header: {
      background: 'rgba(0, 0, 0, 0.3)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
    },
    headerContent: {
      maxWidth: '100%',
      margin: '0 auto',
      padding: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    title: {
      fontSize: '30px',
      fontWeight: 'bold',
      color: 'white',
      margin: 0,
    },
    subtitle: {
      color: '#d8b4fe',
      margin: '8px 0 0 0',
    },
    badge: {
      padding: '6px 16px',
      background: 'rgba(34, 197, 94, 0.2)',
      color: '#86efac',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '500',
    },
    mainContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '32px 24px',
    },
    card: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(12px)',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '32px',
      border: '1px solid rgba(168, 85, 247, 0.2)',
    },
    cardTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    uploadBox: {
      border: '2px dashed rgba(168, 85, 247, 0.5)',
      borderRadius: '12px',
      padding: '48px 24px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s',
      position: 'relative',
    },
    uploadText: {
      color: 'white',
      fontSize: '18px',
      marginBottom: '8px',
    },
    uploadSubtext: {
      color: '#d8b4fe',
      fontSize: '14px',
    },
    fileItem: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid rgba(168, 85, 247, 0.2)',
      marginBottom: '16px',
    },
    fileHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '16px',
      flexWrap: 'wrap',
      gap: '16px',
    },
    fileInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      flex: '1',
      minWidth: '200px',
    },
    fileName: {
      color: 'white',
      fontWeight: '500',
      marginBottom: '4px',
    },
    fileDetails: {
      display: 'flex',
      gap: '12px',
      color: '#d8b4fe',
      fontSize: '13px',
    },
    buttonGroup: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
    },
    button: {
      padding: '10px 16px',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      transition: 'all 0.2s',
      fontWeight: '500',
    },
    hashButton: {
      background: 'rgba(168, 85, 247, 0.2)',
      color: '#d8b4fe',
    },
    downloadButton: {
      background: 'rgba(59, 130, 246, 0.2)',
      color: '#93c5fd',
    },
    shareButton: {
      background: 'rgba(34, 197, 94, 0.2)',
      color: '#86efac',
    },
    merkleSection: {
      paddingTop: '16px',
      borderTop: '1px solid rgba(168, 85, 247, 0.2)',
    },
    merkleLabel: {
      color: '#c084fc',
      fontSize: '12px',
      marginBottom: '4px',
    },
    merkleValue: {
      color: '#d8b4fe',
      fontSize: '13px',
      fontFamily: 'monospace',
    },
    footer: {
      marginTop: '48px',
      textAlign: 'center',
      color: '#d8b4fe',
      fontSize: '14px',
    },
    footerLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '16px',
      fontSize: '12px',
      marginTop: '12px',
      flexWrap: 'wrap',
    },
    link: {
      color: '#d8b4fe',
      textDecoration: 'none',
    },
    progressBox: {
      marginTop: '20px',
      background: 'rgba(168, 85, 247, 0.1)',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid rgba(168, 85, 247, 0.3)',
    },
    progressText: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: 'white',
      marginBottom: '12px',
    },
    progressBarOuter: {
      width: '100%',
      background: 'rgba(139, 92, 246, 0.2)',
      borderRadius: '8px',
      height: '8px',
      overflow: 'hidden',
    },
    progressBarInner: {
      background: 'linear-gradient(to right, #a855f7, #ec4899)',
      height: '100%',
      width: '70%',
      borderRadius: '8px',
      animation: 'pulse 1.5s ease-in-out infinite',
    },
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div>
            <h1 style={styles.title}>Shelby Storage</h1>
            <p style={styles.subtitle}>Decentralized File Storage on Aptos</p>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: '13px', color: '#d8b4fe', marginBottom: '6px'}}>Network</div>
            <div style={styles.badge}>Shelbynet</div>
          </div>
        </div>
      </div>

      <div style={styles.mainContent}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            <Upload style={{width: '24px', height: '24px', color: '#c084fc'}} />
            Upload to Shelby
          </h2>
          
          <label style={{display: 'block', cursor: 'pointer'}}>
            <div style={styles.uploadBox}>
              <input 
                type="file" 
                onChange={handleFileUpload} 
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  top: 0,
                  left: 0,
                  opacity: 0,
                  cursor: 'pointer',
                }}
                disabled={uploading}
              />
              <Upload style={{width: '48px', height: '48px', color: '#c084fc', margin: '0 auto 16px'}} />
              <p style={styles.uploadText}>
                {uploading ? 'Uploading to Shelby...' : 'Click to upload or drag and drop'}
              </p>
              <p style={styles.uploadSubtext}>
                Your files are stored on Shelby's decentralized network
              </p>
            </div>
          </label>

          {uploading && (
            <div style={styles.progressBox}>
              <div style={styles.progressText}>
                <div style={{
                  border: '3px solid rgba(192, 132, 252, 0.3)',
                  borderTop: '3px solid #c084fc',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  animation: 'spin 1s linear infinite',
                }}></div>
                <span>Processing upload...</span>
              </div>
              <div style={styles.progressBarOuter}>
                <div style={styles.progressBarInner}></div>
              </div>
            </div>
          )}
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            <FileText style={{width: '24px', height: '24px', color: '#c084fc'}} />
            Your Files ({files.length})
          </h2>

          {files.length === 0 ? (
            <div style={{textAlign: 'center', padding: '40px', color: '#d8b4fe'}}>
              <File style={{width: '64px', height: '64px', margin: '0 auto 16px', opacity: 0.5}} />
              <p>No files uploaded yet. Upload your first file!</p>
            </div>
          ) : (
            <div>
              {files.map((file, index) => (
                <div key={index} style={styles.fileItem}>
                  <div style={styles.fileHeader}>
                    <div style={styles.fileInfo}>
                      {getFileIcon(file.type)}
                      <div style={{flex: 1}}>
                        <h3 style={styles.fileName}>{file.name}</h3>
                        <div style={styles.fileDetails}>
                          <span>{file.size}</span>
                          <span>•</span>
                          <span>Uploaded {file.uploadedAt}</span>
                        </div>
                      </div>
                    </div>

                    <div style={styles.buttonGroup}>
                      <button 
                        onClick={() => copyToClipboard(file.merkleRoot, index)}
                        style={{...styles.button, ...styles.hashButton}}
                        onMouseEnter={(e) => e.target.style.background = 'rgba(168, 85, 247, 0.3)'}
                        onMouseLeave={(e) => e.target.style.background = 'rgba(168, 85, 247, 0.2)'}
                      >
                        {copiedIndex === index ? (
                          <>
                            <Check style={{width: '16px', height: '16px'}} />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy style={{width: '16px', height: '16px'}} />
                            Hash
                          </>
                        )}
                      </button>
                      
                      <button 
                        style={{...styles.button, ...styles.downloadButton}}
                        onMouseEnter={(e) => e.target.style.background = 'rgba(59, 130, 246, 0.3)'}
                        onMouseLeave={(e) => e.target.style.background = 'rgba(59, 130, 246, 0.2)'}
                      >
                        <Download style={{width: '16px', height: '16px'}} />
                        Download
                      </button>
                      
                      <button 
                        style={{...styles.button, ...styles.shareButton}}
                        onMouseEnter={(e) => e.target.style.background = 'rgba(34, 197, 94, 0.3)'}
                        onMouseLeave={(e) => e.target.style.background = 'rgba(34, 197, 94, 0.2)'}
                      >
                        <ExternalLink style={{width: '16px', height: '16px'}} />
                        Share
                      </button>
                    </div>
                  </div>

                  <div style={styles.merkleSection}>
                    <div style={styles.merkleLabel}>Merkle Root:</div>
                    <div style={styles.merkleValue}>{file.merkleRoot}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={styles.footer}>
          <p style={{marginBottom: '8px'}}>Built with Shelby Protocol • Powered by Aptos Blockchain</p>
          <div style={styles.footerLinks}>
            <a href="https://docs.shelby.xyz" style={styles.link}>Documentation</a>
            <span>•</span>
            <a href="https://github.com/shelby/shelby-quickstart" style={styles.link}>GitHub</a>
            <span>•</span>
            <a href="https://explorer.shelby.xyz" style={styles.link}>Explorer</a>
          </div>
        </div>
      </div>
    </div>
  );
}
ENDOFFILE
