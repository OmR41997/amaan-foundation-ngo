import { AppLocale } from "@/i18n/routing";

/** Full narrative for `/amaans-story` — keyed by locale. */
export const amaansStoryContent: Record<
  AppLocale,
  {
    metaTitle: string;
    leadQuote: string;
    orgName: string;
    formationTitle: string;
    formationParagraphs: string[];
    objectivesTitle: string;
    objectivesPrimary: string;
    objectivesIntro: string;
    objectivesAreas: string[];
    achievementsTitle: string;
    achievementsParagraphs: string[];
    futureTitle: string;
    futureParagraphs: string[];
    futureHighlight: string;
    whoTitle: string;
    whoParagraphs: string[];
    inspirationTitle: string;
    inspirationParagraphs: string[];
    galleryAmaanHeading: string;
    galleryNewsHeading: string;
    newsBannerTitle: string;
    newsBannerSubtitle: string;
    imageAltAmaan: string;
    imageAltNews: string;
  }
> = {
  en: {
    metaTitle: "Amaan's Story",
    leadQuote: "An organisation committed to healthcare and educational support.",
    orgName: "Amaan Ansari Welfare Foundation",
    formationTitle: "Formation",
    formationParagraphs: [
      "Amaan Ansari Welfare Foundation was founded on 9 September 2021 by social worker Alim Ansari in memory of his late son Amaan. Born from profound emotional motivation, its purpose is to bring help and support to people who need it.",
    ],
    objectivesTitle: "Objectives",
    objectivesPrimary: "Our primary objective is to serve society in healthcare and education.",
    objectivesIntro: "Beyond that, we are active in these areas:",
    objectivesAreas: [
      "Efforts to address unemployment",
      "Promoting women’s empowerment",
      "Running child development programmes",
      "Raising awareness for environmental protection",
      "Supporting elderly persons",
      "Assisting marriage needs of girls from impoverished families",
    ],
    achievementsTitle: "What we have accomplished",
    achievementsParagraphs: [
      "For roughly five years, Amaan Ansari Welfare Foundation has worked continuously across Chhattisgarh in health and education with consistent quality.",
      "The organisation has been recognised and honoured on respected platforms across the state for its meaningful social contributions.",
    ],
    futureTitle: "Vision ahead",
    futureParagraphs: [
      "Founder Alim Ansari is steadily working—in Amaan’s memory—to establish the “Amaan Ansari Memorial Hospital and School/College”.",
      "His firm resolve is to use his strengths, resources, and experience to take social welfare and community service wider and deeper.",
    ],
    futureHighlight: "“Amaan Ansari Memorial Hospital and School/College”",
    whoTitle: "Who was Amaan?",
    whoParagraphs: [
      "Amaan Ansari was Alim Ansari’s third child, born after two daughters. At about six months, he was diagnosed with Aplastic Anaemia—a serious illness.",
      "Treatment was ongoing at CMC Hospital, Vellore, Tamil Nadu. When he was roughly two years old during the national lockdown, transport shut down—but his father refused to give up and drove a long route by car to keep care going.",
      "Doctors said the definitive treatment was Bone Marrow Transplant (BMT), needing a matching donor and financial resources. After extensive effort, a donor was found and plans moved forward at Narayana Hospital, Bengaluru.",
      "Roughly five days before travel for BMT, on the evening of 30 October 2021—during Krishna Janmashtami festivities—a heartbreaking turn began.",
      "That night, amid loud DJ music nearby, sleeping Amaan suddenly sat up around 2:00 a.m.; his condition worsened, he began vomiting, and was taken urgently to Apollo Hospital, Bilaspur.",
      "Investigations revealed internal bleeding, a resultant stroke to the brain, and he descended into coma.",
      "Following advice from Hyderabad paediatric haematologist Dr Sunil Bhat, Bengaluru relocation was weighed—but for six demanding days improvement was negligible.",
      "On the seventh morning subtle movement stirred hope; doctors urgently recommended air ambulance transfer and preparations commenced.",
      "Sadly, later that evening, his heartbeat stopped—and Amaan left this world.",
    ],
    inspirationTitle: "From grief to steady service",
    inspirationParagraphs: [
      "Amaan’s struggle and remembrance stay alive.",
      "That ache became strength—the foundation was founded, and today it remains a slender ray of hope for people in need.",
    ],
    galleryAmaanHeading: "In memory of Amaan",
    galleryNewsHeading: "Press coverage",
    newsBannerTitle: "“Innocent Amaan Ansari dies amid DJ noise” — newspaper reports",
    newsBannerSubtitle: "Clippings from coverage of his journey and loss.",
    imageAltAmaan: "Photograph remembering Amaan Ansari",
    imageAltNews: "Newspaper clipping",
  },
  hi: {
    metaTitle: "अमान की कहानी",
    leadQuote: "स्वास्थ्य एवं शिक्षा संबंधी मदद हेतु संकल्पित एक संस्था",
    orgName: "अमान अंसारी वेलफेयर फाउंडेशन",
    formationTitle: "गठन",
    formationParagraphs: [
      "अमान अंसारी वेलफेयर फाउंडेशन का गठन 9 सितंबर 2021 को समाजसेवी अलीम अंसारी द्वारा उनके मरहूम बेटे अमान की याद में किया गया। यह संस्था एक भावनात्मक प्रेरणा से जन्मी पहल है, जिसका उद्देश्य जरूरतमंद लोगों तक सहायता पहुँचाना है।",
    ],
    objectivesTitle: "उद्देश्य",
    objectivesPrimary: "संस्था का मुख्य उद्देश्य समाज में स्वास्थ्य एवं शिक्षा के क्षेत्र में सेवा प्रदान करना है।",
    objectivesIntro:
      "इसके साथ ही संस्था निम्नलिखित सामाजिक कार्यों में भी सक्रिय भूमिका निभा रही है—",
    objectivesAreas: [
      "बेरोजगारी की समस्या के समाधान हेतु प्रयास",
      "महिला सशक्तिकरण को बढ़ावा",
      "बाल विकास योजनाओं का संचालन",
      "पर्यावरण संरक्षण के लिए जागरूकता",
      "वृद्धजनों की सहायता",
      "निर्धन कन्याओं के विवाह में सहयोग",
    ],
    achievementsTitle: "संस्था की उपलब्धियाँ",
    achievementsParagraphs: [
      "अमान अंसारी वेलफेयर फाउंडेशन विगत लगभग 5 वर्षों से पूरे छत्तीसगढ़ प्रदेश में स्वास्थ्य एवं शिक्षा के क्षेत्र में निरंतर उत्कृष्ट कार्य कर रही है।",
      "संस्था को इसके सराहनीय प्रयासों के लिए प्रदेश के विभिन्न प्रतिष्ठित मंचों पर सम्मानित भी किया जा चुका है।",
    ],
    futureTitle: "भविष्य का लक्ष्य",
    futureParagraphs: [
      "संस्था के संस्थापक अलीम अंसारी अपने मरहूम बेटे अमान की स्मृति में ‘अमान अंसारी मेमोरियल अस्पताल एवं स्कूल/कॉलेज’ स्थापित करने के लिए निरंतर प्रयासरत हैं।",
      "उनका दृढ़ संकल्प है कि वे अपनी क्षमता, संसाधनों और अनुभव का उपयोग करते हुए समाज सेवा एवं जनकल्याण के कार्यों को और अधिक व्यापक स्तर पर आगे बढ़ाएंगे।",
    ],
    futureHighlight: "“अमान अंसारी मेमोरियल अस्पताल एवं स्कूल/कॉलेज”",
    whoTitle: "अमान कौन थे? भावुक कहानी",
    whoParagraphs: [
      "अमान अंसारी, अलीम अंसारी की दो बेटियों के बाद जन्मे तीसरे संतान थे। जन्म के लगभग 6 माह बाद यह ज्ञात हुआ कि वे एक गंभीर बीमारी Aplastic Anemia से पीड़ित हैं।",
      "उनका इलाज तमिलनाडु के वेल्लोर स्थित CMC अस्पताल में चल रहा था। इसी दौरान जब अमान लगभग 2 वर्ष के थे, देश में लॉकडाउन का समय था। परिवहन सुविधाएँ बंद होने के बावजूद, उनके पिता ने हार नहीं मानी और कार से लंबा सफर तय कर उन्हें इलाज के लिए वेल्लोर लेकर गए।",
      "डॉक्टरों ने बताया कि अमान का स्थायी इलाज Bone Marrow Transplant (BMT) है, जिसके लिए उपयुक्त डोनर और आर्थिक संसाधनों की आवश्यकता होती है।",
      "काफी प्रयासों के बाद डोनर मिल गया और बेंगलुरु के नारायणा अस्पताल में उपचार की तैयारी शुरू की गई।",
      "BMT के लिए बेंगलुरु रवाना होने से लगभग 5 दिन पूर्व, दिनांक 30 अक्टूबर 2021 को कृष्ण जन्माष्टमी के अवसर पर एक दर्दनाक घटना घटी।",
      "उस रात तेज डीजे के शोर के बीच सोए हुए अमान अचानक करीब रात 2:00 बजे उठकर बैठ गए और उनकी तबीयत बिगड़ने लगी। उन्हें उल्टियां होने लगीं, जिसके बाद तुरंत बिलासपुर के अपोलो अस्पताल ले जाया गया।",
      "जांच में पता चला कि उन्हें इंटरनल ब्लीडिंग हुई है, जिससे उनके मस्तिष्क में स्ट्रोक आ गया और वे कोमा में चले गए।",
      "हैदराबाद के बोन मैरो चाइल्ड स्पेशलिस्ट डॉ. सुनील भट्ट की सलाह पर उन्हें पुनः बेंगलुरु ले जाने की योजना बनाई गई, लेकिन लगातार 6 दिनों तक कोई सुधार नहीं हुआ।",
      "सातवें दिन सुबह अचानक उनके शरीर में हलचल हुई, जिससे एक नई उम्मीद जगी। डॉक्टरों ने तुरंत एयर एंबुलेंस से बेंगलुरु ले जाने की सलाह दी और तैयारी शुरू की गई।",
      "लेकिन दुर्भाग्यवश, उसी दिन शाम होते-होते अचानक अमान की धड़कन रुक गई और उन्होंने इस दुनिया को अलविदा कह दिया।",
    ],
    inspirationTitle: "प्रेरणा से सेवा तक",
    inspirationParagraphs: [
      "अमान का संघर्ष और उनकी याद आज भी जीवित है।",
      "इसी पीड़ा को शक्ति बनाकर अमान अंसारी वेलफेयर फाउंडेशन की स्थापना की गई, जो आज जरूरतमंदों के लिए उम्मीद की किरण बन चुकी है।",
    ],
    galleryAmaanHeading: "अमान — स्मृति चित्र",
    galleryNewsHeading: "अखबार की कतरनें",
    newsBannerTitle: "डीजे की शोर से मासूम अमान अंसारी की मौत — अखबार में प्रकाशित",
    newsBannerSubtitle: "परिवार और संस्था से जुड़ी प्रेस रिपोर्टें।",
    imageAltAmaan: "अमान अंसारी से जुड़ा चित्र",
    imageAltNews: "अखबार की खबर",
  },
};

export const AMAAN_GALLERY = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => `/images/amaan/amaan${n}.jpeg`);
export const NEWS_GALLERY = [1, 2, 3, 4].map((n) => `/images/amaan/news/news${n}.jpeg`);
