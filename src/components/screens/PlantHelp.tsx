import { useState, useRef } from 'react';
import { Camera, Upload, RefreshCw, AlertTriangle, CheckCircle, MessageCircle, ShoppingBag, ChevronRight, X } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { PageHeader } from '../common/PageHeader';
import { getMockDiagnosis } from '../../data/plantIssues';
import type { PlantIssue } from '../../types';

type DiagnoseState = 'idle' | 'selected' | 'analyzing' | 'result';

const URGENCY_CONFIG: Record<PlantIssue['urgency'], { color: string; icon: React.ReactNode; label: string; bg: string }> = {
  low: { color: '#4d7a52', icon: <CheckCircle size={20} className="text-[#4d7a52]" />, label: 'Low urgency', bg: '#edf5ee' },
  medium: { color: '#f59e0b', icon: <AlertTriangle size={20} className="text-[#f59e0b]" />, label: 'Medium urgency', bg: '#fef9c3' },
  high: { color: '#dc2626', icon: <AlertTriangle size={20} className="text-[#dc2626]" />, label: 'Act soon', bg: '#fee2e2' },
};

const COMMON_ISSUES = [
  { emoji: '💛', label: 'Yellow leaves' },
  { emoji: '🕳️', label: 'Holes in leaves' },
  { emoji: '⬜', label: 'White powder on leaves' },
  { emoji: '🥀', label: 'Wilting or drooping' },
  { emoji: '🪲', label: 'Bugs I can see' },
  { emoji: '🔴', label: 'Spots on fruit' },
];

