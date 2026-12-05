export type Language = "en" | "hi";

export type ViewId =
  | "dashboard"
  | "crop-scanner"
  | "pesticide-scanner"
  | "farmer-chat"
  | "crop-guide";

export type CropType = "Rice" | "Wheat" | "Maize" | "Potato" | "Tomato" | "Other";

export type CropProblemType =
  | "Leaf Spots / Blight"
  | "Yellowing Leaves"
  | "Stem / Fruit Borer"
  | "Sucking Pests (Aphids / Whitefly)"
  | "Powdery / Rust Patches"
  | "Root / Wilt Problem"
  | "Other / Not Sure";

export interface PossibleProblem {
  name: string;
  likelihoodNote: string;
  reason: string;
}

export interface CropScanReport {
  isPlantLeaf: boolean;
  imageQuality: string;
  summary: string;
  visibleSymptoms: string[];
  possibleProblems: PossibleProblem[];
  uncertainty: string;
  otherPossibleExplanations: string[];
  preventiveSteps: string[];
  whenToContactExpert: string[];
  safetyNotice: string;
}

export interface PesticideExtractedInfo {
  productName: string;
  activeIngredient: string;
  cropsMentionedOnLabel: string;
  targetPestOrDisease: string;
  toxicityClassOrColorBand: string;
  waitingPeriodOrPhi: string;
}

export type MatchStatus = "matched" | "not_mentioned" | "unable_to_verify";

export interface CropProblemComparison {
  cropMatchStatus: MatchStatus;
  cropMatchExplanation: string;
  problemMatchStatus: MatchStatus;
  problemMatchExplanation: string;
  offLabelWarning: string;
}

export interface PesticideLabelReport {
  isReadableLabel: boolean;
  extractedInfo: PesticideExtractedInfo;
  unverifiedItems: string[];
  cropProblemComparison: CropProblemComparison;
  safetyWarnings: string[];
  precautionsAndInstructions: string[];
  firstAidAndEmergency: string[];
  simpleHindiExplanation: string;
  safetyNotice: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}
