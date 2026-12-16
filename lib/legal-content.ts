// Privacy & Cookie policy content, transcribed from the client's official
// "Contents For New Website" brief (Dante Alighieri Society Limited, PDPO).
// Kept as structured data so the pages render it consistently and it's easy to
// amend without touching layout. Editorial notes in the source doc (e.g. "please
// hyperlink to the Cookie Policy") have been resolved into real links/text.

export type LegalBlock =
  | { p: string }
  | { list: string[] };

export type LegalSection = { heading?: string; blocks: LegalBlock[] };

export const PRIVACY_UPDATED = "This policy applies to the Dante Alighieri Society of Hong Kong.";

export const privacySections: LegalSection[] = [
  {
    blocks: [
      { p: "Dante Alighieri Society Limited’s (“Dante”, “we” and “us” as the case may be) is committed to protecting and respecting your privacy. This privacy policy (“Privacy Policy”) describes what personal data we collect, how we will use that data and how we keep your data safe. For additional information on how we use cookies please refer to our Cookie Policy." },
      { p: "If you have a question that is not answered here, or if you would like more information about how we collect, use and store your personal data, you can contact us at any time by emailing at dantealighieri@ladante.cc." },
      { p: "Terms used in this Privacy Policy if defined under the Personal Data (Privacy) Ordinance, Cap 486 (“PDPO”) shall have the meanings attributed to them in the PDPO." },
    ],
  },
  {
    heading: "Purpose of the Privacy Policy",
    blocks: [
      { p: "This Privacy Policy applies to the processing of personal data and sets out the purposes for which your personal data collected in our premise(s), event(s), website(s) and/or online app(s) (all collectively the “Channels”) may be used following collection, including but not limited to all of the services that we offer (“Services”), what you are agreeing to with respect to Dante’s use of your personal data, to whom your personal data will be transferred, and your rights under the PDPO." },
    ],
  },
  {
    heading: "Personal Data We Hold",
    blocks: [
      { p: "Personal data held by Dante includes, but is not limited to, information such as common personal data (e.g. identifying data: name, surname, date of birth, place of birth, gender, nationality; contact data: e-mail address, telephone number, password, WeChat/WhatsApp/social media account(s), residence/domicile, delivery and/or billing address, age group, occupation, education and profession, personal interests etc.) which were collected from you directly, and also information such as payment details, purchase and payment records, marketing preferences, lifestyle data, and your use of our Channels (including web browsing data, IP address) that were gathered during the course of your dealings with Dante." },
    ],
  },
  {
    heading: "Collection of Personal Data",
    blocks: [
      { p: "For the purpose of carrying on our business, you may be requested to provide your personal data when you use our Channels, enrol for our products and/or Services, conduct gift redemption/cash or discount requests (if applicable), submit any comments or feedback to us, or when you are required to verify your identity with us." },
      { p: "Once you provide us with your personal data you are not anonymous to us." },
      { p: "When you use our online Channels we may use cookies and will record your visit only as a “hit”. The webserver makes a record of your visit that includes, inter alia, your IP addresses (and domain names), the types and configurations of browsers, language settings, geo-locations, operating systems, previous sites visited, and time/durations and the pages visited (visitor data). We use your personal data for the purpose of maintaining and improving our Channels." },
    ],
  },
  {
    heading: "Purpose for Collection of Personal Data",
    blocks: [
      { p: "Dante will collect and hold your personal data for, inter alia, the following main purposes:" },
      { list: [
        "for the provision of products and/or the Services and facilities by Dante/its service providers, who are engaged by us to assist in providing you with our products and/or Services and related activities (e.g. administrative and accounting activities, organisation and management of events, tailored services, customer and training services, logistic services, return services, anti-fraud checks etc.);",
        "for use of our Channels such as placing and holding your orders, registration offers, creating wish lists, email and push notifications; to improve our Channels and our promotions; to send you service messages such as any change to our terms and conditions or privacy policy, delivery updates or other non-marketing communications such as fraud prevention checks; and for carrying out your instructions or responding to your enquiry;",
        "hosting and managing events;",
        "customer service, general enquiries, research, market and statistical analysis/surveys for a better understanding of your needs, as well as designing or improving our products and/or Services;",
        "to maintain, update and/or process records of activities you have entered;",
        "to communicate with you;",
        "if you are a client of Dante or you gave us your consent, for direct marketing activities, including but not limited to postal marketing, email and SMS/MMS marketing, online personalised advertising, social media remarketing, social media insight, designing products and services for you, and marketing products or services in which Dante shall be involved;",
        "for profiling purposes, i.e. to analyse your personal data (e.g. geographical origin, gender, etc.), purchasing habits, preferences and interests and creating your profile;",
        "business administration and legal compliance in Hong Kong and/or other relevant jurisdictions, including any disclosure or notification requirements to which Dante or other classes of data recipients are subject;",
        "for forming part of our customer database necessary for the operation of the Services and/or products; and/or",
        "for observing any legal, governmental or regulatory requirements of Hong Kong or other relevant jurisdictions, including any disclosure.",
      ] },
      { p: "You are not required to provide the personal data requested. However, if you choose not to provide such data, Dante may not be able to provide certain products and/or services to you." },
    ],
  },
  {
    heading: "Change of Purpose",
    blocks: [
      { p: "We will only use your personal data for the purposes for which we collected it, or for a directly related purpose. If we need to use your personal data for an unrelated purpose, we will notify you and we will use it for such purpose subject to your prior voluntary and explicit consent." },
    ],
  },
  {
    heading: "Methods of Processing Personal Data",
    blocks: [
      { p: "The processing of personal data will take place with the use of paper-based and digital methods. For marketing and profiling purposes, the processing will take place in automated and telematic form (e-mail, WhatsApp, WeChat, text messages, automated call systems without operator) and/or traditional form (paper media, ordinary mail or non-automated telephone communication)." },
    ],
  },
  {
    heading: "Accuracy",
    blocks: [
      { p: "Dante will take all reasonable steps to ensure that the personal data collected are accurate. However, we expect you to use your best efforts to provide us with accurate personal data and/or to update any change in your personal data." },
    ],
  },
  {
    heading: "Cookies and Similar Technologies",
    blocks: [
      { p: "Our online Channels use certain cookies, web beacons, pixel tags, log files and other technologies. Please see our Cookie Policy to find out more about the cookies and other similar technologies we use." },
    ],
  },
  {
    heading: "Personal Data Transfer and Disclosure",
    blocks: [
      { p: "Unless instructed to the contrary upon collection of your personal data and/or upon receiving subsequent notice from you, we shall share your personal data for the purposes set out in this Privacy Policy, with our service providers and/or third parties, including but not limited to:" },
      { list: [
        "banks, credit card companies, and payment platforms which are offering payment services to us for facilitating Dante’s services that you have received and/or other payment providers;",
        "agents, service providers (including but not limited to IT services providers, delivery and courier companies etc.), and merchants (including but not limited to service providers, mailing houses, telecommunication companies, call centres and data processing companies);",
        "third party, organisation and/or partnership who assist us in the operation, organisation, administration and/or promotion of events, products and/or Services, including but not limited to Società Dante Alighieri;",
        "professional services firms, such as auditors, insurers, lawyers and accountants;",
        "law enforcement and/or other government and regulatory agencies or third parties as may be required; and/or",
        "social media and other online platforms including but not limited to WeChat, WhatsApp, Google, Facebook, LinkedIn, Instagram and YouTube.",
      ] },
      { p: "Please note that the foregoing is by way of example only and is not, nor should be intended to be, an exhaustive list, and there may be circumstances where we need to share personal data with other third parties to operate our Channels and/or to provide our products and/or Services." },
    ],
  },
  {
    heading: "Transfer of Personal Data outside of Hong Kong",
    blocks: [
      { p: "Where necessary, to operate our online Channels and to otherwise deliver our products and/or Services, we may transfer personal data to countries outside Hong Kong." },
      { p: "When transferring your personal data outside Hong Kong, we will comply with our legal and regulatory obligations about your personal data, including having a lawful basis for transferring personal data and putting appropriate safeguards in place to ensure an adequate level of protection for your personal data. We will take reasonable steps to ensure the security of your personal data in accordance with applicable data protection laws." },
      { p: "Although we are in Hong Kong and we do not have an establishment in the European Union (“EU”), if you are located in the EU and the General Data Protection Regulation (the “GDPR”) is deemed by relevant authorities to apply to your personal data which you have provided to us, you also, in addition to the rights set out in this Privacy Policy, have the following rights:" },
      { list: [
        "to lodge a complaint about our processing of your personal data with your local data protection authority;",
        "to request erasure of your personal data, provided it is no longer required for the purpose for which we collected it;",
        "to restrict the processing of your personal data in those circumstances specified within the GDPR; and",
        "to be provided with a copy of your personal data held by us.",
      ] },
    ],
  },
  {
    heading: "Retention of Personal Data",
    blocks: [
      { p: "Your personal data will only be retained for as long as is necessary to fulfil the purpose for which it was collected, unless contrary to any applicable statutory requirement or unless the retention is otherwise permitted or required by laws, rules and/or regulations." },
    ],
  },
  {
    heading: "Direct Marketing",
    blocks: [
      { p: "If you are a customer of Dante or if you have given us your consent, we collect and process your personal data for direct marketing activities." },
      { p: "We will use your name and contact details (such as telephone number, email address, WeChat/WhatsApp number, social media account(s), and/or correspondence address) and the other personal data mentioned above for marketing purposes — i.e. to send newsletters and commercial communications relating to Dante’s products and/or Services through various communication means such as direct mail, email, telephone, SMS, WeChat/WhatsApp messages, newsletters, brochures and leaflets; and/or to invite you to exclusive events; and/or to carry out surveys." },
    ],
  },
  {
    heading: "Confidentiality and Security of your Personal Data",
    blocks: [
      { p: "We are committed to keeping your personal data secure and we will take reasonable precautions to protect your personal data from loss, misuse, unauthorised access and/or alteration." },
    ],
  },
  {
    heading: "Right to Access and Correct your Information",
    blocks: [
      { p: "You have the right to:" },
      { list: [
        "know whether we hold any of your personal data and, if so, access and check the same;",
        "full control and ability to correct or edit your personal data at any time;",
        "request us to delete or remove your personal data in some circumstances; and",
        "request us to block or suppress the processing of your personal data in certain circumstances.",
      ] },
      { p: "You may wish to contact us via e-mail to dantealighieri@ladante.cc or via post to Room 702, 7/F, Hong Kong Arts Centre, 2 Harbour Road, Wanchai, Hong Kong. We will, upon being satisfied of the authenticity and validity of your request, make every endeavour to comply with and respond to your request." },
    ],
  },
  {
    heading: "Amendments to this Privacy Policy",
    blocks: [
      { p: "We may amend this Privacy Policy, at our sole and absolute discretion, from time to time. If we make any substantial amendments to this Privacy Policy, we will notify you by posting an appropriate announcement on our Channels. Such posting shall constitute sufficient and adequate notice to you of the amendments. By continuing to use our Channels, products and/or Services after such amendment, you unconditionally accept and agree to be bound by the amended Privacy Policy." },
    ],
  },
];

