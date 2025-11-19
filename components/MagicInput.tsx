import React, { useState } from 'react';
import { parseNoteFromText } from '../services/geminiService';
import { NoteFormData } from '../types';

interface MagicInputProps {
  onParsed: (data: Partial<NoteFormData>) => void;
  isProcessing: boolean;
  setProcessing: (state: boolean) => void;
}

export const MagicInput: React.FC<MagicInputProps> = ({ onParsed, isProcessing, setProcessing }) => {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleMagicParse = async () => {
    if (!text.trim()) return;
    setProcessing(true);
    setError(null);
    try {
      const result = await parseNoteFromText(text);
      onParsed(result);
      setText('');
    } catch (err) {
      setError("Failed to interpret the note. Please try again or fill manually.");
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="mb-8 bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-gray-800 dark:to-gray-800/50 p-6 rounded-2xl border border-indigo-100 dark:border-gray-700">
      <div className="flex items-center gap-2 mb-3">
         <div className="p-1.5 bg-indigo-600 rounded-lg text-white shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
            </svg>
         </div>
         <h3 className="text-sm font-semibold text-indigo-900 dark:text-indigo-200 uppercase tracking-wide">AI Quick Add</h3>
      </div>
      
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g., 'Sarah Miller 555-0123 is interested in the Premium plan but needs to discuss budget. Follow up next week.'"
          className="w-full p-4 pr-12 rounded-xl border-0 shadow-sm ring-1 ring-indigo-200 dark:ring-gray-600 placeholder:text-indigo-300 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none text-sm text-gray-800 dark:text-gray-200 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm h-24 transition-all"
          disabled={isProcessing}
        />
        <button
            onClick={handleMagicParse}
            disabled={!text.trim() || isProcessing}
            className="absolute right-3 bottom-3 p-2 rounded-lg bg-indigo-600 text-white disabled:bg-indigo-300 dark:disabled:bg-gray-600 hover:bg-indigo-700 transition-all shadow-sm"
            title="Auto-fill form"
        >
            {isProcessing ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14"/>
                    <path d="m12 5 7 7-7 7"/>
                </svg>
            )}
        </button>
      </div>
      {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
      <p className="text-xs text-indigo-400 dark:text-gray-500 mt-2 pl-1">
        Type a rough note and let Gemini extract the details for you.
      </p>
    </div>
  );
};