export const BENTO = {
  en: [
    { k: "kyc", t: "Paperless KYC in minutes", d: "Aadhaar-based e-KYC, PAN verification and e-sign — no couriers, no branch visits." },
    { k: "amc", t: "Bank-to-AMC, always", d: "Your money moves from your bank straight to the AMC's account. Units are allotted in your name by CAMS / KFintech." },
    { k: "track", t: "One portfolio view", d: "Track SIPs, holdings and transactions across AMCs on one clean dashboard." },
    { k: "min", t: "Start with ₹100", d: "Begin small, step up as your income grows. Pause or stop SIPs whenever you need." },
  ],
  hi: [
    { k: "kyc", t: "मिनटों में पेपरलेस KYC", d: "आधार-आधारित e-KYC, PAN सत्यापन और ई-साइन — न कूरियर, न ब्रांच जाना।" },
    { k: "amc", t: "हमेशा बैंक से AMC", d: "आपका पैसा सीधे आपके बैंक से AMC के खाते में जाता है। यूनिट्स CAMS / KFintech द्वारा आपके नाम पर आवंटित होती हैं।" },
    { k: "track", t: "एक पोर्टफोलियो व्यू", d: "सभी AMC की SIP, होल्डिंग्स और लेन-देन एक साफ़ डैशबोर्ड पर देखें।" },
    { k: "min", t: "₹100 से शुरुआत", d: "छोटे से शुरू करें, आय बढ़ने पर स्टेप-अप करें। जब चाहें SIP रोकें या बंद करें।" },
  ],
};

const Q = (q, a) => ({ q, a });
export const RISK = {
  en: [
    Q("How long can you stay invested without needing this money?", ["Less than 3 years", "3 to 7 years", "More than 7 years"]),
    Q("If your investment fell 20% in a month, you would…", ["Withdraw to stop further loss", "Wait and watch", "Continue or invest more"]),
    Q("What matters most to you?", ["Protecting my capital", "Balanced growth with some stability", "Maximum long-term growth"]),
    Q("How stable is your monthly income?", ["Irregular / uncertain", "Fairly stable", "Very stable with surplus"]),
    Q("Your experience with market-linked investments?", ["None", "Some (FDs, a few funds)", "Experienced (equity, multiple funds)"]),
  ],
  hi: [
    Q("बिना इस पैसे की ज़रूरत पड़े आप कितने समय तक निवेशित रह सकते हैं?", ["3 साल से कम", "3 से 7 साल", "7 साल से ज़्यादा"]),
    Q("अगर आपका निवेश एक महीने में 20% गिर जाए, तो आप…", ["आगे नुकसान रोकने के लिए निकाल लेंगे", "रुककर देखेंगे", "जारी रखेंगे या और निवेश करेंगे"]),
    Q("आपके लिए सबसे ज़रूरी क्या है?", ["अपनी पूँजी की सुरक्षा", "कुछ स्थिरता के साथ संतुलित बढ़त", "लंबी अवधि में अधिकतम बढ़त"]),
    Q("आपकी मासिक आय कितनी स्थिर है?", ["अनियमित / अनिश्चित", "काफ़ी स्थिर", "बहुत स्थिर और बचत भी"]),
    Q("बाज़ार से जुड़े निवेश का आपका अनुभव?", ["कोई नहीं", "थोड़ा (FD, कुछ फंड)", "अनुभवी (इक्विटी, कई फंड)"]),
  ],
};

