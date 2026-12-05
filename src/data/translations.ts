import type { CropProblemType, CropType, Language, MatchStatus } from "../types";

export interface UIStrings {
  brandName: string;
  tagline: string;
  nav: {
    dashboard: string;
    cropScanner: string;
    labelScanner: string;
    farmerChat: string;
    cropGuide: string;
  };
  mobileNav: {
    home: string;
    scan: string;
    label: string;
    chat: string;
    guide: string;
  };
  hero: {
    regionNote: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  dashboard: {
    sectionTitle: string;
    sectionSubtitle: string;
    openTool: string;
    cards: {
      cropScanner: { title: string; subtitle: string; summary: string };
      labelScanner: { title: string; subtitle: string; summary: string };
      farmerChat: { title: string; subtitle: string; summary: string };
      cropGuide: { title: string; subtitle: string; summary: string };
    };
    safetyTitle: string;
    safetyPoints: string[];
    helplineTitle: string;
    helplineDesc: string;
    helplineNumberLabel: string;
  };
  cropScanner: {
    title: string;
    subtitle: string;
    step1Title: string;
    step2Title: string;
    notesLabel: string;
    notesPlaceholder: string;
    takePhoto: string;
    uploadPhoto: string;
    changePhoto: string;
    clearPhoto: string;
    analyzeButton: string;
    analyzing: string;
    photoTipsTitle: string;
    photoTips: string[];
    emptyStateTitle: string;
    emptyStateDesc: string;
    reportTitle: string;
    notCropWarning: string;
    sections: {
      visibleSymptoms: string;
      possibleProblems: string;
      uncertainty: string;
      otherExplanations: string;
      preventiveSteps: string;
      whenToContactExpert: string;
      safetyNotice: string;
    };
    crops: Record<CropType, string>;
  };
  labelScanner: {
    title: string;
    subtitle: string;
    step1CropTitle: string;
    step2ProblemTitle: string;
    customProblemLabel: string;
    customProblemPlaceholder: string;
    step3PhotoTitle: string;
    takePhoto: string;
    uploadPhoto: string;
    changePhoto: string;
    clearPhoto: string;
    scanButton: string;
    scanning: string;
    tipsTitle: string;
    tips: string[];
    emptyStateTitle: string;
    emptyStateDesc: string;
    unreadableBanner: string;
    comparisonTitle: string;
    selectedCropLabel: string;
    selectedProblemLabel: string;
    matchLabels: Record<MatchStatus, string>;
    verifiedTitle: string;
    unverifiedTitle: string;
    allVerifiedNote: string;
    fields: {
      productName: string;
      activeIngredient: string;
      cropsMentionedOnLabel: string;
      targetPestOrDisease: string;
      toxicityClassOrColorBand: string;
      waitingPeriodOrPhi: string;
    };
    warningsTitle: string;
    precautionsTitle: string;
    firstAidTitle: string;
    hindiExplanationTitle: string;
    safetyNoticeTitle: string;
    problems: Record<CropProblemType, string>;
  };
  farmerChat: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    sending: string;
    clearChat: string;
    quickTopicsLabel: string;
    quickPrompts: string[];
    welcomeMessage: string;
    safetyReminder: string;
  };
  cropGuide: {
    title: string;
    subtitle: string;
    selectCropLabel: string;
    seasonLabel: string;
    seedAndSoilTitle: string;
    waterCareTitle: string;
    scoutingTitle: string;
    safePracticesTitle: string;
    expertSupportTitle: string;
    expertSupportDesc: string;
    helplineItems: { label: string; value: string; detail: string }[];
  };
  common: {
    backToHome: string;
    errorTitle: string;
    retry: string;
  };
  footer: {
    disclaimer: string;
    region: string;
  };
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    brandName: "AgriRakshak AI",
    tagline: "Smart Technology, Safe Farming.",
    nav: {
      dashboard: "Dashboard",
      cropScanner: "Crop Scanner",
      labelScanner: "Label Safety",
      farmerChat: "Farmer Chat",
      cropGuide: "Care Guide",
    },
    mobileNav: {
      home: "Home",
      scan: "Crop Scan",
      label: "Label",
      chat: "Chat",
      guide: "Guide",
    },
    hero: {
      regionNote: "Built for farmers in Bihar, India",
      headline: "Smart Technology, Safe Farming.",
      subtitle:
        "Check leaf health signs early, read pesticide safety labels clearly, and get simple guidance in Hindi or English before taking action in your field.",
      primaryCta: "Scan Crop Leaf",
      secondaryCta: "Read Pesticide Label",
    },
    dashboard: {
      sectionTitle: "Farming Tools",
      sectionSubtitle: "Choose a tool below to inspect crops, check spray labels, or ask a question.",
      openTool: "Open",
      cards: {
        cropScanner: {
          title: "AI Crop Scanner",
          subtitle: "Leaf observation",
          summary:
            "Take or upload a clear leaf photo for Rice, Wheat, Maize, Potato, or Tomato to see visible signs and safe preventive steps.",
        },
        labelScanner: {
          title: "Pesticide Label Scanner",
          subtitle: "Spray safety reader",
          summary:
            "Photo any pesticide bottle or packet label to verify crop & pest match, safety warnings, and a simple Hindi explanation.",
        },
        farmerChat: {
          title: "Farmer AI Chat",
          subtitle: "Hindi & English help",
          summary:
            "Ask everyday farming questions about soil care, irrigation, weather stress, or safe crop protection in simple words.",
        },
        cropGuide: {
          title: "Crop Care Guide",
          subtitle: "Bihar crop handbook",
          summary:
            "Step-by-step preventive field practices for major Bihar crops along with Krishi Vigyan Kendra (KVK) helpline support.",
        },
      },
      safetyTitle: "Our Safe Farming Commitment",
      safetyPoints: [
        "Leaf photo results are helpful observations, never a confirmed medical or lab diagnosis.",
        "We never invent pesticide dosages, mixing rates, or off-label spray advice.",
        "Always read the official printed product label and consult your nearest Krishi Vigyan Kendra (KVK) or Block Agriculture Officer.",
      ],
      helplineTitle: "Need verified local advice?",
      helplineDesc:
        "Reach Bihar agriculture specialists directly on the toll-free Kisan Call Centre or visit your district KVK.",
      helplineNumberLabel: "Kisan Call Centre (Toll-Free): 1800-180-1551",
    },
    cropScanner: {
      title: "AI Crop Scanner",
      subtitle: "Select your crop and upload a clear daylight photo of the leaf.",
      step1Title: "1. Select Crop",
      step2Title: "2. Upload or Capture Leaf Photo",
      notesLabel: "Optional field notes (e.g., how many days ago spots appeared, recent rain)",
      notesPlaceholder: "Example: Yellow tips started 4 days ago after heavy rain...",
      takePhoto: "Take Photo",
      uploadPhoto: "Choose from Gallery",
      changePhoto: "Change Photo",
      clearPhoto: "Remove",
      analyzeButton: "Analyze Leaf Photo",
      analyzing: "Inspecting leaf photo...",
      photoTipsTitle: "Tips for a clear scan",
      photoTips: [
        "Take the photo in bright natural daylight, not in dark shadow.",
        "Hold the camera steady close to 1 or 2 affected leaves.",
        "Make sure the spots or discoloration are in sharp focus.",
      ],
      emptyStateTitle: "Your crop observation report will appear here",
      emptyStateDesc:
        "Upload a clear leaf photo and tap Analyze Leaf Photo to see visible symptoms, possible causes, uncertainty, and safe preventive care.",
      reportTitle: "Crop Observation Report",
      notCropWarning:
        "The uploaded image does not clearly show a crop leaf, or is too unclear to observe properly. Please take a close-up daylight photo of the leaf.",
      sections: {
        visibleSymptoms: "Visible Symptoms",
        possibleProblems: "Possible Crop Problems (Not a Confirmed Diagnosis)",
        uncertainty: "Uncertainty & Photo Limitations",
        otherExplanations: "Other Possible Explanations",
        preventiveSteps: "Safe Preventive Steps",
        whenToContactExpert: "When to Contact an Agriculture Expert",
        safetyNotice: "Important Safety Notice",
      },
      crops: {
        Rice: "Rice (Paddy)",
        Wheat: "Wheat",
        Maize: "Maize",
        Potato: "Potato",
        Tomato: "Tomato",
        Other: "Other Crop",
      },
    },
    labelScanner: {
      title: "Pesticide Label Scanner",
      subtitle:
        "Select your crop and problem, then upload the pesticide label photo to verify readable details and safety warnings.",
      step1CropTitle: "1. Select Your Crop",
      step2ProblemTitle: "2. Select Reported Crop Problem",
      customProblemLabel: "Optional: Describe the pest or symptom briefly",
      customProblemPlaceholder: "Example: Brown spots on lower rice leaves...",
      step3PhotoTitle: "3. Upload or Capture Pesticide Label Photo",
      takePhoto: "Take Label Photo",
      uploadPhoto: "Upload Label Image",
      changePhoto: "Change Photo",
      clearPhoto: "Remove",
      scanButton: "Verify Label & Safety Warnings",
      scanning: "Reading label & comparing with crop...",
      tipsTitle: "How to take a readable label photo",
      tips: [
        "Place the bottle or packet on a flat surface in good daylight.",
        "Keep the product name, crop table, and warning triangle clearly in frame.",
        "If any part is unclear, it will display: Unable to verify – consult an agriculture expert.",
      ],
      emptyStateTitle: "Label verification & Hindi explanation will appear here",
      emptyStateDesc:
        "We extract only clearly readable text from the label, compare it with your selected crop and problem, and never invent dosages or off-label uses.",
      unreadableBanner:
        "Unable to verify – consult an agriculture expert. The uploaded image is unclear or does not show a readable pesticide label.",
      comparisonTitle: "Label Match for Your Crop & Problem",
      selectedCropLabel: "Your Crop",
      selectedProblemLabel: "Reported Problem",
      matchLabels: {
        matched: "Mentioned on visible label",
        not_mentioned: "Not visible on this label — do not use off-label",
        unable_to_verify: "Unable to verify – consult an agriculture expert",
      },
      verifiedTitle: "Verified Information from Label",
      unverifiedTitle: "Information That Could Not Be Verified",
      allVerifiedNote: "All primary fields above were readable on the label photo.",
      fields: {
        productName: "Product Name",
        activeIngredient: "Active Ingredient",
        cropsMentionedOnLabel: "Crops Mentioned on Label",
        targetPestOrDisease: "Target Pest / Disease on Label",
        toxicityClassOrColorBand: "Toxicity Band / Hazard Symbol",
        waitingPeriodOrPhi: "Waiting Period (PHI)",
      },
      warningsTitle: "Safety Warnings",
      precautionsTitle: "Precautions & Label Instructions",
      firstAidTitle: "Emergency & First-Aid Steps",
      hindiExplanationTitle: "Simple Hindi Explanation (सरल हिंदी में समझें)",
      safetyNoticeTitle: "Official Label & Expert Reminder",
      problems: {
        "Leaf Spots / Blight": "Leaf Spots / Blight",
        "Yellowing Leaves": "Yellowing Leaves",
        "Stem / Fruit Borer": "Stem / Fruit Borer",
        "Sucking Pests (Aphids / Whitefly)": "Aphids / Whitefly",
        "Powdery / Rust Patches": "Powdery / Rust Patches",
        "Root / Wilt Problem": "Root / Wilt Problem",
        "Other / Not Sure": "Other / Not Sure",
      },
    },
    farmerChat: {
      title: "Farmer AI Chat",
      subtitle: "Ask simple questions about Bihar crops, soil health, water, and safe farming practices.",
      placeholder: "Type your farming question in Hindi or English...",
      send: "Send",
      sending: "Preparing simple answer...",
      clearChat: "New Chat",
      quickTopicsLabel: "Example Farmer Questions",
      quickPrompts: [
        "गेहूं के पत्ते पीले क्यों हो रहे हैं?",
        "धान में कौन-कौन सी बीमारियां हो सकती हैं?",
        "पौधों में कीटों की पहचान कैसे करें?",
        "फसल को स्वस्थ कैसे रखें?",
      ],
      welcomeMessage:
        "Namaste! I am AgriRakshak AI. Ask any question in Hindi or English—I will reply in English and ask a couple of helpful questions if more field details are needed.",
      safetyReminder:
        "I share safe crop care and prevention advice without unsupported chemical recommendations. For spray dosages, consult your KVK or Kisan Call Centre (1800-180-1551).",
    },
    cropGuide: {
      title: "Bihar Crop Care Guide",
      subtitle: "Practical, safe field practices for major Kharif, Rabi, and vegetable crops in Bihar.",
      selectCropLabel: "Choose Crop",
      seasonLabel: "Main Season in Bihar",
      seedAndSoilTitle: "Seed & Soil Preparation",
      waterCareTitle: "Water & Drainage Care",
      scoutingTitle: "What to Watch in the Field",
      safePracticesTitle: "Safe Preventive Habits",
      expertSupportTitle: "Local Agriculture Support in Bihar",
      expertSupportDesc:
        "Whenever crop damage spreads quickly or you consider spraying any chemical, verify first with a qualified agricultural officer.",
      helplineItems: [
        {
          label: "Kisan Call Centre (Toll-Free)",
          value: "1800-180-1551",
          detail: "Free advice in Hindi & regional dialects from 6:00 AM to 10:00 PM daily.",
        },
        {
          label: "Krishi Vigyan Kendra (KVK)",
          value: "District KVK",
          detail: "Bring 2–3 fresh affected leaves in a clean bag for physical inspection.",
        },
        {
          label: "Block Agriculture Office",
          value: "Kisan Salahkar / BAO",
          detail: "Contact your Panchayat Kisan Salahkar or Block Agriculture Officer.",
        },
      ],
    },
    common: {
      backToHome: "Back to Dashboard",
      errorTitle: "Could not complete request",
      retry: "Try Again",
    },
    footer: {
      disclaimer:
        "AgriRakshak AI provides educational crop observations and label-reading assistance only. It is not a substitute for an official product label or qualified agronomist advice.",
      region: "Made for rural farmers in Bihar, India",
    },
  },
  hi: {
    brandName: "AgriRakshak AI",
    tagline: "स्मार्ट तकनीक, सुरक्षित खेती।",
    nav: {
      dashboard: "डैशबोर्ड",
      cropScanner: "फसल स्कैनर",
      labelScanner: "लेबल सुरक्षा",
      farmerChat: "किसान चैट",
      cropGuide: "फसल गाइड",
    },
    mobileNav: {
      home: "होम",
      scan: "फसल जांच",
      label: "लेबल",
      chat: "चैट",
      guide: "गाइड",
    },
    hero: {
      regionNote: "बिहार के किसानों के लिए विशेष रूप से तैयार",
      headline: "स्मार्ट तकनीक, सुरक्षित खेती।",
      subtitle:
        "फसल के पत्तों के शुरुआती लक्षण पहचानें, कीटनाशक दवा के लेबल की चेतावनी समझें और हिंदी या अंग्रेजी में खेती की सही जानकारी पाएं।",
      primaryCta: "फसल का पत्ता जांचें",
      secondaryCta: "दवा का लेबल पढ़ें",
    },
    dashboard: {
      sectionTitle: "किसान सुविधाएं",
      sectionSubtitle: "फसल जांचने, दवा का लेबल पढ़ने या सवाल पूछने के लिए नीचे विकल्प चुनें।",
      openTool: "खोलें",
      cards: {
        cropScanner: {
          title: "AI फसल स्कैनर",
          subtitle: "पत्ते की जांच",
          summary:
            "धान, गेहूं, मक्का, आलू या टमाटर के पत्ते की फ़ोटो डालें और दिखने वाले लक्षण व सुरक्षित बचाव के उपाय जानें।",
        },
        labelScanner: {
          title: "कीटनाशक लेबल स्कैनर",
          subtitle: "छिड़काव सुरक्षा",
          summary:
            "दवा की बोतल के लेबल की फ़ोटो डालकर फसल व समस्या से मिलान, चेतावनी और आसान हिंदी समझ पाएं।",
        },
        farmerChat: {
          title: "किसान AI चैट",
          subtitle: "हिंदी और अंग्रेजी मदद",
          summary:
            "मिट्टी, सिंचाई, मौसम से बचाव और सुरक्षित फसल देखभाल से जुड़े सवाल आसान भाषा में पूछें।",
        },
        cropGuide: {
          title: "फसल देखभाल गाइड",
          subtitle: "बिहार फसल मार्गदर्शिका",
          summary:
            "बिहार की मुख्य फसलों की सुरक्षित देखभाल के तरीके और कृषि विज्ञान केंद्र (KVK) हेल्पलाइन की जानकारी।",
        },
      },
      safetyTitle: "हमारी सुरक्षित खेती की प्रतिज्ञा",
      safetyPoints: [
        "पत्ते की फ़ोटो से मिली जानकारी केवल प्रारंभिक अवलोकन है, यह पक्की बीमारी की पुष्टि नहीं है।",
        "हम कभी भी अनुमान से दवा की मात्रा, घोल बनाने का तरीका या बिना लेबल वाली सलाह नहीं देते।",
        "हमेशा बोतल पर छपा आधिकारिक लेबल पढ़ें और नज़दीकी कृषि विज्ञान केंद्र (KVK) या कृषि सलाहकार से सलाह लें।",
      ],
      helplineTitle: "सही स्थानीय सलाह चाहिए?",
      helplineDesc:
        "टोल-फ्री किसान कॉल सेंटर पर बात करें या अपने ज़िले के कृषि विज्ञान केंद्र (KVK) में जाएं।",
      helplineNumberLabel: "किसान कॉल सेंटर (निःशुल्क): 1800-180-1551",
    },
    cropScanner: {
      title: "AI फसल स्कैनर",
      subtitle: "अपनी फसल चुनें और दिन के उजाले में पत्ते की साफ़ फ़ोटो अपलोड करें।",
      step1Title: "1. फसल चुनें",
      step2Title: "2. पत्ते की फ़ोटो लें या चुनें",
      notesLabel: "अतिरिक्त जानकारी (जैसे: दाग कितने दिन पहले दिखे, हाल में बारिश हुई थी या नहीं)",
      notesPlaceholder: "उदाहरण: 4 दिन पहले बारिश के बाद पत्तों के किनारे पीले होने लगे...",
      takePhoto: "कैमरे से फ़ोटो लें",
      uploadPhoto: "गैलरी से चुनें",
      changePhoto: "फ़ोटो बदलें",
      clearPhoto: "हटाएं",
      analyzeButton: "पत्ते की जांच करें",
      analyzing: "पत्ते की फ़ोटो की जांच हो रही है...",
      photoTipsTitle: "साफ़ फ़ोटो लेने के सुझाव",
      photoTips: [
        "फ़ोटो दिन के साफ़ उजाले में लें, अंधेरे या तेज़ छाया में नहीं।",
        "कैमरा हिलाएं नहीं और 1–2 प्रभावित पत्तों के पास रखकर फ़ोटो लें।",
        "पत्ते के दाग या रंग में बदलाव साफ़ दिखाई देना चाहिए।",
      ],
      emptyStateTitle: "फसल जांच रिपोर्ट यहाँ दिखेगी",
      emptyStateDesc:
        "पत्ते की साफ़ फ़ोटो अपलोड करें और 'पत्ते की जांच करें' दबाएं ताकि दिखने वाले लक्षण, संभावित कारण और सुरक्षित बचाव देख सकें।",
      reportTitle: "फसल अवलोकन रिपोर्ट",
      notCropWarning:
        "अपलोड की गई फ़ोटो में फसल का पत्ता साफ़ दिखाई नहीं दे रहा है या फ़ोटो धुंधली है। कृपया दिन के उजाले में पत्ते की नज़दीकी फ़ोटो लें।",
      sections: {
        visibleSymptoms: "दिखने वाले लक्षण",
        possibleProblems: "संभावित फसल समस्याएं (पक्की पुष्टि नहीं)",
        uncertainty: "अनिश्चितता और फ़ोटो की सीमाएं",
        otherExplanations: "अन्य संभावित कारण (पोषक तत्व, पानी या मौसम)",
        preventiveSteps: "सुरक्षित बचाव के उपाय",
        whenToContactExpert: "कृषि विशेषज्ञ से कब संपर्क करें",
        safetyNotice: "महत्वपूर्ण सुरक्षा सूचना",
      },
      crops: {
        Rice: "धान (चावल)",
        Wheat: "गेहूं",
        Maize: "मक्का",
        Potato: "आलू",
        Tomato: "टमाटर",
        Other: "अन्य फसल",
      },
    },
    labelScanner: {
      title: "कीटनाशक लेबल स्कैनर",
      subtitle:
        "अपनी फसल और समस्या चुनें, फिर दवा के लेबल की फ़ोटो डालकर लेबल की सही जानकारी और सुरक्षा चेतावनी जांचें।",
      step1CropTitle: "1. अपनी फसल चुनें",
      step2ProblemTitle: "2. फसल की समस्या चुनें",
      customProblemLabel: "वैकल्पिक: समस्या के बारे में थोड़ा लिखें",
      customProblemPlaceholder: "उदाहरण: धान के निचले पत्तों पर भूरे धब्बे...",
      step3PhotoTitle: "3. दवा के लेबल की फ़ोटो लें या अपलोड करें",
      takePhoto: "लेबल की फ़ोटो लें",
      uploadPhoto: "लेबल फ़ोटो चुनें",
      changePhoto: "फ़ोटो बदलें",
      clearPhoto: "हटाएं",
      scanButton: "लेबल जांचें और चेतावनी देखें",
      scanning: "लेबल पढ़ा जा रहा है और फसल से मिलान हो रहा है...",
      tipsTitle: "साफ़ लेबल फ़ोटो कैसे लें",
      tips: [
        "बोतल या पैकेट को दिन की रोशनी में समतल जगह पर रखें।",
        "दवा का नाम, फसलों की सूची और खतरे का त्रिकोण साफ़ दिखना चाहिए।",
        "अस्पष्ट होने पर दिखेगा: Unable to verify – consult an agriculture expert।",
      ],
      emptyStateTitle: "लेबल सत्यापन और सरल हिंदी व्याख्या यहाँ दिखेगी",
      emptyStateDesc:
        "हम केवल वही जानकारी दिखाते हैं जो लेबल पर साफ़ पढ़ी जा सके, और आपकी फसल व समस्या से उसका मिलान करते हैं।",
      unreadableBanner:
        "Unable to verify – consult an agriculture expert (सत्यापित करने में असमर्थ – कृषि विशेषज्ञ से सलाह लें)। यह फ़ोटो साफ़ नहीं है या इस पर दवा का लेबल नहीं दिख रहा।",
      comparisonTitle: "आपकी फसल और समस्या से लेबल का मिलान",
      selectedCropLabel: "आपकी फसल",
      selectedProblemLabel: "बताई गई समस्या",
      matchLabels: {
        matched: "लेबल पर दर्ज पाया गया",
        not_mentioned: "इस लेबल पर दर्ज नहीं — बिना लेबल उपयोग न करें",
        unable_to_verify:
          "सत्यापित नहीं हो सका – कृषि विशेषज्ञ से सलाह लें (Unable to verify – consult an agriculture expert)",
      },
      verifiedTitle: "लेबल से सत्यापित जानकारी",
      unverifiedTitle: "जानकारी जो सत्यापित नहीं हो सकी",
      allVerifiedNote: "ऊपर दी गई सभी मुख्य जानकारियां लेबल पर साफ़ पढ़ी गईं।",
      fields: {
        productName: "दवा / उत्पाद का नाम",
        activeIngredient: "मुख्य रसायन (Active Ingredient)",
        cropsMentionedOnLabel: "लेबल पर लिखी फसलें",
        targetPestOrDisease: "लेबल पर लिखा कीट / रोग",
        toxicityClassOrColorBand: "खतरे का रंग / चेतावनी स्तर",
        waitingPeriodOrPhi: "कटाई से पहले प्रतीक्षा समय (PHI)",
      },
      warningsTitle: "सुरक्षा चेतावनियां",
      precautionsTitle: "सावधानियां और लेबल निर्देश",
      firstAidTitle: "आपातकालीन प्राथमिक उपचार",
      hindiExplanationTitle: "सरल हिंदी में समझें (Simple Hindi Explanation)",
      safetyNoticeTitle: "आधिकारिक लेबल और विशेषज्ञ सलाह",
      problems: {
        "Leaf Spots / Blight": "पत्तों पर धब्बे / झुलसा",
        "Yellowing Leaves": "पत्तों का पीला पड़ना",
        "Stem / Fruit Borer": "तना / फल छेदक सुंडी",
        "Sucking Pests (Aphids / Whitefly)": "माहू / सफेद मक्खी",
        "Powdery / Rust Patches": "सफेद चूर्ण / रतुआ धब्बे",
        "Root / Wilt Problem": "जड़ सड़न / मुरझाना",
        "Other / Not Sure": "अन्य / पक्का पता नहीं",
      },
    },
    farmerChat: {
      title: "किसान AI चैट",
      subtitle: "बिहार की फसलों, मिट्टी, पानी और सुरक्षित खेती से जुड़े आसान सवाल पूछें।",
      placeholder: "हिंदी या अंग्रेजी में अपना सवाल लिखें...",
      send: "भेजें",
      sending: "सरल जवाब तैयार हो रहा है...",
      clearChat: "नई बातचीत",
      quickTopicsLabel: "उदाहरण प्रश्न",
      quickPrompts: [
        "गेहूं के पत्ते पीले क्यों हो रहे हैं?",
        "धान में कौन-कौन सी बीमारियां हो सकती हैं?",
        "पौधों में कीटों की पहचान कैसे करें?",
        "फसल को स्वस्थ कैसे रखें?",
      ],
      welcomeMessage:
        "नमस्ते! मैं AgriRakshak AI हूँ। आप हिंदी या अंग्रेजी में कोई भी सवाल पूछें — मैं आसान हिंदी में छोटा जवाब दूँगा और जरूरत पड़ने पर फसल की जानकारी के लिए आगे के सवाल पूछूँगा।",
      safetyReminder:
        "मैं सुरक्षित फसल देखभाल और बचाव की सलाह देता हूँ, बिना किसी दवा की मात्रा या गलत सिफारिश के। छिड़काव मात्रा के लिए KVK या किसान कॉल सेंटर (1800-180-1551) से संपर्क करें।",
    },
    cropGuide: {
      title: "बिहार फसल देखभाल गाइड",
      subtitle: "बिहार की प्रमुख खरीफ, रबी और सब्जी फसलों की सुरक्षित देखभाल के व्यावहारिक तरीके।",
      selectCropLabel: "फसल चुनें",
      seasonLabel: "बिहार में मुख्य मौसम",
      seedAndSoilTitle: "बीज और मिट्टी की तैयारी",
      waterCareTitle: "पानी और जल निकासी की देखभाल",
      scoutingTitle: "खेत में क्या ध्यान से देखें",
      safePracticesTitle: "सुरक्षित बचाव की आदतें",
      expertSupportTitle: "बिहार में स्थानीय कृषि सहायता",
      expertSupportDesc:
        "यदि खेत में नुकसान तेजी से बढ़ रहा हो या किसी छिड़काव की जरूरत लगे, तो पहले योग्य कृषि अधिकारी से सलाह लें।",
      helplineItems: [
        {
          label: "किसान कॉल सेंटर (टोल-फ्री)",
          value: "1800-180-1551",
          detail: "सुबह 6 बजे से रात 10 बजे तक हिंदी व स्थानीय भाषा में निःशुल्क सलाह।",
        },
        {
          label: "कृषि विज्ञान केंद्र (KVK)",
          value: "ज़िला KVK केंद्र",
          detail: "सही जांच के लिए 2–3 ताज़ा प्रभावित पत्ते साफ़ थैली में लेकर जाएं।",
        },
        {
          label: "प्रखंड कृषि कार्यालय",
          value: "किसान सलाहकार / BAO",
          detail: "अपने पंचायत किसान सलाहकार या प्रखंड कृषि अधिकारी से मिलें।",
        },
      ],
    },
    common: {
      backToHome: "डैशबोर्ड पर लौटें",
      errorTitle: "अनुरोध पूरा नहीं हो सका",
      retry: "पुनः प्रयास करें",
    },
    footer: {
      disclaimer:
        "AgriRakshak AI केवल खेती की जानकारी और लेबल पढ़ने में सहायता देता है। यह किसी आधिकारिक उत्पाद लेबल या योग्य कृषि विशेषज्ञ की सलाह का विकल्प नहीं है।",
      region: "बिहार, भारत के किसानों के लिए",
    },
  },
};
