import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  TN_INTERSTATE_WATER_DISPUTES,
  CONSTITUTIONAL_WATER_PROVISIONS,
  TN_INTERSTATE_WATER_QUIZ,
  RiverWaterDispute,
} from '../../data/interStateWaterData';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  Waves,
  Scale,
  Calendar,
  Building,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  HelpCircle,
  ChevronRight,
  ShieldAlert,
  Search,
  X,
  MapPin,
} from 'lucide-react';

interface InterStateWaterModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const InterStateWaterModal: React.FC<InterStateWaterModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'disputes' | 'constitution' | 'cauvery_flow' | 'quiz'>('disputes');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDisputeId, setSelectedDisputeId] = useState<string>(TN_INTERSTATE_WATER_DISPUTES[0].id);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  const activeDispute = useMemo(() => {
    return (
      TN_INTERSTATE_WATER_DISPUTES.find((d) => d.id === selectedDisputeId) ||
      TN_INTERSTATE_WATER_DISPUTES[0]
    );
  }, [selectedDisputeId]);

  if (!isOpen) return null;

  const handleCopyCitation = (dispute: RiverWaterDispute) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');

    const text = `[TN INTER-STATE WATER DISPUTE DOSSIER - UNIT 5 & 9]
Dispute: ${dispute.riverNameEn} (${dispute.riverNameTa})
Riparian States: ${dispute.riparianStatesEn}
Historic Origin: ${dispute.historicOriginEn}
Key Agreements: ${dispute.keyAgreements.map((a) => `${a.year} - ${a.titleEn}: ${a.detailsEn}`).join('; ')}
Tribunal & Court Milestones: ${dispute.tribunalAndCourtMilestones.map((m) => `${m.year} (${m.bodyEn}): ${m.verdictEn}`).join('; ')}
Present Statutory Status: ${dispute.presentStatusEn}
TNPSC Pitfall: ${dispute.trapQuestion.questionEn} -> ${dispute.trapQuestion.trapNoteEn}`;

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedItem(dispute.id);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const handleSelectQuizOption = (qId: string, optIndex: number, correctIndex: number) => {
    if (quizAnswers[qId] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIndex }));
    setShowExplanations((prev) => ({ ...prev, [qId]: true }));

    if (optIndex === correctIndex) {
      arcadeAudio.play('correct');
      arcadeAudio.haptic('success');
    } else {
      arcadeAudio.play('incorrect');
      arcadeAudio.haptic('warning');
    }
  };

  const modalContent = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: asPage ? '100%' : '90vh',
        maxHeight: asPage ? 'none' : '900px',
        backgroundColor: '#0B101E',
        color: '#F8FAFC',
        borderRadius: asPage ? '0px' : '16px',
        border: asPage ? 'none' : '3px solid #000',
        boxShadow: asPage ? 'none' : '8px 8px 0px #000',
        overflow: 'hidden',
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          backgroundColor: '#0F172A',
          borderBottom: '2.5px solid #1E293B',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              backgroundColor: '#0284C7',
              border: '2px solid #000',
              boxShadow: '3px 3px 0px #000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}
          >
            🌊
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 900,
                  margin: 0,
                  color: '#F8FAFC',
                  letterSpacing: '-0.02em',
                }}
              >
                {isTamil ? 'மாநிலங்களுக்கிடையேயான நதிநீர் தாவாக்கள் & CWMA' : 'Inter-State River Water Disputes & CWMA'}
              </h2>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(2, 132, 199, 0.2)',
                  color: '#38BDF8',
                  border: '1.5px solid #0284C7',
                }}
              >
                Units 3, 5 & 9
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#94A3B8' }}>
              {isTamil
                ? 'காவிரி (CWDT 2007, உச்ச நீதிமன்றம் 2018 & பிலிகுண்டுலு), முல்லைப் பெரியாறு (1886 குத்தகை & 142 அடி) மற்றும் பிரிவு 262'
                : 'Cauvery (CWDT 2007, SC 2018 & Biligundlu), Mullaperiyar (1886 Lease & 142 ft) & Article 262'}
            </p>
          </div>
        </div>

        {!asPage && (
          <button
            onClick={() => {
              arcadeAudio.play('click');
              onClose();
            }}
            aria-label="Close dialog"
            style={{
              minHeight: '44px',
              minWidth: '44px',
              padding: '8px 14px',
              backgroundColor: '#1E293B',
              color: '#F8FAFC',
              border: '2px solid #000',
              borderRadius: '10px',
              boxShadow: '3px 3px 0px #000',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <X size={16} />
            <span>{isTamil ? 'மூடு' : 'Close'}</span>
          </button>
        )}
      </div>

      {/* Navigation Tabs */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '12px 20px',
          backgroundColor: '#0F172A',
          borderBottom: '2px solid #1E293B',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {[
            { id: 'disputes', labelEn: 'Major River Disputes', labelTa: 'முக்கிய நதிநீர் தாவாக்கள்', icon: '🌊' },
            { id: 'cauvery_flow', labelEn: 'Cauvery 740 TMC Allocation', labelTa: 'காவிரி 740 TMC ஒதுக்கீடு', icon: '📊' },
            { id: 'constitution', labelEn: 'Article 262 & Legal Framework', labelTa: 'பிரிவு 262 & சட்ட கட்டமைப்பு', icon: '⚖️' },
            { id: 'quiz', labelEn: 'Disputes Exam Quiz', labelTa: 'நதிநீர் மாதிரி வினாடிவினா', icon: '🎯' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                arcadeAudio.play('click');
                setActiveTab(tab.id as any);
              }}
              style={{
                minHeight: '44px',
                padding: '6px 14px',
                backgroundColor: activeTab === tab.id ? '#0284C7' : '#1E293B',
                color: activeTab === tab.id ? '#FFFFFF' : '#CBD5E1',
                border: '2px solid #000',
                borderRadius: '8px',
                boxShadow: activeTab === tab.id ? '3px 3px 0px #000' : 'none',
                fontWeight: 800,
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <span>{tab.icon}</span>
              <span>{isTamil ? tab.labelTa : tab.labelEn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
        {activeTab === 'disputes' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Left Disputes List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase' }}>
                {isTamil ? 'நதிநீர் தாவாக்கள் ஆவணங்கள்' : 'Inter-State Disputes In Focus'}
              </div>

              {TN_INTERSTATE_WATER_DISPUTES.map((dispute) => {
                const isSelected = dispute.id === activeDispute.id;
                return (
                  <div
                    key={dispute.id}
                    onClick={() => {
                      arcadeAudio.play('click');
                      arcadeAudio.haptic('light');
                      setSelectedDisputeId(dispute.id);
                    }}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: isSelected ? '#1E293B' : '#151C33',
                      border: isSelected ? '2.5px solid #0284C7' : '2px solid #1E293B',
                      borderRadius: '10px',
                      boxShadow: isSelected ? '4px 4px 0px #000' : '2px 2px 0px #000',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 900,
                          backgroundColor: '#0284C7',
                          color: '#FFFFFF',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          border: '1px solid #000',
                        }}
                      >
                        Inter-State
                      </span>
                      <span style={{ fontSize: '11px', color: '#94A3B8' }}>{dispute.riparianStatesEn.split(',')[0]}</span>
                    </div>

                    <h4 style={{ margin: '0 0 2px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                      {isTamil ? dispute.riverNameTa : dispute.riverNameEn}
                    </h4>
                    <p style={{ margin: 0, fontSize: '11px', color: '#94A3B8' }}>
                      {isTamil ? dispute.presentStatusTa : dispute.presentStatusEn}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Detailed Dossier */}
            <div
              style={{
                padding: '20px',
                backgroundColor: '#151C33',
                border: '2.5px solid #000',
                borderRadius: '14px',
                boxShadow: '5px 5px 0px #000',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: '6px',
                      backgroundColor: '#0284C7',
                      color: '#FFFFFF',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                    }}
                  >
                    Official Inter-State Dossier
                  </span>
                  <h3 style={{ margin: '8px 0 2px 0', fontSize: '18px', fontWeight: 900, color: '#F8FAFC' }}>
                    {isTamil ? activeDispute.riverNameTa : activeDispute.riverNameEn}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: 700 }}>
                    {isTamil ? `பங்கேற்கும் மாநிலங்கள்: ${activeDispute.riparianStatesTa}` : `Riparian States: ${activeDispute.riparianStatesEn}`}
                  </div>
                </div>

                <button
                  onClick={() => handleCopyCitation(activeDispute)}
                  style={{
                    minHeight: '44px',
                    padding: '8px 14px',
                    backgroundColor: copiedItem === activeDispute.id ? '#10B981' : '#1E293B',
                    color: '#FFFFFF',
                    border: '2px solid #000',
                    borderRadius: '8px',
                    boxShadow: '3px 3px 0px #000',
                    fontWeight: 800,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {copiedItem === activeDispute.id ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedItem === activeDispute.id ? (isTamil ? 'நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTamil ? 'Mains மேற்கோள் நகல்' : 'Copy Mains Citation')}</span>
                </button>
              </div>

              {/* Geographic Origin */}
              <div
                style={{
                  padding: '10px 14px',
                  backgroundColor: '#0F172A',
                  border: '1.5px solid #1E293B',
                  borderRadius: '8px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={13} /> {isTamil ? 'புவியியல் உற்பத்தி & வழித்தடம்' : 'Geographic Origin & Drainage'}
                </div>
                <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '2px', lineHeight: '1.4' }}>
                  {isTamil ? activeDispute.historicOriginTa : activeDispute.historicOriginEn}
                </div>
              </div>

              {/* Historic Agreements */}
              <div>
                <h4 style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 800, color: '#F8FAFC' }}>
                  {isTamil ? 'வரலாற்று நதிநீர் ஒப்பந்தங்கள்:' : 'Key Historic Agreements & Treaties:'}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {activeDispute.keyAgreements.map((agr, aIdx) => (
                    <div
                      key={aIdx}
                      style={{
                        padding: '10px 12px',
                        backgroundColor: 'rgba(2, 132, 199, 0.08)',
                        border: '1px solid rgba(2, 132, 199, 0.25)',
                        borderRadius: '6px',
                        fontSize: '12px',
                      }}
                    >
                      <div style={{ color: '#38BDF8', fontWeight: 800, marginBottom: '2px' }}>
                        {agr.year} • {isTamil ? agr.titleTa : agr.titleEn}
                      </div>
                      <div style={{ color: '#CBD5E1', lineHeight: '1.4' }}>
                        {isTamil ? agr.detailsTa : agr.detailsEn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tribunal & Court Verdicts */}
              <div>
                <h4 style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 800, color: '#F8FAFC' }}>
                  {isTamil ? 'தீர்ப்பாய & உச்ச நீதிமன்ற மைல்கற்கள்:' : 'Tribunal & Judicial Verdict Milestones:'}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {activeDispute.tribunalAndCourtMilestones.map((mil, mIdx) => (
                    <div
                      key={mIdx}
                      style={{
                        padding: '10px 12px',
                        backgroundColor: '#0F172A',
                        borderLeft: '3px solid #38BDF8',
                        borderRadius: '4px',
                        fontSize: '12px',
                      }}
                    >
                      <div style={{ color: '#F8FAFC', fontWeight: 800, marginBottom: '2px' }}>
                        {mil.year}: {isTamil ? mil.bodyTa : mil.bodyEn}
                      </div>
                      <div style={{ color: '#94A3B8', lineHeight: '1.4' }}>
                        {isTamil ? mil.verdictTa : mil.verdictEn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exam Trap Note */}
              <div
                style={{
                  padding: '12px',
                  backgroundColor: '#FEF3C7',
                  color: '#78350F',
                  border: '2px solid #000',
                  borderRadius: '8px',
                  boxShadow: '3px 3px 0px #000',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 900, marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <HelpCircle size={14} color="#B45309" />
                  <span>{isTamil ? 'TNPSC தேர்வுப் பொறி' : 'TNPSC Exam Trap'}</span>
                </div>
                <div style={{ fontSize: '12px', fontWeight: 800, marginBottom: '2px' }}>
                  {isTamil ? activeDispute.trapQuestion.questionTa : activeDispute.trapQuestion.questionEn}
                </div>
                <div style={{ fontSize: '12px', lineHeight: '1.4' }}>
                  {isTamil ? activeDispute.trapQuestion.trapNoteTa : activeDispute.trapQuestion.trapNoteEn}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cauvery_flow' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '850px', margin: '0 auto' }}>
            <div
              style={{
                padding: '16px',
                backgroundColor: 'rgba(2, 132, 199, 0.1)',
                border: '2px solid #0284C7',
                borderRadius: '12px',
              }}
            >
              <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', color: '#38BDF8', fontWeight: 900 }}>
                {isTamil ? 'காவிரி நதிநீர் பங்கீடு (740 TMC ஒதுக்கீடு ஒப்பீடு)' : 'Cauvery Basin 740 TMC Allocation Comparison'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? '2007-ஆம் ஆண்டு காவிரி நடுவர் மன்ற இறுதித் தீர்ப்பு மற்றும் 2018-ஆம் ஆண்டு உச்ச நீதிமன்றத் தீர்ப்பு இடையேயான நீர் ஒதுக்கீடு ஒப்பீடு.'
                  : 'Official comparison between the 2007 CWDT Final Award and the 2018 Supreme Court Verdict (CJI Dipak Misra bench).'}
              </p>
            </div>

            <div
              style={{
                overflowX: 'auto',
                backgroundColor: '#151C33',
                border: '2.5px solid #000',
                borderRadius: '12px',
                boxShadow: '4px 4px 0px #000',
              }}
            >
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#0F172A', borderBottom: '2px solid #334155' }}>
                    <th style={{ padding: '12px', color: '#94A3B8' }}>{isTamil ? 'பயனாளி / பங்குதாரர்' : 'State / Stakeholder'}</th>
                    <th style={{ padding: '12px', color: '#38BDF8' }}>{isTamil ? '2007 தீர்ப்பாய ஆணை' : '2007 CWDT Award'}</th>
                    <th style={{ padding: '12px', color: '#10B981' }}>{isTamil ? '2018 உச்ச நீதிமன்றத் தீர்ப்பு' : '2018 Supreme Court'}</th>
                    <th style={{ padding: '12px', color: '#F59E0B' }}>{isTamil ? 'மாறுதல் / காரணம்' : 'Variation / Key Note'}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { stateEn: 'Tamil Nadu', stateTa: 'தமிழ்நாடு', cwdt: '419.00 TMC', sc: '404.25 TMC', noteEn: '-14.75 TMC transferred to Bengaluru drinking water', noteTa: 'பெங்களூரு குடிநீருக்காக 14.75 டி.எம்.சி குறைக்கப்பட்டது' },
                    { stateEn: 'Karnataka', stateTa: 'கர்நாடகா', cwdt: '270.00 TMC', sc: '284.75 TMC', noteEn: '+14.75 TMC increased for urban drinking need', noteTa: '+14.75 டி.எம்.சி நகர்ப்புற குடிநீருக்காக கூட்டப்பட்டது' },
                    { stateEn: 'Kerala', stateTa: 'கேரளா', cwdt: '30.00 TMC', sc: '30.00 TMC', noteEn: 'Unchanged (Bhavani, Kabini, Pambar sub-basins)', noteTa: 'மாற்றமில்லை (பவானி, கபினி, பாம்பாறு வடிநிலம்)' },
                    { stateEn: 'Puducherry (UT)', stateTa: 'புதுச்சேரி', cwdt: '7.00 TMC', sc: '7.00 TMC', noteEn: 'Unchanged (Karaikal region tail-end agriculture)', noteTa: 'மாற்றமில்லை (காரைக்கால் பகுதி கடைமடை பாசனம்)' },
                    { stateEn: 'Environmental Protection', stateTa: 'சுற்றுச்சூழல் ஓட்டம்', cwdt: '10.00 TMC', sc: '10.00 TMC', noteEn: 'Minimum ecological flow preservation', noteTa: 'நதியின் சூழலியல் பாதுகாப்பு ஓட்டம்' },
                    { stateEn: 'Inevitable Sea Run-off', stateTa: 'கடலில் கலக்கும் நீர்', cwdt: '4.00 TMC', sc: '4.00 TMC', noteEn: 'Unavoidable natural drainage to Bay of Bengal', noteTa: 'வங்கக் கடலில் கலக்கும் தவிர்க்க முடியாத நீர்' },
                    { stateEn: 'Total Cauvery Basin Yield', stateTa: 'காவிரி வடிநில மொத்த நீர்', cwdt: '740.00 TMC', sc: '740.00 TMC', noteEn: 'Assessed at 50% dependable yield', noteTa: '50% நம்பகத்தன்மை கொண்ட மொத்த நீர் இருப்பு' },
                  ].map((row, rIdx) => (
                    <tr key={rIdx} style={{ borderBottom: '1px solid #1E293B' }}>
                      <td style={{ padding: '12px', fontWeight: 800, color: '#F8FAFC' }}>
                        {isTamil ? row.stateTa : row.stateEn}
                      </td>
                      <td style={{ padding: '12px', color: '#38BDF8', fontWeight: 700 }}>{row.cwdt}</td>
                      <td style={{ padding: '12px', color: '#10B981', fontWeight: 700 }}>{row.sc}</td>
                      <td style={{ padding: '12px', color: '#94A3B8' }}>{isTamil ? row.noteTa : row.noteEn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              style={{
                padding: '12px 16px',
                backgroundColor: '#0F172A',
                borderLeft: '4px solid #10B981',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#CBD5E1',
              }}
            >
              <strong>{isTamil ? 'பிலிகுண்டுலு மாதாந்திர விநியோகம்: ' : 'Biligundlu Monthly Delivery Quota: '}</strong>
              {isTamil
                ? 'வழக்கமான ஆண்டில் கர்நாடகா பிலிகுண்டுலு அளவீட்டு மையத்தில் 177.25 டி.எம்.சி தண்ணீரை மாத வாரியாக (ஜூன் முதல் மே வரை) தமிழகத்திற்கு திறந்துவிட வேண்டும்.'
                : 'In a normal water year, Karnataka must ensure 177.25 TMC is delivered at Biligundlu inter-state gauge from June to May, monitored continuously by CWRC.'}
            </div>
          </div>
        )}

        {activeTab === 'constitution' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '850px', margin: '0 auto' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(2, 132, 199, 0.1)',
                border: '2px solid #0284C7',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '15px', color: '#38BDF8', fontWeight: 800 }}>
                {isTamil ? 'அரசியலமைப்பு விதிகள் & நதிநீர் சட்டங்கள்' : 'Constitutional Articles & Statutory Acts Framework'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'பிரிவு 262, மத்திய பட்டியல் 56, மாநில பட்டியல் 17 மற்றும் மாநிலங்களுக்கு இடையேயான நதிநீர் தாவா சட்டம் 1956.'
                  : 'Constitutional allocation of powers between Union and States, Article 262 dispute resolution, and ISRWD Act 1956.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
              {CONSTITUTIONAL_WATER_PROVISIONS.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '16px',
                    backgroundColor: '#151C33',
                    border: '2px solid #1E293B',
                    borderRadius: '12px',
                    boxShadow: '3px 3px 0px #000',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 900,
                        backgroundColor: '#0284C7',
                        color: '#FFFFFF',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1px solid #000',
                      }}
                    >
                      {item.article}
                    </span>
                    <span style={{ fontSize: '11px', color: '#38BDF8', fontWeight: 700 }}>{item.keyCaseLaw}</span>
                  </div>

                  <h4 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                    {isTamil ? item.titleTa : item.titleEn}
                  </h4>

                  <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                    {isTamil ? item.descriptionTa : item.descriptionEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(2, 132, 199, 0.1)',
                border: '2px solid #0284C7',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#38BDF8', fontWeight: 800 }}>
                {isTamil ? '🎯 TNPSC நதிநீர் தாவாக்கள் மாதிரி வினாடிவினா' : '🎯 TNPSC Inter-State Water Disputes Mock Quiz'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'காவிரி, முல்லைப் பெரியாறு மற்றும் அரசியல் சாசன விதிகள் சார்ந்த முந்தைய தேர்வு வினாக்கள்.'
                  : 'Factual traps testing Supreme Court rulings, TMC allocations, and constitutional articles.'}
              </p>
            </div>

            {TN_INTERSTATE_WATER_QUIZ.map((q, idx) => {
              const userSelected = quizAnswers[q.id];
              const isAnswered = userSelected !== undefined;

              return (
                <div
                  key={q.id}
                  style={{
                    padding: '16px',
                    backgroundColor: '#151C33',
                    border: '2px solid #1E293B',
                    borderRadius: '12px',
                    boxShadow: '3px 3px 0px #000',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        backgroundColor: '#0F172A',
                        color: '#38BDF8',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1px solid #334155',
                      }}
                    >
                      Q{idx + 1} • {q.syllabusUnit}
                    </span>
                  </div>

                  <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#F8FAFC' }}>
                    {isTamil ? q.questionTa : q.questionEn}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
                    {(isTamil ? q.optionsTa : q.optionsEn).map((opt, optIdx) => {
                      let btnBg = '#1E293B';
                      let btnBorder = '2px solid #334155';
                      let textCol = '#E2E8F0';

                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          btnBg = 'rgba(16, 185, 129, 0.2)';
                          btnBorder = '2px solid #10B981';
                          textCol = '#34D399';
                        } else if (userSelected === optIdx) {
                          btnBg = 'rgba(239, 68, 68, 0.2)';
                          btnBorder = '2px solid #EF4444';
                          textCol = '#F87171';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectQuizOption(q.id, optIdx, q.correctIndex)}
                          disabled={isAnswered}
                          style={{
                            minHeight: '44px',
                            padding: '10px 14px',
                            backgroundColor: btnBg,
                            border: btnBorder,
                            borderRadius: '8px',
                            color: textCol,
                            fontSize: '13px',
                            fontWeight: 600,
                            textAlign: 'left',
                            cursor: isAnswered ? 'default' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>
                            {String.fromCharCode(65 + optIdx)}. {opt}
                          </span>
                          {isAnswered && optIdx === q.correctIndex && <CheckCircle2 size={16} color="#10B981" />}
                          {isAnswered && userSelected === optIdx && optIdx !== q.correctIndex && (
                            <XCircle size={16} color="#EF4444" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showExplanations[q.id] && (
                    <div
                      style={{
                        marginTop: '12px',
                        padding: '12px',
                        backgroundColor: '#0F172A',
                        borderLeft: '4px solid #10B981',
                        borderRadius: '6px',
                      }}
                    >
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#10B981', marginBottom: '4px' }}>
                        {isTamil ? 'அதிகாரப்பூர்வ விளக்கக் குறிப்பு:' : 'Statutory Explanation:'}
                      </div>
                      <div style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                        {isTamil ? q.explanationTa : q.explanationEn}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  if (asPage) {
    return <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#0B101E' }}>{modalContent}</div>;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div style={{ width: '100%', maxWidth: '1200px' }}>{modalContent}</div>
    </div>
  );
};
export default InterStateWaterModal;