export const RISK_RESULT = {
  en: [
    { t: "Conservative", d: "You value stability over growth. Capital protection and liquidity come first.", m: ["Liquid & Money Market", "Short Duration Debt", "Conservative Hybrid"] },
    { t: "Moderate", d: "You can tolerate some ups and downs for steadier long-term growth.", m: ["Balanced Advantage / Hybrid", "Large Cap", "Short Duration Debt"] },
    { t: "Aggressive", d: "You have a long horizon and can ride out sharp market swings.", m: ["Flexi Cap", "Mid & Small Cap", "ELSS"] },
  ],
  hi: [
    { t: "कंज़र्वेटिव", d: "आप बढ़त से ज़्यादा स्थिरता को महत्व देते हैं। पूँजी की सुरक्षा और लिक्विडिटी पहले।", m: ["लिक्विड और मनी मार्केट", "शॉर्ट ड्यूरेशन डेट", "कंज़र्वेटिव हाइब्रिड"] },
    { t: "मॉडरेट", d: "लंबी अवधि की स्थिर बढ़त के लिए आप कुछ उतार-चढ़ाव सह सकते हैं।", m: ["बैलेंस्ड एडवांटेज / हाइब्रिड", "लार्ज कैप", "शॉर्ट ड्यूरेशन डेट"] },
    { t: "एग्रेसिव", d: "आपकी निवेश अवधि लंबी है और आप बाज़ार के तेज़ उतार-चढ़ाव सह सकते हैं।", m: ["फ्लेक्सी कैप", "मिड और स्मॉल कैप", "ELSS"] },
  ],
};

export const CATEGORIES = {
  en: [
    { t: "Large Cap Funds", r: "Very High", lv: 5, h: "5+ years", d: "Invest mainly in India's top 100 companies by market value. Relatively steadier within equity." },
    { t: "Flexi Cap Funds", r: "Very High", lv: 5, h: "5+ years", d: "Freedom to invest across large, mid and small companies as the fund manager sees fit." },
    { t: "Mid & Small Cap", r: "Very High", lv: 6, h: "7+ years", d: "Growing companies with higher potential — and noticeably sharper ups and downs." },
    { t: "Hybrid Funds", r: "Moderately High", lv: 4, h: "3+ years", d: "A mix of equity and debt in one fund, aiming to smoothen the ride." },
    { t: "Debt & Liquid Funds", r: "Low to Moderate", lv: 2, h: "1 day – 3 years", d: "Bonds, treasury bills and money-market instruments for parking money and stability." },
    { t: "ELSS (Tax Saver)", r: "Very High", lv: 5, h: "3-year lock-in", d: "Equity funds eligible for Section 80C deduction (old regime) with the shortest lock-in among 80C options." },
  ],
  hi: [
    { t: "लार्ज कैप फंड", r: "बहुत अधिक", lv: 5, h: "5+ वर्ष", d: "मुख्य रूप से बाज़ार मूल्य के हिसाब से भारत की शीर्ष 100 कंपनियों में निवेश। इक्विटी में अपेक्षाकृत स्थिर।" },
    { t: "फ्लेक्सी कैप फंड", r: "बहुत अधिक", lv: 5, h: "5+ वर्ष", d: "फंड मैनेजर बड़ी, मध्यम और छोटी कंपनियों में ज़रूरत के हिसाब से निवेश कर सकता है।" },
    { t: "मिड और स्मॉल कैप", r: "बहुत अधिक", lv: 6, h: "7+ वर्ष", d: "बढ़ती कंपनियाँ, ज़्यादा संभावना — और साथ में ज़्यादा उतार-चढ़ाव।" },
    { t: "हाइब्रिड फंड", r: "मध्यम से अधिक", lv: 4, h: "3+ वर्ष", d: "एक ही फंड में इक्विटी और डेट का मिश्रण, ताकि सफ़र थोड़ा सहज रहे।" },
    { t: "डेट और लिक्विड फंड", r: "कम से मध्यम", lv: 2, h: "1 दिन – 3 वर्ष", d: "पैसा रखने और स्थिरता के लिए बॉन्ड, ट्रेज़री बिल और मनी-मार्केट साधन।" },
    { t: "ELSS (टैक्स सेवर)", r: "बहुत अधिक", lv: 5, h: "3 वर्ष लॉक-इन", d: "धारा 80C (पुरानी व्यवस्था) में छूट वाले इक्विटी फंड, 80C विकल्पों में सबसे छोटा लॉक-इन।" },
  ],
};

