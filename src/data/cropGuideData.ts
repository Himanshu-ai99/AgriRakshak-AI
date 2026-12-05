import type { Language } from "../types";

export interface CropGuideEntry {
  id: "rice" | "wheat" | "maize" | "potato" | "tomato";
  name: Record<Language, string>;
  season: Record<Language, string>;
  seedAndSoil: Record<Language, string[]>;
  waterCare: Record<Language, string[]>;
  scouting: Record<Language, string[]>;
  safePractices: Record<Language, string[]>;
}

export const BIHAR_CROP_GUIDES: CropGuideEntry[] = [
  {
    id: "rice",
    name: { en: "Rice (Paddy)", hi: "धान (चावल)" },
    season: { en: "Kharif (June – November)", hi: "खरीफ (जून – नवंबर)" },
    seedAndSoil: {
      en: [
        "Use certified, disease-free seeds suited for your district in Bihar (lowland or upland).",
        "Level the field well before transplanting so standing water stays even across plots.",
        "Apply balanced compost or farmyard manure after soil testing.",
      ],
      hi: [
        "अपने ज़िले की ज़मीन (निचली या ऊपरी) के अनुसार प्रमाणित और रोग-मुक्त बीज चुनें।",
        "रोपाई से पहले खेत को अच्छी तरह समतल करें ताकि पानी बराबर रहे।",
        "मिट्टी जांच के अनुसार ही सड़ी गोबर खाद या संतुलित उर्वरक डालें।",
      ],
    },
    waterCare: {
      en: [
        "Keep shallow standing water (2–5 cm) during early growth; avoid continuous deep flooding.",
        "Drain excess stagnant water during heavy monsoon rains to prevent root stress.",
        "Allow brief drying before active tillering if soil stays soggy.",
      ],
      hi: [
        "शुरुआती बढ़वार में खेत में हल्का पानी (2–5 सेमी) रखें; लगातार गहरा पानी न भरें।",
        "तेज़ मानसून बारिश में जमा अतिरिक्त पानी की निकासी करें ताकि जड़ें सुरक्षित रहें।",
        "खेत में ज्यादा कीचड़ या सड़न हो तो कल्ले निकलते समय हल्की सिंचाई रोकें।",
      ],
    },
    scouting: {
      en: [
        "Walk the bunds twice a week to inspect lower and upper leaves in morning light.",
        "Watch for leaf yellowing, diamond-shaped spots, folded leaves, or stem borer deadhearts.",
        "Check if yellowing is uniform across the field (often nutrient/water stress) or in patches.",
      ],
      hi: [
        "सप्ताह में दो बार सुबह की रोशनी में मेड़ से चलकर ऊपर और नीचे के पत्तों को देखें।",
        "पत्तों के पीले पड़ने, भूरे या आंख जैसे धब्बों, मुड़े पत्तों या सूखे तने पर ध्यान दें।",
        "देखें कि पीलापन पूरे खेत में एक जैसा है (पोषक तत्व या पानी की कमी) या कुछ जगहों पर।",
      ],
    },
    safePractices: {
      en: [
        "Avoid excess nitrogen (urea), which makes leaves soft and invites fungal spots and hoppers.",
        "Keep field bunds clean of weeds that shelter pests.",
        "If symptoms spread, carry 2–3 sample plants to your nearest KVK before buying any spray.",
      ],
      hi: [
        "यूरिया (नाइट्रोजन) जरूरत से ज्यादा न डालें, इससे पत्ते नरम होकर रोग और कीट को बढ़ावा देते हैं।",
        "मेड़ों पर उगी घास-फूस साफ रखें क्योंकि उसमें कीट छिपते हैं।",
        "लक्षण बढ़ने पर कोई भी दवा खरीदने से पहले 2–3 पौधे लेकर नज़दीकी KVK में दिखाएं।",
      ],
    },
  },
  {
    id: "wheat",
    name: { en: "Wheat", hi: "गेहूं" },
    season: { en: "Rabi (November – April)", hi: "रबी (नवंबर – अप्रैल)" },
    seedAndSoil: {
      en: [
        "Sow timely in November–early December using clean, certified seed.",
        "Avoid overly dense sowing so air moves freely between rows.",
        "Ensure good soil moisture at sowing for uniform germination.",
      ],
      hi: [
        "नवंबर से दिसंबर की शुरुआत में साफ और प्रमाणित बीज से समय पर बुवाई करें।",
        "बीज बहुत घना न बोएं ताकि पौधों के बीच हवा का बहाव बना रहे।",
        "अच्छे अंकुरण के लिए बुवाई के समय खेत में सही नमी सुनिश्चित करें।",
      ],
    },
    waterCare: {
      en: [
        "Give critical light irrigation at the Crown Root Initiation (CRI) stage (around 21 days).",
        "Never let water stand in wheat fields—winter waterlogging quickly turns leaves yellow.",
        "Avoid irrigation on windy days when tall crops may lodge (fall over).",
      ],
      hi: [
        "बुवाई के लगभग 21 दिन बाद (जड़ बनते समय) पहली हल्की सिंचाई जरूर करें।",
        "गेहूं के खेत में पानी खड़ा न होने दें—ठंड में जलभराव से पत्ते जल्दी पीले पड़ते हैं।",
        "तेज़ हवा चलने वाले दिन सिंचाई न करें, वरना फसल गिर सकती है।",
      ],
    },
    scouting: {
      en: [
        "Inspect leaves for powdery orange/yellow dust (possible rust) that rubs off on fingers.",
        "Notice if pale yellow leaves appear only in low waterlogged corners of the plot.",
        "Watch earheads for black powdery grains or aphid clusters in February–March.",
      ],
      hi: [
        "पत्तों पर नारंगी या पीला पाउडर जैसा धब्बा देखें जो छूने पर उंगली पर लग जाए।",
        "ध्यान दें कि पीले पत्ते केवल खेत के निचले पानी भरने वाले हिस्से में तो नहीं हैं।",
        "फरवरी–मार्च में बालियों में काले दाने या माहू (चेपा) के झुंड की जांच करें।",
      ],
    },
    safePractices: {
      en: [
        "Remove isolated weed patches around field edges early.",
        "Do not spray broad-spectrum chemicals unnecessarily during flowering when bees visit.",
        "Consult your Block Agriculture Officer or KVK if yellow rust-like powder appears.",
      ],
      hi: [
        "खेत के किनारों पर उगे खरपतवार को शुरुआती अवस्था में ही निकाल दें।",
        "फूल आने के समय बिना जरूरत के रासायनिक छिड़काव न करें ताकि मधुमक्खियां सुरक्षित रहें।",
        "यदि पत्तों पर पीला या भूरा पाउडर दिखे तो तुरंत प्रखंड कृषि अधिकारी या KVK से सलाह लें।",
      ],
    },
  },
  {
    id: "maize",
    name: { en: "Maize", hi: "मक्का" },
    season: { en: "Rabi / Kharif / Spring", hi: "रबी / खरीफ / गरमा" },
    seedAndSoil: {
      en: [
        "Sow on raised ridges or well-drained beds, especially during Kharif and heavy Bihar winters.",
        "Maintain proper plant-to-plant spacing for strong stalks and sunlight penetration.",
        "Use certified hybrid or composite varieties recommended for Bihar.",
      ],
      hi: [
        "खासकर खरीफ और नमी वाले मौसम में मेड़ (रिज) पर बुवाई करें ताकि जल निकासी अच्छी रहे।",
        "पौधों के बीच सही दूरी रखें ताकि तना मजबूत बने और धूप अंदर तक पहुंचे।",
        "बिहार के लिए अनुशंसित प्रमाणित मक्का किस्मों का ही उपयोग करें।",
      ],
    },
    waterCare: {
      en: [
        "Maize is very sensitive to standing water—open drainage channels immediately after rain.",
        "Ensure adequate moisture during knee-high stage, tasseling, and grain filling.",
        "Avoid drought stress during silk emergence.",
      ],
      hi: [
        "मक्का खड़ा पानी सहन नहीं कर पाता—बारिश के तुरंत बाद खेत से पानी बाहर निकालें।",
        "घुटने तक ऊंचाई, मंजर निकलने और दाना भरने के समय पर्याप्त नमी बनाए रखें।",
        "भुट्टे के रेशे (सिल्क) निकलते समय खेत को सूखने न दें।",
      ],
    },
    scouting: {
      en: [
        "Check the central whorl (funnel) of young plants for ragged holes or sawdust-like frass.",
        "Look for long oval grey-green lesions on lower leaves after humid nights.",
        "Observe if leaf purpling occurs during cold spells in Rabi maize.",
      ],
      hi: [
        "छोटे पौधों की बीच की गोभ (पत्ती के गोले) में कटे हुए छेद या बुरादे जैसा मल देखें।",
        "नमी भरी रातों के बाद निचले पत्तों पर लंबे भूरे-हरे धब्बों की जांच करें।",
        "रबी मक्का में ज्यादा ठंड के दौरान पत्तों के बैंगनी होने पर ध्यान दें।",
      ],
    },
    safePractices: {
      en: [
        "Keep inter-row spacing weed-free in the first 30–40 days.",
        "Destroy old stubbles after harvest so overwintering borers do not carry forward.",
        "Never pour unverified chemical mixtures into plant whorls; verify any recommendation with KVK.",
      ],
      hi: [
        "बुवाई के शुरुआती 30–40 दिनों तक कतारों के बीच से खरपतवार साफ रखें।",
        "कटाई के बाद पुराने डंठल नष्ट कर दें ताकि कीट अगली फसल में न फैलें।",
        "बिना जांच के गोभ में कोई भी तेज रसायन न डालें; पहले KVK विशेषज्ञ से पुष्टि करें।",
      ],
    },
  },
  {
    id: "potato",
    name: { en: "Potato", hi: "आलू" },
    season: { en: "Rabi (October – March)", hi: "रबी (अक्टूबर – मार्च)" },
    seedAndSoil: {
      en: [
        "Use healthy, firm, certified seed tubers; avoid tubers with dark sunken rot patches.",
        "Plant in loose, well-drained sandy-loam soil and perform earthing up on time.",
        "Avoid planting potatoes continuously in the exact same plot every single year.",
      ],
      hi: [
        "स्वस्थ, सख्त और प्रमाणित बीज आलू का उपयोग करें; काले धब्बे या सड़न वाले कंद न बोएं।",
        "भुरभुरी और अच्छी जल निकासी वाली मिट्टी में बुवाई करें और समय पर मिट्टी चढ़ाएं।",
        "हर साल लगातार एक ही खेत में सिर्फ आलू लगाने से बचें, फसल चक्र अपनाएं।",
      ],
    },
    waterCare: {
      en: [
        "Irrigate gently in furrows so water reaches the ridge base without submerging ridges.",
        "Stop irrigation 10–15 days before harvest so tuber skin cures firmly.",
        "Excessive moisture during foggy, cloudy January weather increases blight risk.",
      ],
      hi: [
        "नालियों में हल्की सिंचाई करें ताकि पानी मेड़ के नीचे तक पहुंचे, मेड़ डूबे नहीं।",
        "खुदाई से 10–15 दिन पहले सिंचाई बंद कर दें ताकि आलू का छिलका मजबूत हो जाए।",
        "जनवरी के कोहरे और बादल वाले मौसम में ज्यादा नमी झुलसा रोग का खतरा बढ़ाती है।",
      ],
    },
    scouting: {
      en: [
        "During foggy or cloudy cold weather, check leaf tips and edges daily for dark water-soaked patches.",
        "Look under leaves in early morning for faint white mildew rings around dark spots.",
        "Check soil ridges to ensure developing tubers are not exposed to sunlight (which turns them green).",
      ],
      hi: [
        "कोहरे और ठंड के मौसम में रोज़ पत्तों के किनारों पर काले पानी-भीगे जैसे धब्बों की जांच करें।",
        "सुबह के समय काले धब्बों के नीचे हल्की सफेद फफूंद जैसी परत पर ध्यान दें।",
        "देखें कि मिट्टी से बाहर निकलकर आलू धूप में हरे न हो रहे हों।",
      ],
    },
    safePractices: {
      en: [
        "Remove isolated severely blighted haulms carefully away from healthy rows.",
        "Clean soil off tools between plots to reduce soil-borne disease spread.",
        "Consult KVK immediately when dark spreading leaf lesions appear during cold fog.",
      ],
      hi: [
        "अत्यधिक सड़े हुए अलग-थलग पौधों को सावधानी से निकालकर खेत से दूर नष्ट करें।",
        "एक खेत से दूसरे खेत में जाने से पहले औज़ारों की मिट्टी साफ कर लें।",
        "कोहरे के समय तेज़ी से फैलने वाले काले धब्बे दिखते ही तुरंत KVK से सलाह लें।",
      ],
    },
  },
  {
    id: "tomato",
    name: { en: "Tomato", hi: "टमाटर" },
    season: { en: "Rabi & Summer", hi: "रबी और गरमा" },
    seedAndSoil: {
      en: [
        "Raise seedlings in a raised, well-drained nursery bed protected from heavy rain.",
        "Transplant sturdy 25–30 day old seedlings with clean spacing and staking support.",
        "Rotate away from potato, brinjal, or chilli plots for at least one season if possible.",
      ],
      hi: [
        "पौध (नर्सरी) को ऊंची और अच्छी जल निकासी वाली क्यारी में तैयार करें।",
        "25–30 दिन के स्वस्थ पौधों को सही दूरी पर लगाएं और बड़े होने पर सहारा (स्टेकिंग) दें।",
        "संभव हो तो आलू, बैंगन या मिर्च के तुरंत बाद उसी खेत में टमाटर न लगाएं।",
      ],
    },
    waterCare: {
      en: [
        "Water at the root zone in morning hours; avoid wetting leaves late in the evening.",
        "Keep soil moisture steady—sudden dry-then-flood cycles cause blossom-end rot and fruit cracking.",
        "Use dry straw mulch around plants to conserve moisture and stop soil splashing onto leaves.",
      ],
      hi: [
        "सुबह के समय जड़ों के पास सिंचाई करें; शाम को देर से पत्तों को गीला करने से बचें।",
        "नमी एक समान रखें—अचानक सूखा और फिर ज्यादा पानी देने से फल फट सकते हैं या नीचे से काले होते हैं।",
        "पौधों के पास सूखी पुआल की मल्चिंग करें ताकि मिट्टी के छींटे पत्तों पर न पड़ें।",
      ],
    },
    scouting: {
      en: [
        "Check lower older leaves for target-like brown rings and upper leaves for upward curling.",
        "Look under leaves for tiny whiteflies or sticky honeydew.",
        "Inspect stems and fruit bases for sudden wilting in bright afternoon sun.",
      ],
      hi: [
        "निचले पत्तों पर गोल छल्लेदार भूरे धब्बे और ऊपरी पत्तों के ऊपर की ओर मुड़ने पर ध्यान दें।",
        "पत्तों के नीचे छोटे सफेद मच्छर (सफेद मक्खी) या चिपचिपाहट की जांच करें।",
        "दोपहर की धूप में अचानक पूरा पौधा मुरझाने या फल सड़ने के लक्षण देखें।",
      ],
    },
    safePractices: {
      en: [
        "Pick and bury fallen or rotting fruits away from the field.",
        "Wash hands with soap after touching tobacco or diseased tomato plants before handling healthy ones.",
        "Wait for the full label waiting period (PHI) before harvesting if any spray was officially advised and applied.",
      ],
      hi: [
        "गिरे हुए या सड़े टमाटरों को इकट्ठा करके खेत से दूर मिट्टी में दबा दें।",
        "रोगग्रस्त पौधों को छूने के बाद स्वस्थ पौधों को छूने से पहले साबुन से हाथ धोएं।",
        "यदि विशेषज्ञ की सलाह पर कोई छिड़काव किया गया हो, तो लेबल पर लिखे प्रतीक्षा समय (PHI) के बाद ही तुड़ाई करें।",
      ],
    },
  },
];
