// Basic travel phrases by ISO country code
// Each phrase: { phrase, romanization, translation }
// romanization is null for languages already in Latin script

const phrasesByCountry = {
  JP: [
    { category: 'Greetings', phrases: [
      { phrase: 'こんにちは', romanization: 'Konnichiwa', translation: 'Hello / Good afternoon' },
      { phrase: 'おはようございます', romanization: 'Ohayō gozaimasu', translation: 'Good morning' },
      { phrase: 'こんばんは', romanization: 'Konbanwa', translation: 'Good evening' },
      { phrase: 'さようなら', romanization: 'Sayōnara', translation: 'Goodbye' },
      { phrase: 'ありがとうございます', romanization: 'Arigatō gozaimasu', translation: 'Thank you very much' },
      { phrase: 'すみません', romanization: 'Sumimasen', translation: 'Excuse me / Sorry' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'はい / いいえ', romanization: 'Hai / Iie', translation: 'Yes / No' },
      { phrase: '英語を話せますか？', romanization: 'Eigo wo hanasemasu ka?', translation: 'Do you speak English?' },
      { phrase: 'わかりません', romanization: 'Wakarimasen', translation: "I don't understand" },
      { phrase: 'トイレはどこですか？', romanization: 'Toire wa doko desu ka?', translation: 'Where is the bathroom?' },
      { phrase: 'いくらですか？', romanization: 'Ikura desu ka?', translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'おいしい！', romanization: 'Oishii!', translation: 'Delicious!' },
      { phrase: 'おすすめは何ですか？', romanization: 'Osusume wa nan desu ka?', translation: 'What do you recommend?' },
      { phrase: 'お会計をお願いします', romanization: 'Okaikei wo onegaishimasu', translation: 'Check, please' },
      { phrase: 'アレルギーがあります', romanization: 'Arerugī ga arimasu', translation: 'I have allergies' },
    ]},
  ],

  FR: [
    { category: 'Greetings', phrases: [
      { phrase: 'Bonjour', romanization: null, translation: 'Hello / Good day' },
      { phrase: 'Bonsoir', romanization: null, translation: 'Good evening' },
      { phrase: 'Au revoir', romanization: null, translation: 'Goodbye' },
      { phrase: 'Merci beaucoup', romanization: null, translation: 'Thank you very much' },
      { phrase: 'S\'il vous plaît', romanization: null, translation: 'Please' },
      { phrase: 'Excusez-moi', romanization: null, translation: 'Excuse me' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Oui / Non', romanization: null, translation: 'Yes / No' },
      { phrase: 'Parlez-vous anglais?', romanization: null, translation: 'Do you speak English?' },
      { phrase: 'Je ne comprends pas', romanization: null, translation: "I don't understand" },
      { phrase: 'Où sont les toilettes?', romanization: null, translation: 'Where are the bathrooms?' },
      { phrase: 'C\'est combien?', romanization: null, translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'C\'est délicieux!', romanization: null, translation: 'This is delicious!' },
      { phrase: 'L\'addition, s\'il vous plaît', romanization: null, translation: 'The bill, please' },
      { phrase: 'Une table pour deux', romanization: null, translation: 'A table for two' },
      { phrase: 'Je suis allergique à…', romanization: null, translation: 'I am allergic to…' },
    ]},
  ],

  IT: [
    { category: 'Greetings', phrases: [
      { phrase: 'Ciao', romanization: null, translation: 'Hi / Bye (informal)' },
      { phrase: 'Buongiorno', romanization: null, translation: 'Good morning / Good day' },
      { phrase: 'Buonasera', romanization: null, translation: 'Good evening' },
      { phrase: 'Grazie mille', romanization: null, translation: 'Thank you very much' },
      { phrase: 'Per favore', romanization: null, translation: 'Please' },
      { phrase: 'Mi scusi', romanization: null, translation: 'Excuse me' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Sì / No', romanization: null, translation: 'Yes / No' },
      { phrase: 'Parla inglese?', romanization: null, translation: 'Do you speak English?' },
      { phrase: 'Non capisco', romanization: null, translation: "I don't understand" },
      { phrase: 'Dov\'è il bagno?', romanization: null, translation: 'Where is the bathroom?' },
      { phrase: 'Quanto costa?', romanization: null, translation: 'How much does it cost?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'È buonissimo!', romanization: null, translation: 'It\'s delicious!' },
      { phrase: 'Il conto, per favore', romanization: null, translation: 'The bill, please' },
      { phrase: 'Un tavolo per due', romanization: null, translation: 'A table for two' },
      { phrase: 'Sono allergico a…', romanization: null, translation: 'I am allergic to…' },
    ]},
  ],

  ES: [
    { category: 'Greetings', phrases: [
      { phrase: 'Hola', romanization: null, translation: 'Hello' },
      { phrase: 'Buenos días', romanization: null, translation: 'Good morning' },
      { phrase: 'Buenas tardes', romanization: null, translation: 'Good afternoon' },
      { phrase: 'Muchas gracias', romanization: null, translation: 'Thank you very much' },
      { phrase: 'Por favor', romanization: null, translation: 'Please' },
      { phrase: 'Perdón', romanization: null, translation: 'Excuse me / Sorry' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Sí / No', romanization: null, translation: 'Yes / No' },
      { phrase: '¿Habla inglés?', romanization: null, translation: 'Do you speak English?' },
      { phrase: 'No entiendo', romanization: null, translation: "I don't understand" },
      { phrase: '¿Dónde está el baño?', romanization: null, translation: 'Where is the bathroom?' },
      { phrase: '¿Cuánto cuesta?', romanization: null, translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: '¡Está delicioso!', romanization: null, translation: 'It\'s delicious!' },
      { phrase: 'La cuenta, por favor', romanization: null, translation: 'The bill, please' },
      { phrase: 'Una mesa para dos', romanization: null, translation: 'A table for two' },
      { phrase: 'Soy alérgico a…', romanization: null, translation: 'I am allergic to…' },
    ]},
  ],

  TH: [
    { category: 'Greetings', phrases: [
      { phrase: 'สวัสดี', romanization: 'Sawasdee', translation: 'Hello / Goodbye' },
      { phrase: 'ขอบคุณมาก', romanization: 'Khob khun mak', translation: 'Thank you very much' },
      { phrase: 'ขอโทษ', romanization: 'Kho thot', translation: 'Sorry / Excuse me' },
      { phrase: 'ไม่เป็นไร', romanization: 'Mai pen rai', translation: 'No worries / It\'s OK' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'ใช่ / ไม่ใช่', romanization: 'Chai / Mai chai', translation: 'Yes / No' },
      { phrase: 'พูดภาษาอังกฤษได้ไหม', romanization: 'Phut phasa Angkrit dai mai?', translation: 'Do you speak English?' },
      { phrase: 'ห้องน้ำอยู่ที่ไหน', romanization: 'Hong nam yu thi nai?', translation: 'Where is the bathroom?' },
      { phrase: 'ราคาเท่าไหร่', romanization: 'Rakha thao rai?', translation: 'How much is it?' },
      { phrase: 'ลดได้ไหม', romanization: 'Lot dai mai?', translation: 'Can you lower the price?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'อร่อยมาก', romanization: 'Aroi mak', translation: 'Very delicious!' },
      { phrase: 'เผ็ดน้อยหน่อย', romanization: 'Phet noi noi', translation: 'A little spicy please' },
      { phrase: 'เช็คบิลด้วย', romanization: 'Chek bin duay', translation: 'Check please' },
    ]},
  ],

  VN: [
    { category: 'Greetings', phrases: [
      { phrase: 'Xin chào', romanization: null, translation: 'Hello' },
      { phrase: 'Cảm ơn', romanization: null, translation: 'Thank you' },
      { phrase: 'Xin lỗi', romanization: null, translation: 'Sorry / Excuse me' },
      { phrase: 'Tạm biệt', romanization: null, translation: 'Goodbye' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Có / Không', romanization: null, translation: 'Yes / No' },
      { phrase: 'Bạn nói tiếng Anh không?', romanization: null, translation: 'Do you speak English?' },
      { phrase: 'Nhà vệ sinh ở đâu?', romanization: null, translation: 'Where is the bathroom?' },
      { phrase: 'Bao nhiêu tiền?', romanization: null, translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'Ngon lắm!', romanization: null, translation: 'Very delicious!' },
      { phrase: 'Cho tôi xem thực đơn', romanization: null, translation: 'Can I see the menu?' },
      { phrase: 'Tính tiền', romanization: null, translation: 'Check please' },
    ]},
  ],

  KR: [
    { category: 'Greetings', phrases: [
      { phrase: '안녕하세요', romanization: 'Annyeonghaseyo', translation: 'Hello' },
      { phrase: '감사합니다', romanization: 'Gamsahamnida', translation: 'Thank you' },
      { phrase: '죄송합니다', romanization: 'Joesonghamnida', translation: 'I\'m sorry' },
      { phrase: '안녕히 가세요', romanization: 'Annyeonghi gaseyo', translation: 'Goodbye (to someone leaving)' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: '네 / 아니요', romanization: 'Ne / Aniyo', translation: 'Yes / No' },
      { phrase: '영어 하세요?', romanization: 'Yeongeo haseyo?', translation: 'Do you speak English?' },
      { phrase: '화장실이 어디예요?', romanization: 'Hwajangsili eodiyeyo?', translation: 'Where is the bathroom?' },
      { phrase: '얼마예요?', romanization: 'Eolmayeyo?', translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: '맛있어요!', romanization: 'Masisseoyo!', translation: 'It\'s delicious!' },
      { phrase: '계산서 주세요', romanization: 'Gyesanseo juseyo', translation: 'Bill, please' },
      { phrase: '이것 추천해 주세요', romanization: 'Igeot chucheonhae juseyo', translation: 'Please recommend this' },
    ]},
  ],

  CN: [
    { category: 'Greetings', phrases: [
      { phrase: '你好', romanization: 'Nǐ hǎo', translation: 'Hello' },
      { phrase: '谢谢', romanization: 'Xièxiè', translation: 'Thank you' },
      { phrase: '对不起', romanization: 'Duìbuqǐ', translation: 'Sorry' },
      { phrase: '再见', romanization: 'Zàijiàn', translation: 'Goodbye' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: '是 / 不是', romanization: 'Shì / Bú shì', translation: 'Yes / No' },
      { phrase: '你会说英语吗？', romanization: 'Nǐ huì shuō Yīngyǔ ma?', translation: 'Do you speak English?' },
      { phrase: '厕所在哪里？', romanization: 'Cèsuǒ zài nǎlǐ?', translation: 'Where is the bathroom?' },
      { phrase: '多少钱？', romanization: 'Duōshǎo qián?', translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: '很好吃！', romanization: 'Hěn hào chī!', translation: 'Very delicious!' },
      { phrase: '买单', romanization: 'Mǎi dān', translation: 'Check, please' },
      { phrase: '我对…过敏', romanization: 'Wǒ duì… guòmǐn', translation: 'I am allergic to…' },
    ]},
  ],

  DE: [
    { category: 'Greetings', phrases: [
      { phrase: 'Guten Tag', romanization: null, translation: 'Good day' },
      { phrase: 'Guten Morgen', romanization: null, translation: 'Good morning' },
      { phrase: 'Auf Wiedersehen', romanization: null, translation: 'Goodbye' },
      { phrase: 'Danke schön', romanization: null, translation: 'Thank you very much' },
      { phrase: 'Bitte', romanization: null, translation: 'Please / You\'re welcome' },
      { phrase: 'Entschuldigung', romanization: null, translation: 'Excuse me / Sorry' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Ja / Nein', romanization: null, translation: 'Yes / No' },
      { phrase: 'Sprechen Sie Englisch?', romanization: null, translation: 'Do you speak English?' },
      { phrase: 'Ich verstehe nicht', romanization: null, translation: "I don't understand" },
      { phrase: 'Wo ist die Toilette?', romanization: null, translation: 'Where is the bathroom?' },
      { phrase: 'Was kostet das?', romanization: null, translation: 'How much does it cost?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'Das ist lecker!', romanization: null, translation: 'That\'s delicious!' },
      { phrase: 'Die Rechnung, bitte', romanization: null, translation: 'The bill, please' },
      { phrase: 'Einen Tisch für zwei', romanization: null, translation: 'A table for two' },
    ]},
  ],

  PT: [
    { category: 'Greetings', phrases: [
      { phrase: 'Olá', romanization: null, translation: 'Hello' },
      { phrase: 'Bom dia', romanization: null, translation: 'Good morning' },
      { phrase: 'Obrigado / Obrigada', romanization: null, translation: 'Thank you (m/f)' },
      { phrase: 'Por favor', romanization: null, translation: 'Please' },
      { phrase: 'Desculpe', romanization: null, translation: 'Excuse me / Sorry' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Sim / Não', romanization: null, translation: 'Yes / No' },
      { phrase: 'Fala inglês?', romanization: null, translation: 'Do you speak English?' },
      { phrase: 'Onde fica a casa de banho?', romanization: null, translation: 'Where is the bathroom?' },
      { phrase: 'Quanto custa?', romanization: null, translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'Está delicioso!', romanization: null, translation: 'It\'s delicious!' },
      { phrase: 'A conta, por favor', romanization: null, translation: 'The bill, please' },
    ]},
  ],

  IN: [
    { category: 'Greetings (Hindi)', phrases: [
      { phrase: 'नमस्ते', romanization: 'Namaste', translation: 'Hello / Goodbye (respectful)' },
      { phrase: 'धन्यवाद', romanization: 'Dhanyavaad', translation: 'Thank you' },
      { phrase: 'माफ़ कीजिए', romanization: 'Maaf kijiye', translation: 'Excuse me / Sorry' },
      { phrase: 'हाँ / नहीं', romanization: 'Haan / Nahin', translation: 'Yes / No' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'क्या आप अंग्रेज़ी बोलते हैं?', romanization: 'Kya aap angrezi bolte hain?', translation: 'Do you speak English?' },
      { phrase: 'शौचालय कहाँ है?', romanization: 'Shauchalay kahan hai?', translation: 'Where is the bathroom?' },
      { phrase: 'यह कितने का है?', romanization: 'Yeh kitne ka hai?', translation: 'How much is this?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'बहुत स्वादिष्ट!', romanization: 'Bahut swaadisht!', translation: 'Very delicious!' },
      { phrase: 'बिल लाइए', romanization: 'Bill laiye', translation: 'Bring the bill' },
      { phrase: 'मसालेदार मत बनाइए', romanization: 'Masaledar mat banaiye', translation: 'Please don\'t make it spicy' },
    ]},
  ],

  MA: [
    { category: 'Greetings (Darija)', phrases: [
      { phrase: 'السلام عليكم', romanization: 'As-salamu alaykum', translation: 'Peace be upon you (hello)' },
      { phrase: 'لا باس', romanization: 'La bas', translation: 'Fine / No problem' },
      { phrase: 'شكراً', romanization: 'Shukran', translation: 'Thank you' },
      { phrase: 'سماح لي', romanization: 'Smah liya', translation: 'Excuse me / Sorry' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'إيه / لا', romanization: 'Iyeh / La', translation: 'Yes / No' },
      { phrase: 'واش كتهضر بالإنجليزية؟', romanization: 'Wash katheddar belingleziya?', translation: 'Do you speak English?' },
      { phrase: 'فين كاين الحمام؟', romanization: 'Fin kayen lhammam?', translation: 'Where is the bathroom?' },
      { phrase: 'بشحال هاد الشي؟', romanization: 'Beshhal had shi?', translation: 'How much is this?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'بنين بزاف!', romanization: 'Bnin bzzaf!', translation: 'Very delicious!' },
      { phrase: 'الحساب عافاك', romanization: 'Lhsab afak', translation: 'The bill, please' },
    ]},
  ],

  GR: [
    { category: 'Greetings', phrases: [
      { phrase: 'Γεια σας', romanization: 'Yia sas', translation: 'Hello (formal)' },
      { phrase: 'Καλημέρα', romanization: 'Kalimera', translation: 'Good morning' },
      { phrase: 'Ευχαριστώ', romanization: 'Efharistō', translation: 'Thank you' },
      { phrase: 'Παρακαλώ', romanization: 'Parakalō', translation: 'Please / You\'re welcome' },
      { phrase: 'Συγγνώμη', romanization: 'Signomi', translation: 'Excuse me / Sorry' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Ναι / Όχι', romanization: 'Nai / Ochi', translation: 'Yes / No' },
      { phrase: 'Μιλάτε αγγλικά;', romanization: 'Milate anglikā?', translation: 'Do you speak English?' },
      { phrase: 'Πού είναι η τουαλέτα;', romanization: 'Pu ine i tualeta?', translation: 'Where is the bathroom?' },
      { phrase: 'Πόσο κάνει;', romanization: 'Poso kani?', translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'Είναι πολύ νόστιμο!', romanization: 'Ine poli nostimo!', translation: 'It\'s very tasty!' },
      { phrase: 'Τον λογαριασμό, παρακαλώ', romanization: 'Ton logarismo, parakalō', translation: 'The bill, please' },
    ]},
  ],

  TR: [
    { category: 'Greetings', phrases: [
      { phrase: 'Merhaba', romanization: null, translation: 'Hello' },
      { phrase: 'Günaydın', romanization: null, translation: 'Good morning' },
      { phrase: 'Teşekkür ederim', romanization: null, translation: 'Thank you' },
      { phrase: 'Lütfen', romanization: null, translation: 'Please' },
      { phrase: 'Özür dilerim', romanization: null, translation: 'Excuse me / Sorry' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Evet / Hayır', romanization: null, translation: 'Yes / No' },
      { phrase: 'İngilizce biliyor musunuz?', romanization: null, translation: 'Do you speak English?' },
      { phrase: 'Tuvalet nerede?', romanization: null, translation: 'Where is the bathroom?' },
      { phrase: 'Ne kadar?', romanization: null, translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'Çok lezzetli!', romanization: null, translation: 'Very delicious!' },
      { phrase: 'Hesap lütfen', romanization: null, translation: 'Bill, please' },
    ]},
  ],

  ID: [
    { category: 'Greetings', phrases: [
      { phrase: 'Selamat pagi', romanization: null, translation: 'Good morning' },
      { phrase: 'Selamat siang', romanization: null, translation: 'Good afternoon' },
      { phrase: 'Terima kasih', romanization: null, translation: 'Thank you' },
      { phrase: 'Sama-sama', romanization: null, translation: 'You\'re welcome' },
      { phrase: 'Permisi', romanization: null, translation: 'Excuse me' },
    ]},
    { category: 'Essentials', phrases: [
      { phrase: 'Ya / Tidak', romanization: null, translation: 'Yes / No' },
      { phrase: 'Bisa bahasa Inggris?', romanization: null, translation: 'Can you speak English?' },
      { phrase: 'Di mana toilet?', romanization: null, translation: 'Where is the bathroom?' },
      { phrase: 'Berapa harganya?', romanization: null, translation: 'How much is it?' },
    ]},
    { category: 'Food & Drink', phrases: [
      { phrase: 'Enak sekali!', romanization: null, translation: 'Very delicious!' },
      { phrase: 'Minta bonnya', romanization: null, translation: 'Can I have the bill?' },
    ]},
  ],
}

export function getPhrases(countryCode) {
  return phrasesByCountry[countryCode] || []
}

export default phrasesByCountry