export const COMPARE = {
  en: [
    ["Expense ratio", "Higher — includes distributor trail commission", "Lower — no distributor commission"],
    ["NAV", "Slightly lower over time due to higher expenses", "Slightly higher over time"],
    ["Who helps you", "Distributor support for onboarding, transactions & service", "Self-managed by the investor"],
    ["How to invest", "Through an AMFI-registered MFD like Dhanara", "Directly via AMC / RTA platforms"],
    ["Portfolio & scheme", "Same portfolio, same fund manager", "Same portfolio, same fund manager"],
  ],
  hi: [
    ["एक्सपेंस रेशियो", "ज़्यादा — इसमें डिस्ट्रीब्यूटर ट्रेल कमीशन शामिल", "कम — कोई डिस्ट्रीब्यूटर कमीशन नहीं"],
    ["NAV", "ज़्यादा ख़र्च के कारण समय के साथ थोड़ा कम", "समय के साथ थोड़ा ज़्यादा"],
    ["मदद कौन करता है", "ऑनबोर्डिंग, लेन-देन और सेवा में डिस्ट्रीब्यूटर सहायता", "निवेशक स्वयं संभालता है"],
    ["कैसे निवेश करें", "Dhanara जैसे AMFI-पंजीकृत MFD के माध्यम से", "सीधे AMC / RTA प्लेटफ़ॉर्म से"],
    ["पोर्टफोलियो और स्कीम", "वही पोर्टफोलियो, वही फंड मैनेजर", "वही पोर्टफोलियो, वही फंड मैनेजर"],
  ],
};

const tool = (u, en, hi) => ({ u, en, hi });
export const TOOLS = [
  tool("https://www.cvlkra.com/", ["Check KYC Status", "Verify your KYC on the CVL KRA portal using PAN."], ["KYC स्थिति जाँचें", "PAN से CVL KRA पोर्टल पर अपना KYC सत्यापित करें।"]),
  tool("https://www.camsonline.com/Investors/Statements/Consolidated-Account-Statement", ["Consolidated Statement (CAS)", "Get one statement of all your mutual fund holdings from CAMS."], ["कंसॉलिडेटेड स्टेटमेंट (CAS)", "CAMS से अपनी सभी म्यूचुअल फंड होल्डिंग्स का एक स्टेटमेंट पाएं।"]),
  tool("https://www.mfcentral.com/", ["MF Central", "Update nominee, contact details and track folios across RTAs."], ["MF Central", "नॉमिनी, संपर्क विवरण अपडेट करें और सभी फोलियो देखें।"]),
  tool("https://mfs.kfintech.com/", ["KFintech Investor Services", "Statements and service requests for KFintech-serviced AMCs."], ["KFintech निवेशक सेवाएँ", "KFintech द्वारा सेवित AMC के स्टेटमेंट और सेवा अनुरोध।"]),
  tool("https://www.amfiindia.com/net-asset-value", ["Daily NAV (AMFI)", "Look up the official latest NAV of any scheme."], ["दैनिक NAV (AMFI)", "किसी भी स्कीम का आधिकारिक नवीनतम NAV देखें।"]),
  tool("https://www.amfiindia.com/locate-your-nearest-mutual-fund-distributor-details", ["Verify an ARN", "Confirm any distributor's AMFI registration — including ARN-375223."], ["ARN सत्यापित करें", "किसी भी डिस्ट्रीब्यूटर का AMFI पंजीकरण जाँचें — ARN-375223 भी।"]),
  tool("https://scores.sebi.gov.in/", ["SEBI SCORES", "Lodge and track complaints on SEBI's official grievance portal."], ["SEBI SCORES", "SEBI के आधिकारिक पोर्टल पर शिकायत दर्ज करें और ट्रैक करें।"]),
  tool("https://smartodr.in/", ["SMART ODR", "Online dispute resolution for securities market investors."], ["SMART ODR", "प्रतिभूति बाज़ार निवेशकों के लिए ऑनलाइन विवाद समाधान।"]),
];

