import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProgressStepper } from '../components/ProgressStepper';
import { UploadRecordStep } from '../components/GaitAnalysis/UploadRecordStep';
import { PreviewStep } from '../components/GaitAnalysis/PreviewStep';
import { SubmitStep } from '../components/GaitAnalysis/SubmitStep';
import { CompletionModal } from '../components/CompletionModal';
import { useAnalysis } from '../context/useAnalysis';
import { useAuth } from '../context/useAuth';
const steps = [
{
  number: 1,
  label: 'Upload/Record',
  description: 'Gait video'
},
{
  number: 2,
  label: 'Preview',
  description: 'Review your video'
},
{
  number: 3,
  label: 'Submit',
  description: 'Confirm and analyze'
}];

export function GaitAnalysisPage() {
  const navigate = useNavigate();
  const { completeAnalysis } = useAnalysis();
  const { userProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  useEffect(() => {
    if (!userProfile) {
      navigate('/patient-info', {
        state: {
          analysisType: 'gait'
        }
      });
    }
  }, [userProfile, navigate]);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const handleSubmit = () => {
    completeAnalysis('gait', {
      videoFile,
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
          <h1 className="text-4xl font-bold text-white mb-3">Gait Analysis</h1>
          <p className="text-gray-400 text-lg">
            Record or upload a video of your walking pattern for gait analysis.
          </p>
        </div>

        <ProgressStepper steps={steps} currentStep={currentStep} />

        {currentStep === 1 &&
        <UploadRecordStep
          onFileSelect={setVideoFile}
          onRecordingComplete={setRecordingDuration}
          onNext={() => setCurrentStep(2)}
          onPrevious={() => navigate('/')}
          hasData={!!videoFile || recordingDuration > 0} />

        }

        {currentStep === 2 &&
        <PreviewStep
          fileName={videoFile?.name || 'Recorded Video'}
          fileType={videoFile?.type || 'video/webm'}
          fileSize={
          videoFile ?
          `${(videoFile.size / 1024 / 1024).toFixed(2)} MB` :
          '2.45 MB'
          }
          onNext={() => setCurrentStep(3)}
          onPrevious={() => setCurrentStep(1)} />

        }

        {currentStep === 3 &&
        <SubmitStep
          patientName={userProfile.name}
          age={userProfile.age}
          gender={userProfile.gender}
          testDuration={recordingDuration ? `${recordingDuration}s` : '25s'}
          videoInfo={
          videoFile ?
          `${videoFile.name} (${(videoFile.size / 1024 / 1024).toFixed(2)} MB)` :
          'Recording (25s)'
          }
          onSubmit={handleSubmit}
          onPrevious={() => setCurrentStep(2)} />

        }
      </div>

      <CompletionModal
        isOpen={showCompletionModal}
        onClose={() => setShowCompletionModal(false)}
        completedType="gait" />
      
    </div>);

}