export const cookieSections: LegalSection[] = [
  {
    blocks: [
      { p: "The terms and conditions of this Cookie Policy have to be carefully reviewed in conjunction with our Terms and Conditions and Privacy Policy." },
      { p: "Capitalised terms used herein shall have the same meaning as those set out in the Terms and Conditions unless otherwise defined." },
    ],
  },
  {
    heading: "Use of Cookies",
    blocks: [
      { p: "Dante Alighieri Society Limited uses automatic systems of data collection, such as cookies. Cookies are small text files/devices that are stored on / transmitted to your device when you visit certain websites, for record-keeping or other administrative purposes, including the Site. Any information in the Cookie that is classed as Personal Data is managed according to our Privacy Policy." },
    ],
  },
  {
    heading: "Types of Cookies",
    blocks: [
      { p: "These are the types of Cookies which we may use on our Site:" },
      { list: [
        "Essential: the cookies used, inter alia, in relation to the Services or to keep the Site secure. If you choose to disable all cookies in your browser the Site may no longer be accessible on that browser. As these cookies are strictly necessary to provide the Services, and to keep your online data secure, these types of cookies are automatically enabled.",
        "Performance: the cookies used to report on the usage of the Site and any problems that occur when using it.",
        "Enhanced: the cookies used to reflect your preferences as well as improve your browsing experience.",
        "Social Media and Advertising: the cookies used to tailor adverts on other websites and to measure how well our adverts are performing.",
      ] },
    ],
  },
  {
    heading: "How to Manage Cookies",
    blocks: [
      { p: "You can manage your cookies in your browser settings. Most browsers are automatically set to accept cookies, however you can alter the settings of your browser to prevent automatic acceptance. Please be aware that completely disabling cookies may restrict your access to the Site." },
    ],
  },
];

