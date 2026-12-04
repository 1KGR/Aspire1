import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import {
  offlinePackService,
  AVAILABLE_OFFLINE_PACKS,
  OfflinePackMeta,
  StorageQuotaInfo,
  InstalledPackRecord,
} from '../../services/offlinePackService';

interface OfflineVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const OfflineVaultModal: React.FC<OfflineVaultModalProps> = ({ isOpen, onClose, asPage = false }) => {
  const [quota, setQuota] = useState<StorageQuotaInfo>({
    usedBytes: 0,
    totalBytes: 500 * 1024 * 1024,
    percentUsed: 0,
    isAvailable: true,
  });
  const [installedPacks, setInstalledPacks] = useState<Record<string, InstalledPackRecord>>({});
  const [isSimulatedOffline, setIsSimulatedOffline] = useState<boolean>(false);
  const [isBatchInstalling, setIsBatchInstalling] = useState<boolean>(false);
  const [batchProgress, setBatchProgress] = useState<{ current: number; total: number; title: string }>({
    current: 0,
    total: AVAILABLE_OFFLINE_PACKS.length,
    title: '',
  });
  const [installingPackId, setInstallingPackId] = useState<string | null>(null);
  const [statusNotification, setStatusNotification] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Refresh data on mount or when opened
  const refreshStorageData = async () => {
    const q = await offlinePackService.getStorageQuota();
    setQuota(q);
    setInstalledPacks(offlinePackService.getInstalledPacks());
    setIsSimulatedOffline(offlinePackService.isOfflineSimulated());
  };

  useEffect(() => {
    if (isOpen || asPage) {
      refreshStorageData();
    }
  }, [isOpen, asPage]);

  if (!isOpen && !asPage) return null;

  const showNotification = (msg: string) => {
    setStatusNotification(msg);
    setTimeout(() => {
      setStatusNotification(null);
    }, 3500);
  };

  const handleInstallSingle = async (packId: string) => {
    setInstallingPackId(packId);
    try {
      await offlinePackService.installPack(packId);
      await refreshStorageData();
      showNotification('Pack downloaded and cached successfully / பாடத்தொகுப்பு சேமிக்கப்பட்டது!');
    } catch {
      showNotification('Failed to download pack.');
    } finally {
      setInstallingPackId(null);
    }
  };

  const handleUninstallSingle = async (packId: string) => {
    offlinePackService.uninstallPack(packId);
    await refreshStorageData();
    showNotification('Pack removed from offline cache.');
  };

  const handleInstallAll = async () => {
    setIsBatchInstalling(true);
    try {
      await offlinePackService.installAllPacks((current, total, title) => {
        setBatchProgress({ current, total, title });
      });
      await refreshStorageData();
      showNotification('All 6 syllabus packs downloaded! 100% offline study ready.');
    } catch {
      showNotification('Error during batch download.');
    } finally {
      setIsBatchInstalling(false);
    }
  };

  const handleToggleSimulation = () => {
    const nextVal = offlinePackService.toggleOfflineSimulation();
    setIsSimulatedOffline(nextVal);
    showNotification(
      nextVal
        ? 'Offline Simulation Enabled! App is acting as if there is no internet.'
        : 'Offline Simulation Disabled. Live network restored.'
    );
  };

