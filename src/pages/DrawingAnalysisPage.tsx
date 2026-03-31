import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProgressStepper } from '../components/ProgressStepper';
import { DrawingStep } from '../components/DrawingAnalysis/DrawingStep';
import { PreviewStep } from '../components/DrawingAnalysis/PreviewStep';
import { SubmitStep } from '../components/DrawingAnalysis/SubmitStep';
import { CompletionModal } from '../components/CompletionModal';
import { useAnalysis } from '../context/useAnalysis';
import { useAuth } from '../context/useAuth';
const steps = [
{
  number: 1,
  label: 'Draw/Upload',
  description: 'Create or upload drawing'
},
{
  number: 2,
  label: 'Preview',
  description: 'Review your drawing'
},
{
  number: 3,
  label: 'Submit',
  description: 'Confirm and analyze'
}];

export function DrawingAnalysisPage() {
  const navigate = useNavigate();
  const { completeAnalysis } = useAnalysis();
  const { userProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  useEffect(() => {
    if (!userProfile) {
      navigate('/patient-info', {
        state: {
          analysisType: 'drawing'
        }
      });
    }
  }, [userProfile, navigate]);
  const [drawingFile, setDrawingFile] = useState<File | null>(null);
  const [drawingData, setDrawingData] = useState<string | null>(null);
  const handleSubmit = () => {
    completeAnalysis('drawing', {
      drawingData: drawingData || '',
      timestamp: new Date()
    });
    setShowCompletionModal(true);
  };
  if (!userProfile) return null;
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">
            Drawing Analysis
          </h1>
          <p className="text-gray-400 text-lg">
            Draw a spiral or wave pattern, or upload an existing drawing for
            analysis.
          </p>
        </div>

        <ProgressStepper steps={steps} currentStep={currentStep} />

        {currentStep === 1 &&
        <DrawingStep
          onFileSelect={setDrawingFile}
          onDrawingComplete={setDrawingData}
          onNext={() => setCurrentStep(2)}
          hasData={!!drawingFile || !!drawingData} />

        }

        {currentStep === 2 &&
        <PreviewStep
          drawingData={drawingData}
          fileName={drawingFile?.name}
          onNext={() => setCurrentStep(3)}
          onPrevious={() => setCurrentStep(1)} />

        }

        {currentStep === 3 &&
        <SubmitStep
          patientName={userProfile.name}
          age={userProfile.age}
          gender={userProfile.gender}
          drawingInfo={drawingFile ? drawingFile.name : 'Canvas Drawing'}
          onSubmit={handleSubmit}
          onPrevious={() => setCurrentStep(2)} />

        }
      </div>

      <CompletionModal
        isOpen={showCompletionModal}
        onClose={() => setShowCompletionModal(false)}
        completedType="drawing" />
      
    </div>);

}