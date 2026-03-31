import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  UploadIcon,
  PenToolIcon,
  CheckCircle2Icon,
  Trash2Icon } from
'lucide-react';
interface DrawingStepProps {
  onFileSelect: (file: File) => void;
  onDrawingComplete: (dataUrl: string) => void;
  onNext: () => void;
  hasData: boolean;
}
export function DrawingStep({
  onFileSelect,
  onDrawingComplete,
  onNext,
  hasData
}: DrawingStepProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (context) {
        context.strokeStyle = '#3B82F6';
        context.lineWidth = 2;
        context.lineCap = 'round';
        setCtx(context);
      }
    }
  }, []);
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      onFileSelect(file);
    }
  };
  const removeFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!ctx) return;
    setIsDrawing(true);
    setHasDrawn(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      ctx.beginPath();
      ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    }
  };
  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !ctx) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    }
  };
  const stopDrawing = () => {
    if (!ctx) return;
    setIsDrawing(false);
    ctx.closePath();
    if (canvasRef.current && hasDrawn) {
      const dataUrl = canvasRef.current.toDataURL();
      onDrawingComplete(dataUrl);
    }
  };
  const clearCanvas = () => {
    if (!ctx || !canvasRef.current) return;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setHasDrawn(false);
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="max-w-5xl mx-auto">
      
      <div className="glass-panel rounded-3xl p-10">
        <h2 className="text-2xl font-bold text-white mb-2">Draw or Upload</h2>
        <p className="text-gray-400 mb-8">Spiral or wave drawing</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Upload Option */}
          <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-blue-500/50 transition-colors">
            <UploadIcon className="w-12 h-12 text-gray-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Upload Drawing Image
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Support: PNG, JPG, JPEG
            </p>

            {uploadedFile ?
            <div className="w-full">
                <div className="flex items-center justify-center gap-2 text-emerald-400 mb-3">
                  <CheckCircle2Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    {uploadedFile.name}
                  </span>
                </div>
                <button
                onClick={removeFile}
                className="text-sm text-red-400 hover:text-red-300 transition-colors">
                
                  Remove
                </button>
              </div> :

            <>
                <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden" />
              
                <button
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all">
                
                  Choose File
                </button>
              </>
            }
          </div>

          {/* Drawing Canvas */}
          <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-blue-500/50 transition-colors">
            <PenToolIcon className="w-12 h-12 text-gray-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Draw on Canvas
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Draw a spiral or wave pattern
            </p>

            <canvas
              ref={canvasRef}
              width={300}
              height={300}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className="border border-white/20 rounded-xl bg-white/5 cursor-crosshair mb-4" />
            

            <button
              onClick={clearCanvas}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2">
              
              <Trash2Icon className="w-4 h-4" />
              Clear Canvas
            </button>
          </div>
        </div>

        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 mb-8">
          <p className="text-sm text-emerald-200">
            <strong>Instructions:</strong> Draw a spiral from the center
            outward, or draw a wave pattern. Try to maintain smooth, consistent
            lines.
          </p>
        </div>

        <div className="flex items-center justify-end">
          <button
            onClick={onNext}
            disabled={!hasData}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-gray-500 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-all">
            
            Next
          </button>
        </div>
      </div>
    </motion.div>);

}