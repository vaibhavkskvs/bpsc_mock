(function () {
  if (!window.BPSC_TEST) return;

  const sections = window.BPSC_TEST.sections;
  window.BPSC_TEST.level = "Medium-Hard";
  window.BPSC_TESTS = window.BPSC_TESTS || [window.BPSC_TEST];

  const counts = {
    history: 30,
    bihar: 20,
    polity: 20,
    geography: 25,
    economy: 15,
    science: 25
  };

  const E = (en, hi) => ({ en, hi });
  const F = (topicEn, topicHi, statementEn, statementHi) => ({
    topic: E(topicEn, topicHi),
    statement: E(statementEn, statementHi)
  });

  const pools = {
    history: [
      F("Vajji Mahajanapada", "वज्जि महाजनपद", "a republican confederacy centred around Vaishali", "वैशाली के आसपास केंद्रित गणतंत्रीय संघ"),
      F("Ajatashatru", "अजातशत्रु", "Magadhan ruler who strengthened Pataligrama against the Vajjis", "वज्जियों के विरुद्ध पाटलिग्राम को मजबूत करने वाला मगध शासक"),
      F("Udayin", "उदायिन", "ruler traditionally linked with shifting Magadha's capital to Pataliputra", "मगध की राजधानी पाटलिपुत्र स्थानांतरित करने से जुड़ा शासक"),
      F("Lichchhavis", "लिच्छवि", "a prominent republican clan of ancient Vaishali", "प्राचीन वैशाली का प्रमुख गणतंत्रीय कुल"),
      F("Cyclopean wall of Rajgir", "राजगीर की साइक्लोपियन दीवार", "ancient stone fortification around old Rajagriha", "प्राचीन राजगृह के चारों ओर पत्थर की रक्षा-दीवार"),
      F("Lauria Nandangarh pillar", "लौरिया नंदनगढ़ स्तंभ", "a polished Ashokan monolithic pillar in Bihar", "बिहार में अशोक का चमकदार एकाश्म स्तंभ"),
      F("Mudrarakshasa", "मुद्राराक्षस", "Vishakhadatta's drama connected with Chandragupta Maurya and Chanakya", "चंद्रगुप्त मौर्य और चाणक्य से संबंधित विशाखदत्त का नाटक"),
      F("Allahabad Pillar inscription", "इलाहाबाद स्तंभ लेख", "Harisena's prashasti of Samudragupta", "समुद्रगुप्त की हरिषेण रचित प्रशस्ति"),
      F("Xuanzang", "ह्वेनसांग", "Chinese pilgrim who described Nalanda during the age of Harsha", "हर्षकाल में नालंदा का वर्णन करने वाला चीनी यात्री"),
      F("I-tsing", "इत्सिंग", "Chinese monk who recorded details of Buddhist monastic discipline in India", "भारत में बौद्ध मठ अनुशासन का विवरण देने वाला चीनी भिक्षु"),
      F("Dharmapala", "धर्मपाल", "Pala ruler credited with founding Vikramashila", "विक्रमशिला की स्थापना से जुड़ा पाल शासक"),
      F("Odantapuri", "ओदंतपुरी", "Pala-period Buddhist monastery associated with present-day Bihar Sharif", "वर्तमान बिहार शरीफ से जुड़ा पालकालीन बौद्ध मठ"),
      F("Bakhtiyar Khalji", "बख्तियार खिलजी", "Turkish commander associated with attacks on Bihar's Buddhist centres", "बिहार के बौद्ध केंद्रों पर आक्रमण से जुड़ा तुर्क सेनापति"),
      F("Sher Shah Suri", "शेरशाह सूरी", "Afghan ruler linked with Sasaram and reforms in roads and currency", "सासाराम तथा सड़क और मुद्रा सुधारों से जुड़ा अफगान शासक"),
      F("Battle of Chausa", "चौसा का युद्ध", "1539 battle in which Sher Shah defeated Humayun", "1539 का युद्ध जिसमें शेरशाह ने हुमायूं को हराया"),
      F("Battle of Buxar", "बक्सर का युद्ध", "1764 battle that confirmed the Company's political rise in eastern India", "1764 का युद्ध जिसने पूर्वी भारत में कंपनी की राजनीतिक बढ़त मजबूत की"),
      F("Treaty of Allahabad", "इलाहाबाद संधि", "1765 settlement granting Diwani rights to the East India Company", "1765 का समझौता जिससे ईस्ट इंडिया कंपनी को दीवानी अधिकार मिले"),
      F("Santhal Hul", "संथाल हूल", "1855-56 tribal uprising led by Sidhu and Kanhu", "सिदो और कान्हू के नेतृत्व में 1855-56 का जनजातीय विद्रोह"),
      F("Tilka Manjhi", "तिलका मांझी", "early tribal resistance figure against Company rule", "कंपनी शासन के विरुद्ध प्रारंभिक जनजातीय प्रतिरोध के नायक"),
      F("Patna Wahabi network", "पटना वहाबी नेटवर्क", "nineteenth-century anti-colonial religious-political network", "उन्नीसवीं शताब्दी का औपनिवेशिक विरोधी धार्मिक-राजनीतिक नेटवर्क"),
      F("Champaran Agrarian Act", "चंपारण कृषि अधिनियम", "law enacted after the indigo satyagraha to address planter abuses", "नील सत्याग्रह के बाद बागान मालिकों की ज्यादती कम करने के लिए बना कानून"),
      F("Bihar Provincial Kisan Sabha", "बिहार प्रांतीय किसान सभा", "peasant organization linked with Swami Sahajanand Saraswati", "स्वामी सहजानंद सरस्वती से जुड़ा किसान संगठन"),
      F("Azad Dasta", "आजाद दस्ता", "underground group associated with Jayaprakash Narayan during Quit India", "भारत छोड़ो आंदोलन के दौरान जयप्रकाश नारायण से जुड़ा भूमिगत समूह"),
      F("Sachchidananda Sinha", "सच्चिदानंद सिन्हा", "temporary chairman of the Constituent Assembly's first meeting", "संविधान सभा की पहली बैठक के अस्थायी अध्यक्ष"),
      F("Rajendra Prasad", "राजेंद्र प्रसाद", "president of the Constituent Assembly and first President of India", "संविधान सभा के अध्यक्ष और भारत के प्रथम राष्ट्रपति"),
      F("Jayaprakash Narayan", "जयप्रकाश नारायण", "leader associated with the Total Revolution movement", "संपूर्ण क्रांति आंदोलन से जुड़े नेता"),
      F("Khuda Bakhsh Library", "खुदा बख्श पुस्तकालय", "Patna institution famous for oriental manuscripts", "प्राच्य पांडुलिपियों के लिए प्रसिद्ध पटना की संस्था"),
      F("Patna Qalam", "पटना कलम", "regional painting style influenced by the Company school", "कंपनी शैली से प्रभावित क्षेत्रीय चित्रकला शैली"),
      F("Mahabodhi Temple", "महाबोधि मंदिर", "Bodh Gaya monument linked with Buddha's enlightenment", "बुद्ध के ज्ञान प्राप्ति से जुड़ा बोधगया का स्मारक"),
      F("Third Buddhist Council", "तृतीय बौद्ध संगीति", "council traditionally held at Pataliputra under Ashoka", "अशोक के समय पाटलिपुत्र में आयोजित मानी जाने वाली संगीति"),
      F("First Buddhist Council", "प्रथम बौद्ध संगीति", "council traditionally held at Rajgir after Buddha's death", "बुद्ध के महापरिनिर्वाण के बाद राजगीर में आयोजित मानी जाने वाली संगीति"),
      F("Mahavira", "महावीर", "twenty-fourth Jain Tirthankara associated with the Vaishali region", "वैशाली क्षेत्र से जुड़े चौबीसवें जैन तीर्थंकर"),
      F("Pataliputra", "पाटलिपुत्र", "imperial capital of the Mauryas on the Ganga plain", "गंगा मैदान में मौर्यों की साम्राज्यिक राजधानी"),
      F("Megasthenes", "मेगस्थनीज", "Seleucid envoy who wrote an account known as Indica", "इंडिका नामक विवरण से जुड़ा सेल्युकस का दूत"),
      F("Kautilya's Saptanga theory", "कौटिल्य का सप्तांग सिद्धांत", "theory describing seven limbs of the state", "राज्य के सात अंगों का वर्णन करने वाला सिद्धांत"),
      F("Ashoka's Dhamma", "अशोक का धम्म", "moral policy emphasizing welfare, restraint and tolerance", "कल्याण, संयम और सहिष्णुता पर बल देने वाली नैतिक नीति"),
      F("Nalanda Mahavihara", "नालंदा महाविहार", "ancient residential university supported by Gupta and Pala rulers", "गुप्त और पाल शासकों द्वारा संरक्षित प्राचीन आवासीय विश्वविद्यालय"),
      F("Vikramashila", "विक्रमशिला", "Pala Buddhist university near the Ganga in eastern India", "पूर्वी भारत में गंगा के निकट पालकालीन बौद्ध विश्वविद्यालय"),
      F("Bihar Vidyapeeth", "बिहार विद्यापीठ", "national education institution linked with Non-Cooperation", "असहयोग आंदोलन से जुड़ी राष्ट्रीय शिक्षा संस्था"),
      F("Anugrah Narayan Sinha", "अनुग्रह नारायण सिन्हा", "freedom fighter later remembered as Bihar Vibhuti", "स्वतंत्रता सेनानी जिन्हें बाद में बिहार विभूति कहा गया"),
      F("Maulana Mazharul Haque", "मौलाना मजहरुल हक", "Bihar nationalist noted for Hindu-Muslim unity efforts", "हिंदू-मुस्लिम एकता के प्रयासों के लिए प्रसिद्ध बिहार के राष्ट्रवादी"),
      F("J. B. Kripalani", "जे. बी. कृपलानी", "teacher in Bihar who helped Gandhi during Champaran inquiry", "चंपारण जांच में गांधी की सहायता करने वाले बिहार के शिक्षक"),
      F("Kunwar Singh", "कुंवर सिंह", "Jagdishpur leader of the 1857 uprising in Bihar", "बिहार में 1857 के विद्रोह के जगदीशपुर नेता"),
      F("Mundeshwari Temple", "मुण्डेश्वरी मंदिर", "ancient temple site in Kaimur associated with early worship traditions", "प्राचीन पूजा परंपराओं से जुड़ा कैमूर का मंदिर स्थल"),
      F("Madhubani painting", "मधुबनी चित्रकला", "Mithila art style with dense line work and ritual themes", "घने रेखांकन और धार्मिक विषयों वाली मिथिला की कला शैली")
    ],

    bihar: [
      F("Bihar Day", "बिहार दिवस", "observed on 22 March to mark separation from Bengal in 1912", "1912 में बंगाल से अलग होने की स्मृति में 22 मार्च को मनाया जाता है"),
      F("Patna", "पटना", "capital city located mainly on the south bank of the Ganga", "गंगा के दक्षिणी तट पर स्थित राजधानी शहर"),
      F("Valmiki Tiger Reserve", "वाल्मीकि टाइगर रिजर्व", "protected Terai landscape in West Champaran", "पश्चिम चंपारण का संरक्षित तराई परिदृश्य"),
      F("Kabar Taal", "काबर ताल", "Ramsar wetland in Begusarai also known as Kanwar Lake", "बेगूसराय की रामसर आर्द्रभूमि जिसे कांवड़ झील भी कहते हैं"),
      F("Vikramshila Dolphin Sanctuary", "विक्रमशिला डॉल्फिन अभयारण्य", "Ganga stretch near Bhagalpur protecting river dolphins", "भागलपुर के निकट गंगा का क्षेत्र जहां नदी डॉल्फिन संरक्षित है"),
      F("Kakolat waterfall", "ककोलत जलप्रपात", "waterfall tourist site in Nawada district", "नवादा जिले का जलप्रपात पर्यटन स्थल"),
      F("Kaimur Wildlife Sanctuary", "कैमूर वन्यजीव अभयारण्य", "large protected area in south-western Bihar", "दक्षिण-पश्चिम बिहार का बड़ा संरक्षित क्षेत्र"),
      F("Rajgir Wildlife Sanctuary", "राजगीर वन्यजीव अभयारण्य", "protected hill-forest landscape in Nalanda district", "नालंदा जिले का संरक्षित पहाड़ी-वन क्षेत्र"),
      F("Kosi", "कोसी", "Himalayan river notorious for floods and course shifting", "बाढ़ और धारा परिवर्तन के लिए कुख्यात हिमालयी नदी"),
      F("Gandak", "गंडक", "Narayani river system entering Bihar from Nepal", "नेपाल से बिहार में आने वाली नारायणी नदी प्रणाली"),
      F("Son canal system", "सोन नहर प्रणाली", "major irrigation support for western Bihar", "पश्चिमी बिहार के लिए प्रमुख सिंचाई सहारा"),
      F("Falgu River", "फल्गु नदी", "river associated with Gaya and pind-daan rituals", "गया और पिंडदान कर्मकांड से जुड़ी नदी"),
      F("Punpun River", "पुनपुन नदी", "south Bihar tributary joining the Ganga near Patna region", "पटना क्षेत्र के निकट गंगा से मिलने वाली दक्षिण बिहार की सहायक नदी"),
      F("Mahananda", "महानंदा", "river influencing the north-eastern districts of Bihar", "बिहार के उत्तर-पूर्वी जिलों को प्रभावित करने वाली नदी"),
      F("Bagmati", "बागमती", "flood-prone river of north Bihar", "उत्तर बिहार की बाढ़-प्रवण नदी"),
      F("Muzaffarpur Shahi Litchi", "मुजफ्फरपुर शाही लीची", "GI-linked fruit from north Bihar", "उत्तर बिहार का जीआई-संबंधित फल"),
      F("Bhagalpuri silk", "भागलपुरी रेशम", "silk weaving tradition of Bhagalpur", "भागलपुर की रेशम बुनाई परंपरा"),
      F("Jardalu mango", "जर्दालू आम", "GI-tagged mango associated with Bhagalpur", "भागलपुर से जुड़ा जीआई-टैग वाला आम"),
      F("Magahi paan", "मगही पान", "GI-tagged betel leaf from south Bihar", "दक्षिण बिहार का जीआई-टैग वाला पान"),
      F("Silao Khaja", "सिलाव खाजा", "layered sweet associated with Nalanda district", "नालंदा जिले से जुड़ी परतदार मिठाई"),
      F("Sikki craft", "सिक्की शिल्प", "grass craft associated with Mithila", "मिथिला से जुड़ा घास शिल्प"),
      F("Sujni embroidery", "सुजनी कढ़ाई", "traditional stitched textile craft of Bihar", "बिहार की पारंपरिक सिलाई-कढ़ाई वस्त्र कला"),
      F("Manjusha art", "मंजूषा कला", "Anga-region art form associated with Bhagalpur", "भागलपुर से जुड़ी अंग क्षेत्र की कला शैली"),
      F("Takht Sri Patna Sahib", "तख्त श्री पटना साहिब", "Sikh shrine linked with Guru Gobind Singh's birthplace", "गुरु गोबिंद सिंह के जन्मस्थान से जुड़ा सिख तीर्थ"),
      F("Pawapuri", "पावापुरी", "Jain pilgrimage site linked with Mahavira's nirvana", "महावीर के निर्वाण से जुड़ा जैन तीर्थ"),
      F("Sonepur fair", "सोनपुर मेला", "traditional fair near the Ganga-Gandak confluence", "गंगा-गंडक संगम के निकट लगने वाला पारंपरिक मेला"),
      F("Barabar caves", "बराबर गुफाएं", "Mauryan rock-cut caves in the Jehanabad region", "जहानाबाद क्षेत्र की मौर्यकालीन शैल-कट गुफाएं"),
      F("Bihar Legislative Council", "बिहार विधान परिषद", "makes Bihar a bicameral state legislature", "बिहार को द्विसदनीय राज्य विधानमंडल बनाती है"),
      F("JEEViKA", "जीविका", "self-help group based rural livelihood programme", "स्वयं सहायता समूह आधारित ग्रामीण आजीविका कार्यक्रम"),
      F("Rice-wheat system", "धान-गेहूं प्रणाली", "dominant farming pattern in many Bihar plains", "बिहार के अनेक मैदानी क्षेत्रों का प्रमुख कृषि पैटर्न"),
      F("Maithili", "मैथिली", "Bihar-linked language included in the Eighth Schedule", "आठवीं अनुसूची में शामिल बिहार से जुड़ी भाषा"),
      F("Chhath Puja", "छठ पूजा", "festival involving offerings to the Sun at water bodies", "जलाशयों पर सूर्य को अर्घ्य देने वाला पर्व"),
      F("Diara land", "दियारा भूमि", "riverine alluvial tract formed by changing channels", "बदलती नदी धाराओं से बना नदीय जलोढ़ क्षेत्र"),
      F("Someshwar hills", "सोमेश्वर पहाड़ियां", "upland feature near the Nepal border in West Champaran", "पश्चिम चंपारण में नेपाल सीमा के पास उच्चभूमि विशेषता"),
      F("Munger", "मुंगेर", "city known historically for yoga traditions and arms manufacture", "योग परंपरा और हथियार निर्माण के लिए ऐतिहासिक रूप से प्रसिद्ध शहर")
    ],

    polity: [
      F("Preamble", "प्रस्तावना", "contains justice, liberty, equality and fraternity as core ideals", "न्याय, स्वतंत्रता, समानता और बंधुता को मूल आदर्श के रूप में रखती है"),
      F("Article 14", "अनुच्छेद 14", "guarantees equality before law and equal protection of laws", "कानून के समक्ष समानता और कानूनों के समान संरक्षण की गारंटी देता है"),
      F("Article 19", "अनुच्छेद 19", "protects six freedoms for citizens", "नागरिकों को छह स्वतंत्रताएं देता है"),
      F("Article 21", "अनुच्छेद 21", "protects life and personal liberty by procedure established by law", "विधि द्वारा स्थापित प्रक्रिया के अनुसार जीवन और व्यक्तिगत स्वतंत्रता की रक्षा करता है"),
      F("Article 21A", "अनुच्छेद 21A", "provides free and compulsory education for children aged 6 to 14", "6 से 14 वर्ष के बच्चों को निःशुल्क और अनिवार्य शिक्षा देता है"),
      F("Article 25", "अनुच्छेद 25", "protects freedom of conscience and free profession of religion", "अंतःकरण की स्वतंत्रता और धर्म के स्वतंत्र आचरण की रक्षा करता है"),
      F("Article 32", "अनुच्छेद 32", "gives the right to move the Supreme Court for constitutional remedies", "संवैधानिक उपचार के लिए सर्वोच्च न्यायालय जाने का अधिकार देता है"),
      F("Article 40", "अनुच्छेद 40", "directs the State to organize village panchayats", "राज्य को ग्राम पंचायतों का संगठन करने का निर्देश देता है"),
      F("Article 44", "अनुच्छेद 44", "mentions a uniform civil code as a Directive Principle", "नीति निदेशक तत्व के रूप में समान नागरिक संहिता का उल्लेख करता है"),
      F("Article 50", "अनुच्छेद 50", "directs separation of judiciary from executive in public services", "लोक सेवाओं में न्यायपालिका को कार्यपालिका से अलग करने का निर्देश देता है"),
      F("Article 51A", "अनुच्छेद 51A", "lists the Fundamental Duties of citizens", "नागरिकों के मौलिक कर्तव्यों को सूचीबद्ध करता है"),
      F("Article 72", "अनुच्छेद 72", "gives the President power to grant pardons in specified cases", "निर्दिष्ट मामलों में राष्ट्रपति को क्षमादान की शक्ति देता है"),
      F("Article 74", "अनुच्छेद 74", "provides for the Council of Ministers to aid and advise the President", "राष्ट्रपति को सहायता और सलाह देने के लिए मंत्रिपरिषद का प्रावधान करता है"),
      F("Article 110", "अनुच्छेद 110", "defines a Money Bill", "धन विधेयक को परिभाषित करता है"),
      F("Article 123", "अनुच्छेद 123", "allows the President to promulgate ordinances when Parliament is not in session", "संसद सत्र में न हो तो राष्ट्रपति को अध्यादेश जारी करने देता है"),
      F("Article 143", "अनुच्छेद 143", "contains the President's power to seek Supreme Court advisory opinion", "राष्ट्रपति को सर्वोच्च न्यायालय की सलाह मांगने की शक्ति देता है"),
      F("Article 148", "अनुच्छेद 148", "provides for the Comptroller and Auditor General of India", "भारत के नियंत्रक और महालेखा परीक्षक का प्रावधान करता है"),
      F("Article 155", "अनुच्छेद 155", "states that the Governor is appointed by the President", "कहता है कि राज्यपाल की नियुक्ति राष्ट्रपति करते हैं"),
      F("Article 163", "अनुच्छेद 163", "provides for a Council of Ministers to aid and advise the Governor", "राज्यपाल को सहायता और सलाह देने के लिए मंत्रिपरिषद का प्रावधान करता है"),
      F("Article 169", "अनुच्छेद 169", "deals with abolition or creation of State Legislative Councils", "राज्य विधान परिषदों के निर्माण या समाप्ति से संबंधित है"),
      F("Article 200", "अनुच्छेद 200", "deals with Governor's assent to bills", "विधेयकों पर राज्यपाल की स्वीकृति से संबंधित है"),
      F("Article 213", "अनुच्छेद 213", "empowers the Governor to promulgate ordinances", "राज्यपाल को अध्यादेश जारी करने की शक्ति देता है"),
      F("Article 226", "अनुच्छेद 226", "empowers High Courts to issue writs for fundamental and other legal rights", "उच्च न्यायालयों को मौलिक और अन्य कानूनी अधिकारों के लिए रिट जारी करने की शक्ति देता है"),
      F("Article 243", "अनुच्छेद 243", "introduces definitions for Panchayati Raj provisions", "पंचायती राज प्रावधानों की परिभाषाएं देता है"),
      F("Article 243W", "अनुच्छेद 243W", "relates to powers and responsibilities of municipalities", "नगरपालिकाओं की शक्तियों और जिम्मेदारियों से संबंधित है"),
      F("Article 280", "अनुच्छेद 280", "provides for the Finance Commission", "वित्त आयोग का प्रावधान करता है"),
      F("Article 312", "अनुच्छेद 312", "provides for creation of All India Services", "अखिल भारतीय सेवाओं के निर्माण का प्रावधान करता है"),
      F("Article 324", "अनुच्छेद 324", "vests election superintendence in the Election Commission", "चुनावों का अधीक्षण निर्वाचन आयोग में निहित करता है"),
      F("Article 338", "अनुच्छेद 338", "provides for the National Commission for Scheduled Castes", "राष्ट्रीय अनुसूचित जाति आयोग का प्रावधान करता है"),
      F("Article 338A", "अनुच्छेद 338A", "provides for the National Commission for Scheduled Tribes", "राष्ट्रीय अनुसूचित जनजाति आयोग का प्रावधान करता है"),
      F("Article 343", "अनुच्छेद 343", "declares Hindi in Devanagari script as the Union's official language", "देवनागरी लिपि में हिंदी को संघ की राजभाषा घोषित करता है"),
      F("Article 356", "अनुच्छेद 356", "deals with failure of constitutional machinery in a State", "राज्य में संवैधानिक तंत्र की विफलता से संबंधित है"),
      F("Article 360", "अनुच्छेद 360", "deals with Financial Emergency", "वित्तीय आपातकाल से संबंधित है"),
      F("Fifth Schedule", "पांचवीं अनुसूची", "deals with administration of Scheduled Areas and Scheduled Tribes", "अनुसूचित क्षेत्रों और अनुसूचित जनजातियों के प्रशासन से संबंधित है"),
      F("Sixth Schedule", "छठी अनुसूची", "contains autonomous district council provisions for certain North-East areas", "पूर्वोत्तर के कुछ क्षेत्रों के लिए स्वायत्त जिला परिषद प्रावधान रखती है")
    ],

    geography: [
      F("Bhabar", "भाभर", "porous piedmont belt south of the Shiwaliks", "शिवालिक के दक्षिण का छिद्रदार पादप्रदेश"),
      F("Terai", "तराई", "marshy belt where underground streams re-emerge", "दलदली पट्टी जहां भूमिगत धाराएं फिर सतह पर आती हैं"),
      F("Khadar", "खादर", "newer alluvium of floodplains", "बाढ़ मैदानों की नई जलोढ़ मिट्टी"),
      F("Bhangar", "भांगर", "older alluvium located above active floodplains", "सक्रिय बाढ़ मैदान से ऊपर स्थित पुरानी जलोढ़ मिट्टी"),
      F("Laterite soil", "लेटराइट मिट्टी", "soil formed by intense leaching in warm humid climates", "गर्म आर्द्र जलवायु में तीव्र निक्षालन से बनी मिट्टी"),
      F("Black soil", "काली मिट्टी", "regur soil derived largely from basaltic rocks", "मुख्यतः बेसाल्टिक चट्टानों से बनी रेगुर मिट्टी"),
      F("Alluvial soil", "जलोढ़ मिट्टी", "soil deposited by rivers and common in the Ganga plain", "नदियों द्वारा जमा की गई और गंगा मैदान में सामान्य मिट्टी"),
      F("ITCZ shift", "आईटीसीजेड का खिसकना", "seasonal movement that helps draw monsoon winds over India", "मौसमी खिसकाव जो भारत में मानसूनी पवनों को खींचने में मदद करता है"),
      F("Western disturbances", "पश्चिमी विक्षोभ", "winter systems bringing rain to north-west India", "उत्तर-पश्चिम भारत में शीतकालीन वर्षा लाने वाली प्रणालियां"),
      F("El Nino", "एल नीनो", "Pacific warming often associated with weaker Indian monsoon tendency", "प्रशांत महासागर की ऊष्णता जो अक्सर कमजोर भारतीय मानसून से जुड़ती है"),
      F("La Nina", "ला नीना", "Pacific cooling often linked with stronger monsoon tendency", "प्रशांत महासागर की शीतलता जो अक्सर मजबूत मानसून प्रवृत्ति से जुड़ती है"),
      F("Jet streams", "जेट धाराएं", "upper-air winds influencing monsoon onset and withdrawal", "ऊपरी वायुमंडलीय पवनें जो मानसून के आगमन और वापसी को प्रभावित करती हैं"),
      F("Himalaya", "हिमालय", "young fold mountain system formed by plate convergence", "प्लेट अभिसरण से बना युवा वलित पर्वत तंत्र"),
      F("Aravalli", "अरावली", "one of India's oldest fold mountain systems", "भारत की सबसे पुरानी वलित पर्वत प्रणालियों में से एक"),
      F("Deccan Trap", "दक्कन ट्रैप", "large basaltic lava province of peninsular India", "प्रायद्वीपीय भारत का विशाल बेसाल्टिक लावा प्रदेश"),
      F("Western Ghats", "पश्चिमी घाट", "orographic barrier causing heavy windward rainfall", "वायुप्रवाही ढाल पर भारी वर्षा कराने वाली पर्वत बाधा"),
      F("Eastern Ghats", "पूर्वी घाट", "discontinuous hill range along eastern peninsular India", "पूर्वी प्रायद्वीपीय भारत की असतत पहाड़ी श्रेणी"),
      F("Sundarbans", "सुंदरबन", "mangrove delta ecosystem of the Ganga-Brahmaputra system", "गंगा-ब्रह्मपुत्र प्रणाली का मैंग्रोव डेल्टा पारिस्थितिकी तंत्र"),
      F("Chilika Lake", "चिलिका झील", "brackish coastal lagoon of Odisha", "ओडिशा की खारे पानी वाली तटीय लैगून"),
      F("Sambhar Lake", "सांभर झील", "inland saline lake of Rajasthan", "राजस्थान की अंतर्देशीय खारी झील"),
      F("Loktak Lake", "लोकटक झील", "Manipur lake known for floating phumdis", "तैरते फुमदी के लिए प्रसिद्ध मणिपुर की झील"),
      F("Ramsar Convention", "रामसर सम्मेलन", "global treaty for conservation and wise use of wetlands", "आर्द्रभूमियों के संरक्षण और विवेकपूर्ण उपयोग की वैश्विक संधि"),
      F("Biodiversity hotspot", "जैव विविधता हॉटस्पॉट", "region with high endemism and heavy habitat loss", "उच्च स्थानिकता और भारी आवास क्षति वाला क्षेत्र"),
      F("Western Ghats hotspot", "पश्चिमी घाट हॉटस्पॉट", "Indian biodiversity hotspot with high endemism", "उच्च स्थानिकता वाला भारतीय जैव विविधता हॉटस्पॉट"),
      F("Indo-Burma hotspot", "इंडो-बर्मा हॉटस्पॉट", "biodiversity hotspot including parts of North-East India", "पूर्वोत्तर भारत के कुछ भागों को शामिल करने वाला जैव विविधता हॉटस्पॉट"),
      F("Carbon sequestration", "कार्बन अवशोषण", "long-term storage of atmospheric carbon in sinks", "वायुमंडलीय कार्बन का दीर्घकालिक भंडारण"),
      F("Eutrophication", "यूट्रोफिकेशन", "nutrient enrichment causing algal bloom and oxygen decline", "पोषक तत्वों की अधिकता से शैवाल वृद्धि और ऑक्सीजन कमी"),
      F("BOD", "बीओडी", "indicator of organic pollution in water", "जल में जैविक प्रदूषण का संकेतक"),
      F("Acid rain", "अम्ल वर्षा", "precipitation acidified mainly by sulphur and nitrogen oxides", "सल्फर और नाइट्रोजन ऑक्साइड से अम्लीय हुई वर्षा"),
      F("Ozone depletion", "ओजोन क्षय", "stratospheric ozone loss linked with CFCs", "सीएफसी से जुड़ा समतापमंडलीय ओजोन नुकसान"),
      F("Thermal inversion", "तापीय प्रतिलोमन", "condition trapping pollutants near the ground", "वह स्थिति जो प्रदूषकों को भूमि के पास फंसा देती है"),
      F("North Bihar rivers", "उत्तर बिहार की नदियां", "Himalayan rivers with high flood vulnerability", "अधिक बाढ़ संवेदनशीलता वाली हिमालयी नदियां"),
      F("South Bihar rivers", "दक्षिण बिहार की नदियां", "largely plateau-fed rivers with more seasonal flow", "अधिकतर पठारी स्रोतों वाली अधिक मौसमी प्रवाह की नदियां"),
      F("Kosi megafan", "कोसी मेगाफैन", "large alluvial fan formed by shifting Kosi channels", "कोसी की बदलती धाराओं से बना विशाल जलोढ़ पंखा"),
      F("Diara", "दियारा", "riverine landform created by deposition and channel migration", "निक्षेप और धारा परिवर्तन से बनी नदीय स्थलाकृति"),
      F("Valmiki landscape", "वाल्मीकि परिदृश्य", "Terai-Himalayan foothill habitat in north-west Bihar", "उत्तर-पश्चिम बिहार का तराई-हिमालयी पादप्रदेश आवास"),
      F("Kaimur hills", "कैमूर पहाड़ियां", "Vindhyan upland feature of south-western Bihar", "दक्षिण-पश्चिम बिहार की विंध्यन उच्चभूमि विशेषता"),
      F("Rajgir hills", "राजगीर पहाड़ियां", "rocky hill complex enclosing ancient Rajagriha", "प्राचीन राजगृह को घेरे हुए चट्टानी पहाड़ी समूह"),
      F("Kanwar Lake", "कांवड़ झील", "oxbow wetland created by river channel changes", "नदी धारा परिवर्तन से बनी अर्धचंद्राकार आर्द्रभूमि"),
      F("Ganges river dolphin", "गंगा नदी डॉल्फिन", "aquatic mammal indicating river ecosystem health", "नदी पारिस्थितिकी स्वास्थ्य का संकेत देने वाला जलीय स्तनपायी"),
      F("Environmental flow", "पर्यावरणीय प्रवाह", "river flow needed to maintain ecological functions", "पारिस्थितिक कार्यों को बनाए रखने के लिए आवश्यक नदी प्रवाह"),
      F("Groundwater recharge", "भूजल पुनर्भरण", "process by which water percolates into aquifers", "जल के भूजलभृतों में रिसकर पहुंचने की प्रक्रिया"),
      F("Floodplain", "बाढ़ मैदान", "flat river-adjacent land built by repeated flooding", "बार-बार की बाढ़ से बना नदी के पास का समतल क्षेत्र"),
      F("Agro-climatic zoning", "कृषि-जलवायु क्षेत्रीकरण", "classification based on rainfall, soil and temperature suitability", "वर्षा, मिट्टी और तापमान उपयुक्तता पर आधारित वर्गीकरण"),
      F("Monsoon trough", "मानसून द्रोणी", "low-pressure zone guiding rainfall belts over north India", "उत्तर भारत में वर्षा पट्टियों को दिशा देने वाला निम्न दाब क्षेत्र")
    ],

    economy: [
      F("GDP deflator", "जीडीपी डिफ्लेटर", "broad price index covering all domestically produced final goods and services", "सभी घरेलू अंतिम वस्तुओं और सेवाओं को कवर करने वाला व्यापक मूल्य सूचक"),
      F("Consumer Price Index", "उपभोक्ता मूल्य सूचकांक", "main measure of retail inflation in India", "भारत में खुदरा मुद्रास्फीति का मुख्य मापक"),
      F("Wholesale Price Index", "थोक मूल्य सूचकांक", "index tracking wholesale price changes", "थोक कीमतों में बदलाव को मापने वाला सूचक"),
      F("Stagflation", "मंदी-स्फीति", "situation of high inflation with stagnant growth", "उच्च मुद्रास्फीति और ठहरे हुए विकास की स्थिति"),
      F("Repo rate", "रेपो दर", "rate at which RBI lends short-term funds to banks against securities", "प्रतिभूतियों के बदले आरबीआई द्वारा बैंकों को अल्पकालिक धन देने की दर"),
      F("Reverse repo rate", "रिवर्स रेपो दर", "rate at which RBI absorbs liquidity from banks", "दर जिस पर आरबीआई बैंकों से तरलता अवशोषित करता है"),
      F("CRR", "सीआरआर", "share of deposits banks keep as cash with RBI", "जमा का वह हिस्सा जिसे बैंक आरबीआई के पास नकद रखते हैं"),
      F("SLR", "एसएलआर", "share of deposits banks maintain in liquid assets", "जमा का वह हिस्सा जिसे बैंक तरल परिसंपत्तियों में रखते हैं"),
      F("Open market operations", "खुले बाजार परिचालन", "RBI purchase or sale of government securities to manage liquidity", "तरलता प्रबंधन के लिए आरबीआई द्वारा सरकारी प्रतिभूतियों की खरीद-बिक्री"),
      F("Monetary Policy Committee", "मौद्रिक नीति समिति", "body that decides India's policy repo rate", "भारत की नीति रेपो दर तय करने वाली समिति"),
      F("FRBM framework", "एफआरबीएम ढांचा", "fiscal rule framework aimed at deficit and debt discipline", "घाटे और ऋण अनुशासन के लिए राजकोषीय नियम ढांचा"),
      F("Primary deficit", "प्राथमिक घाटा", "fiscal deficit minus interest payments", "राजकोषीय घाटा माइनस ब्याज भुगतान"),
      F("Fiscal deficit", "राजकोषीय घाटा", "government borrowing requirement in a financial year", "वित्तीय वर्ष में सरकार की उधार आवश्यकता"),
      F("Revenue deficit", "राजस्व घाटा", "excess of revenue expenditure over revenue receipts", "राजस्व व्यय का राजस्व प्राप्तियों से अधिक होना"),
      F("Capital expenditure", "पूंजीगत व्यय", "spending that creates assets or reduces liabilities", "ऐसा व्यय जो परिसंपत्ति बनाता या देनदारी घटाता है"),
      F("Direct tax", "प्रत्यक्ष कर", "tax whose burden cannot normally be shifted", "ऐसा कर जिसका भार सामान्यतः स्थानांतरित नहीं किया जा सकता"),
      F("GST", "जीएसटी", "destination-based indirect tax on supply of goods and services", "वस्तुओं और सेवाओं की आपूर्ति पर गंतव्य-आधारित अप्रत्यक्ष कर"),
      F("Current account deficit", "चालू खाते का घाटा", "excess of foreign exchange outflows over inflows in current transactions", "चालू लेनदेन में विदेशी मुद्रा बहिर्वाह का अंतर्वाह से अधिक होना"),
      F("FDI", "प्रत्यक्ष विदेशी निवेश", "investment involving lasting interest and control influence", "स्थायी हित और नियंत्रण प्रभाव वाला निवेश"),
      F("FPI", "विदेशी पोर्टफोलियो निवेश", "investment in financial assets without lasting control", "स्थायी नियंत्रण के बिना वित्तीय परिसंपत्तियों में निवेश"),
      F("HDI", "मानव विकास सूचकांक", "index combining health, education and income dimensions", "स्वास्थ्य, शिक्षा और आय आयामों को मिलाने वाला सूचक"),
      F("Multidimensional poverty", "बहुआयामी गरीबी", "poverty measured through deprivations beyond income", "आय से परे वंचनाओं से मापी गई गरीबी"),
      F("GVA", "जीवीए", "value of output minus intermediate consumption", "उत्पादन मूल्य माइनस मध्यवर्ती उपभोग"),
      F("Base effect", "आधार प्रभाव", "statistical effect of a low or high previous-period base on growth rates", "वृद्धि दरों पर पिछले निम्न या उच्च आधार का सांख्यिकीय प्रभाव"),
      F("MSP", "एमएसपी", "minimum support price recommended by CACP and approved by government", "सीएसीपी द्वारा अनुशंसित और सरकार द्वारा स्वीकृत न्यूनतम समर्थन मूल्य"),
      F("Demographic dividend", "जनसांख्यिकीय लाभांश", "growth potential from a larger working-age population share", "कार्यशील आयु जनसंख्या के बड़े हिस्से से मिलने वाली विकास संभावना"),
      F("Financial inclusion", "वित्तीय समावेशन", "access to useful and affordable financial services", "उपयोगी और वहनीय वित्तीय सेवाओं तक पहुंच"),
      F("Priority sector lending", "प्राथमिकता क्षेत्र ऋण", "mandated bank lending to specified socially important sectors", "निर्दिष्ट सामाजिक रूप से महत्वपूर्ण क्षेत्रों को अनिवार्य बैंक ऋण"),
      F("Disguised unemployment", "प्रच्छन्न बेरोजगारी", "more workers employed than needed with low marginal productivity", "आवश्यकता से अधिक श्रमिक, जिनकी सीमांत उत्पादकता कम होती है"),
      F("Cropping intensity", "फसल गहनता", "gross cropped area divided by net sown area", "सकल फसली क्षेत्र को शुद्ध बोया क्षेत्र से भाग देना")
    ],

    science: [
      F("Mitochondria", "माइटोकॉन्ड्रिया", "cell organelle associated with ATP production", "एटीपी उत्पादन से जुड़ा कोशिकांग"),
      F("Ribosome", "राइबोसोम", "cell structure where protein synthesis occurs", "कोशिका संरचना जहां प्रोटीन संश्लेषण होता है"),
      F("Lysosome", "लाइसोसोम", "organelle containing digestive enzymes", "पाचक एंजाइम रखने वाला कोशिकांग"),
      F("Prokaryote", "प्रोकैरियोट", "organism whose cell lacks a true nucleus", "ऐसा जीव जिसकी कोशिका में वास्तविक केंद्रक नहीं होता"),
      F("RNA", "आरएनए", "nucleic acid that generally contains uracil instead of thymine", "न्यूक्लिक अम्ल जिसमें सामान्यतः थाइमिन की जगह यूरैसिल होता है"),
      F("DNA", "डीएनए", "double-helical molecule storing hereditary information", "वंशानुगत सूचना रखने वाला द्वि-कुंडली अणु"),
      F("Enzyme", "एंजाइम", "biological catalyst that lowers activation energy", "सक्रियण ऊर्जा घटाने वाला जैविक उत्प्रेरक"),
      F("Antibody", "एंटीबॉडी", "immune protein that binds specific antigens", "विशिष्ट एंटीजन से जुड़ने वाला प्रतिरक्षा प्रोटीन"),
      F("Herd immunity", "समूह प्रतिरक्षा", "community protection when enough people are immune", "पर्याप्त लोगों के प्रतिरक्षित होने पर सामुदायिक सुरक्षा"),
      F("Malaria", "मलेरिया", "disease caused by Plasmodium and spread by Anopheles mosquitoes", "प्लाज्मोडियम से होने और एनोफिलीज मच्छर से फैलने वाला रोग"),
      F("Dengue", "डेंगू", "viral disease transmitted mainly by Aedes mosquitoes", "मुख्यतः एडीज मच्छर से फैलने वाला वायरल रोग"),
      F("Tuberculosis", "क्षय रोग", "bacterial disease caused by Mycobacterium tuberculosis", "माइकोबैक्टीरियम ट्यूबरकुलोसिस से होने वाला बैक्टीरियल रोग"),
      F("ORS", "ओआरएस", "solution used to prevent dehydration by restoring salts and glucose", "लवण और ग्लूकोज देकर निर्जलीकरण रोकने वाला घोल"),
      F("Rh factor", "आरएच कारक", "blood antigen important in pregnancy-related incompatibility", "गर्भावस्था संबंधी असंगति में महत्वपूर्ण रक्त एंटीजन"),
      F("Hemoglobin", "हीमोग्लोबिन", "iron-containing pigment transporting oxygen in blood", "रक्त में ऑक्सीजन ले जाने वाला लौहयुक्त वर्णक"),
      F("Chloroplast", "क्लोरोप्लास्ट", "plant organelle where photosynthesis occurs", "पौधों का कोशिकांग जहां प्रकाश संश्लेषण होता है"),
      F("Rhizobium", "राइजोबियम", "bacteria fixing nitrogen in legume root nodules", "दलहनी पौधों की जड़ गांठों में नाइट्रोजन स्थिरीकरण करने वाला जीवाणु"),
      F("Trophic level", "पोषी स्तर", "feeding position of an organism in a food chain", "खाद्य श्रृंखला में जीव की आहार स्थिति"),
      F("Biomagnification", "जैव आवर्धन", "increase of toxin concentration at higher trophic levels", "ऊंचे पोषी स्तरों पर विष की सांद्रता बढ़ना"),
      F("pH scale", "pH पैमाना", "measure of acidity or alkalinity of a solution", "विलयन की अम्लीयता या क्षारीयता का मापक"),
      F("Oxidation", "ऑक्सीकरण", "process involving loss of electrons", "इलेक्ट्रॉनों के त्याग की प्रक्रिया"),
      F("Baking soda", "बेकिंग सोडा", "sodium bicarbonate used as a mild base", "हल्के क्षार के रूप में उपयोग होने वाला सोडियम बाइकार्बोनेट"),
      F("Washing soda", "वाशिंग सोडा", "sodium carbonate decahydrate", "सोडियम कार्बोनेट डेकाहाइड्रेट"),
      F("Plaster of Paris", "प्लास्टर ऑफ पेरिस", "calcium sulphate hemihydrate", "कैल्शियम सल्फेट हेमिहाइड्रेट"),
      F("Semiconductor", "अर्धचालक", "material whose conductivity lies between conductor and insulator", "जिसकी चालकता चालक और कुचालक के बीच होती है"),
      F("Optical fibre", "ऑप्टिकल फाइबर", "technology based on total internal reflection", "पूर्ण आंतरिक परावर्तन पर आधारित तकनीक"),
      F("Laser", "लेजर", "source of coherent and nearly monochromatic light", "सुसंगत और लगभग एकवर्णी प्रकाश स्रोत"),
      F("GPS", "जीपीएस", "satellite-based positioning using signal timing", "सिग्नल समय पर आधारित उपग्रह स्थिति निर्धारण"),
      F("Remote sensing", "दूर संवेदन", "obtaining information from reflected or emitted radiation", "परावर्तित या उत्सर्जित विकिरण से सूचना प्राप्त करना"),
      F("Lithium-ion battery", "लिथियम-आयन बैटरी", "rechargeable battery using lithium ion movement", "लिथियम आयन गति का उपयोग करने वाली रिचार्जेबल बैटरी"),
      F("Nuclear fission", "नाभिकीय विखंडन", "splitting of a heavy nucleus with release of energy", "भारी नाभिक का टूटना और ऊर्जा निकलना"),
      F("Nuclear fusion", "नाभिकीय संलयन", "joining of light nuclei powering stars", "हल्के नाभिकों का जुड़ना जिससे तारों को ऊर्जा मिलती है"),
      F("Geostationary orbit", "भूस्थिर कक्षा", "equatorial orbit with period equal to Earth's rotation", "पृथ्वी के घूर्णन काल के बराबर अवधि वाली विषुवतीय कक्षा"),
      F("Escape velocity", "पलायन वेग", "minimum speed needed to escape a body's gravity without further propulsion", "बिना आगे प्रणोदन के गुरुत्व से निकलने के लिए न्यूनतम वेग"),
      F("Pascal's law", "पास्कल का नियम", "pressure applied to enclosed fluid is transmitted equally", "बंद द्रव पर लगाया दाब समान रूप से संचारित होता है"),
      F("Bernoulli principle", "बर्नूली सिद्धांत", "higher fluid speed is associated with lower pressure", "द्रव की अधिक गति कम दाब से जुड़ी होती है"),
      F("Surface tension", "पृष्ठ तनाव", "tendency of liquid surface to minimize area", "द्रव सतह की क्षेत्रफल कम करने की प्रवृत्ति"),
      F("Specific heat of water", "जल की विशिष्ट ऊष्मा", "high value that moderates temperature changes", "उच्च मान जो ताप परिवर्तन को नियंत्रित करता है"),
      F("Convex mirror", "उत्तल दर्पण", "mirror giving erect diminished images and wide field of view", "सीधा छोटा प्रतिबिंब और विस्तृत दृश्य क्षेत्र देने वाला दर्पण"),
      F("Concave mirror", "अवतल दर्पण", "mirror that can form real inverted images when object is beyond focus", "फोकस से बाहर वस्तु पर वास्तविक उल्टा प्रतिबिंब बनाने वाला दर्पण"),
      F("Doppler effect", "डॉप्लर प्रभाव", "apparent frequency change due to relative motion", "सापेक्ष गति के कारण आवृत्ति में प्रत्यक्ष परिवर्तन"),
      F("Electromagnetic induction", "विद्युत चुंबकीय प्रेरण", "production of emf due to changing magnetic flux", "बदलते चुंबकीय फ्लक्स से विद्युत वाहक बल उत्पन्न होना"),
      F("Ohm's law", "ओम का नियम", "voltage is proportional to current at constant temperature", "स्थिर ताप पर विभवांतर धारा के समानुपाती होता है"),
      F("Greenhouse effect", "ग्रीनहाउस प्रभाव", "warming due to absorption of outgoing infrared radiation", "निकलती अवरक्त विकिरण के अवशोषण से ऊष्मन"),
      F("Ozone layer", "ओजोन परत", "stratospheric shield against harmful ultraviolet radiation", "हानिकारक पराबैंगनी विकिरण से बचाने वाली समतापमंडलीय ढाल")
    ]
  };

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  function stepFor(length, salt) {
    const candidates = [7 + salt, 11 + salt, 13 + salt, 17 + salt, 19 + salt, 23 + salt];
    return candidates.find((candidate) => gcd(candidate, length) === 1) || 1;
  }

  function pickFacts(section, count, testNo) {
    const pool = pools[section];
    const step = stepFor(pool.length, testNo);
    const start = (testNo * 11 + count * 3) % pool.length;
    return Array.from({ length: count }, (_, index) => pool[(start + index * step) % pool.length]);
  }

  function distractors(pool, fact, id, testNo) {
    const list = pool.filter((item) => item.topic.en !== fact.topic.en);
    const step = stepFor(list.length, testNo + id);
    const start = (id * 5 + testNo * 7) % list.length;
    return [0, 1, 2].map((offset) => list[(start + offset * step) % list.length]);
  }

  function rotateOptions(options, answer, seed) {
    const shift = seed % options.length;
    const rotated = options.slice(shift).concat(options.slice(0, shift));
    const correct = options[answer];
    return {
      options: rotated,
      answer: rotated.findIndex((option) => option.en === correct.en && option.hi === correct.hi)
    };
  }

  function pair(topicFact, statementFact) {
    return E(
      `${topicFact.topic.en} - ${statementFact.statement.en}`,
      `${topicFact.topic.hi} - ${statementFact.statement.hi}`
    );
  }

  function buildConceptQuestion(section, fact, id, testNo) {
    const pool = pools[section];
    const [d1, d2, d3] = distractors(pool, fact, id, testNo);
    const mode = (id + testNo) % 3;
    let question;
    let options;
    let answer;

    if (mode === 0) {
      question = E("Which of the following pairs is correctly matched?", "निम्नलिखित में से कौन सा युग्म सही सुमेलित है?");
      ({ options, answer } = rotateOptions([pair(fact, fact), pair(d1, d2), pair(d2, d3), pair(d3, d1)], 0, id + testNo));
    } else if (mode === 1) {
      question = E(`Which statement correctly explains ${fact.topic.en}?`, `${fact.topic.hi} के बारे में कौन सा कथन सही है?`);
      ({ options, answer } = rotateOptions([fact.statement, d1.statement, d2.statement, d3.statement], 0, id + testNo));
    } else {
      question = E(`The statement "${fact.statement.en}" refers to which of the following?`, `"${fact.statement.hi}" कथन निम्न में से किससे संबंधित है?`);
      ({ options, answer } = rotateOptions([fact.topic, d1.topic, d2.topic, d3.topic], 0, id + testNo));
    }

    return {
      id,
      section,
      difficulty: "H",
      question,
      options,
      answer,
      explanation: E(
        `The accurate association is ${fact.topic.en}: ${fact.statement.en}.`,
        `सही संबंध है: ${fact.topic.hi} - ${fact.statement.hi}।`
      )
    };
  }

  function makeOptions(values, answerIndex, seed) {
    return rotateOptions(values.map((value) => E(value.en, value.hi)), answerIndex, seed);
  }

  function aptitudeSet(testNo, startId) {
    const t = testNo - 1;
    const questions = [];
    const add = (qEn, qHi, opts, answer, expEn, expHi) => {
      const rotated = makeOptions(opts, answer, startId + questions.length + testNo);
      questions.push({
        id: startId + questions.length,
        section: "aptitude",
        difficulty: "H",
        question: E(qEn, qHi),
        options: rotated.options,
        answer: rotated.answer,
        explanation: E(expEn, expHi)
      });
    };

    const r1 = 3 + t;
    const r2 = 5 + t;
    const unit = 8 + t;
    const n1 = r1 * unit;
    const n2 = r2 * unit;
    add(
      `Two numbers are in the ratio ${r1}:${r2} and their sum is ${n1 + n2}. What is their difference?`,
      `दो संख्याएं ${r1}:${r2} के अनुपात में हैं और उनका योग ${n1 + n2} है। उनका अंतर कितना है?`,
      [n2 - n1, n2 - n1 + 4, n2 - n1 - 2, n2 - n1 + 8].map((v) => E(String(v), String(v))),
      0,
      `The numbers are ${n1} and ${n2}; their difference is ${n2 - n1}.`,
      `संख्याएं ${n1} और ${n2} हैं; उनका अंतर ${n2 - n1} है।`
    );

    const avg = 32 + t;
    const oldVal = 18 + t * 2;
    const newVal = oldVal + 24;
    add(
      `The average of 6 observations is ${avg}. If ${oldVal} is replaced by ${newVal}, what is the new average?`,
      `6 प्रेक्षणों का औसत ${avg} है। यदि ${oldVal} की जगह ${newVal} रखा जाए, नया औसत क्या होगा?`,
      [avg + 4, avg + 3, avg + 5, avg + 6].map((v) => E(String(v), String(v))),
      0,
      `The total increases by ${newVal - oldVal}; average increases by ${(newVal - oldVal) / 6}.`,
      `कुल ${newVal - oldVal} बढ़ता है; औसत ${(newVal - oldVal) / 6} बढ़ेगा।`
    );

    const principal = 12000 + t * 2000;
    const rate = 6 + t;
    const years = 3;
    const si = (principal * rate * years) / 100;
    add(
      `Simple interest on Rs. ${principal} at ${rate}% per annum for ${years} years is:`,
      `${principal} रुपये पर ${rate}% वार्षिक दर से ${years} वर्ष का साधारण ब्याज कितना होगा?`,
      [si, si + 300, si - 300, si + 600].map((v) => E(`Rs. ${v}`, `${v} रुपये`)),
      0,
      `SI = PRT/100 = ${principal} x ${rate} x ${years} / 100 = ${si}.`,
      `साधारण ब्याज = PRT/100 = ${principal} x ${rate} x ${years} / 100 = ${si}।`
    );

    const aDays = 12 + t * 2;
    const bDays = 18 + t * 3;
    const combinedNum = aDays * bDays;
    const combinedDen = aDays + bDays;
    add(
      `A completes a work in ${aDays} days and B in ${bDays} days. Together they complete it in:`,
      `A कोई काम ${aDays} दिन में और B ${bDays} दिन में करता है। दोनों मिलकर कितने दिन में करेंगे?`,
      [
        E(`${combinedNum}/${combinedDen} days`, `${combinedNum}/${combinedDen} दिन`),
        E(`${combinedDen}/${combinedNum} days`, `${combinedDen}/${combinedNum} दिन`),
        E(`${aDays + bDays} days`, `${aDays + bDays} दिन`),
        E(`${Math.abs(bDays - aDays)} days`, `${Math.abs(bDays - aDays)} दिन`)
      ],
      0,
      `Combined rate is 1/${aDays} + 1/${bDays}; time = ${combinedNum}/${combinedDen} days.`,
      `संयुक्त दर 1/${aDays} + 1/${bDays} है; समय = ${combinedNum}/${combinedDen} दिन।`
    );

    const train = 180 + t * 20;
    const platform = 120 + t * 10;
    const speed = 54 + t * 18;
    const mps = speed * 5 / 18;
    const time = (train + platform) / mps;
    add(
      `A ${train} m train crosses a ${platform} m platform at ${speed} km/h. The time taken is:`,
      `${train} मीटर लंबी ट्रेन ${platform} मीटर लंबे प्लेटफॉर्म को ${speed} किमी/घंटा से पार करती है। समय कितना होगा?`,
      [time, time + 4, time - 2, time + 8].map((v) => E(`${v} seconds`, `${v} सेकंड`)),
      0,
      `Speed = ${mps} m/s and distance = ${train + platform} m; time = ${time} seconds.`,
      `गति = ${mps} मी/से और दूरी = ${train + platform} मी; समय = ${time} सेकंड।`
    );

    const cp = 800 + t * 100;
    const sp = cp + 160 + t * 40;
    const profitPct = ((sp - cp) * 100) / cp;
    add(
      `An article is bought for Rs. ${cp} and sold for Rs. ${sp}. Profit percentage is:`,
      `एक वस्तु ${cp} रुपये में खरीदी और ${sp} रुपये में बेची गई। लाभ प्रतिशत क्या है?`,
      [profitPct, profitPct + 5, profitPct - 5, profitPct + 10].map((v) => E(`${v}%`, `${v}%`)),
      0,
      `Profit = ${sp - cp}; profit percentage = ${(sp - cp)} x 100 / ${cp} = ${profitPct}%.`,
      `लाभ = ${sp - cp}; लाभ प्रतिशत = ${(sp - cp)} x 100 / ${cp} = ${profitPct}%।`
    );

    const ciP = 10000 + t * 5000;
    const ciR = 10;
    const ci = ciP * ((1 + ciR / 100) ** 2 - 1);
    add(
      `Compound interest on Rs. ${ciP} at ${ciR}% per annum for 2 years is:`,
      `${ciP} रुपये पर ${ciR}% वार्षिक दर से 2 वर्ष का चक्रवृद्धि ब्याज कितना होगा?`,
      [ci, ci - 100, ci + 200, ci + 500].map((v) => E(`Rs. ${v}`, `${v} रुपये`)),
      0,
      `Amount = P(1.1)^2, so CI = ${ci}.`,
      `राशि = P(1.1)^2, अतः चक्रवृद्धि ब्याज = ${ci}।`
    );

    const red = 5 + t;
    const blue = 7 + t;
    const total = red + blue;
    add(
      `A bag has ${red} red and ${blue} blue balls. Probability of drawing a red ball is:`,
      `एक थैले में ${red} लाल और ${blue} नीली गेंदें हैं। लाल गेंद निकलने की प्रायिकता क्या है?`,
      [E(`${red}/${total}`, `${red}/${total}`), E(`${blue}/${total}`, `${blue}/${total}`), E(`${red}/${blue}`, `${red}/${blue}`), E(`1/${total}`, `1/${total}`)],
      0,
      `Favourable outcomes are ${red} out of total ${total}.`,
      `अनुकूल परिणाम ${total} में से ${red} हैं।`
    );

    const x = 12 + t;
    const y = 18 + t * 2;
    const z = 30 + t * 3;
    const lcm = lcm3(x, y, z);
    add(
      `The LCM of ${x}, ${y} and ${z} is:`,
      `${x}, ${y} और ${z} का लघुत्तम समापवर्त्य क्या है?`,
      [lcm, lcm / 2, lcm * 2, lcm + x].map((v) => E(String(v), String(v))),
      0,
      `Prime factorization gives LCM = ${lcm}.`,
      `अभाज्य गुणनखंड विधि से LCM = ${lcm}।`
    );

    const ageNow = 24 + t * 3;
    const child = 8 + t;
    add(
      `A father's age is ${ageNow} and son's age is ${child}. After how many years will the father's age be twice the son's age?`,
      `पिता की आयु ${ageNow} वर्ष और पुत्र की आयु ${child} वर्ष है। कितने वर्ष बाद पिता की आयु पुत्र की दोगुनी होगी?`,
      [ageNow - 2 * child, ageNow - child, 2 * child, child].map((v) => E(`${v} years`, `${v} वर्ष`)),
      0,
      `Let x years later: ${ageNow}+x = 2(${child}+x), so x = ${ageNow - 2 * child}.`,
      `मानें x वर्ष बाद: ${ageNow}+x = 2(${child}+x), अतः x = ${ageNow - 2 * child}।`
    );

    const fill = 10 + t * 2;
    const empty = 15 + t * 3;
    const pipeTimeNum = fill * empty;
    const pipeTimeDen = empty - fill;
    add(
      `A pipe fills a tank in ${fill} hours and a leak empties it in ${empty} hours. Together, the tank fills in:`,
      `एक पाइप टंकी को ${fill} घंटे में भरता है और रिसाव ${empty} घंटे में खाली करता है। दोनों साथ हों तो टंकी कितने घंटे में भरेगी?`,
      [E(`${pipeTimeNum}/${pipeTimeDen} hours`, `${pipeTimeNum}/${pipeTimeDen} घंटे`), E(`${pipeTimeDen}/${pipeTimeNum} hours`, `${pipeTimeDen}/${pipeTimeNum} घंटे`), E(`${fill + empty} hours`, `${fill + empty} घंटे`), E(`${empty - fill} hours`, `${empty - fill} घंटे`)],
      0,
      `Net rate = 1/${fill} - 1/${empty}; time = ${pipeTimeNum}/${pipeTimeDen} hours.`,
      `शुद्ध दर = 1/${fill} - 1/${empty}; समय = ${pipeTimeNum}/${pipeTimeDen} घंटे।`
    );

    const first = 4 + t;
    const diff = 6 + t;
    const fifth = first + 4 * diff;
    add(
      `Find the next term: ${first}, ${first + diff}, ${first + 2 * diff}, ${first + 3 * diff}, ?`,
      `अगला पद ज्ञात करें: ${first}, ${first + diff}, ${first + 2 * diff}, ${first + 3 * diff}, ?`,
      [fifth, fifth + diff, fifth - diff, fifth + 2].map((v) => E(String(v), String(v))),
      0,
      `It is an arithmetic progression with common difference ${diff}; next term is ${fifth}.`,
      `यह ${diff} के सार्व अंतर वाली समांतर श्रेणी है; अगला पद ${fifth} है।`
    );

    add(
      "Statements: All rivers are water bodies. Some water bodies are wetlands. Conclusions: I. Some rivers are wetlands. II. Some wetlands are water bodies. Which follows?",
      "कथन: सभी नदियां जल निकाय हैं। कुछ जल निकाय आर्द्रभूमि हैं। निष्कर्ष: I. कुछ नदियां आर्द्रभूमि हैं। II. कुछ आर्द्रभूमि जल निकाय हैं। कौन सा अनुसरण करता है?",
      [E("Only II follows", "केवल II अनुसरण करता है"), E("Only I follows", "केवल I अनुसरण करता है"), E("Both I and II follow", "I और II दोनों अनुसरण करते हैं"), E("Neither follows", "कोई भी नहीं")],
      0,
      "The second conclusion is the valid conversion of 'some water bodies are wetlands'; the first is not definite.",
      "दूसरा निष्कर्ष 'कुछ जल निकाय आर्द्रभूमि हैं' का वैध रूपांतरण है; पहला निश्चित नहीं है।"
    );

    const hour = 4 + t;
    const minute = 30;
    const angle = Math.abs((hour * 30 + minute * 0.5) - minute * 6);
    const smaller = Math.min(angle, 360 - angle);
    add(
      `The smaller angle between the hands of a clock at ${hour}:30 is:`,
      `${hour}:30 पर घड़ी की सुइयों के बीच छोटा कोण कितना होगा?`,
      [smaller, smaller + 15, Math.abs(smaller - 15), 180 - smaller].map((v) => E(`${v} degrees`, `${v} डिग्री`)),
      0,
      `Hour hand angle = ${hour * 30 + minute * 0.5}; minute hand angle = ${minute * 6}; smaller angle = ${smaller}.`,
      `घंटे की सुई का कोण = ${hour * 30 + minute * 0.5}; मिनट की सुई का कोण = ${minute * 6}; छोटा कोण = ${smaller}।`
    );

    const aQty = 20 + t * 5;
    const bQty = 30 + t * 5;
    const aPrice = 40 + t * 4;
    const bPrice = 60 + t * 3;
    const avgPrice = (aQty * aPrice + bQty * bPrice) / (aQty + bQty);
    add(
      `${aQty} kg rice at Rs. ${aPrice}/kg is mixed with ${bQty} kg rice at Rs. ${bPrice}/kg. Average price is:`,
      `${aPrice} रुपये/किग्रा वाले ${aQty} किग्रा चावल को ${bPrice} रुपये/किग्रा वाले ${bQty} किग्रा चावल से मिलाया गया। औसत मूल्य क्या होगा?`,
      [avgPrice, avgPrice + 2, avgPrice - 2, (aPrice + bPrice) / 2].map((v) => E(`Rs. ${v}/kg`, `${v} रुपये/किग्रा`)),
      0,
      `Weighted average = (${aQty}x${aPrice} + ${bQty}x${bPrice}) / ${aQty + bQty} = ${avgPrice}.`,
      `भारित औसत = (${aQty}x${aPrice} + ${bQty}x${bPrice}) / ${aQty + bQty} = ${avgPrice}।`
    );

    return questions;
  }

  function gcdNum(a, b) {
    return b === 0 ? a : gcdNum(b, a % b);
  }

  function lcm2(a, b) {
    return (a * b) / gcdNum(a, b);
  }

  function lcm3(a, b, c) {
    return lcm2(lcm2(a, b), c);
  }

  function makeGeneratedTest(testNo) {
    let id = 1;
    const questions = [];
    Object.entries(counts).forEach(([section, count]) => {
      pickFacts(section, count, testNo).forEach((fact) => {
        questions.push(buildConceptQuestion(section, fact, id, testNo));
        id += 1;
      });
    });
    aptitudeSet(testNo, id).forEach((question) => questions.push(question));

    return {
      id: `bpsc-prelims-mock-test-${testNo}`,
      title: `Mock Test ${testNo}`,
      level: "Slightly Hard",
      durationSeconds: 7200,
      totalQuestions: questions.length,
      sections,
      questions
    };
  }

  for (let testNo = 2; testNo <= 5; testNo += 1) {
    window.BPSC_TESTS[testNo - 1] = makeGeneratedTest(testNo);
  }
})();