export function PlantHelp() {
  const [diagnoseState, setDiagnoseState] = useState<DiagnoseState>('idle');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [issue, setIssue] = useState<PlantIssue | null>(null);
  const [showSimpler, setShowSimpler] = useState(false);
  const [selectedCommon, setSelectedCommon] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setDiagnoseState('selected');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    setDiagnoseState('analyzing');
    // Future: call plant disease AI API here (e.g., Plant.id API, Google Vision, or custom model)
    await new Promise((r) => setTimeout(r, 2000));
    const result = getMockDiagnosis();
    setIssue(result);
    setDiagnoseState('result');
  };

  const handleQuickIssue = async (label: string) => {
    setSelectedCommon(label);
    setDiagnoseState('analyzing');
    await new Promise((r) => setTimeout(r, 1500));
    const result = getMockDiagnosis();
    setIssue(result);
    setDiagnoseState('result');
  };

  const handleReset = () => {
    setDiagnoseState('idle');
    setImagePreview(null);
    setIssue(null);
    setShowSimpler(false);
    setSelectedCommon(null);
  };

  const urgencyConfig = issue ? URGENCY_CONFIG[issue.urgency] : null;

  return (
    <div className="min-h-dvh bg-[#faf6ef] pb-24">
      <PageHeader
        title="Plant Help"
        subtitle="Get help when something looks wrong"
        action={
          diagnoseState !== 'idle' ? (
            <button
              onClick={handleReset}
              className="p-2 rounded-xl hover:bg-[#f0ebe0] text-[#9ca3af]"
              aria-label="Start over"
            >
              <X size={20} />
            </button>
          ) : undefined
        }
      />

      <div className="px-4 pt-4 max-w-lg mx-auto space-y-4">
        {/* Idle state */}
        {diagnoseState === 'idle' && (
          <>
            {/* Photo upload */}
            <Card variant="elevated" padding="lg">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-[#edf5ee] rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Camera size={32} className="text-[#4d7a52]" />
                </div>
                <h2 className="text-xl font-bold text-[#1a1a1a] mb-1">Photo diagnosis</h2>
                <p className="text-sm text-[#6b7280]">
                  Take or upload a photo of the plant problem. We'll tell you what it is in plain language.
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleImageSelect}
                className="hidden"
              />

              <div className="space-y-3">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  icon={<Camera size={20} />}
                  onClick={() => {
                    if (fileInputRef.current) {
                      fileInputRef.current.setAttribute('capture', 'environment');
                      fileInputRef.current.click();
                    }
                  }}
                >
                  Take a photo
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  icon={<Upload size={20} />}
                  onClick={() => {
                    if (fileInputRef.current) {
                      fileInputRef.current.removeAttribute('capture');
                      fileInputRef.current.click();
                    }
                  }}
                >
                  Upload from camera roll
                </Button>
              </div>
            </Card>

            {/* Or pick a common issue */}
            <div>
              <h2 className="text-base font-bold text-[#1a1a1a] mb-1">No photo? Describe what you see</h2>
              <p className="text-sm text-[#6b7280] mb-3">Tap the symptom that matches what you're seeing.</p>
              <div className="grid grid-cols-2 gap-2">
                {COMMON_ISSUES.map(({ emoji, label }) => (
                  <button
                    key={label}
                    onClick={() => handleQuickIssue(label)}
                    className="flex items-center gap-2 p-3 bg-white rounded-2xl border-2 border-[#e5e0d6] hover:border-[#7a9e7e] hover:bg-[#f5f5f5] text-left transition-all"
                  >
                    <span className="text-xl shrink-0">{emoji}</span>
                    <span className="text-sm font-medium text-[#1a1a1a]">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reassurance */}
            <Card variant="flat" padding="md">
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                🌿 <strong>Don't worry.</strong> Most plant problems are easy to fix when caught early. We'll give you clear, simple steps — no gardening jargon.
              </p>
            </Card>
          </>
        )}

        {/* Selected image state */}
        {diagnoseState === 'selected' && imagePreview && (
          <Card variant="elevated" padding="md">
            <div className="relative">
              <img
                src={imagePreview}
                alt="Plant photo for diagnosis"
                className="w-full h-56 object-cover rounded-xl"
              />
              <button
                onClick={handleReset}
                className="absolute top-2 right-2 bg-black/50 rounded-full p-1"
                aria-label="Remove photo"
              >
                <X size={16} color="white" />
              </button>
            </div>
            <div className="mt-4">
              <p className="text-sm text-[#6b7280] mb-4">
                Looks good! We'll analyze your photo and check for common plant issues.
              </p>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                icon={<RefreshCw size={20} />}
                onClick={handleAnalyze}
              >
                Diagnose this plant
              </Button>
            </div>
          </Card>
        )}

        {/* Analyzing state */}
        {diagnoseState === 'analyzing' && (
          <Card variant="elevated" padding="lg">
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 relative">
                <div className="w-16 h-16 rounded-full border-4 border-[#e5e0d6] border-t-[#4d7a52] animate-spin" />
                <span className="absolute inset-0 flex items-center justify-center text-2xl">🔍</span>
              </div>
              <h3 className="font-bold text-[#1a1a1a] text-lg mb-1">Analyzing…</h3>
              <p className="text-sm text-[#6b7280]">
                {selectedCommon
                  ? `Looking up "${selectedCommon}"…`
                  : 'Checking your photo for common plant problems…'}
                {/* Future: real AI call to plant disease API */}
              </p>
            </div>
          </Card>
        )}

        {/* Result state */}
        {diagnoseState === 'result' && issue && urgencyConfig && (
          <div className="space-y-4 animate-slide-up">
            {/* Result header */}
            <Card variant="elevated" padding="md">
              <div
                className="rounded-xl p-4 mb-4"
                style={{ backgroundColor: urgencyConfig.bg }}
              >
                <div className="flex items-center gap-3">
                  {urgencyConfig.icon}
                  <div>
                    <div className="font-bold text-[#1a1a1a] text-lg">{issue.name}</div>
                    <div className="text-sm font-medium" style={{ color: urgencyConfig.color }}>
                      {urgencyConfig.label}
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs text-[#9ca3af]">Confidence</div>
                    <div className="font-bold text-[#1a1a1a]">{issue.confidence}%</div>
                  </div>
                </div>
              </div>

              {/* Plain explanation */}
              <div>
                <h3 className="font-semibold text-[#1a1a1a] mb-2">What is it?</h3>
                <p className="text-base text-[#4a4a4a] leading-relaxed">
                  {showSimpler
                    ? issue.plainExplanation
                        .split('.')[0]
                        .concat('. The good news: it\'s fixable!')
                    : issue.plainExplanation}
                </p>
                <button
                  onClick={() => setShowSimpler((s) => !s)}
                  className="text-sm text-[#4d7a52] font-medium mt-2 hover:underline"
                >
                  {showSimpler ? 'Show full explanation' : 'Get simpler explanation'}
                </button>
              </div>
            </Card>

            {/* Next steps */}
            <Card variant="default" padding="md">
              <h3 className="font-bold text-[#1a1a1a] mb-3 flex items-center gap-2">
                <span className="text-lg">✅</span>
                What to do next
              </h3>
              <div className="space-y-3">
                {issue.nextSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#4d7a52] rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Suggested products */}
            {issue.suggestedProductIds && issue.suggestedProductIds.length > 0 && (
              <Card variant="flat" padding="md">
                <h3 className="font-semibold text-[#1a1a1a] mb-2 flex items-center gap-2">
                  <ShoppingBag size={18} className="text-[#4d7a52]" />
                  May help
                </h3>
                <p className="text-sm text-[#6b7280]">
                  These products might help resolve the issue. Available at most garden centers.
                  {/* Future: link to affiliate products in materials catalog */}
                </p>
                <div className="mt-2">
                  <Badge label="Neem oil spray" variant="green" size="md" />
                </div>
              </Card>
            )}

            {/* Talk to a nursery */}
            <Card variant="default" padding="md">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#fef3c7] rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle size={20} className="text-[#f59e0b]" />
                </div>
                <div>
                  <div className="font-semibold text-[#1a1a1a]">Talk to a local nursery</div>
                  <p className="text-sm text-[#6b7280] mt-1">
                    When in doubt, bring a photo (or the plant itself) to your local garden center. The staff are usually very helpful and love teaching beginners.
                    {/* Future: integrate with Google Places API to find nearby nurseries */}
                  </p>
                  <button className="text-sm text-[#4d7a52] font-medium mt-2 flex items-center gap-1 hover:underline">
                    Find nurseries near me <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </Card>

            <Button variant="secondary" size="lg" fullWidth onClick={handleReset}>
              Diagnose another plant
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