export const FAQS = {
  en: [
    ["What exactly is Dhanara?", "Dhanara is the brand of DHANARA WEALTH, an AMFI-registered Mutual Fund Distributor (ARN-375223). We help you complete KYC, choose from generic scheme categories and execute mutual fund transactions through regulated digital rails."],
    ["Where does my money go?", "Straight from your bank account to the AMC's scheme account. Dhanara never holds your money. Units are allotted in your name and recorded by the RTA (CAMS or KFintech)."],
    ["What is the minimum SIP amount?", "Many schemes accept SIPs from ₹100 per month, while some start at ₹500 or ₹1,000. The minimum is set by each AMC in the scheme documents."],
    ["What is the difference between Regular and Direct plans?", "Both hold the same portfolio. Regular Plans include a distributor trail commission in the expense ratio; Direct Plans do not and have a lower expense ratio. Dhanara distributes Regular Plans and earns trail commission from AMCs."],
    ["How long does onboarding take?", "Paperless KYC and account setup usually take a few minutes. KYC validation by the KRA can take 1–3 working days in some cases."],
    ["Can I pause, modify or stop my SIP?", "Yes. SIPs can be paused, modified or cancelled anytime as per AMC rules. Exit loads and lock-ins (such as ELSS's 3 years) may apply."],
    ["Are calculator returns guaranteed?", "No. All calculator outputs are illustrative projections based on the assumed return you enter. Mutual fund returns are market-linked and not guaranteed."],
  ],
  hi: [
    ["Dhanara असल में क्या है?", "Dhanara, DHANARA WEALTH का ब्रांड है, जो एक AMFI-पंजीकृत म्यूचुअल फंड डिस्ट्रीब्यूटर (ARN-375223) है। हम KYC पूरा करने, सामान्य स्कीम श्रेणियाँ समझने और विनियमित डिजिटल रेल्स के माध्यम से म्यूचुअल फंड लेन-देन में मदद करते हैं।"],
    ["मेरा पैसा कहाँ जाता है?", "सीधे आपके बैंक खाते से AMC के स्कीम खाते में। Dhanara कभी आपका पैसा नहीं रखता। यूनिट्स आपके नाम पर आवंटित होती हैं और RTA (CAMS या KFintech) द्वारा दर्ज की जाती हैं।"],
    ["न्यूनतम SIP राशि कितनी है?", "कई स्कीम ₹100 प्रति माह से SIP स्वीकार करती हैं, कुछ ₹500 या ₹1,000 से शुरू होती हैं। न्यूनतम राशि हर AMC अपने स्कीम दस्तावेज़ों में तय करती है।"],
    ["रेगुलर और डायरेक्ट प्लान में क्या अंतर है?", "दोनों का पोर्टफोलियो एक ही होता है। रेगुलर प्लान के एक्सपेंस रेशियो में डिस्ट्रीब्यूटर ट्रेल कमीशन शामिल होता है; डायरेक्ट प्लान में नहीं, इसलिए उसका एक्सपेंस रेशियो कम होता है। Dhanara रेगुलर प्लान डिस्ट्रीब्यूट करता है और AMC से ट्रेल कमीशन पाता है।"],
    ["ऑनबोर्डिंग में कितना समय लगता है?", "पेपरलेस KYC और खाता सेटअप में आमतौर पर कुछ मिनट लगते हैं। कुछ मामलों में KRA द्वारा KYC सत्यापन में 1–3 कार्यदिवस लग सकते हैं।"],
    ["क्या मैं SIP रोक, बदल या बंद कर सकता हूँ?", "हाँ। AMC नियमों के अनुसार SIP कभी भी रोकी, बदली या रद्द की जा सकती है। एग्ज़िट लोड और लॉक-इन (जैसे ELSS में 3 वर्ष) लागू हो सकते हैं।"],
    ["क्या कैलकुलेटर के रिटर्न गारंटीड हैं?", "नहीं। सभी कैलकुलेटर परिणाम आपके दर्ज किए गए अनुमानित रिटर्न पर आधारित उदाहरण हैं। म्यूचुअल फंड रिटर्न बाज़ार से जुड़े हैं और गारंटीड नहीं हैं।"],
  ],
};