// ---------------------------------------------------------------------------
// Traditional Chinese (Hong Kong) versions — rendered on /zh/privacy and
// /zh/cookie-policy.
//
// TODO(before Chinese launch): these are working translations of the English
// text above and have NOT yet been reviewed by the school or its legal adviser.
// They must be checked by the school before the Chinese site is switched on.
// The English version prevails in case of any discrepancy; the zh pages show
// LEGAL_ZH_NOTICE at the top to say so. Keep these in step with any amendment
// to the English sections (same order, same headings, same lists).
// ---------------------------------------------------------------------------

export const LEGAL_ZH_NOTICE = "本中文譯本僅供參考，如與英文版本有任何歧異，概以英文版本為準。";

export const privacySectionsZh: LegalSection[] = [
  {
    blocks: [
      { p: "但丁協會有限公司（Dante Alighieri Society Limited）（視乎情況而定，下稱「但丁協會」或「我們」）致力保障及尊重你的私隱。本私隱政策（「私隱政策」）說明我們收集哪些個人資料、我們將如何使用該等資料，以及我們如何確保你的資料安全。有關我們如何使用 Cookie 的進一步資料，請參閱我們的《Cookie 政策》。" },
      { p: "如你的疑問未能在此獲得解答，或你希望進一步了解我們如何收集、使用及儲存你的個人資料，歡迎隨時電郵至 dantealighieri@ladante.cc 與我們聯絡。" },
      { p: "本私隱政策所用的詞彙，如已在香港法例第 486 章《個人資料（私隱）條例》（「《私隱條例》」）中界定，則具有《私隱條例》所賦予的涵義。" },
    ],
  },
  {
    heading: "私隱政策的目的",
    blocks: [
      { p: "本私隱政策適用於個人資料的處理，並列明於我們的場所、活動、網站及／或網上應用程式（統稱「渠道」）所收集的個人資料在收集後可作的用途，包括但不限於我們提供的所有服務（「服務」）、你就但丁協會使用你的個人資料所同意的事項、你的個人資料將轉移予何人，以及你在《私隱條例》下的權利。" },
    ],
  },
  {
    heading: "我們持有的個人資料",
    blocks: [
      { p: "但丁協會持有的個人資料包括但不限於：直接向你收集的一般個人資料（例如身份資料：名字、姓氏、出生日期、出生地點、性別、國籍；聯絡資料：電郵地址、電話號碼、密碼、微信／WhatsApp／社交媒體帳戶、居住地／住所、送貨及／或帳單地址、年齡組別、職業、教育程度及專業、個人興趣等），以及在你與但丁協會往來的過程中所收集的資料，例如付款資料、購買及付款紀錄、市場推廣偏好、生活方式資料，以及你使用我們渠道的情況（包括網頁瀏覽資料、IP 地址）。" },
    ],
  },
  {
    heading: "收集個人資料",
    blocks: [
      { p: "為經營我們的業務，當你使用我們的渠道、報讀或登記我們的產品及／或服務、進行禮品兌換／現金或折扣申請（如適用）、向我們提交任何意見或回饋，或需要向我們核實身份時，我們可能會要求你提供個人資料。" },
      { p: "你一旦向我們提供個人資料，對我們而言你便不再是匿名人士。" },
      { p: "當你使用我們的網上渠道時，我們可能會使用 Cookie，並僅會將你的瀏覽記錄為一次「點擊」。網絡伺服器會記錄你的瀏覽，當中包括（但不限於）你的 IP 地址（及域名）、瀏覽器的類型及設定、語言設定、地理位置、作業系統、先前瀏覽過的網站，以及瀏覽時間／時長及所瀏覽的網頁（訪客資料）。我們使用你的個人資料以維持及改善我們的渠道。" },
    ],
  },
  {
    heading: "收集個人資料的目的",
    blocks: [
      { p: "但丁協會將會為（其中包括）以下主要目的收集及持有你的個人資料：" },
      { list: [
        "由但丁協會／其服務供應商（即我們委聘以協助向你提供產品及／或服務及相關活動的服務供應商）提供產品及／或服務及設施（例如行政及會計工作、活動籌辦及管理、度身訂造的服務、客戶及培訓服務、物流服務、退貨服務、防欺詐核查等）；",
        "用於使用我們的渠道，例如落單及保留你的訂單、登記優惠、建立願望清單、電郵及推送通知；改善我們的渠道及推廣活動；向你發送服務訊息，例如我們的條款及細則或私隱政策的任何更改、送遞最新情況，或其他非市場推廣通訊（例如防欺詐核查）；以及執行你的指示或回應你的查詢；",
        "舉辦及管理活動；",
        "客戶服務、一般查詢、研究、市場及統計分析／調查，以便更了解你的需要，以及設計或改善我們的產品及／或服務；",
        "保存、更新及／或處理你曾參與的活動紀錄；",
        "與你通訊；",
        "如你是但丁協會的客戶或你已給予同意，用於直接促銷活動，包括但不限於郵寄推廣、電郵及短訊／多媒體短訊推廣、網上個人化廣告、社交媒體再營銷、社交媒體洞察分析、為你設計產品及服務，以及推廣但丁協會參與其中的產品或服務；",
        "作建立個人檔案用途，即分析你的個人資料（例如地域來源、性別等）、購買習慣、偏好及興趣，並建立你的個人檔案；",
        "在香港及／或其他相關司法管轄區的業務行政及法律合規，包括但丁協會或其他類別的資料承轉人須遵守的任何披露或通知規定；",
        "作為我們客戶資料庫的一部分，而該資料庫為營運服務及／或產品所必需；及／或",
        "遵守香港或其他相關司法管轄區的任何法律、政府或監管規定，包括任何披露規定。",
      ] },
      { p: "你並非必須提供我們所要求的個人資料。然而，如你選擇不提供該等資料，但丁協會可能無法向你提供若干產品及／或服務。" },
    ],
  },
  {
    heading: "用途的變更",
    blocks: [
      { p: "我們只會將你的個人資料用於收集該資料時的目的，或與其直接有關的目的。如我們需要將你的個人資料用於無關的目的，我們會通知你，並只會在事先取得你自願及明示的同意後，方將其用於該目的。" },
    ],
  },
  {
    heading: "處理個人資料的方式",
    blocks: [
      { p: "個人資料將以紙本及數碼方式處理。就市場推廣及建立個人檔案的目的而言，處理將以自動化及電子通訊形式（電郵、WhatsApp、微信、短訊、無人操作的自動電話系統）及／或傳統形式（紙本媒體、普通郵遞或非自動化的電話通訊）進行。" },
    ],
  },
  {
    heading: "準確性",
    blocks: [
      { p: "但丁協會將採取一切合理步驟，確保所收集的個人資料準確無誤。然而，我們亦期望你盡力向我們提供準確的個人資料，及／或在你的個人資料有任何變更時作出更新。" },
    ],
  },
  {
    heading: "Cookie 及類似技術",
    blocks: [
      { p: "我們的網上渠道使用若干 Cookie、網絡信標、像素標籤、日誌檔案及其他技術。如欲進一步了解我們所使用的 Cookie 及其他類似技術，請參閱我們的《Cookie 政策》。" },
    ],
  },
  {
    heading: "個人資料的轉移及披露",
    blocks: [
      { p: "除非你在我們收集你的個人資料時及／或其後通知我們另有指示，否則我們會為本私隱政策所列的目的，與我們的服務供應商及／或第三方分享你的個人資料，包括但不限於：" },
      { list: [
        "為我們提供付款服務以便利你所獲得的但丁協會服務的銀行、信用卡公司及支付平台，及／或其他付款服務供應商；",
        "代理人、服務供應商（包括但不限於資訊科技服務供應商、送遞及速遞公司等）及商戶（包括但不限於服務供應商、郵件處理公司、電訊公司、客戶服務中心及資料處理公司）；",
        "協助我們營運、籌辦、管理及／或推廣活動、產品及／或服務的第三方、機構及／或合作夥伴，包括但不限於 Società Dante Alighieri；",
        "專業服務機構，例如核數師、保險公司、律師及會計師；",
        "執法機關及／或其他政府及監管機構，或按規定所需的第三方；及／或",
        "社交媒體及其他網上平台，包括但不限於微信、WhatsApp、Google、Facebook、LinkedIn、Instagram 及 YouTube。",
      ] },
      { p: "請注意，上述僅為例子，並非（亦不應被理解為）詳盡無遺的清單；在某些情況下，我們或需與其他第三方分享個人資料，以營運我們的渠道及／或提供我們的產品及／或服務。" },
    ],
  },
  {
    heading: "將個人資料轉移至香港以外地方",
    blocks: [
      { p: "在有需要時，為營運我們的網上渠道及以其他方式提供我們的產品及／或服務，我們可能會將個人資料轉移至香港以外的國家或地區。" },
      { p: "在將你的個人資料轉移至香港以外地方時，我們會遵守與你的個人資料有關的法律及監管責任，包括具備轉移個人資料的合法依據，並設立適當的保障措施，確保你的個人資料獲得足夠程度的保護。我們會按照適用的資料保障法律，採取合理步驟確保你的個人資料安全。" },
      { p: "雖然我們位於香港，並無在歐洲聯盟（「歐盟」）設立營業機構，但如你身處歐盟，而相關當局認為《通用數據保障條例》（「GDPR」）適用於你向我們提供的個人資料，則除本私隱政策所列的權利外，你亦享有以下權利：" },
      { list: [
        "就我們處理你的個人資料一事，向你當地的資料保障機構作出投訴；",
        "在你的個人資料不再為我們收集該資料的目的所需的情況下，要求刪除你的個人資料；",
        "在 GDPR 指明的情況下，限制對你的個人資料的處理；及",
        "獲提供我們所持有的你的個人資料的副本。",
      ] },
    ],
  },
  {
    heading: "個人資料的保留",
    blocks: [
      { p: "你的個人資料只會在達致收集該資料的目的所需的期間內保留，除非此舉違反任何適用的法定要求，或法律、規則及／或規例另行准許或要求保留該資料。" },
    ],
  },
  {
    heading: "直接促銷",
    blocks: [
      { p: "如你是但丁協會的客戶，或你已給予我們同意，我們會為直接促銷活動收集及處理你的個人資料。" },
      { p: "我們會將你的姓名及聯絡資料（例如電話號碼、電郵地址、微信／WhatsApp 號碼、社交媒體帳戶及／或通訊地址）以及上文提及的其他個人資料用於市場推廣目的，即透過直接郵件、電郵、電話、短訊、微信／WhatsApp 訊息、電子報、小冊子及單張等各種通訊方式，向你發送與但丁協會產品及／或服務有關的電子報及商業通訊；及／或邀請你出席專屬活動；及／或進行問卷調查。" },
    ],
  },
  {
    heading: "個人資料的保密及保安",
    blocks: [
      { p: "我們致力確保你的個人資料安全，並會採取合理的預防措施，保護你的個人資料免遭遺失、濫用、未經授權的查閱及／或更改。" },
    ],
  },
  {
    heading: "查閱及更正資料的權利",
    blocks: [
      { p: "你有權：" },
      { list: [
        "知悉我們是否持有你的任何個人資料，如有，可查閱及核對該等資料；",
        "隨時全面掌控並更正或編輯你的個人資料；",
        "在某些情況下要求我們刪除或移除你的個人資料；及",
        "在若干情況下要求我們封鎖或停止處理你的個人資料。",
      ] },
      { p: "你可電郵至 dantealighieri@ladante.cc，或郵寄至香港灣仔港灣道 2 號香港藝術中心 7 樓 702 室與我們聯絡。我們在確信你的要求屬真實有效後，將盡一切努力依從及回應你的要求。" },
    ],
  },
  {
    heading: "本私隱政策的修訂",
    blocks: [
      { p: "我們可不時全權及絕對酌情修訂本私隱政策。如我們對本私隱政策作出任何重大修訂，我們會在我們的渠道上發布適當公告以通知你。該公告即構成就有關修訂向你發出的充分及足夠通知。在有關修訂後繼續使用我們的渠道、產品及／或服務，即表示你無條件接受並同意受經修訂的私隱政策約束。" },
    ],
  },
];