  const handleExportBackup = () => {
    const jsonStr = offlinePackService.exportOfflineBackup();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aspire1_Offline_Syllabus_Vault_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification('Offline backup exported! Ready to share via Bluetooth or USB.');
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        const ok = offlinePackService.importOfflineBackup(content);
        if (ok) {
          await refreshStorageData();
          showNotification('Offline packs successfully imported from backup file!');
        } else {
          showNotification('Invalid backup file. Could not import.');
        }
      }
    };
    reader.readAsText(file);
    if (e.target) {
      e.target.value = '';
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const totalInstalledCount = Object.keys(installedPacks).length;
  const isAllInstalled = totalInstalledCount === AVAILABLE_OFFLINE_PACKS.length;

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '16px 16px 100px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : {
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(7, 13, 26, 0.85)',
        backdropFilter: 'blur(8px)',
        padding: '1rem',
      }}
      onClick={(e) => {
        if (!asPage && e.target === e.currentTarget) onClose();
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1020px',
          maxHeight: asPage ? 'none' : '92vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          backgroundColor: asPage ? 'transparent' : '#0D1527',
          border: asPage ? 'none' : '3px solid #000000',
          borderRadius: asPage ? '0px' : '16px',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F8FAFC',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.25rem 1.75rem',
            borderBottom: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(90deg, #0B1222 0%, #162444 100%)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.4rem',
              }}
            >
              💾
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#F8FAFC', letterSpacing: '-0.01em' }}>
                  Rural Low-Bandwidth & Offline Data Vault
                </h2>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '6px',
                    backgroundColor: isSimulatedOffline ? '#EF4444' : '#10B981',
                    color: '#000000',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    letterSpacing: '0.04em',
                  }}
                >
                  {isSimulatedOffline ? 'SIMULATED OFFLINE' : 'DEVICE STORAGE ACTIVE'}
                </span>
              </div>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.82rem', color: '#CBD5E1', fontWeight: 600 }}>
                கிராமப்புற இணையமற்ற படிப்புக்களஞ்சியம் • Zero-Data Autonomous Syllabus Packs
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-cyan font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '11px',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <span>←</span>
                <span>முகப்புக்கு திரும்பு (Back)</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',
                  minHeight: '40px',
                  padding: 0,
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
                title="Close"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Notification Toast */}
        {statusNotification && (
          <div
            style={{
              padding: '0.75rem 1.75rem',
              backgroundColor: '#0284C7',
              color: '#FFFFFF',
              fontSize: '0.85rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '3px solid #000000',
              boxShadow: '0 4px 0px #000000',
            }}
          >
            <span>{statusNotification}</span>
            <button
              onClick={() => setStatusNotification(null)}
              style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '32px', minHeight: '32px' }}
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Content Body */}
        <div style={{ padding: '1.5rem 1.75rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Storage & Quick Actions Card */}
          <div
            className="codedex-card"
            style={{
              backgroundColor: '#111C34',
              border: '3px solid #000000',
              borderRadius: '12px',
              boxShadow: '5px 5px 0px #000000',
              padding: '1.25rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {/* Storage Gauge */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#E2E8F0' }}>
                  Device Storage Quota (சாதன சேமிப்பளவு)
                </span>
                <span style={{ fontSize: '0.8rem', color: '#38BDF8', fontWeight: 900 }}>
                  {formatBytes(quota.usedBytes)} / {formatBytes(quota.totalBytes)} ({quota.percentUsed}%)
                </span>
              </div>
              <div
                style={{
                  height: '14px',
                  backgroundColor: '#070D1A',
                  borderRadius: '999px',
                  overflow: 'hidden',
                  position: 'relative',
                  border: '2px solid #000000',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)',
                }}
              >
                <div
                  className="codedex-stripes"
                  style={{
                    height: '100%',
                    width: `${Math.max(3, quota.percentUsed)}%`,
                    background: 'linear-gradient(90deg, #0EA5E9, #38BDF8)',
                    borderRadius: '999px',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
              <p style={{ margin: '0.55rem 0 0 0', fontSize: '0.78rem', color: '#94A3B8', fontWeight: 600 }}>
                {totalInstalledCount} of {AVAILABLE_OFFLINE_PACKS.length} syllabus modules installed locally.
              </p>
            </div>

            {/* Offline Simulator & 1-Click Batch Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  onClick={handleInstallAll}
                  disabled={isBatchInstalling || isAllInstalled}
                  className={isAllInstalled ? "codedex-btn codedex-btn-dark" : "codedex-btn codedex-btn-cyan"}
                  style={{
                    flex: 1,
                    minWidth: '180px',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    cursor: isAllInstalled || isBatchInstalling ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                  }}
                >
                  {isBatchInstalling ? (
                    <span>⏳ Downloading {batchProgress.current}/{batchProgress.total}...</span>
                  ) : isAllInstalled ? (
                    <span>✓ All Packs Downloaded</span>
                  ) : (
                    <span>📥 Download All 6 Packs (1-Click)</span>
                  )}
                </button>

                <button
                  onClick={handleToggleSimulation}
                  className={isSimulatedOffline ? "codedex-btn" : "codedex-btn codedex-btn-dark"}
                  style={{
                    padding: '0.75rem 0.95rem',
                    borderRadius: '8px',
                    backgroundColor: isSimulatedOffline ? '#EF4444' : undefined,
                    color: isSimulatedOffline ? '#000000' : undefined,
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                  title="Simulate offline field environment"
                >
                  <span>{isSimulatedOffline ? '🔴 End Offline Test' : '📡 Simulate Offline'}</span>
                </button>
              </div>

              {/* P2P Share & Restore Buttons */}
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <button
                  onClick={handleExportBackup}
                  className="codedex-btn codedex-btn-dark"
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                  title="Export offline database as JSON for pen-drive / Bluetooth sharing"
                >
                  <span>📤 Export P2P File</span>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="codedex-btn codedex-btn-dark"
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                  title="Import offline packs from a classmate's backup file"
                >
                  <span>📥 Import File</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  style={{ display: 'none' }}
                  onChange={handleImportFileChange}
                />
              </div>
            </div>
          </div>

          {/* Individual Available Packs List */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '8px' }}>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#F8FAFC' }}>
                Offline Syllabus Modules & Digital Archives (பாடப்பிரிவுகள்)
              </h3>
              <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 600 }}>
                All packs are verified against official TNPSC syllabus standards
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {AVAILABLE_OFFLINE_PACKS.map((pack: OfflinePackMeta) => {
                const isInstalled = Boolean(installedPacks[pack.id]);
                const isThisInstalling = installingPackId === pack.id;

                return (
                  <div
                    key={pack.id}
                    className="codex-cartridge-3d codedex-card"
                    style={{
                      backgroundColor: isInstalled ? '#0F1C33' : '#0B1222',
                      border: isInstalled ? '3px solid #38BDF8' : '3px solid #000000',
                      boxShadow: isInstalled ? '5px 5px 0px #38BDF8' : '4px 4px 0px #000000',
                      borderRadius: '12px',
                      padding: '1.1rem 1.3rem 1.1rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      position: 'relative',
                    }}
                  >
                    {/* 3D Physical Cartridge Spine Strip */}
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '8px',
                        backgroundColor: isInstalled ? '#38BDF8' : '#334155',
                        borderRight: '1px solid #000000',
                        boxShadow: 'inset -2px 0 3px rgba(0,0,0,0.5)',
                      }}
                    />

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 900,
                            padding: '0.2rem 0.55rem',
                            borderRadius: '5px',
                            backgroundColor: '#0F172A',
                            color: '#38BDF8',
                            fontFamily: 'monospace',
                            border: '2px solid #000000',
                            boxShadow: '2px 2px 0px #000000',
                          }}
                        >
                          {pack.code}
                        </span>
                        <h4 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 800, color: '#F8FAFC' }}>
                          {pack.titleEn}
                        </h4>
                        {isInstalled && (
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 900,
                              color: '#000000',
                              backgroundColor: '#34D399',
                              padding: '0.2rem 0.55rem',
                              borderRadius: '5px',
                              border: '2px solid #000000',
                              boxShadow: '2px 2px 0px #000000',
                            }}
                          >
                            ✓ INSTALLED
                          </span>
                        )}
                      </div>

                      <div style={{ fontSize: '0.82rem', color: '#FDE68A', fontWeight: 700, marginBottom: '0.25rem' }}>
                        {pack.titleTa}
                      </div>

                      <p style={{ margin: 0, fontSize: '0.78rem', color: '#CBD5E1', lineHeight: 1.4 }}>
                        {pack.descriptionEn}
                      </p>

                      <div style={{ marginTop: '0.55rem', display: 'flex', gap: '0.85rem', fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600 }}>
                        <span>
                          📦 {pack.itemCount} {pack.itemUnitEn} ({pack.itemUnitTa})
                        </span>
                        <span>•</span>
                        <span>💾 Approx {formatBytes(pack.estimatedSizeBytes)}</span>
                        <span>•</span>
                        <span>🏷️ Ver {pack.version}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      {isInstalled ? (
                        <>
                          <button
                            onClick={() => handleInstallSingle(pack.id)}
                            disabled={isThisInstalling}
                            className="codedex-btn codedex-btn-dark"
                            style={{
                              padding: '0.55rem 0.95rem',
                              borderRadius: '6px',
                              fontSize: '0.78rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                              color: '#38BDF8',
                            }}
                            title="Re-download / update pack"
                          >
                            {isThisInstalling ? 'Updating...' : '🔄 Update'}
                          </button>
                          <button
                            onClick={() => handleUninstallSingle(pack.id)}
                            className="codedex-btn codedex-btn-dark"
                            style={{
                              padding: '0.55rem 0.85rem',
                              borderRadius: '6px',
                              fontSize: '0.78rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                              color: '#F87171',
                            }}
                            title="Free device space"
                          >
                            🗑️
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleInstallSingle(pack.id)}
                          disabled={isThisInstalling}
                          className="codedex-btn codedex-btn-cyan"
                          style={{
                            padding: '0.65rem 1.15rem',
                            borderRadius: '8px',
                            fontSize: '0.82rem',
                            fontWeight: 900,
                            cursor: isThisInstalling ? 'default' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                          }}
                        >
                          {isThisInstalling ? 'Downloading...' : '📥 Download'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '1rem 1.75rem',
            borderTop: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#090F1C',
            fontSize: '0.78rem',
            color: '#94A3B8',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span style={{ fontWeight: 600 }}>
            🏛️ Tamil Nadu Public Service Commission syllabus parity • Zero cellular data consumed when browsing installed packs.
          </span>
          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-gold"
            style={{
              padding: '0.55rem 1.35rem',
              borderRadius: '8px',
              fontSize: '0.84rem',
              fontWeight: 900,
              cursor: 'pointer',
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
