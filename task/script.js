const fromLang = document.getElementById("from");
const toLang = document.getElementById("to");
const wordInput = document.getElementById("word");
const translateBtn = document.getElementById("button");
const result = document.getElementById("result");

// One place to manage all words and their translations
const words = {
  hello: {
    English: "hello",
    Hindi: "नमस्ते",
    Telugu: "హలో",
    Marathi: "हॅलो",
    Tamil: "வணக்கம்",
    Kannada: "ಹಲೋ",
    Punjabi: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
    Spanish: "hola",
    French: "bonjour",
    German: "hallo",
    Chinese: "你好",
    Japanese: "こんにちは",
    Arabic: "مرحبا",
  },
  goodbye: {
    English: "goodbye",
    Hindi: "अलविदा",
    Telugu: "వీడ్కోలు",
    Marathi: "निरोप",
    Tamil: "பிரியாவிடை",
    Kannada: "ವಿದಾಯ",
    Punjabi: "ਅਲਵਿਦਾ",
    Spanish: "adiós",
    French: "au revoir",
    German: "auf wiedersehen",
    Chinese: "再见",
    Japanese: "さようなら",
    Arabic: "مع السلامة",
  },
  please: {
    English: "please",
    Hindi: "कृपया",
    Telugu: "దయచేసి",
    Marathi: "कृपया",
    Tamil: "தயவு செய்து",
    Kannada: "ದಯವಿಟ್ಟು",
    Punjabi: "ਕਿਰਪਾ ਕਰਕੇ",
    Spanish: "por favor",
    French: "s'il vous plaît",
    German: "bitte",
    Chinese: "请",
    Japanese: "お願いします",
    Arabic: "من فضلك",
  },
  thankyou: {
    English: "thank you",
    Hindi: "धन्यवाद",
    Telugu: "ధన్యవాదాలు",
    Marathi: "धन्यवाद",
    Tamil: "நன்றி",
    Kannada: "ಧನ್ಯವಾದಗಳು",
    Punjabi: "ਧੰਨਵਾਦ",
    Spanish: "gracias",
    French: "merci",
    German: "danke",
    Chinese: "谢谢",
    Japanese: "ありがとう",
    Arabic: "شكرا",
  },
  sorry: {
    English: "sorry",
    Hindi: "माफ़ कीजिए",
    Telugu: "క్షమించండి",
    Marathi: "माफ करा",
    Tamil: "மன்னிக்கவும்",
    Kannada: "ಕ್ಷಮಿಸಿ",
    Punjabi: "ਮਾਫ ਕਰਨਾ",
    Spanish: "lo siento",
    French: "désolé",
    German: "entschuldigung",
    Chinese: "对不起",
    Japanese: "ごめんなさい",
    Arabic: "آسف",
  },
  welcome: {
    English: "welcome",
    Hindi: "स्वागत है",
    Telugu: "స్వాగతం",
    Marathi: "स्वागत आहे",
    Tamil: "வரவேற்கிறேன்",
    Kannada: "ಸ್ವಾಗತ",
    Punjabi: "ਸਵਾਗਤ ਹੈ",
    Spanish: "bienvenido",
    French: "bienvenue",
    German: "willkommen",
    Chinese: "欢迎",
    Japanese: "ようこそ",
    Arabic: "مرحبا بك",
  },
  yes: {
    English: "yes",
    Hindi: "हाँ",
    Telugu: "అవును",
    Marathi: "होय",
    Tamil: "ஆம்",
    Kannada: "ಹೌದು",
    Punjabi: "ਹਾਂ",
    Spanish: "sí",
    French: "oui",
    German: "ja",
    Chinese: "是",
    Japanese: "はい",
    Arabic: "نعم",
  },
  no: {
    English: "no",
    Hindi: "नहीं",
    Telugu: "కాదు",
    Marathi: "नाही",
    Tamil: "இல்லை",
    Kannada: "ಇಲ್ಲ",
    Punjabi: "ਨਹੀਂ",
    Spanish: "no",
    French: "non",
    German: "nein",
    Chinese: "不",
    Japanese: "いいえ",
    Arabic: "لا",
  },
  goodmorning: {
    English: "good morning",
    Hindi: "सुप्रभात",
    Telugu: "శుభోదయం",
    Marathi: "शुभ प्रभात",
    Tamil: "காலை வணக்கம்",
    Kannada: "ಶುಭೋದಯ",
    Punjabi: "ਸ਼ੁਭ ਸਵੇਰ",
    Spanish: "buenos días",
    French: "bonjour",
    German: "guten morgen",
    Chinese: "早上好",
    Japanese: "おはよう",
    Arabic: "صباح الخير",
  },
  goodnight: {
    English: "good night",
    Hindi: "शुभ रात्रि",
    Telugu: "శుభ రాత్రి",
    Marathi: "शुभ रात्री",
    Tamil: "இனிய இரவு",
    Kannada: "ಶುಭ ರಾತ್ರಿ",
    Punjabi: "ਸ਼ੁਭ ਰਾਤਰੀ",
    Spanish: "buenas noches",
    French: "bonne nuit",
    German: "gute nacht",
    Chinese: "晚安",
    Japanese: "おやすみなさい",
    Arabic: "تصبح على خير",
  },
  howareyou: {
    English: "how are you",
    Hindi: "आप कैसे हैं?",
    Telugu: "మీరు ఎలా ఉన్నారు?",
    Marathi: "तुम्ही कसे आहात?",
    Tamil: "நீங்கள் எப்படி இருக்கிறீர்கள்?",
    Kannada: "ನೀವು ಹೇಗಿದ್ದೀರಿ?",
    Punjabi: "ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?",
    Spanish: "¿cómo estás?",
    French: "comment ça va?",
    German: "wie geht's?",
    Chinese: "你好吗?",
    Japanese: "お元気ですか?",
    Arabic: "كيف حالك؟",
  },
  iloveyou: {
    English: "I love you",
    Hindi: "मैं तुमसे प्यार करता हूँ",
    Telugu: "నేను నిన్ను ప్రేమిస్తున్నాను",
    Marathi: "मी तुझ्यावर प्रेम करतो",
    Tamil: "நான் உன்னை காதலிக்கிறேன்",
    Kannada: "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
    Punjabi: "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",
    Spanish: "te amo",
    French: "je t'aime",
    German: "ich liebe dich",
    Chinese: "我爱你",
    Japanese: "愛してる",
    Arabic: "أحبك",
  },
  whatisyourname: {
    English: "what is your name?",
    Hindi: "आपका नाम क्या है?",
    Telugu: "మీ పేరు ఏమిటి?",
    Marathi: "तुझे नाव काय आहे?",
    Tamil: "உங்கள் பெயர் என்ன?",
    Kannada: "ನಿಮ್ಮ ಹೆಸರು ಏನು?",
    Punjabi: "ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?",
    Spanish: "¿cómo te llamas?",
    French: "comment tu t'appelles?",
    German: "wie heißt du?",
    Chinese: "你叫什么名字？",
    Japanese: "お名前は何ですか？",
    Arabic: "ما اسمك؟",
  },
  whereareyoufrom: {
    English: "where are you from?",
    Hindi: "आप कहाँ से हैं?",
    Telugu: "మీరు ఎక్కడి వారు?",
    Marathi: "तू कुठून आलास?",
    Tamil: "நீங்கள் எங்கே இருந்து வருகிறீர்கள்?",
    Kannada: "ನೀವು ಎಲ್ಲಿ ಇಂದಿದ್ದೀರಿ?",
    Punjabi: "ਤੁਸੀਂ ਕਿੱਥੋਂ ਹੋ?",
    Spanish: "¿de dónde eres?",
    French: "d'où viens-tu?",
    German: "woher kommst du?",
    Chinese: "你来自哪里？",
    Japanese: "どこから来ましたか？",
    Arabic: "من أين أنت؟",
  },
  haveaniceday: {
    English: "have a nice day",
    Hindi: "आपका दिन शुभ हो",
    Telugu: "మీ రోజు మంచిగా గడచాలి",
    Marathi: "तुमचा दिवस चांगला जावो",
    Tamil: "உங்கள் நாள் நன்றாக அமையட்டும்",
    Kannada: "ನಿಮ್ಮ ದಿನ ಸುಂದರವಾಗಿರಲಿ",
    Punjabi: "ਤੁਹਾਡਾ ਦਿਨ ਚੰਗਾ ਬੀਤੇ",
    Spanish: "que tengas un buen día",
    French: "bonne journée",
    German: "schönen tag noch",
    Chinese: "祝你有美好的一天",
    Japanese: "良い一日を",
    Arabic: "أتمنى لك يوماً سعيداً",
  },
  seeyousoon: {
    English: "see you soon",
    Hindi: "जल्द मिलते हैं",
    Telugu: "తర్వాత కలుద్దాం",
    Marathi: "लवकरच भेटूया",
    Tamil: "விரைவில் சந்திப்போம்",
    Kannada: "ಶೀಘ್ರದಲ್ಲೇ ನೋಡೋಣ",
    Punjabi: "ਜਲਦੀ ਮਿਲਦੇ ਹਾਂ",
    Spanish: "hasta pronto",
    French: "à bientôt",
    German: "bis bald",
    Chinese: "回头见",
    Japanese: "またすぐに会いましょう",
    Arabic: "أراك قريباً",
  },
};

// Convert structure for easy lookup by language
const dictionary = {};
Object.keys(words).forEach(wordKey => {
  Object.entries(words[wordKey]).forEach(([lang, translation]) => {
    if (!dictionary[lang]) dictionary[lang] = {};
    dictionary[lang][translation.toLowerCase()] = { ...words[wordKey] };
  });
});


const languages = Object.keys(dictionary);
languages.forEach(lang => {
  fromLang.innerHTML += `<option value="${lang}">${lang}</option>`;
  toLang.innerHTML += `<option value="${lang}">${lang}</option>`;
});

fromLang.value = "English";
toLang.value = "Hindi";


translateBtn.addEventListener("click", () => {
  const from = fromLang.value;
  const to = toLang.value;
  const word = wordInput.value.trim().toLowerCase();

  if (!word) {
    result.textContent = "Please enter a word or phrase.";
    return;
  }

  const translations = dictionary[from]?.[word];
  if (translations && translations[to]) {
    result.textContent = `Translation: ${translations[to]}`;
  } else {
    result.textContent = "No translation found.";
  }
});