export const cookieSectionsZh: LegalSection[] = [
  {
    blocks: [
      { p: "本 Cookie 政策的條款及細則須與我們的條款及細則及《私隱政策》一併仔細閱讀。" },
      { p: "除另有界定外，本政策所用的已界定詞彙具有條款及細則所賦予的相同涵義。" },
    ],
  },
  {
    heading: "Cookie 的使用",
    blocks: [
      { p: "但丁協會有限公司（Dante Alighieri Society Limited）使用自動收集資料的系統，例如 Cookie。Cookie 是當你瀏覽若干網站（包括本網站）時，為作紀錄或其他行政用途而儲存於或傳送至你裝置上的細小文字檔案／工具。Cookie 內任何屬個人資料的資訊，均會按照我們的《私隱政策》處理。" },
    ],
  },
  {
    heading: "Cookie 的類別",
    blocks: [
      { p: "本網站可能使用以下類別的 Cookie：" },
      { list: [
        "必要 Cookie：（其中包括）就服務而使用或用以保障本網站安全的 Cookie。如你選擇在瀏覽器中停用所有 Cookie，你可能無法再透過該瀏覽器存取本網站。由於此類 Cookie 是提供服務及保障你的網上資料安全所絕對必需的，因此會自動啟用。",
        "效能 Cookie：用以報告本網站的使用情況及使用本網站時出現的任何問題的 Cookie。",
        "強化功能 Cookie：用以反映你的偏好及改善你的瀏覽體驗的 Cookie。",
        "社交媒體及廣告 Cookie：用以在其他網站上提供度身訂造的廣告，以及衡量我們廣告成效的 Cookie。",
      ] },
    ],
  },
  {
    heading: "如何管理 Cookie",
    blocks: [
      { p: "你可在瀏覽器設定中管理 Cookie。大部分瀏覽器預設為自動接受 Cookie，但你可更改瀏覽器設定以防止自動接受。請注意，完全停用 Cookie 可能會限制你存取本網站。" },
    ],
  },
];
