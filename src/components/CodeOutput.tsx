import React, { useState } from 'react';
import { Download, Copy, FileText, Folder } from 'lucide-react';

interface CodeFile {
  id: string;
  name: string;
  language: string;
  content: string;
  agent: string;
  timestamp: Date;
}

interface CodeOutputProps {
  files: CodeFile[];
  isGenerating: boolean;
}

const CodeOutput: React.FC<CodeOutputProps> = ({ files, isGenerating }) => {
  const [activeFileId, setActiveFileId] = useState<string | null>(
    files.length > 0 ? files[0].id : null
  );

  const activeFile = files.find(file => file.id === activeFileId);

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      'javascript': 'text-yellow-400',
      'typescript': 'text-blue-400',
      'python': 'text-green-400',
      'html': 'text-orange-400',
      'css': 'text-blue-300',
      'json': 'text-purple-400',
      'markdown': 'text-gray-300',
    };
    return colors[language] || 'text-gray-300';
  };

  const copyToClipboard = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadFile = (file: CodeFile) => {
    const blob = new Blob([file.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadAll = () => {
    // Create a zip-like structure (simplified - in real app you'd use a zip library)
    const allContent = files.map(file => 
      `=== ${file.name} ===\n${file.content}\n\n`
    ).join('');
    
    const blob = new Blob([allContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'taskforge-generated-code.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl h-96 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-bold text-white">Generated Code</h2>
          {isGenerating && (
            <div className="flex items-center space-x-1 text-blue-300 animate-pulse">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
              <span className="text-sm">Generating...</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {files.length > 0 && (
            <>
              <button
                onClick={downloadAll}
                className="flex items-center space-x-1 px-3 py-1 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* File Tabs */}
      {files.length > 0 && (
        <div className="flex border-b border-white/10 overflow-x-auto">
          {files.map((file) => (
            <button
              key={file.id}
              onClick={() => setActiveFileId(file.id)}
              className={`
                flex items-center space-x-2 px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap
                ${activeFileId === file.id
                  ? 'text-white border-b-2 border-blue-400 bg-white/5'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
                }
              `}
            >
              <FileText className="w-4 h-4" />
              <span>{file.name}</span>
              <span className={`text-xs ${getLanguageColor(file.language)}`}>
                {file.language}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Code Content */}
      <div className="flex-1 overflow-hidden">
        {files.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-400">
              <Folder className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No code generated yet</p>
              <p className="text-sm">Start a project to see the AI team generate code!</p>
            </div>
          </div>
        ) : activeFile ? (
          <div className="h-full flex flex-col">
            {/* File Header */}
            <div className="p-3 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center space-x-3">
                <FileText className="w-4 h-4 text-blue-400" />
                <span className="text-white font-medium">{activeFile.name}</span>
                <span className={`text-xs px-2 py-1 rounded ${getLanguageColor(activeFile.language)} bg-white/10`}>
                  {activeFile.language}
                </span>
                <span className="text-xs text-gray-400">
                  by {activeFile.agent}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => copyToClipboard(activeFile.content)}
                  className="flex items-center space-x-1 px-2 py-1 bg-white/10 text-white rounded hover:bg-white/20 transition-colors text-xs"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </button>
                <button
                  onClick={() => downloadFile(activeFile)}
                  className="flex items-center space-x-1 px-2 py-1 bg-white/10 text-white rounded hover:bg-white/20 transition-colors text-xs"
                >
                  <Download className="w-3 h-3" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {/* Code Display */}
            <div className="flex-1 overflow-auto p-4">
              <pre className="text-sm text-gray-300 leading-relaxed font-mono whitespace-pre-wrap">
                <code>{activeFile.content}</code>
              </pre>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default CodeOutput;
