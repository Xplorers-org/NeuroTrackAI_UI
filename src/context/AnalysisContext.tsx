import { useState, createContext, ReactNode } from 'react';

interface AnalysisData {
  audioFile?: File | null;
  recordingDuration?: number;
  videoFile?: File | null;
  drawingData?: string;
  timestamp: Date;
}

interface AnalysisContextType {
  completedAnalyses: string[];
  analysisData: {
    voice?: AnalysisData;
    gait?: AnalysisData;
    drawing?: AnalysisData;
  };
  completeAnalysis: (
    type: 'voice' | 'gait' | 'drawing',
    data: AnalysisData
  ) => void;
  isAnalysisComplete: (type: string) => boolean;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(
  undefined
);

export { AnalysisContext };

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [completedAnalyses, setCompletedAnalyses] = useState<string[]>([]);
  const [analysisData, setAnalysisData] = useState<{
    voice?: AnalysisData;
    gait?: AnalysisData;
    drawing?: AnalysisData;
  }>({});
  const completeAnalysis = (
    type: 'voice' | 'gait' | 'drawing',
    data: AnalysisData
  ) => {
    setCompletedAnalyses((prev) => [...new Set([...prev, type])]);
    setAnalysisData((prev) => ({
      ...prev,
      [type]: data
    }));
  };

  const isAnalysisComplete = (type: string) => completedAnalyses.includes(type);

  return (
    <AnalysisContext.Provider
      value={{
        completedAnalyses,
        analysisData,
        completeAnalysis,
        isAnalysisComplete
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}