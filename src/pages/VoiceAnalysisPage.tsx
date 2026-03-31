import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProgressStepper } from '../components/ProgressStepper';
import { UploadRecordStep } from '../components/VoiceAnalysis/UploadRecordStep';
import { PreviewStep } from '../components/VoiceAnalysis/PreviewStep';
import { SubmitStep } from '../components/VoiceAnalysis/SubmitStep';
import { CompletionModal } from '../components/CompletionModal';
import { useAnalysis } from '../context/useAnalysis';
import { useAuth } from '../context/useAuth';
const steps = [
{
  number: 1,
  label: 'Upload/Record',
  description: 'Voice sample'
},
{
  number: 2,
  label: 'Preview',
  description: 'Review your recording'
},
{
  number: 3,
  label: 'Submit',
  description: 'Confirm and analyze'
}];

export function VoiceAnalysisPage() {
  const navigate = useNavigate();
  const { completeAnalysis } = useAnalysis();
  const { userProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  useEffect(() => {
    if (!userProfile) {
      navigate('/patient-info', {
        state: {
          analysisType: 'voice'
        }
      });
    }
  }, [userProfile, navigate]);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const handleSubmit = () => {
    completeAnalysis('voice', {
      audioFile,
      recordingDuration,
      timestamp: new Date()
    });
    setShowCompletionModal(true);
  };
  if (!userProfile) return null;
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">Voice Analysis</h1>
          <p className="text-gray-400 text-lg">
            Record or upload your voice sample for Parkinson's disease
            prediction analysis.
          </p>
        </div>

        <ProgressStepper steps={steps} currentStep={currentStep} />

        {currentStep === 1 &&
        <UploadRecordStep
          onFileSelect={setAudioFile}
          onRecordingComplete={setRecordingDuration}
          onNext={() => setCurrentStep(2)}
          onPrevious={() => navigate('/')}
          hasData={!!audioFile || recordingDuration > 0} />

        }

        {currentStep === 2 &&
        <PreviewStep
          fileName={audioFile?.name || 'Recorded Audio'}
          fileType={audioFile?.type || 'audio/webm'}
          fileSize={
          audioFile ?
          `${(audioFile.size / 1024).toFixed(2)} KB` :
          '227.64 KB'
          }
          onNext={() => setCurrentStep(3)}
          onPrevious={() => setCurrentStep(1)} />

        }

        {currentStep === 3 &&
        <SubmitStep
          patientName={userProfile.name}
          age={userProfile.age}
          gender={userProfile.gender}
          testDuration={recordingDuration ? `${recordingDuration}s` : '14s'}
          audioInfo={
          audioFile ?
          `${audioFile.name} (${(audioFile.size / 1024).toFixed(2)} KB)` :
          'Recording (14s)'
          }
          onSubmit={handleSubmit}
          onPrevious={() => setCurrentStep(2)} />

        }
      </div>

      <CompletionModal
        isOpen={showCompletionModal}
        onClose={() => setShowCompletionModal(false)}
        completedType="voice" />
      
    </div>);

}