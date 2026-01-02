
export type LogoStyle = 'cute' | 'gaming' | 'cyberpunk' | 'minimal' | 'chibi' | 'retro';

export interface LogoConfig {
  style: LogoStyle;
  hasText: boolean;
  logoText: string;
  customPrompt: string;
}

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
  resultUrl: string | null;
}
