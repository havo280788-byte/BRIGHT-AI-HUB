import { UnitData, ClozeQuestion, SentenceScrambleItem, PracticeTestData, RankingData, ErrorCorrectionData, GrammarChallengeData, WordFormData, ReadingData, ListeningData } from './types';

// Vocabulary & Grammar Games
export const unit1GameData: ClozeQuestion[] = [
  {
    id: 1,
    sentence: "My parents and I have a _______ because they don't like my new flashy hairstyle.",
    options: ["conflict", "norm", "brand", "trend"],
    correctAnswer: "conflict",
    explanation: "Key words: 'don't like', 'flashy hairstyle' -> Conflict (xung đột). This word describes a serious disagreement between people. (Xung đột xảy ra khi có sự bất đồng quan điểm gay gắt).",
    illustrationUrl: "https://images.unsplash.com/photo-1573497619954-612f710d5183?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    sentence: "Living in a _______ family with only parents and children is becoming the norm in modern Vietnam.",
    options: ["extended", "nuclear", "conservative", "flashy"],
    correctAnswer: "nuclear",
    explanation: "Key word: 'only parents and children' -> Nuclear family (gia đình hạt nhân). It consists of two generations living together. (Gia đình hạt nhân chỉ bao gồm bố mẹ và con cái).",
    illustrationUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop"
  }
];

// Reading Modules
export const UNIT1_READING_DATA: ReadingData = {
  "module_id": "u1_reading",
  "title": "READING: BRIDGING THE GAP",
  "unit_context": "Unit 1: Generation Gap",
  "reading_text": {
    "title": "Understanding the Generation Gap",
    "content": "The generation gap is a common issue in many families today. It refers to the differences in opinions, values, and attitudes between parents and their children. Teenagers often want more independence to make their own choices about fashion, friendships, and career paths. However, parents usually worry about their children's safety and future, so they may try to impose strict rules. This lack of mutual understanding can lead to frequent arguments and emotional distance. To solve this problem, open communication is essential. Both sides should learn to listen to each other without judging. Parents ought to respect their children's privacy, while teenagers must try to understand their parents' life experiences. By sharing thoughts calmly, families can build a stronger bond and bridge the gap."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "The generation gap is caused by similarities in opinions between generations.", "answer": false, "explanation": "Key word: 'differences'. The text states it refers to the differences, not similarities. (Sai vì văn bản nói về sự khác biệt chứ không phải sự tương đồng)." },
        { "id": 2, "question": "Teenagers usually desire more freedom to make their own decisions.", "answer": true, "explanation": "Key word: 'independence'. The text mentions teenagers often want more independence. (Đúng vì văn bản đề cập thanh thiếu niên thường muốn độc lập hơn)." },
        { "id": 3, "question": "Parents set strict rules because they do not care about their children.", "answer": false, "explanation": "Key word: 'worry about safety'. Parents set rules because they worry about their children. (Sai vì cha mẹ đặt quy tắc do họ lo lắng cho sự an toàn của con cái)." },
        { "id": 4, "question": "Open communication is a key solution to the problem.", "answer": true, "explanation": "Key word: 'essential'. Open communication is stated as essential for a solution. (Đúng vì giao tiếp cởi mở được coi là yếu tố thiết yếu)." },
        { "id": 5, "question": "Only parents need to listen to solve the conflict.", "answer": false, "explanation": "Key word: 'Both sides'. The text says both sides should learn to listen. (Sai vì văn bản yêu cầu cả hai phía đều phải lắng nghe)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "The generation gap involves differences in _______, values, and attitudes.", "answer": "opinions", "hint": "Starts with 'o'", "explanation": "Context: Paragraph 1. 'Opinions' (quan điểm) go along with values and attitudes. (Dựa trên đoạn 1: quan điểm đi cùng với giá trị và thái độ)." },
        { "id": 7, "sentence": "Parents sometimes impose _______ rules out of concern for their children.", "answer": "strict", "hint": "Starts with 's'", "explanation": "Collocation: 'Impose strict rules' (áp đặt các quy tắc nghiêm khắc). Rules that must be obeyed. (Các quy tắc phải được tuân thủ nghiêm ngặt)." },
        { "id": 8, "sentence": "A lack of understanding can _______ to arguments in the family.", "answer": "lead", "hint": "Starts with 'l'", "explanation": "Phrasal usage: 'Lead to' (dẫn đến). Lack of understanding results in arguments. (Sự thiếu thấu hiểu dẫn đến các cuộc tranh cãi)." },
        { "id": 9, "sentence": "Teens and parents should discuss things without _______ each other.", "answer": "judging", "hint": "Starts with 'j'", "explanation": "Key phrase: 'without judging' (không phán xét). Listening with an open mind. (Lắng nghe với tâm thế cởi mở, không định kiến)." },
        { "id": 10, "sentence": "Calm communication helps families build a stronger _______.", "answer": "bond", "hint": "Starts with 'b'", "explanation": "Key word: 'bond' (sự gắn kết). Building a stronger relationship. (Xây dựng một mối quan hệ/sự gắn kết bền chặt hơn)." }
      ]
    }
  ]
};

export const UNIT2_READING_DATA: ReadingData = {
  "module_id": "u2_reading",
  "title": "READING: VIETNAM IN ASEAN",
  "unit_context": "Unit 2: Vietnam and ASEAN",
  "reading_text": {
    "title": "Vietnam: A Cultural Gem in ASEAN",
    "content": "Vietnam is an active member of ASEAN, an organization that values solidarity and development in Southeast Asia. The country is famous for its stunning landscapes and long-standing history. Ha Long Bay, with its picturesque limestone islands and emerald waters, attracts millions of tourists every year. Another highlight is the Imperial Citadel of Thang Long in Hanoi, a UNESCO World Heritage Site. Apart from sightseeing, visitors should pay attention to local etiquette. For example, it is customary to remove your shoes before entering a house and to greet elders politely to show respect. These small actions help foreigners connect with the locals. Through tourism and youth programs, Vietnam introduces its unique traditions to the world while strengthening ties with other ASEAN nations."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Vietnam is a member of an organization called ASEAN.", "answer": true, "explanation": "Key word: 'active member'. The text clearly states Vietnam is a member of ASEAN. (Đúng vì văn bản khẳng định Việt Nam là thành viên tích cực của ASEAN)." },
        { "id": 2, "question": "Ha Long Bay is famous for its red sand dunes.", "answer": false, "explanation": "Key word: 'limestone islands'. Ha Long Bay is known for islands, not sand dunes. (Sai vì Vịnh Hạ Long nổi tiếng với các đảo đá vôi, không phải đồi cát)." },
        { "id": 3, "question": "The Imperial Citadel mentioned in the text is located in Hanoi.", "answer": true, "explanation": "Key word: 'Hanoi'. The text specifies the citadel is in Hanoi. (Đúng vì văn bản ghi rõ Hoàng thành nằm ở Hà Nội)." },
        { "id": 4, "question": "Removing shoes before entering a house is a common custom in Vietnam.", "answer": true, "explanation": "Key word: 'customary'. It is explicitly mentioned as a polite action to remove shoes. (Đúng vì đây là hành động lịch sự được văn bản đề cập)." },
        { "id": 5, "question": "Tourism helps Vietnam strengthen relationships with other countries.", "answer": true, "explanation": "Key word: 'strengthening ties'. Tourism is one of the methods mentioned to build connections. (Đúng vì du lịch giúp củng cố các mối liên kết quốc tế)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "ASEAN is an organization that values _______ and development.", "answer": "solidarity", "hint": "Starts with 's'", "explanation": "Context: Sentence 1. 'Solidarity' (sự đoàn kết) is a core value of ASEAN. (Dựa trên câu đầu tiên: sự đoàn kết là giá trị cốt lõi của ASEAN)." },
        { "id": 7, "sentence": "Ha Long Bay has many _______ limestone islands.", "answer": "picturesque", "hint": "Starts with 'p' (meaning beautiful)", "explanation": "Vocabulary: 'Picturesque' (đẹp như tranh vẽ). Used to describe beautiful scenery. (Dùng để mô tả cảnh đẹp mãn nhãn như tranh vẽ)." },
        { "id": 8, "sentence": "Visitors should learn about local _______ to behave correctly.", "answer": "etiquette", "hint": "Starts with 'e'", "explanation": "Key word: 'etiquette' (phép tắc xã giao). Rules for polite behavior. (Các quy tắc ứng xử lịch sự tại địa phương)." },
        { "id": 9, "sentence": "Greeting elders politely is a way to show _______.", "answer": "respect", "hint": "Starts with 'r'", "explanation": "Collocation: 'Show respect' (thể hiện sự tôn trọng). A common cultural practice. (Một nét văn hóa phổ biến để bày tỏ sự kính trọng)." },
        { "id": 10, "sentence": "Vietnam introduces its _______ traditions to the world through tourism.", "answer": "unique", "hint": "Starts with 'u'", "explanation": "Key word: 'unique' (độc đáo/duy nhất). Traditions that are special to Vietnam. (Những truyền thống đặc sắc và riêng biệt của Việt Nam)." }
      ]
    }
  ]
};

export const UNIT3_READING_DATA: ReadingData = {
  "module_id": "u3_reading",
  "title": "READING: PROTECTING OUR PLANET",
  "unit_context": "Unit 3: Global Warming",
  "reading_text": {
    "title": "Global Warming and Its Consequences",
    "content": "Global warming is a serious environmental issue that affects the entire ecosystem. It refers to the gradual rise in the earth's average temperature due to the increase of greenhouse gases in the atmosphere. Human activities, such as burning fossil fuels and deforestation, are the main causes of this problem. The consequences of global warming are severe and visible. Polar ice caps are melting, which leads to rising sea levels and threatens coastal cities. Extreme weather events, such as heatwaves, droughts, and floods, are becoming more frequent and dangerous. These changes destroy natural habitats, putting many animal species in danger of becoming extinct. To save our planet, we must reduce our carbon footprint by saving energy, recycling waste, and planting more trees."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Global warming refers to the decrease in the earth's temperature.", "answer": false, "explanation": "Key word: 'gradual rise'. Global warming is an increase, not a decrease. (Sai vì sự nóng lên toàn cầu là sự tăng nhiệt độ, không phải giảm)." },
        { "id": 2, "question": "Burning fossil fuels is one of the main causes of global warming.", "answer": true, "explanation": "Key word: 'human activities'. Burning fossil fuels is explicitly listed as a cause. (Đúng vì việc đốt nhiên liệu hóa thạch được nêu rõ là nguyên nhân)." },
        { "id": 3, "question": "Melting ice caps help protect coastal cities.", "answer": false, "explanation": "Key word: 'threatens coastal cities'. Melting ice leads to sea-level rise which is dangerous. (Sai vì băng tan làm nước biển dâng, đe dọa các thành phố ven biển)." },
        { "id": 4, "question": "Droughts and floods are examples of extreme weather events.", "answer": true, "explanation": "Key word: 'extreme weather events'. Both are mentioned as frequent and dangerous events. (Đúng vì cả hạn hán và lũ lụt đều được văn bản liệt kê)." },
        { "id": 5, "question": "Planting more trees can help reduce our carbon footprint.", "answer": true, "explanation": "Key word: 'carbon footprint'. Trees absorb CO2, which helps save the planet. (Đúng vì trồng cây giúp giảm dấu chân carbon và bảo vệ hành tinh)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "Global warming is caused by the increase of _______ gases.", "answer": "greenhouse", "hint": "Starts with 'g'", "explanation": "Term: 'Greenhouse gases' (khí nhà kính). These gases trap heat in the atmosphere. (Những khí này giữ nhiệt trong bầu khí quyển)." },
        { "id": 7, "sentence": "Human activities like _______ result in fewer trees.", "answer": "deforestation", "hint": "Starts with 'd'", "explanation": "Key word: 'deforestation' (nạn phá rừng). The process of clearing forests. (Quá trình chặt phá rừng quy mô lớn)." },
        { "id": 8, "sentence": "Global warming makes extreme weather events more _______.", "answer": "frequent", "hint": "Starts with 'f' (meaning happening often)", "explanation": "Key word: 'frequent' (thường xuyên). Happening more often than before. (Xảy ra với tần suất dày đặc hơn trước đây)." },
        { "id": 9, "sentence": "Many animals are in danger of becoming _______ due to habitat loss.", "answer": "extinct", "hint": "Starts with 'e'", "explanation": "Phrase: 'become extinct' (trở nên tuyệt chủng). When a species no longer exists. (Khi một loài động vật không còn tồn tại trên trái đất)." },
        { "id": 10, "sentence": "We can help by reducing our _______ footprint.", "answer": "carbon", "hint": "Starts with 'c'", "explanation": "Term: 'Carbon footprint' (dấu chân carbon). The total greenhouse gas emissions caused by an individual. (Tổng lượng phát thải khí nhà kính do cá nhân tạo ra)." }
      ]
    }
  ]
};

export const UNIT4_READING_DATA: ReadingData = {
  "module_id": "u4_reading",
  "title": "READING: SAVING OUR HERITAGE",
  "unit_context": "Unit 4: World Heritage",
  "reading_text": {
    "title": "The Challenge of Preserving World Heritage",
    "content": "World Heritage Sites are places of outstanding value to humanity. They can be cultural sites like ancient monuments, temples, and castles, or natural sites like stunning landscapes. These places connect us to our history and identity. However, many sites are facing serious threats. Time and harsh weather can turn magnificent buildings into ruins. Furthermore, human activities such as pollution and mass tourism often damage these locations. For example, overfishing and climate change are causing coral bleaching, which destroys marine ecosystems. To save these treasures, we must take action to preserve them. Governments should restore and repair damaged structures, while individuals must raise awareness. Protecting our heritage ensures that future generations can appreciate the beauty of the past."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "World Heritage Sites include only cultural buildings like castles and temples.", "answer": false, "explanation": "Key word: 'natural sites'. They can be both cultural and natural landscapes. (Sai vì di sản thế giới bao gồm cả các di sản văn hóa và tự nhiên)." },
        { "id": 2, "question": "Bad weather and time can destroy ancient buildings.", "answer": true, "explanation": "Key word: 'harsh weather'. The text states weather can turn buildings into ruins. (Đúng vì văn bản nêu rõ thời tiết khắc nghiệt có thể phá hủy công trình)." },
        { "id": 3, "question": "Human activities do not affect World Heritage Sites.", "answer": false, "explanation": "Key word: 'often damage'. Pollution and tourism are human activities that damage sites. (Sai vì ô nhiễm và du lịch đại chúng thường gây hại cho các di tích)." },
        { "id": 4, "question": "Coral bleaching is a problem affecting marine ecosystems.", "answer": true, "explanation": "Key word: 'destroys marine ecosystems'. Coral bleaching is explicitly linked to ecosystem destruction. (Đúng vì hiện tượng san hô tẩy trắng phá hủy hệ sinh thái biển)." },
        { "id": 5, "question": "Only governments are responsible for protecting heritage sites.", "answer": false, "explanation": "Key word: 'individuals must raise awareness'. Protection is a collective responsibility. (Sai vì cá nhân cũng phải có trách nhiệm nâng cao nhận thức)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "Ancient _______ and temples are examples of cultural heritage sites.", "answer": "monuments", "hint": "Starts with 'm'", "explanation": "Key word: 'monuments' (di tích/đài kỷ niệm). Historic buildings or structures. (Những công trình hoặc cấu trúc mang tính lịch sử)." },
        { "id": 7, "sentence": "Without care, old buildings can become _______.", "answer": "ruins", "hint": "Starts with 'r' (meaning destroyed buildings)", "explanation": "Key word: 'ruins' (tàn tích/đống đổ nát). Buildings that have fallen apart. (Những công trình đã bị hư hại hoặc đổ nát hoàn toàn)." },
        { "id": 8, "sentence": "_______ is a threat to marine life caused by catching too many fish.", "answer": "Overfishing", "hint": "Starts with 'o'", "explanation": "Key word: 'Overfishing' (đánh bắt quá mức). Catching fish faster than they can reproduce. (Đánh bắt cá quá nhanh khiến chúng không kịp sinh sản)." },
        { "id": 9, "sentence": "It is important to _______ these sites for future generations.", "answer": "preserve", "hint": "Starts with 'p' (meaning protect)", "explanation": "Key word: 'preserve' (bảo tồn). To keep something safe from harm. (Giữ gìn điều gì đó an toàn khỏi những tác động tiêu cực)." },
        { "id": 10, "sentence": "We need to _______ damaged structures to keep them safe.", "answer": "repair", "hint": "Starts with 'r' (meaning fix)", "explanation": "Action: 'repair' (sửa chữa). To fix what is broken or damaged. (Sửa chữa những gì đã bị hỏng hóc hoặc thiệt hại)." }
      ]
    }
  ]
};

// Listening Modules
export const UNIT1_LISTENING_DATA: ListeningData = {
  "module_id": "u1_listening",
  "title": "LISTENING: BRIDGING THE GAP",
  "unit_context": "Unit 1: Generation Gap",
  "audio_source": "assets/audio/u1_listening_monologue.mp3",
  "transcript": {
    "title": "My Experience with the Generation Gap",
    "speakers": ["Minh (Student)"],
    "content": "Hello everyone, my name is Minh. Today, I would like to share my personal experience with the generation gap. Like many teenagers, I love my parents, but we often struggle to understand each other. The biggest difference is in our lifestyles. My parents prefer traditional values and want me to focus only on studying to become a doctor. However, I am passionate about digital art and want to become a graphic designer. They also worry a lot about my use of technology. They think social media is a waste of time, while I see it as a way to connect and learn. These differences used to cause many arguments. But lately, I realized that getting angry doesn't help. I started to sit down and explain my viewpoints calmly. I also try to listen to their worries. I think the key to bridging this gap is mutual respect. When parents and children respect each other's opinions, the family bond becomes much stronger."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Minh says that he and his parents always understand each other perfectly.", "answer": false, "explanation": "Audio cue: 'struggle to understand each other'. They have difficulties, not perfect understanding. (Sai vì Minh nói họ phải đấu tranh để thấu hiểu lẫn nhau)." },
        { "id": 2, "question": "Minh's parents want him to pursue a career in medicine.", "answer": true, "explanation": "Audio cue: 'become a doctor'. Medicine is the field related to being a doctor. (Đúng vì cha mẹ muốn Minh trở thành bác sĩ)." },
        { "id": 3, "question": "Minh believes that social media is a complete waste of time.", "answer": false, "explanation": "Audio cue: 'way to connect and learn'. Only his parents think it's a waste. (Sai vì chỉ cha mẹ Minh nghĩ vậy, còn Minh coi đó là nơi học hỏi)." },
        { "id": 4, "question": "Minh realized that getting angry is not a good solution.", "answer": true, "explanation": "Audio cue: 'getting angry doesn't help'. He decided to explain things calmly instead. (Đúng vì Minh nhận thấy tức giận không giải quyết được vấn đề)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "The biggest difference between Minh and his parents is in their _______.", "answer": "lifestyles", "hint": "Refers to the way a person lives.", "explanation": "Audio phrase: 'difference is in our lifestyles' (phong cách sống). (Sự khác biệt lớn nhất nằm ở phong cách sống)." },
        { "id": 6, "sentence": "Minh is passionate about _______ art and wants to be a designer.", "answer": "digital", "hint": "Related to computers/technology.", "explanation": "Audio phrase: 'passionate about digital art' (nghệ thuật kỹ thuật số). (Minh đam mê nghệ thuật kỹ thuật số)." },
        { "id": 7, "sentence": "Minh tries to explain his _______ calmly to his parents.", "answer": "viewpoints", "hint": "Another word for opinions or perspectives.", "explanation": "Audio phrase: 'explain my viewpoints' (quan điểm). (Minh cố gắng giải thích quan điểm của mình)." },
        { "id": 8, "sentence": "He believes that mutual _______ is the key to bridging the gap.", "answer": "respect", "hint": "A feeling of deep admiration for someone.", "explanation": "Audio phrase: 'mutual respect' (sự tôn trọng lẫn nhau). (Sự tôn trọng lẫn nhau là chìa khóa để xóa nhòa khoảng cách)." }
      ]
    }
  ]
};

export const UNIT2_LISTENING_DATA: ListeningData = {
  "module_id": "u2_listening",
  "title": "LISTENING: MY ASEAN JOURNEY",
  "unit_context": "Unit 2: Vietnam and ASEAN",
  "audio_source": "assets/audio/u2_listening_monologue.mp3",
  "transcript": {
    "title": "My Experience at the ASEAN Youth Camp",
    "speakers": ["Quan (Student)"],
    "content": "Hi everyone, I'm Quan. Last summer, I had the amazing opportunity to join the ASEAN Youth Camp in Bangkok, Thailand. It was an unforgettable trip where I met friends from Singapore, Indonesia, and the Philippines. Our main goal was to learn about each other's cultures and build solidarity. I was very proud to introduce Vietnam's heritage, specifically the Imperial Citadel of Thang Long, to my new friends. We also learned a lot about local etiquette. For example, in many ASEAN countries, it is customary to take off your shoes before entering a home, and you should never touch someone's head because it is considered rude. Through this trip, I realized that even though we have different languages, we share many values. We promised to stay in touch and visit each other's countries in the future."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Quan joined the ASEAN Youth Camp in Vietnam last summer.", "answer": false, "explanation": "Audio cue: 'Bangkok, Thailand'. The camp was in Thailand, not Vietnam. (Sai vì hội trại diễn ra tại Băng Cốc, Thái Lan)." },
        { "id": 2, "question": "The main goal of the camp was to build solidarity among the youth.", "answer": true, "explanation": "Audio cue: 'build solidarity'. Solidarity is one of the primary objectives mentioned. (Đúng vì xây dựng sự đoàn kết là mục tiêu chính của hội trại)." },
        { "id": 3, "question": "Quan introduced the Imperial Citadel of Thang Long to his friends.", "answer": true, "explanation": "Audio cue: 'introduce Vietnam's heritage'. He specifically mentioned the Imperial Citadel. (Đúng vì Quân đã giới thiệu Hoàng thành Thăng Long với bạn bè)." },
        { "id": 4, "question": "Touching someone's head is considered polite in ASEAN countries.", "answer": false, "explanation": "Audio cue: 'considered rude'. Touching the head is offensive in many cultures there. (Sai vì hành động này bị coi là thô lỗ trong nhiều văn hóa ASEAN)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "Quan met friends from Singapore, Indonesia, and the _______.", "answer": "Philippines", "hint": "A country in Southeast Asia.", "explanation": "Audio list: Quan mentions friends from the Philippines. (Quân gặp gỡ bạn bè đến từ Phi-líp-pin)." },
        { "id": 6, "sentence": "They learned about local _______, such as removing shoes.", "answer": "etiquette", "hint": "Rules of polite behavior.", "explanation": "Audio phrase: 'local etiquette' (phép tắc xã giao). (Họ học về các phép tắc xã giao tại địa phương)." },
        { "id": 7, "sentence": "It is _______ to take off your shoes before entering a home.", "answer": "customary", "hint": "Usually done according to custom.", "explanation": "Audio phrase: 'it is customary' (thuộc về phong tục). (Việc cởi giày là một phong tục phổ biến)." },
        { "id": 8, "sentence": "Quan realized that ASEAN countries share many _______ despite different languages.", "answer": "values", "hint": "Important beliefs or standards.", "explanation": "Audio phrase: 'share many values' (giá trị). (Quân nhận ra các nước ASEAN chia sẻ nhiều giá trị chung)." }
      ]
    }
  ]
};

export const UNIT3_LISTENING_DATA: ListeningData = {
  "module_id": "u3_listening",
  "title": "LISTENING: MY GREEN PLEDGE",
  "unit_context": "Unit 3: Global Warming",
  "audio_source": "assets/audio/u3_listening_monologue.mp3",
  "transcript": {
    "title": "Small Steps to Save the Planet",
    "speakers": ["Lan (Student)"],
    "content": "Hello everyone, my name is Lan. I used to think that global warming was a distant problem, something that only happened at the North Pole. But last summer, my city experienced a terrible heatwave. It was so hot that we couldn't go outside for days. That scared me, so I decided to learn more. I realized that my daily activities contributed to my carbon footprint. So, I made some changes. First, I stopped using single-use plastic bags and bought a reusable water bottle. Second, instead of asking my dad to drive me to school, I started cycling. It keeps me healthy and produces zero emissions. At school, I also joined a project to plant more trees in our local park. I believe that if we all take small steps to protect the ecosystem, we can make a big difference."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Lan always believed that global warming was a serious problem near her home.", "answer": false, "explanation": "Audio cue: 'used to think... distant problem'. She didn't always see it as local. (Sai vì Lan từng nghĩ đó là vấn đề xa vời tận Bắc Cực)." },
        { "id": 2, "question": "A severe heatwave last summer made Lan change her mind.", "answer": true, "explanation": "Audio cue: 'experienced a terrible heatwave'. The heatwave was the turning point. (Đúng vì đợt nóng khủng khiếp đã khiến Lan thay đổi quan điểm)." },
        { "id": 3, "question": "Lan now travels to school by car to avoid the heat.", "answer": false, "explanation": "Audio cue: 'started cycling'. She chooses to cycle instead of going by car. (Sai vì Lan hiện tại đi học bằng xe đạp để bảo vệ môi trường)." },
        { "id": 4, "question": "Lan believes individual actions can create a positive impact.", "answer": true, "explanation": "Audio cue: 'take small steps... big difference'. She advocates for personal responsibility. (Đúng vì Lan tin rằng hành động nhỏ tạo nên sự khác biệt lớn)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "Lan realized her daily activities added to her _______ footprint.", "answer": "carbon", "hint": "The amount of CO2 released.", "explanation": "Term: 'carbon footprint' (dấu chân carbon). (Lan nhận ra các hoạt động hàng ngày tạo ra dấu chân carbon)." },
        { "id": 6, "sentence": "She stopped using single-use _______ bags.", "answer": "plastic", "hint": "A synthetic material.", "explanation": "Item: 'plastic bags' (túi nhựa). (Lan đã ngừng sử dụng các loại túi nhựa dùng một lần)." },
        { "id": 7, "sentence": "Lan joined a school project to plant _______ in the local park.", "answer": "trees", "hint": "Plants that provide oxygen.", "explanation": "Action: 'plant trees' (trồng cây). (Lan tham gia dự án trồng cây tại công viên địa phương)." },
        { "id": 8, "sentence": "We need to protect the _______ to save our planet.", "answer": "ecosystem", "hint": "A community of interacting organisms.", "explanation": "Term: 'ecosystem' (hệ sinh thái). (Chúng ta cần bảo vệ hệ sinh thái để cứu hành tinh)." }
      ]
    }
  ]
};

export const UNIT4_LISTENING_DATA: ListeningData = {
  "module_id": "u4_listening",
  "title": "LISTENING: RESTORING THE PAST",
  "unit_context": "Unit 4: World Heritage",
  "audio_source": "assets/audio/u4_listening_monologue.mp3",
  "transcript": {
    "title": "A Trip to the Imperial City",
    "speakers": ["Ba (Student)"],
    "content": "Hi everyone, I'm Ba. Last month, my history class took a field trip to the Complex of Hue Monuments in central Vietnam. Walking through the Imperial Citadel, I was amazed by the beautiful architecture, but I also felt sad seeing some parts lying in ruins. Our tour guide explained that wars and harsh weather had damaged many buildings over time. However, it was inspiring to see the restoration work going on. We saw experts carefully repairing the old walls and gates to bring them back to their original state. It made me realize that preserving our heritage is not easy; it takes a lot of time, money, and effort. As students, we can contribute by raising awareness. We should tell others about the value of these sites and never do things like littering or drawing on the walls."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Ba visited the Imperial Citadel with his family.", "answer": false, "explanation": "Audio cue: 'my history class'. He went with his classmates, not family. (Sai vì Ba đi tham quan cùng với lớp học lịch sử của mình)." },
        { "id": 2, "question": "Some parts of the Citadel were damaged by wars and weather.", "answer": true, "explanation": "Audio cue: 'status'. These were the reasons for the damage. (Đúng vì chiến tranh và thời tiết khắc nghiệt đã gây ra hư hại)." },
        { "id": 3, "question": "Restoring heritage sites is a quick and cheap process.", "answer": false, "explanation": "Audio cue: 'takes a lot of time, money, and effort'. Restoration is demanding. (Sai vì việc trùng tu đòi hỏi rất nhiều thời gian, tiền bạc và công sức)." },
        { "id": 4, "question": "Ba believes students should avoid drawing on the walls of heritage sites.", "answer": true, "explanation": "Audio cue: 'never do things like... drawing on the walls'. He promotes respect for the sites. (Đúng vì Ba khuyên không nên vẽ bậy lên tường di tích)." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "Ba felt sad seeing some parts of the Citadel lying in _______.", "answer": "ruins", "hint": "The remains of a destroyed building.", "explanation": "Vocabulary: 'ruins' (tàn tích/đống đổ nát). (Ba cảm thấy buồn khi thấy một phần kinh thành bị đổ nát)." },
        { "id": 6, "sentence": "Experts were carefully _______ the old walls and gates.", "answer": "repairing", "hint": "Fixing something broken.", "explanation": "Action: 'repairing' (sửa chữa/trùng tu). (Các chuyên gia đang cẩn thận sửa chữa lại tường thành)." },
        { "id": 7, "sentence": "Preserving heritage takes a lot of time and _______.", "answer": "effort", "hint": "Physical or mental energy.", "explanation": "Key word: 'effort' (công sức/nỗ lực). (Việc bảo tồn di sản tốn nhiều thời gian và công sức)." },
        { "id": 8, "sentence": "Students can help by raising _______ about the value of these sites.", "answer": "awareness", "hint": "Knowledge or perception of a situation.", "explanation": "Phrase: 'raising awareness' (nâng cao nhận thức). (Học sinh có thể giúp bằng cách nâng cao nhận thức của mọi người)." }
      ]
    }
  ]
};

// Pre-Writing Data
export const unit1PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["often", "clothes", "parents", "My", "judge", "my", "and", "hairstyle"],
    correct_sentence: "My parents often judge my clothes and hairstyle.",
    vietnamese_meaning: "Bố mẹ tôi thường phán xét quần áo và kiểu tóc của tôi."
  },
  {
    id: 2,
    scrambled: ["arguments", "curfew", "lead", "Strict", "can", "to", "often"],
    correct_sentence: "Strict curfew can often lead to arguments.",
    vietnamese_meaning: "Giờ giới nghiêm nghiêm ngặt thường có thể dẫn đến tranh cãi."
  }
];

export const unit2PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["famous", "scenery", "Ha Long Bay", "is", "picturesque", "for", "its"],
    correct_sentence: "Ha Long Bay is famous for its picturesque scenery.",
    vietnamese_meaning: "Vịnh Hạ Long nổi tiếng với phong cảnh đẹp như tranh vẽ."
  },
  {
    id: 2,
    scrambled: ["ancient", "walking", "was", "I", "town", "around", "the"],
    correct_sentence: "I was walking around the ancient town.",
    vietnamese_meaning: "Tôi đang đi dạo quanh khu phố cổ."
  }
];

export const unit3PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["city", "deserted", "Local", "people", "the", "tourists", "as", "arrived"],
    correct_sentence: "Local people deserted the city as tourists arrived.",
    vietnamese_meaning: "Người dân địa phương rời bỏ thành phố khi du khách đến."
  }
];

export const unit4PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["monument", "is", "both", "ancient", "and", "The", "well-known"],
    correct_sentence: "The monument is both ancient and well-known.",
    vietnamese_meaning: "Di tích này vừa cổ kính vừa nổi tiếng."
  }
];

// Practice Tests
export const UNIT1_PRACTICE_TEST: PracticeTestData = {
  module_id: "u1_practice_test",
  title: "Unit 1: GENERATION GAP AND INDEPENDENT LIFE",
  unit_context: "Unit 1: Generation Gap",
  type: "gamified_test",
  total_questions: 40,
  time_limit_minutes: 45,
  description: "Vocabulary (Family & Independence), Present Simple, Continuous & Stative Verbs",
  sections: [
    {
      "section_name": "Mixed Skills Assessment",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "The ______ is the difference in attitudes or behavior between younger and older age groups.", "options": ["generation gap", "school performance", "future career", "body image"], "answer": "generation gap", "explanation": "Key phrase: 'difference in attitudes... between younger and older' -> Generation gap (khoảng cách thế hệ). This refers to the lack of communication or understanding between different age groups. (Khoảng cách thế hệ nói về sự khác biệt quan điểm giữa người trẻ và người già)."},
        {"id": 2, "type": "multiple_choice", "question": "My parents are very ______. They have a lot of rules and expect me to follow them strictly.", "options": ["easy-going", "old-fashioned", "strict", "independent"], "answer": "strict", "explanation": "Key word: 'rules', 'follow them strictly' -> Strict (nghiêm khắc). It describes a person who makes sure that others follow rules exactly. (Nghiêm khắc là người luôn yêu cầu người khác tuân thủ các quy tắc)."},
        {"id": 3, "type": "multiple_choice", "question": "She is an ______ girl. She can cook, clean, and take care of herself without help.", "options": ["independent", "dependent", "old-fashioned", "unreliable"], "answer": "independent", "explanation": "Key phrase: 'take care of herself without help' -> Independent (tự lập). Being able to do things without relying on others. (Tự lập là có khả năng tự chăm sóc bản thân mà không cần giúp đỡ)."},
        {"id": 4, "type": "multiple_choice", "question": "I get some ______ from my parents every week to buy snacks or books.", "options": ["relationship", "pocket money", "manners", "trends"], "answer": "pocket money", "explanation": "Key word: 'buy snacks or books' -> Pocket money (tiền tiêu vặt). A small amount of money given regularly. (Tiền tiêu vặt là khoản tiền nhỏ được cho định kỳ để chi tiêu cá nhân)."},
        {"id": 5, "type": "multiple_choice", "question": "My grandmother is a bit ______. She doesn't like using smartphones or social media.", "options": ["trendy", "on trend", "old-fashioned", "reliable"], "answer": "old-fashioned", "explanation": "Key word: 'doesn't like smartphones' -> Old-fashioned (lỗi thời/cổ hủ). Preferring things from the past rather than modern things. (Cổ hủ là người thích các giá trị cũ hơn là các xu hướng hiện đại)."},
        {"id": 6, "type": "multiple_choice", "question": "It's important to have good ______ when you talk to older people.", "options": ["manners", "gaps", "breaks", "trends"], "answer": "manners", "explanation": "Key phrase: 'talk to older people' -> Good manners (cách hành xử tốt/có lễ phép). Ways of behaving that are considered polite. (Lễ phép là cách hành xử đúng mực và lịch thiệp với người khác)."},
        {"id": 7, "type": "multiple_choice", "question": "He is so ______. He only thinks about himself and never shares anything with others.", "options": ["unselfish", "reliable", "selfish", "powerful"], "answer": "selfish", "explanation": "Key phrase: 'only thinks about himself' -> Selfish (ích kỷ). Caring only about oneself. (Ích kỷ là người chỉ quan tâm đến bản thân mà không nghĩ cho người khác)."},
        {"id": 8, "type": "multiple_choice", "question": "We can always ______ on him because he is a very ______ person.", "options": ["rely / unreliable", "depend / independent", "rely / reliable", "relate / related"], "answer": "rely / reliable", "explanation": "Phrasal verb: 'Rely on' (tin tưởng). Adjective: 'Reliable' (đáng tin). A person you can trust to do what they say. (Tin tưởng ai đó vì họ là người đáng tin cậy)."},
        {"id": 9, "type": "multiple_choice", "question": "My mother often ______ me about cleaning my room, which makes me feel annoyed.", "options": ["sets", "nags", "carries on", "breaks"], "answer": "nags", "explanation": "Key word: 'annoyed' -> Next (cằn nhằn). To keep complaining or asking someone to do something. (Cằn nhằn là liên tục phàn nàn hoặc yêu cầu ai đó làm việc gì đó)."},
        {"id": 10, "type": "multiple_choice", "question": "Many students are worried about their ______ and want to find a good job.", "options": ["body image", "school performance", "future career", "generation gap"], "answer": "future career", "explanation": "Key phrase: 'find a good job' -> Future career (sự nghiệp tương lai). The series of jobs that a person has in a particular area of work. (Sự nghiệp tương lai liên quan đến công việc lâu dài sau này)."},
        {"id": 11, "type": "grammar", "question": "I ______ up at 6 o'clock every morning.", "options": ["wake", "wakes", "am waking", "watched"], "answer": "wake", "explanation": "Signal word: 'every morning' -> Present Simple for daily habits. (Thói quen hàng ngày dùng thì Hiện tại đơn)."},
        {"id": 12, "type": "grammar", "question": "Look! The bus ______ for Hồ Chí Minh City.", "options": ["leave", "leaves", "is leaving", "has left"], "answer": "is leaving", "explanation": "Signal: 'Look!' -> Action happening now (Present Continuous). (Hành động đang diễn ra dùng Hiện tại tiếp diễn)."},
        {"id": 13, "type": "grammar", "question": "We ______ to school by bus this week because our bikes are broken.", "options": ["don't go", "aren't going", "doesn't go", "isn't going"], "answer": "aren't going", "explanation": "Signal: 'this week' -> Temporary situation (Present Continuous). (Tình huống tạm thời dùng Hiện tại tiếp diễn)."},
        {"id": 14, "type": "grammar", "question": "______ you ______ swimming twice a week?", "options": ["Do / go", "Are / going", "Does / go", "Is / going"], "answer": "Do / go", "explanation": "Signal: 'twice a week' -> Frequency/habit (Present Simple). (Hỏi về tần suất/thói quen dùng Hiện tại đơn)."},
        {"id": 15, "type": "grammar", "question": "I ______ a film with my friends tonight. I've already bought the tickets.", "options": ["watch", "watches", "am watching", "watched"], "answer": "am watching", "explanation": "Context: 'already bought tickets' -> Planned future arrangement (Present Continuous). (Kế hoạch chắc chắn trong tương lai gần dùng Hiện tại tiếp diễn)."},
        {"id": 16, "type": "grammar", "question": "He ______ always ______ my computer without asking!", "options": ["is / using", "does / use", "has / used", "was / using"], "answer": "is / using", "explanation": "Structure: 'is always + V-ing' -> Complaining about an annoying habit. (Phàn nàn về thói quen gây khó chịu dùng Hiện tại tiếp diễn với always)."},
        {"id": 17, "type": "grammar", "question": "What ______ she ______ this evening?", "options": ["does / do", "is / doing", "do / do", "are / doing"], "answer": "is / doing", "explanation": "Context: 'this evening' -> Planned activity (Present Continuous). (Hỏi về kế hoạch tối nay dùng Hiện tại tiếp diễn)."},
        {"id": 18, "type": "grammar", "question": "Tuan ______ in Hà Nội with his relatives.", "options": ["live", "lives", "is living", "living"], "answer": "lives", "explanation": "Context: Permanent state/fact -> Present Simple. (Sự thật lâu dài hoặc ổn định dùng Hiện tại đơn)."},
        {"id": 19, "type": "grammar", "question": "I ______ my parents don't like my friends.", "options": ["am thinking", "think", "thinks", "thought"], "answer": "think", "explanation": "Rule: 'Think' (to believe) is a stative verb -> No continuous form. (Động từ trạng thái 'Think' khi mang nghĩa tin rằng/quan điểm không dùng tiếp diễn)."},
        {"id": 20, "type": "grammar", "question": "Tom ______ of hanging out with his friends this afternoon.", "options": ["thinks", "is thinking", "think", "are thinking"], "answer": "is thinking", "explanation": "Rule: 'Think of' (to consider) can be used in continuous form. (Động từ 'Think' khi mang nghĩa đang cân nhắc/suy nghĩ có thể dùng tiếp diễn)."},
        {"id": 21, "type": "multiple_choice", "question": "My parents and I often have ______ about my late-night study habits.", "options": ["arguments", "agreements", "supports", "concerns"], "answer": "arguments", "explanation": "Key word: 'late-night study habits' thường dẫn đến tranh cãi (arguments) giữa cha mẹ và con cái."},
        {"id": 22, "type": "multiple_choice", "question": "Being ______ means you can take care of yourself without depending on others.", "options": ["reliable", "independent", "selfish", "strict"], "answer": "independent", "explanation": "Định nghĩa của 'independent' (tự lập) là không phụ thuộc vào người khác."},
        {"id": 23, "type": "multiple_choice", "question": "I have to follow a ______ curfew of 9 PM every day.", "options": ["loose", "strict", "easy", "relaxed"], "answer": "strict", "explanation": "Curfew (giờ giới nghiêm) thường đi kèm với tính từ 'strict' (nghiêm khắc)."},
        {"id": 24, "type": "multiple_choice", "question": "My grandfather is very ______; he still prefers writing letters to using emails.", "options": ["modern", "trendy", "old-fashioned", "independent"], "answer": "old-fashioned", "explanation": "Thích viết thư tay thay vì email là biểu hiện của 'old-fashioned' (cổ hủ/truyền thống)."},
        {"id": 25, "type": "multiple_choice", "question": "The ______ refers to the lack of communication between different age groups.", "options": ["bridge", "generation gap", "link", "connection"], "answer": "generation gap", "explanation": "Sự thiếu giao tiếp giữa các thế hệ gọi là 'generation gap' (khoảng cách thế hệ)."},
        {"id": 26, "type": "multiple_choice", "question": "Parents should try to ______ their children's privacy.", "options": ["respect", "ignore", "break", "force"], "answer": "respect", "explanation": "Cha mẹ nên 'respect' (tôn trọng) sự riêng tư của con cái."},
        {"id": 27, "type": "grammar", "question": "We ______ to the cinema tonight. Do you want to join us?", "options": ["go", "are going", "goes", "gone"], "answer": "are going", "explanation": "Dùng hiện tại tiếp diễn (are going) để diễn tả một kế hoạch đã lên lịch sẵn."},
        {"id": 28, "type": "grammar", "question": "Listen! My sister ______ the piano in her room.", "options": ["plays", "is playing", "play", "played"], "answer": "is playing", "explanation": "Dấu hiệu 'Listen!' yêu cầu dùng thì hiện tại tiếp diễn (is playing)."},
        {"id": 29, "type": "grammar", "question": "I ______ that living in an extended family is beneficial.", "options": ["am believing", "believe", "believes", "believed"], "answer": "believe", "explanation": "Động từ chỉ trạng thái/quan điểm (believe) không chia ở thì tiếp diễn."},
        {"id": 30, "type": "grammar", "question": "How often ______ you ______ your grandparents?", "options": ["do/visit", "are/visiting", "does/visit", "is/visiting"], "answer": "do/visit", "explanation": "Câu hỏi về tần suất (How often) dùng thì hiện tại đơn."},
        {"id": 31, "type": "grammar", "question": "Nowadays, more and more teenagers ______ to be independent.", "options": ["want", "are wanting", "wants", "wanted"], "answer": "want", "explanation": "'Want' là động từ trạng thái, không dùng ở tiếp diễn ngay cả khi có 'nowadays'."},
        {"id": 32, "type": "grammar", "question": "My mom ______ always ______ about my messy room!", "options": ["is/nagging", "does/nag", "has/nagged", "was/nagging"], "answer": "is/nagging", "explanation": "Dùng hiện tại tiếp diễn với 'always' để phàn nàn về một thói quen gây khó chịu."},
        {"id": 33, "type": "grammar", "question": "The train ______ at 8 AM every morning.", "options": ["is leaving", "leaves", "leave", "left"], "answer": "leaves", "explanation": "Lịch trình tàu chạy cố định dùng thì hiện tại đơn."},
        {"id": 34, "type": "grammar", "question": "I ______ my homework at the moment.", "options": ["do", "am doing", "does", "did"], "answer": "am doing", "explanation": "'At the moment' là dấu hiệu của thì hiện tại tiếp diễn."},
        {"id": 35, "type": "grammar", "question": "Nuclear families ______ of only parents and children.", "options": ["consist", "are consisting", "consists", "consisted"], "answer": "consist", "explanation": "Sự thật hiển nhiên về gia đình hạt nhân dùng thì hiện tại đơn."},
        {"id": 36, "type": "grammar", "question": "What ______ you ______ about the new school rules?", "options": ["are/thinking", "do/think", "does/think", "is/thinking"], "answer": "do/think", "explanation": "Hỏi về ý kiến (think) dùng hiện tại đơn."},
        {"id": 37, "type": "grammar", "question": "Look at those clouds! It ______ to rain.", "options": ["starts", "is starting", "start", "started"], "answer": "is starting", "explanation": "Sự việc đang xảy ra ở thời điểm nói dựa trên bằng chứng trực tiếp."},
        {"id": 38, "type": "grammar", "question": "She ______ hard for her upcoming exams these days.", "options": ["studies", "is studying", "study", "studied"], "answer": "is studying", "explanation": "'These days' diễn tả hành động mang tính tạm thời, dùng hiện tại tiếp diễn."},
        {"id": 39, "type": "grammar", "question": "My father ______ coffee every morning before work.", "options": ["drinks", "is drinking", "drink", "drank"], "answer": "drinks", "explanation": "Thói quen hàng ngày (every morning) dùng hiện tại đơn."},
        {"id": 40, "type": "grammar", "question": "At present, the government ______ to help independent students.", "options": ["try", "is trying", "tries", "tried"], "answer": "is trying", "explanation": "'At present' là dấu hiệu của thì hiện tại tiếp diễn."}
      ]
    }
  ]
};

export const UNIT2_PRACTICE_TEST: PracticeTestData = {
  module_id: "u2_practice_test",
  title: "Unit 2: VIETNAM AND ASEAN",
  unit_context: "Unit 2: Vietnam and ASEAN",
  type: "gamified_test",
  total_questions: 40,
  time_limit_minutes: 45,
  description: "Pronunciation (-ed), Vocabulary (Culture/Geography) & Past Tenses",
  sections: [
    {
      "section_name": "Mixed Skills Assessment",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "Choose the word whose underlined part is pronounced differently: -ed ending", "options": ["stopped", "watched", "cleaned", "talked"], "answer": "cleaned", "explanation": "Pronunciation rule: 'cleaned' ends in /d/ because 'n' is voiced. Others end in /t/ after voiceless sounds /p, ch, k/. (Quy tắc đuôi -ed: 'cleaned' phát âm là /d/, còn lại là /t/)."},
        {"id": 2, "type": "multiple_choice", "question": "Choose the word whose underlined part is pronounced differently: -ed ending", "options": ["wanted", "needed", "visited", "played"], "answer": "played", "explanation": "Pronunciation rule: 'played' ends in /d/. Others end in /id/ after /t/ and /d/ sounds. (Quy tắc đuôi -ed: 'played' phát âm là /d/, còn lại là /id/ sau âm t và d)."},
        {"id": 3, "type": "multiple_choice", "question": "Choose the word whose underlined part is pronounced differently: -ed ending", "options": ["lived", "loved", "cooked", "joined"], "answer": "cooked", "explanation": "Pronunciation rule: 'cooked' ends in /t/ after voiceless /k/. Others end in /d/. (Quy tắc đuôi -ed: 'cooked' phát âm là /t/ sau âm k vô thanh, các từ còn lại là /d/)."},
        {"id": 4, "type": "multiple_choice", "question": "A ______ is a large hole in the side of a hill or under the ground.", "options": ["dune", "cave", "valley", "waterfall"], "answer": "cave", "explanation": "Definition: 'Large hole under the ground' -> Cave (hang động). (Hang động là một lỗ hổng lớn dưới lòng đất hoặc bên sườn núi)."},
        {"id": 5, "type": "multiple_choice", "question": "The Temple of Literature is a famous ______ attraction in Hanoi.", "options": ["tourist", "tour", "tourism", "touring"], "answer": "tourist", "explanation": "Collocation: 'Tourist attraction' (điểm thu hút khách du lịch). A place people visit for pleasure. (Điểm tham quan du lịch thu hút khách đến thưởng ngoạn)."},
        {"id": 6, "type": "multiple_choice", "question": "Hoi An Ancient Town is known for its ______ architecture.", "options": ["modern", "picturesque", "noisy", "high-tech"], "answer": "picturesque", "explanation": "Key word: 'Ancient Town' -> Picturesque (đẹp như tranh vẽ). Visually attractive, especially in an old-fashioned way. (Hội An nổi tiếng với vẻ đẹp cổ kính như trong tranh)."},
        {"id": 7, "type": "multiple_choice", "question": "People go to the pagoda to ______ Buddha.", "options": ["blame", "worship", "annoy", "confuse"], "answer": "worship", "explanation": "Context: 'pagoda' -> Worship (thờ cúng). To show strong feelings of respect for a god. (Mọi người đi chùa để thờ phụng hoặc bái lạy Đức Phật)."},
        {"id": 8, "type": "multiple_choice", "question": "In many cultures, a ______ is a common way to greet someone formally.", "options": ["handshake", "push", "jump", "hit"], "answer": "handshake", "explanation": "Context: 'greet formally' -> Handshake (cái bắt tay). Formal greeting custom. (Bắt tay là cách phổ biến để chào hỏi một cách trang trọng)."},
        {"id": 9, "type": "multiple_choice", "question": "It is considered ______ to point your finger at someone in some countries.", "options": ["acceptable", "social", "impolite", "picturesque"], "answer": "impolite", "explanation": "Context: 'point your finger' -> Impolite (bất lịch sự). Not showing good manners. (Hành động chỉ tay vào người khác bị coi là thiếu lịch sự ở nhiều nơi)."},
        {"id": 10, "type": "multiple_choice", "question": "Before entering a Japanese house, you should take ______ your shoes.", "options": ["away", "off", "in", "up"], "answer": "off", "explanation": "Phrasal verb: 'Take off' (cởi ra). Used for clothing or shoes. (Cởi giày ra trước khi vào nhà là một quy tắc xã giao)."},
        {"id": 11, "type": "multiple_choice", "question": "The Imperial City of Hue is a massive ______ with many palaces and temples.", "options": ["skyscraper", "citadel", "dune", "valley"], "answer": "citadel", "explanation": "Definition: 'Massive... with palaces and temples' -> Citadel (thành trì/kinh thành). (Kinh thành Huế là một công trình đồ sộ bao gồm nhiều cung điện)."},
        {"id": 12, "type": "word_form", "question": "She felt extremely ______ because she failed the exam. (DISAPPOINT)", "options": ["disappointing", "disappointment", "disappointed", "disappoints"], "answer": "disappointed", "explanation": "Grammar: -ed adjective for feelings of a person. (Tính từ đuôi -ed dùng để mô tả cảm xúc của con người: thất vọng)."},
        {"id": 13, "type": "word_form", "question": "The instructions were very ______, so I didn't know what to do. (CONFUSE)", "options": ["confused", "confusing", "confusion", "confuses"], "answer": "confusing", "explanation": "Grammar: -ing adjective for characteristics of a thing (instructions). (Tính từ đuôi -ing mô tả đặc điểm của sự vật: gây bối rối/khó hiểu)."},
        {"id": 14, "type": "grammar", "question": "We ______ to France last year.", "options": ["move", "moved", "were moving", "have moved"], "answer": "moved", "explanation": "Signal: 'last year' -> Past Simple for finished actions. (Thì Quá khứ đơn dùng cho hành động đã kết thúc trong quá khứ)."},
        {"id": 15, "type": "grammar", "question": "At 8 p.m. last night, I ______ TV while my sister was reading a book.", "options": ["watched", "was watching", "watch", "am watching"], "answer": "was watching", "explanation": "Signal: 'At 8 p.m. last night' -> Specific point in time (Past Continuous). (Hành động đang diễn ra tại thời điểm cụ thể trong quá khứ)."},
        {"id": 16, "type": "grammar", "question": "The light ______ out while we were having dinner.", "options": ["went", "was going", "goes", "has gone"], "answer": "went", "explanation": "Context: 'While we were having' -> Interrupted action (Past Simple). (Hành động xen vào một hành động đang diễn ra dùng Quá khứ đơn)."},
        {"id": 17, "type": "grammar", "question": "What ______ you doing when I called you yesterday?", "options": ["did", "are", "were", "was"], "answer": "were", "explanation": "Structure: 'What + was/were + S + V-ing?' -> Past Continuous. (Cấu ngữ câu hỏi thì Quá khứ tiếp diễn với chủ ngữ 'you')."},
        {"id": 18, "type": "grammar", "question": "He ______ his leg when he was playing football.", "options": ["break", "broke", "was breaking", "breaks"], "answer": "broke", "explanation": "Context: Sudden interruption -> Past Simple. (Hành động bất ngờ xảy ra và cắt ngang hành động khác dùng Quá khứ đơn)."},
        {"id": 19, "type": "grammar", "question": "While my mom was cooking, my dad ______ the car.", "options": ["washed", "washes", "was washing", "is washing"], "answer": "was washing", "explanation": "Context: Parallel actions in the past -> Both use Past Continuous. (Hai hành động xảy ra song song đồng thời dùng Quá khứ tiếp diễn)."},
        {"id": 20, "type": "grammar", "question": "I saw him at the park two days ______.", "options": ["ago", "last", "yesterday", "in"], "answer": "ago", "explanation": "Signal: 'two days ago' -> Time expression for Past Simple. (Dấu hiệu nhận biết thì Quá khứ đơn dùng cho khoảng thời gian trước hiện tại)."},
        {"id": 21, "type": "grammar", "question": "It was in 1995 ______ Vietnam became an official member of ASEAN.", "options": ["which", "that", "who", "when"], "answer": "that", "explanation": "Cấu trúc câu chẻ (Cleft sentence): 'It + is/was + thành phần nhấn mạnh + that...'. Nhấn mạnh mốc thời gian năm 1995."},
        {"id": 22, "type": "grammar", "question": "While we ______ about ASEAN history, the teacher showed us some old photos.", "options": ["talked", "were talking", "are talking", "have talked"], "answer": "were talking", "explanation": "Hành động đang xảy ra trong quá khứ (đang thảo luận) thì có hành động khác xen vào (giáo viên cho xem ảnh)."},
        {"id": 23, "type": "grammar", "question": "It is cultural diversity ______ makes ASEAN a unique region.", "options": ["who", "which", "that", "whom"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh chủ ngữ 'cultural diversity'. Cấu trúc: 'It is + Subject + that + V'."},
        {"id": 24, "type": "grammar", "question": "The students ______ a traditional dance when the guests arrived at the school.", "options": ["performed", "were performing", "are performing", "perform"], "answer": "were performing", "explanation": "Dùng quá khứ tiếp diễn để diễn tả hành động đang diễn ra tại một thời điểm trong quá khứ."},
        {"id": 25, "type": "grammar", "question": "It was in Bangkok ______ the ASEAN Declaration was signed in 1967.", "options": ["that", "which", "where", "there"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh trạng ngữ chỉ nơi chốn 'in Bangkok'. Luôn dùng 'that' sau thành phần nhấn mạnh."},
        {"id": 26, "type": "grammar", "question": "What ______ you ______ at 8 PM yesterday?", "options": ["did/do", "were/doing", "are/doing", "have/done"], "answer": "were/doing", "explanation": "Hỏi về hành động đang xảy ra tại một thời điểm xác định trong quá khứ (8 PM yesterday)."},
        {"id": 27, "type": "grammar", "question": "It was my teacher ______ encouraged me to join the ASEAN youth volunteer program.", "options": ["which", "that", "whom", "whose"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh tân ngữ/chủ ngữ chỉ người 'my teacher'. Dùng 'that' (hoặc 'who' trong văn nói)."},
        {"id": 28, "type": "grammar", "question": "Vietnam ______ the ASEAN summit for the first time in 1998.", "options": ["hosts", "hosted", "was hosting", "has hosted"], "answer": "hosted", "explanation": "Sự việc đã kết thúc trong quá khứ với mốc thời gian xác định (1998) dùng thì quá khứ đơn."},
        {"id": 29, "type": "grammar", "question": "I ______ a documentary about ASEAN when the power went out.", "options": ["watched", "was watching", "am watching", "watch"], "answer": "was watching", "explanation": "Hành động đang diễn ra (xem phim) thì bị cắt ngang bởi hành động khác (mất điện)."},
        {"id": 30, "type": "grammar", "question": "It is through cooperation ______ member states can solve regional problems.", "options": ["that", "which", "how", "what"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh phương thức 'through cooperation' (thông qua sự hợp tác)."},
        {"id": 31, "type": "grammar", "question": "They ______ the ASEAN Charter while they were attending the meeting in Singapore.", "options": ["discussed", "were discussing", "discuss", "are discussing"], "answer": "were discussing", "explanation": "Hai hành động song song hoặc một hành động kéo dài trong quá khứ dùng quá khứ tiếp diễn sau 'while'."},
        {"id": 32, "type": "grammar", "question": "It was in 2010 ______ Vietnam took the role of ASEAN Chair for the second time.", "options": ["when", "which", "that", "where"], "answer": "that", "explanation": "Tiếp tục củng cố cấu trúc câu chẻ nhấn mạnh thời gian với 'that'."},
        {"id": 33, "type": "grammar", "question": "When I saw her, she ______ a book about ASEAN cultural heritages.", "options": ["read", "was reading", "is reading", "reads"], "answer": "was reading", "explanation": "Hành động đang diễn ra tại thời điểm người nói nhìn thấy cô ấy trong quá khứ."},
        {"id": 34, "type": "grammar", "question": "It was for the ASEAN festival ______ we prepared these traditional costumes.", "options": ["that", "which", "why", "whom"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh mục đích 'for the ASEAN festival'."},
        {"id": 35, "type": "grammar", "question": "At this time last Sunday, we ______ a field trip to the Temple of Literature.", "options": ["took", "were taking", "are taking", "have taken"], "answer": "were taking", "explanation": "'At this time last Sunday' là thời điểm xác định trong quá khứ, dùng quá khứ tiếp diễn."},
        {"id": 36, "type": "grammar", "question": "It was Hoi An Ancient Town ______ was recognized as a World Heritage Site in 1999.", "options": ["who", "which", "that", "where"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh danh từ chỉ vật/địa điểm làm chủ ngữ."},
        {"id": 37, "type": "grammar", "question": "While the representative ______ the speech, some people were taking notes.", "options": ["delivered", "was delivering", "delivers", "is delivering"], "answer": "was delivering", "explanation": "Hai hành động xảy ra song song trong quá khứ."},
        {"id": 38, "type": "grammar", "question": "It is these young volunteers ______ are helping to promote ASEAN culture.", "options": ["which", "that", "whom", "whose"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh chủ ngữ số nhiều chỉ người."},
        {"id": 39, "type": "grammar", "question": "Yesterday morning, the students ______ a presentation about Vietnam's history.", "options": ["give", "gave", "were giving", "are giving"], "answer": "gave", "explanation": "Kể lại một sự việc đã xảy ra và kết thúc trong quá khứ."},
        {"id": 40, "type": "grammar", "question": "It was because of its beauty ______ Ha Long Bay was voted as one of the New Seven Wonders.", "options": ["which", "that", "why", "when"], "answer": "that", "explanation": "Câu chẻ nhấn mạnh nguyên nhân 'because of its beauty'."}
      ]
    }
  ]
};

export const UNIT3_PRACTICE_TEST: PracticeTestData = {
  module_id: "u3_practice_test",
  title: "Unit 3: GLOBAL WARMING AND ECOLOGICAL SYSTEMS",
  unit_context: "Unit 3: Global Warming",
  type: "gamified_test",
  total_questions: 40,
  time_limit_minutes: 45,
  description: "Vocabulary (Ecosystems & Weather), Phrasal Verbs & Word Forms",
  sections: [
    {
      "section_name": "Part 1: Ecosystems & Vocabulary",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "A ______ is a large area of land that has very little water and very few plants.", "options": ["jungle", "swamp", "desert", "pond"], "answer": "desert", "explanation": "Definition: 'Little water and few plants' -> Desert (sa mạc). (Sa mạc là vùng đất rộng lớn khô cằn và ít thực vật)."},
        {"id": 2, "type": "multiple_choice", "question": "The Amazon is the world's largest tropical ______.", "options": ["ocean", "jungle", "desert", "grassland"], "answer": "jungle", "explanation": "Key word: 'Amazon' -> Jungle (rừng nhiệt đới). Thick tropical forest. (Rừng Amazon là hệ sinh thái rừng nhiệt đới lớn nhất thế giới)."},
        {"id": 3, "type": "multiple_choice", "question": "Due to ______, the Earth's average temperature is rising every year.", "options": ["extreme weather", "global warming", "sea level", "ecosystem"], "answer": "global warming", "explanation": "Mechanism: 'Temperature is rising' -> Global warming (nóng lên toàn cầu). (Sự tăng dần nhiệt độ trung bình của trái đất gọi là nóng lên toàn cầu)."},
        {"id": 4, "type": "multiple_choice", "question": "Many species are in danger of ______ because their habitats are being destroyed.", "options": ["extinct", "extinction", "extincted", "extinctive"], "answer": "extinction", "explanation": "Phrase: 'In danger of extinction' (có nguy cơ tuyệt chủng). Noun needed after 'of'. (Loài sinh vật đứng trước nguy cơ biến mất hoàn toàn)."},
        {"id": 5, "type": "multiple_choice", "question": "A ______ is a long period of time when there is little or no rain.", "options": ["flood", "hurricane", "drought", "heatwave"], "answer": "drought", "explanation": "Definition: 'No rain' -> Drought (hạn hán). A long period of dry weather. (Hạn hán xảy ra khi một vùng không có mưa trong thời gian dài)."},
        {"id": 6, "type": "multiple_choice", "question": "When the ______ melt, the sea level will rise significantly.", "options": ["ice caps", "grasslands", "deserts", "ponds"], "answer": "ice caps", "explanation": "Mechanism: 'melt... sea level rise' -> Ice caps (chỏm băng). Giant blocks of ice melting adds water to oceans. (Khi các chỏm băng tan chảy, lượng nước đổ vào đại dương làm tăng mực nước biển)."},
        {"id": 7, "type": "multiple_choice", "question": "The heavy rain caused a ______ that buried several houses under mud and rocks.", "options": ["wildfire", "landslide", "heatwave", "drought"], "answer": "landslide", "explanation": "Definition: 'Mud and rocks slide down' -> Landslide (sạt lở đất). Often triggered by heavy rain. (Sạt lở đất là hiện tượng bùn đá đổ xuống, thường do mưa lớn gây ra)."},
        {"id": 8, "type": "multiple_choice", "question": "Animals and plants living in the ______ ecosystem are affected by plastic pollution.", "options": ["marine", "desert", "jungle", "grassland"], "answer": "marine", "explanation": "Context: 'affected by plastic in water' -> Marine ecosystem (hệ sinh thái biển). Related to the sea. (Hệ sinh thái biển bị đe dọa bởi rác thải nhựa)."},
        {"id": 9, "type": "multiple_choice", "question": "We should ______ plastic bottles and cans to protect the environment.", "options": ["desert", "recycle", "affect", "put off"], "answer": "recycle", "explanation": "Action: 'bottles and cans' -> Recycle (tái chế). To process used materials for reuse. (Tái chế rác thải giúp bảo vệ môi trường và tài nguyên)."},
        {"id": 10, "type": "multiple_choice", "question": "It is better to use ______ bags instead of plastic ones.", "options": ["recyclable", "reusable", "organic", "flooded"], "answer": "reusable", "explanation": "Action: 'instead of plastic' -> Reusable (có thể tái sử dụng). Bags that can be used many times. (Túi tái sử dụng giúp giảm thiểu rác thải nhựa một lần)."},
        {"id": 11, "type": "grammar", "question": "Please ______ the lights before you leave the room to save energy.", "options": ["put off", "put on", "get rid of", "take off"], "answer": "put off", "explanation": "Phrasal verb choice: Based on options, 'put off' is used here meaning 'turn off' (tắt thiết bị). (Tắt đèn khi rời khỏi phòng để tiết kiệm năng lượng)."},
        {"id": 12, "type": "grammar", "question": "The football match was ______ until next Sunday because of the hurricane.", "options": ["put on", "put off", "taken off", "gotten rid of"], "answer": "put off", "explanation": "Phrasal verb: 'Put off' (trì hoãn). Delaying an event. (Trận đấu bóng đá bị trì hoãn do bão nhiệt đới)."},
        {"id": 13, "type": "grammar", "question": "We need to ______ all the old furniture before moving to the new house.", "options": ["get rid of", "put on", "put off", "take away"], "answer": "get rid of", "explanation": "Phrasal verb: 'Get rid of' (loại bỏ/vứt bỏ). Removing unwanted items. (Cần loại bỏ đồ nội thất cũ trước khi chuyển nhà)."},
        {"id": 14, "type": "word_form", "question": "The streets were ______ after the heavy storm last night.", "options": ["flood", "flooding", "flooded", "floods"], "answer": "flooded", "explanation": "Grammar: Adjective 'flooded' (bị ngập) after 'be' verb. (Các đường phố bị ngập lụt sau trận bão đêm qua)."},
        {"id": 15, "type": "word_form", "question": "Parents' love for their children is often ______.", "options": ["condition", "conditional", "unconditionally", "unconditional"], "answer": "unconditional", "explanation": "Adjective: 'Unconditional' (vô điều kiện). Describing love without limits. (Tình yêu của cha mẹ thường là vô điều kiện)."},
        {"id": 16, "type": "word_form", "question": "How does pollution ______ our health?", "options": ["effect", "affect", "effective", "affective"], "answer": "affect", "explanation": "Verb: 'Affect' (tác động). Verb needed after helper verb 'does'. (Sự ô nhiễm tác động tiêu cực đến sức khỏe của chúng ta)."},
        {"id": 17, "type": "grammar", "question": "I ______ here for 15 minutes and I'm still waiting.", "options": ["was", "am", "have been", "had been"], "answer": "have been", "explanation": "Signal: 'for 15 minutes' and 'still waiting' -> Action continuing from past to present (Present Perfect). (Hành động bắt đầu từ quá khứ kéo dài đến hiện tại dùng Hiện tại hoàn thành)."},
        {"id": 18, "type": "grammar", "question": "Last week, the volunteers ______ 10 sea turtles.", "options": ["save", "saved", "have saved", "were saving"], "answer": "saved", "explanation": "Signal: 'Last week' -> Specific time in the past (Past Simple). (Thì Quá khứ đơn dùng cho mốc thời gian xác định)."},
        {"id": 19, "type": "grammar", "question": "So far, they ______ 10 sea turtles from the polluted beach.", "options": ["save", "saved", "have saved", "saving"], "answer": "have saved", "explanation": "Signal: 'So far' -> Unspecified time up to now (Present Perfect). (Dấu hiệu 'so far' cho biết hành động xảy ra tính đến thời điểm hiện tại)."},
        {"id": 20, "type": "grammar", "question": "______ you ever ______ to India?", "options": ["Did / go", "Have / been", "Were / been", "Have / gone"], "answer": "Have / been", "explanation": "Signal: 'ever' -> Asking about life experiences (Present Perfect). (Hỏi về trải nghiệm dùng cấu trúc 'Have you ever been...?')."},
        {"id": 21, "type": "grammar", "question": "The Earth's average temperature ______ by approximately 1 degree Celsius since the late 19th century.", "options": ["rose", "has risen", "is rising", "rises"], "answer": "has risen", "explanation": "Dấu hiệu 'since' yêu cầu dùng thì hiện tại hoàn thành (has risen) để nói về một sự thay đổi kéo dài từ quá khứ đến nay."},
        {"id": 22, "type": "grammar", "question": "Scientists ______ that global warming is primarily caused by human activities.", "options": ["proved", "have proved", "are proving", "prove"], "answer": "have proved", "explanation": "Dùng hiện tại hoàn thành (have proved) để nhấn mạnh kết quả của việc nghiên cứu vừa hoàn thành hoặc có tác động đến hiện tại."},
        {"id": 23, "type": "grammar", "question": "We ______ any plastic bags for our shopping so far this month.", "options": ["didn't use", "haven't used", "don't use", "aren't using"], "answer": "haven't used", "explanation": "Dấu hiệu 'so far' là đặc trưng của thì hiện tại hoàn thành (haven't used)."},
        {"id": 24, "type": "grammar", "question": "How many species ______ extinct due to climate change in the last decade?", "options": ["became", "have become", "are becoming", "become"], "answer": "have become", "explanation": "'In the last decade' (trong thập kỷ qua) dùng để chỉ một khoảng thời gian tính đến hiện tại, dùng hiện tại hoàn thành."},
        {"id": 25, "type": "grammar", "question": "My school ______ a green campaign to reduce carbon emissions recently.", "options": ["started", "has started", "starts", "is starting"], "answer": "has started", "explanation": "Dấu hiệu 'recently' (gần đây) yêu cầu dùng thì hiện tại hoàn thành."},
        {"id": 26, "type": "grammar", "question": "The government ______ new laws to protect the local ecological systems yet.", "options": ["didn't introduce", "hasn't introduced", "doesn't introduce", "isn't introducing"], "answer": "hasn't introduced", "explanation": "Dấu hiệu 'yet' trong câu phủ định yêu cầu dùng thì hiện tại hoàn thành."},
        {"id": 27, "type": "grammar", "question": "I ______ a member of the environmental club for two years.", "options": ["was", "have been", "am", "am being"], "answer": "have been", "explanation": "Dấu hiệu 'for + khoảng thời gian' dùng hiện tại hoàn thành để chỉ một trạng thái kéo dài từ quá khứ đến hiện tại."},
        {"id": 28, "type": "grammar", "question": "Extreme weather events ______ more frequent in Vietnam lately.", "options": ["became", "have become", "are becoming", "become"], "answer": "have become", "explanation": "Dấu hiệu 'lately' (dạo gần đây) yêu cầu dùng thì hiện tại hoàn thành."},
        {"id": 29, "type": "grammar", "question": "Many polar bears ______ their natural habitat because of melting ice caps.", "options": ["lost", "have lost", "are losing", "lose"], "answer": "have lost", "explanation": "Nhấn mạnh hậu quả ở hiện tại (mất môi trường sống) dùng hiện tại hoàn thành."},
        {"id": 30, "type": "grammar", "question": "______ you ever ______ of the 'Earth Hour' campaign?", "options": ["Did/hear", "Have/heard", "Do/hear", "Are/hearing"], "answer": "Have/heard", "explanation": "Dấu hiệu 'ever' dùng để hỏi về trải nghiệm tính đến thời điểm hiện tại."},
        {"id": 31, "type": "grammar", "question": "The level of sea water ______ significantly over the past few years.", "options": ["rose", "has risen", "is rising", "rises"], "answer": "has risen", "explanation": "'Over the past few years' là dấu hiệu nhận biết của thì hiện tại hoàn thành."},
        {"id": 32, "type": "grammar", "question": "They ______ enough trees to create a green belt around the city.", "options": ["planted", "have planted", "plant", "are planting"], "answer": "have planted", "explanation": "Nhấn mạnh kết quả của hành động đã hoàn thành tính đến hiện tại."},
        {"id": 33, "type": "grammar", "question": "Our teacher ______ us a very interesting documentary about global warming.", "options": ["showed", "has shown", "shows", "is showing"], "answer": "has shown", "explanation": "Dùng hiện tại hoàn thành khi không đề cập thời gian cụ thể, nhấn mạnh trải nghiệm học tập."},
        {"id": 34, "type": "grammar", "question": "Solar energy ______ more popular as a renewable energy source recently.", "options": ["became", "has become", "becomes", "is becoming"], "answer": "has become", "explanation": "Tiếp tục củng cố dấu hiệu 'recently' với thì hiện tại hoàn thành."},
        {"id": 35, "type": "grammar", "question": "We ______ all the light bulbs in our house with LED ones to save energy.", "options": ["replaced", "have replaced", "replace", "are replacing"], "answer": "have replaced", "explanation": "Hành động đã hoàn thành và để lại kết quả ở hiện tại (tiết kiệm điện)."},
        {"id": 36, "type": "grammar", "question": "The greenhouse effect ______ a major concern for environmentalists for decades.", "options": ["is", "has been", "was", "is being"], "answer": "has been", "explanation": "Dấu hiệu 'for + decades' (trong nhiều thập kỷ) dùng hiện tại hoàn thành."},
        {"id": 37, "type": "grammar", "question": "I ______ my project on ecological systems yet. I need more time.", "options": ["didn't finish", "hasn't finished", "haven't finished", "don't finish"], "answer": "haven't finished", "explanation": "Chủ ngữ 'I' đi với 'haven't' và dấu hiệu 'yet'."},
        {"id": 38, "type": "grammar", "question": "How long ______ the world ______ from the effects of global warming?", "options": ["did/suffer", "has/suffered", "does/suffer", "is/suffering"], "answer": "has/suffered", "explanation": "Dùng 'How long' để hỏi về một tình trạng kéo dài đến hiện tại."},
        {"id": 39, "type": "grammar", "question": "Deforestation ______ a lot of damage to the local environment so far.", "options": ["caused", "has caused", "causes", "is causing"], "answer": "has caused", "explanation": "Dấu hiệu 'so far' yêu cầu dùng hiện tại hoàn thành."},
        {"id": 40, "type": "grammar", "question": "The students ______ a lot of posters to raise awareness about ecological systems lately.", "options": ["made", "have made", "make", "are making"], "answer": "have made", "explanation": "Dấu hiệu 'lately' yêu cầu dùng thì hiện tại hoàn thành (have made)."}
      ]
    }
  ]
};

export const UNIT4_PRACTICE_TEST: PracticeTestData = {
  module_id: "u4_practice_test",
  title: "Unit 4: PRESERVING WORLD HERITAGE",
  unit_context: "Unit 4: World Heritage",
  type: "gamified_test",
  total_questions: 40,
  time_limit_minutes: 45,
  description: "Heritage Vocabulary, Construction Materials & Paired Conjunctions",
  sections: [
    {
      "section_name": "Mixed Skills Mastery",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "A ______ is a tower with a powerful light that guides ships at sea.", "options": ["castle", "monument", "lighthouse", "pyramid"], "answer": "lighthouse", "explanation": "Definition: 'Tower with light for ships' -> Lighthouse (ngọn hải đăng). (Ngọn hải đăng giúp dẫn đường cho tàu thuyền trên biển)."},
        {"id": 2, "type": "multiple_choice", "question": "Ha Long Bay is a famous ______ Site in Vietnam recognized by UNESCO.", "options": ["World Heritage", "Local Heritage", "Monumental", "Residential"], "answer": "World Heritage", "explanation": "Term: 'recognized by UNESCO' -> World Heritage (Di sản thế giới). (Vịnh Hạ Long được UNESCO công nhận là di sản văn hóa thế giới)."},
        {"id": 3, "type": "multiple_choice", "question": "We need to ______ our historical buildings for future generations.", "options": ["ruin", "preserve", "develop", "trade"], "answer": "preserve", "explanation": "Action: 'keep for future generations' -> Preserve (bảo tồn). To protect something from decay. (Cần bảo tồn các tòa nhà lịch sử cho thế hệ mai sau)."},
        {"id": 4, "type": "multiple_choice", "question": "The ______ of the ancient city include broken walls and destroyed temples.", "options": ["statue", "castle", "ruins", "terrace"], "answer": "ruins", "explanation": "Definition: 'Broken walls and destroyed parts' -> Ruins (tàn tích/phế tích). (Tàn tích là những phần còn sót lại của một công trình bị phá hủy)."},
        {"id": 5, "type": "multiple_choice", "question": "Many ancient statues were carved out of ______ or stone.", "options": ["steel", "concrete", "glass", "marble"], "answer": "marble", "explanation": "Material: 'carved out of' -> Marble (đá cẩm thạch). A common stone for statues. (Nhiều bức tượng cổ được tạc từ đá cẩm thạch)."},
        {"id": 6, "type": "multiple_choice", "question": "Sapa is famous for its beautiful green rice ______.", "options": ["dunes", "terraces", "valleys", "mountains"], "answer": "terraces", "explanation": "Feature: 'rice on hills' -> Rice terraces (ruộng bậc thang). Farming on slopes. (Sapa nổi tiếng with những thửa ruộng bậc thang tuyệt đẹp)."},
        {"id": 7, "type": "multiple_choice", "question": "The ______ of this new technology has improved communication.", "options": ["preservation", "development", "repair", "selection"], "answer": "development", "explanation": "Concept: 'new technology growth' -> Development (sự phát triển). The process of growing or changing. (Sự phát triển công nghệ mới giúp cải thiện giao tiếp)."},
        {"id": 8, "type": "multiple_choice", "question": "This bridge is made of reinforced ______ and steel.", "options": ["clay", "marble", "concrete", "glass"], "answer": "concrete", "explanation": "Material: 'reinforced... and steel' -> Concrete (bê tông). Concrete reinforced with steel bars. (Cây cầu này được làm từ bê tông cốt thép)."},
        {"id": 9, "type": "multiple_choice", "question": "The statue was so badly damaged that the harm was ______.", "options": ["reparable", "irreparable", "repaired", "repairable"], "answer": "irreparable", "explanation": "Adjective: 'badly damaged' -> Irreparable (không thể cứu vãn/sửa chữa). Damage that cannot be fixed. (Hư hại quá nặng đến mức không thể phục hồi được)."},
        {"id": 10, "type": "multiple_choice", "question": "Hoi An was an important ______ port in Southeast Asia centuries ago.", "options": ["trading", "developing", "residential", "communicative"], "answer": "trading", "explanation": "History: 'port for goods' -> Trading port (thương cảng). A place for buying and selling goods. (Hội An từng là một thương cảng sầm uất ở Đông Nam Á)."},
        {"id": 11, "type": "grammar", "question": "The monument is ______ ancient ______ well-known.", "options": ["either / or", "both / and", "neither / and", "not only / or"], "answer": "both / and", "explanation": "Paired conjunction: 'Both... and...' (vừa... vừa...). Used to link two positive qualities. (Di tích này vừa mang vẻ cổ kính vừa rất nổi tiếng)."},
        {"id": 12, "type": "grammar", "question": "Both the ancient city and the pyramid ______ from the first century.", "options": ["is", "was", "are", "has been"], "answer": "are", "explanation": "Rule: Subjects linked by 'Both... and' always take a plural verb (are). (Chủ ngữ nối bởi 'Both... and' luôn đi cùng động từ số nhiều)."},
        {"id": 13, "type": "grammar", "question": "Not only my brothers but also my dad ______ excited about the trip.", "options": ["are", "is", "were", "be"], "answer": "is", "explanation": "Rule: With 'Not only... but also', verb follows the second subject (my dad - singular). (Với cấu trúc này, động từ chia theo chủ ngữ gần nhất - số ít)."},
        {"id": 14, "type": "grammar", "question": "We can ______ go to the handicraft market ______ go to the museum.", "options": ["neither / nor", "both / and", "either / or", "not only / and"], "answer": "either / or", "explanation": "Paired conjunction: 'Either... or' (hoặc... hoặc...). Expressing a choice between two possibilities. (Chúng ta có thể chọn đi chợ hoặc đi bảo tàng)."},
        {"id": 15, "type": "grammar", "question": "Neither the teacher nor the volunteers ______ at the temple right now.", "options": ["is", "was", "are", "am"], "answer": "are", "explanation": "Rule: With 'Neither... nor', verb follows the second subject (the volunteers - plural). (Tương tự, động từ chia theo chủ ngữ gần nhất - số nhiều)."},
        {"id": 16, "type": "grammar", "question": "She ______ baked the cake herself ______ bought a bouquet of flowers.", "options": ["not only / but also", "either / nor", "both / or", "neither / but also"], "answer": "not only / but also", "explanation": "Paired conjunction: 'Not only... but also' (không chỉ... mà còn...). Linking two related actions. (Cô ấy không những tự làm bánh mà còn mua thêm hoa)."},
        {"id": 17, "type": "grammar", "question": "______ does the ancient city have a palace, but also three large temples.", "options": ["Not only", "Both", "Either", "Neither"], "answer": "Not only", "explanation": "Inversion: 'Not only' at start of sentence requires subject-verb inversion. (Khi 'Not only' đứng đầu câu sẽ gây ra hiện tượng đảo ngữ)."},
        {"id": 18, "type": "grammar", "question": "Either Nancy or you ______ the walking tour.", "options": ["book", "books", "booking", "has booked"], "answer": "book", "explanation": "Rule: Verb follows subject 'you' -> 'book'. (Động từ chia theo chủ ngữ 'you' nên dùng dạng nguyên thể)."},
        {"id": 19, "type": "grammar", "question": "He likes ______ the city ______ the country. He prefers the beach.", "options": ["both / and", "either / or", "neither / nor", "not only / but also"], "answer": "neither / nor", "explanation": "Paired conjunction: 'Neither... nor' (không... cũng không...). He likes neither because he prefers a third option (beach). (Anh ta không thích cả phố lẫn quê vì anh ta thích biển hơn)."},
        {"id": 20, "type": "grammar", "question": "I drank ______ beer ______ wine last night. I only had water.", "options": ["either / or", "both / and", "neither / nor", "not only / but also"], "answer": "neither / nor", "explanation": "Paired conjunction: 'Neither... nor'. He only had water, so zero beer and zero wine. (Chỉ uống nước lọc nên không uống cả bia lẫn rượu)."},
        {"id": 21, "type": "grammar", "question": "The local government wants to ______ preserve the ancient citadel ______ develop tourism.", "options": ["both / and", "either / or", "neither / nor", "not / but"], "answer": "both / and", "explanation": "Dùng 'both...and...' để kết nối hai hành động song song: vừa bảo tồn vừa phát triển."},
        {"id": 22, "type": "grammar", "question": "______ the students ______ their teacher are interested in visiting the My Son Sanctuary.", "options": ["Both / and", "Either / or", "Neither / nor", "Not only / but also"], "answer": "Both / and", "explanation": "Nhấn mạnh cả hai đối tượng (học sinh và giáo viên) đều quan tâm. Lưu ý động từ 'are' chia số nhiều."},
        {"id": 23, "type": "grammar", "question": "We can choose ______ to restore the old pagoda ______ to build a new museum nearby.", "options": ["either / or", "neither / nor", "both / and", "not only / but also"], "answer": "either / or", "explanation": "Dùng 'either...or...' để đưa ra sự lựa chọn giữa hai phương án."},
        {"id": 24, "type": "grammar", "question": "______ the local residents ______ the authorities agreed with the new demolition plan.", "options": ["Neither / nor", "Either / or", "Both / and", "Not / and"], "answer": "Neither / nor", "explanation": "Dùng 'neither...nor...' để phủ định cả hai: cả người dân và chính quyền đều không đồng ý."},
        {"id": 25, "type": "grammar", "question": "The site was ______ recognized as a natural heritage ______ praised for its cultural values.", "options": ["not only / but also", "either / or", "neither / nor", "both / but"], "answer": "not only / but also", "explanation": "Cấu trúc nhấn mạnh: không chỉ được công nhận là di sản thiên nhiên mà còn được khen ngợi về giá trị văn hóa."},
        {"id": 26, "type": "grammar", "question": "______ Trang An Scenic Landscape Complex ______ Ha Long Bay are located in Northern Vietnam.", "options": ["Both / and", "Either / or", "Neither / nor", "Not only / but also"], "answer": "Both / and", "explanation": "Kết nối hai địa danh cùng nằm ở miền Bắc Việt Nam."},
        {"id": 27, "type": "grammar", "question": "To protect the heritage, we should ______ limit the number of visitors ______ increase the entrance fees.", "options": ["either / or", "neither / nor", "both / but", "not / also"], "answer": "either / or", "explanation": "Đưa ra hai giải pháp lựa chọn để bảo vệ di sản."},
        {"id": 28, "type": "grammar", "question": "______ the old temple ______ the ancient bridge was destroyed during the heavy storm.", "options": ["Neither / nor", "Both / and", "Either / or", "Not only / but also"], "answer": "Neither / nor", "explanation": "Phủ định cả hai: cả ngôi đền và cây cầu đều không bị phá hủy (mang ý nghĩa may mắn)."},
        {"id": 29, "type": "grammar", "question": "Preserving world heritage helps ______ educate future generations ______ promote national pride.", "options": ["not only / but also", "either / or", "neither / nor", "both / but"], "answer": "not only / but also", "explanation": "Nhấn mạnh hai lợi ích của việc bảo tồn di sản."},
        {"id": 30, "type": "grammar", "question": "You can travel to Hue ______ by train ______ by airplane to visit the Imperial City.", "options": ["either / or", "neither / nor", "both / and", "not only / but also"], "answer": "either / or", "explanation": "Lựa chọn một trong hai phương tiện di chuyển."},
        {"id": 31, "type": "grammar", "question": "The project ______ focuses on restoration ______ emphasizes the importance of community involvement.", "options": ["not only / but also", "either / or", "neither / nor", "both / or"], "answer": "not only / but also", "explanation": "Nhấn mạnh dự án tập trung vào cả phục hồi và sự tham gia của cộng đồng."},
        {"id": 32, "type": "grammar", "question": "______ Hue Citadel ______ Hoi An Ancient Town is famous for its unique architecture.", "options": ["Both / and", "Either / or", "Neither / nor", "Not only / but also"], "answer": "Both / and", "explanation": "Cả hai địa danh đều nổi tiếng với kiến trúc độc đáo."},
        {"id": 33, "type": "grammar", "question": "______ lack of funds ______ poor management can lead to the deterioration of heritage sites.", "options": ["Either / or", "Neither / nor", "Both / and", "Not only / but also"], "answer": "Either / or", "explanation": "Một trong hai nguyên nhân (thiếu vốn hoặc quản lý kém) đều dẫn đến sự xuống cấp."},
        {"id": 34, "type": "grammar", "question": "I have ______ visited Phong Nha Cave ______ seen the beauty of Son Doong Cave.", "options": ["neither / nor", "either / or", "both / and", "not only / but also"], "answer": "neither / nor", "explanation": "Phủ định trải nghiệm: chưa đi Phong Nha và cũng chưa thấy vẻ đẹp của Sơn Đoòng."},
        {"id": 35, "type": "grammar", "question": "______ traditional music ______ folk dances are being preserved by the younger generation.", "options": ["Both / and", "Either / or", "Neither / nor", "Not only / but also"], "answer": "Both / and", "explanation": "Cả âm nhạc và vũ điệu truyền thống đều đang được bảo tồn."},
        {"id": 36, "type": "grammar", "question": "We should ______ raise awareness ______ take immediate action to save our world heritage.", "options": ["not only / but also", "either / or", "neither / nor", "both / but"], "answer": "not only / but also", "explanation": "Cần làm cả hai việc: nâng cao nhận thức và hành động ngay lập tức."},
        {"id": 37, "type": "grammar", "question": "______ the museum ______ the art gallery is open on Mondays.", "options": ["Neither / nor", "Either / or", "Both / and", "Not only / but also"], "answer": "Neither / nor", "explanation": "Cả bảo tàng và phòng triển lãm đều không mở cửa vào thứ Hai."},
        {"id": 38, "type": "grammar", "question": "The ancient carvings were ______ beautiful ______ historically significant.", "options": ["both / and", "either / or", "neither / nor", "not / but"], "answer": "both / and", "explanation": "Kết nối hai tính từ: vừa đẹp vừa có ý nghĩa lịch sử."},
        {"id": 39, "type": "grammar", "question": "You should ______ follow the tour guide ______ read the information boards carefully.", "options": ["either / or", "neither / nor", "both / but", "not only / also"], "answer": "either / or", "explanation": "Lời khuyên chọn một trong hai cách để tìm hiểu thông tin."},
        {"id": 40, "type": "grammar", "question": "It is ______ our duty ______ our privilege to protect these wonderful sites.", "options": ["not only / but also", "either / or", "neither / nor", "both / or"], "answer": "not only / but also", "explanation": "Nhấn mạnh bảo vệ di sản vừa là nhiệm vụ vừa là đặc quyền của chúng ta."}
      ]
    }
  ]
};

// Ranking Data Template (Empty values to be filled by App logic)
export const UNIT_RANKING_DATA: RankingData = {
  module_id: "unit_class_ranking",
  label: "Ranking Hub",
  vietnamese_label: "Bảng Xếp Hạng Lớp",
  icon: "trophy",
  unit_context: "Personal Summary Mode",
  total_students: 53,
  user_performance: {
    student_id: "",
    student_name: "",
    current_rank: 0,
    total_students: 53,
    total_score: 0,
    progress_percentage: 0,
    trend: "stable",
    message: ""
  },
  unit_ranks: [
    { unit_id: 'u1', unit_name: 'UNIT 1: GENERATION GAP', student_rank: 0, score: 0, max_score: 40 },
    { unit_id: 'u2', unit_name: 'UNIT 2: VIETNAM AND ASEAN', student_rank: 0, score: 0, max_score: 40 },
    { unit_id: 'u3', unit_name: 'UNIT 3: GLOBAL WARMING', student_rank: 0, score: 0, max_score: 40 },
    { unit_id: 'u4', unit_name: 'UNIT 4: WORLD HERITAGE', student_rank: 0, score: 0, max_score: 40 }
  ],
  top_students: [],
  nearby_competitors: []
};

// Error Correction Data
export const UNIT1_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u1_grammar_error_correction",
  title: "Error Stream (Find the Error)",
  description: "Find and correct the mistakes in the sentences related to Tenses and Stative Verbs.",
  questions: [
    {
      "id": 1,
      "sentence": "I [A] am thinking [B] that you [C] are right [D] about the generation gap.",
      "error_part": "A",
      "correction": "think",
      "explanation": "Stative verb rule: 'Think' when expressing an opinion (believing) cannot be continuous. (Động từ chỉ trạng thái 'think' mang nghĩa quan điểm không dùng tiếp diễn)."
    },
    {
      "id": 2,
      "sentence": "She [A] is looking [B] very tired [C] after [D] the long trip.",
      "error_part": "A",
      "correction": "looks",
      "explanation": "Linking verb rule: 'Look' as a linking verb (appearing) is usually not in continuous form. (Động từ nối 'look' chỉ vẻ bề ngoài không dùng tiếp diễn)."
    },
    {
      "id": 3,
      "sentence": "My parents [A] are owning [B] a large [C] house in [D] the countryside.",
      "error_part": "A",
      "correction": "own",
      "explanation": "Stative verb rule: 'Own' shows possession and is a stative verb. (Động từ chỉ sự sở hữu 'own' không dùng ở dạng tiếp diễn)."
    },
    {
      "id": 4,
      "sentence": "Normally, he [A] is going [B] to school [C] by bus, [D] but today he cycles.",
      "error_part": "A",
      "correction": "goes",
      "explanation": "Signal word: 'Normally' indicates a regular habit -> Present Simple. (Dấu hiệu 'normally' chỉ thói quen thường xuyên nên dùng Hiện tại đơn)."
    },
    {
      "id": 5,
      "sentence": "This soup [A] is tasting [B] delicious! [C] Who [D] cooked it?",
      "error_part": "A",
      "correction": "tastes",
      "explanation": "Stative verb rule: 'Taste' describing quality/flavor is a stative verb. (Động từ chỉ tri giác 'taste' mô tả tính chất món ăn dùng Hiện tại đơn)."
    }
  ]
};

export const UNIT2_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u2_grammar_error_correction",
  title: "Unit 2: Error Identification",
  description: "Find the mistake in each sentence (Past Simple, Past Continuous, Cleft Sentences)",
  questions: [
    {
      id: 1,
      sentence: "While we [A] were walking around Hoan Kiem Lake, we [B] see a group of [C] foreign [D] tourists.",
      error_part: "B",
      correction: "saw",
      explanation: "Rule: Interrupted action in the past -> Past Simple (saw). (Hành động bất chợt xen ngang hành động đang diễn ra dùng Quá khứ đơn)."
    },
    {
      id: 2,
      sentence: "It [A] was in Hanoi [B] where the 31st SEA Games [C] took [D] place.",
      error_part: "B",
      correction: "that",
      explanation: "Cleft structure: 'It was + adverbial + THAT'. (Cấu trúc câu chẻ nhấn mạnh trạng ngữ phải dùng 'that' thay vì 'where')."
    },
    {
      id: 3,
      sentence: "They [A] were listening to the presentation [B] when the electricity [C] was going [D] out.",
      error_part: "C",
      correction: "went",
      explanation: "Rule: Sudden past event ('electricity went out') uses Past Simple. (Sự việc xảy ra bất ngờ và chấm dứt trong quá khứ dùng Quá khứ đơn)."
    },
    {
      id: 4,
      sentence: "It was [A] my students [B] which actively [C] participated in the [D] cultural exchange.",
      error_part: "B",
      correction: "who",
      explanation: "Cleft structure: For people, use 'who' or 'that', not 'which'. (Câu chẻ nhấn mạnh danh từ chỉ người phải dùng 'who' hoặc 'that')."
    },
    {
      id: 5,
      sentence: "At this time [A] last week, we [B] prepared for the [C] English festival [D] at school.",
      error_part: "B",
      correction: "were preparing",
      explanation: "Rule: Specific past time ('At this time last week') uses Past Continuous. (Hành động đang xảy ra tại thời điểm cụ thể trong quá khứ dùng Quá khứ tiếp diễn)."
    }
  ]
};

export const UNIT3_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u3_grammar_error_correction",
  title: "Unit 3: Error Identification",
  description: "Distinguish between Present Perfect and Past Simple Tenses",
  questions: [
    {
      id: 1,
      sentence: "We [A] have visited our grandparents [B] in the countryside [C] two weeks [D] ago.",
      error_part: "A",
      correction: "visited",
      explanation: "Signal: 'two weeks ago' (mốc thời gian cụ thể) -> Past Simple. (Có thời gian xác định trong quá khứ phải dùng Quá khứ đơn)."
    },
    {
      id: 2,
      sentence: "She [A] has lived [B] in Ho Chi Minh City [C] since [D] five years.",
      error_part: "C",
      correction: "for",
      explanation: "Rule: Use 'for' for a period of time (five years). (Dùng 'for' cho khoảng thời gian và 'since' cho mốc thời gian)."
    },
    {
      id: 3,
      sentence: "[A] When [B] have you started [C] learning English? - [D] About 10 years ago.",
      error_part: "B",
      correction: "did you start",
      explanation: "Question rule: 'When' questions in the past use Past Simple. (Câu hỏi 'When' hỏi về thời điểm xác định dùng Quá khứ đơn)."
    },
    {
      id: 4,
      sentence: "Tom [A] didn't meet his family [B] since he [C] left [D] for the US.",
      error_part: "A",
      correction: "hasn't met",
      explanation: "Signal: 'since' indicates a duration up to now -> Present Perfect. (Hành động kéo dài từ quá khứ đến hiện tại dùng Hiện tại hoàn thành)."
    },
    {
      id: 5,
      sentence: "This is the [A] first time I [B] ate such [C] delicious [D] Pho in Hanoi.",
      error_part: "B",
      correction: "have eaten",
      explanation: "Structure: 'This is the first/second time... + Present Perfect'. (Cấu trúc 'Đây là lần đầu tiên' luôn đi cùng Hiện tại hoàn thành)."
    }
  ]
};

export const UNIT4_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u4_grammar_error_correction",
  title: "Unit 4: Error Identification",
  description: "Paired Conjunctions (Both...and, Not only...but also, Either...or, Neither...nor)",
  questions: [
    {
      id: 1,
      sentence: "[A] Both the husband [B] and the wife [C] wants to travel [D] to Da Lat.",
      error_part: "C",
      correction: "want",
      explanation: "Subject-Verb Agreement: 'Both... and' always takes a plural verb. (Chủ ngữ nối bởi 'Both... and' luôn chia động từ ở số nhiều)."
    },
    {
      id: 2,
      sentence: "You can [A] choose [B] either to go to the cinema [C] nor to stay [D] at home.",
      error_part: "C",
      correction: "or",
      explanation: "Paired conjunction rule: 'Either' goes with 'or', not 'nor'. (Sai cặp liên từ: 'Either' phải đi với 'or' để diễn tả sự lựa chọn)."
    },
    {
      id: 3,
      sentence: "[A] Not only the students [B] but also the teacher [C] are excited about [D] the trip.",
      error_part: "C",
      correction: "is",
      explanation: "Subject-Verb Agreement: Verb follows the second subject 'the teacher' (singular). (Động từ chia theo chủ ngữ gần nhất là số ít nên dùng 'is')."
    },
    {
      id: 4,
      sentence: "She is [A] neither beautiful [B] or intelligent, [C] but she is very [D] kind.",
      error_part: "B",
      correction: "nor",
      explanation: "Paired conjunction rule: 'Neither' goes with 'nor', not 'or'. (Sai cặp liên từ: 'Neither' đi với 'nor' mang nghĩa phủ định cả hai)."
    },
    {
      id: 5,
      sentence: "He is [A] both a [B] talented singer [C] and [D] acts very well.",
      error_part: "D",
      correction: "an actor",
      explanation: "Parallel structure: Both parts must be the same part of speech (noun). (Cấu trúc song hành: Sau 'both' là danh từ thì sau 'and' cũng phải là danh từ)."
    }
  ]
};

// Grammar Challenges
export const UNIT1_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u1_grammar_challenge",
  title: "GRAMMAR CHALLENGE",
  unit_context: "Unit 1: Generation Gap",
  description: "Test your knowledge of Present Tenses and Stative Verbs.",
  total_questions: 10,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "My parents ______ me to be home by 9 p.m. every day.", "options": ["expect", "are expecting", "expects", "is expecting"], "answer": "expect", "explanation": "Key word: 'every day' -> Present Simple for habits. (Thói quen hàng ngày hoặc sự thật hiển nhiên dùng Hiện tại đơn)." },
    { "id": 2, "type": "multiple_choice", "question": "I ______ that teenagers need more privacy.", "options": ["am thinking", "think", "thinks", "thought"], "answer": "think", "explanation": "Rule: 'Think' as an opinion is a stative verb -> No continuous form. (Động từ trạng thái chỉ quan điểm không chia ở dạng tiếp diễn)." },
    { "id": 3, "type": "multiple_choice", "question": "Look! The children ______ in the garden.", "options": ["play", "plays", "are playing", "played"], "answer": "are playing", "explanation": "Signal: 'Look!' -> Action happening right now (Present Continuous). (Dấu hiệu 'nhìn kìa' dùng cho hành động đang diễn ra tại thời điểm nói)." },
    { "id": 4, "type": "multiple_choice", "question": "She ______ very tired today. She needs some rest.", "options": ["seems", "is seeming", "seem", "seemed"], "answer": "seems", "explanation": "Rule: 'Seem' is a linking verb expressing state -> No continuous form. (Động từ nối 'seem' chỉ trạng thái không dùng ở tiếp diễn)." },
    { "id": 5, "type": "multiple_choice", "question": "We ______ of buying a new house next year.", "options": ["think", "are thinking", "thinks", "thought"], "answer": "are thinking", "explanation": "Rule: 'Think of' as a process of consideration can be continuous. (Động từ 'think' khi mang nghĩa đang cân nhắc có thể dùng tiếp diễn)." },
    { "id": 6, "type": "multiple_choice", "question": "Why ______ you ______ at me like that? Is there something on my face?", "options": ["do / look", "are / looking", "did / look", "have / looked"], "answer": "are / looking", "explanation": "Context: Asking about a current action -> Present Continuous. (Hành động đang diễn ra tại thời điểm nói nên dùng Hiện tại tiếp diễn)." },
    { "id": 7, "type": "multiple_choice", "question": "My father ______ working on weekends.", "options": ["isn't minding", "doesn't mind", "don't mind", "not mind"], "answer": "doesn't mind", "explanation": "Rule: 'Mind' is a stative verb -> Present Simple. (Động từ trạng thái 'mind' dùng Hiện tại đơn cho các sở thích/cảm xúc lâu dài)." },
    { "id": 8, "type": "multiple_choice", "question": "This soup ______ delicious! Can I have the recipe?", "options": ["tastes", "is tasting", "taste", "tasted"], "answer": "tastes", "explanation": "Rule: 'Taste' describing quality is a stative verb -> Present Simple. (Động từ tri giác mô tả tính chất món ăn dùng Hiện tại đơn)." },
    { "id": 9, "type": "multiple_choice", "question": "Normally, I ______ to school by bus, but today I am walking.", "options": ["go", "am going", "goes", "went"], "answer": "go", "explanation": "Signal: 'Normally' indicates a regular routine -> Present Simple. (Dấu hiệu 'thông thường' dùng cho thói quen dùng Hiện tại đơn)." },
    { "id": 10, "type": "multiple_choice", "question": "He ______ always ______ about his parents. It's really annoying!", "options": ["is / complaining", "does / complain", "did / complain", "has / complained"], "answer": "is / complaining", "explanation": "Rule: 'Always' with Present Continuous expresses annoyance. (Dùng tiếp diễn với 'always' để phàn nàn về một thói quen gây bực mình)." }
  ]
};

export const UNIT2_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u2_grammar_challenge",
  title: "Grammar Challenge",
  unit_context: "Unit 2: Vietnam and ASEAN",
  description: "Focus: Past Simple, Past Continuous & Cleft Sentences.",
  total_questions: 10,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "Vietnam ______ ASEAN in 1995.", "options": ["joined", "was joining", "joins", "has joined"], "answer": "joined", "explanation": "Signal: 'in 1995' (specific past time) -> Past Simple. (Sự việc đã hoàn thành tại một thời điểm xác định trong quá khứ)." },
    { "id": 2, "type": "multiple_choice", "question": "At 8 p.m. last night, I ______ a documentary about ASEAN.", "options": ["watched", "was watching", "watch", "am watching"], "answer": "was watching", "explanation": "Signal: 'At 8 p.m. last night' -> Specific point in past -> Past Continuous. (Hành động đang diễn ra tại một mốc thời gian cụ thể trong quá khứ)." },
    { "id": 3, "type": "multiple_choice", "question": "It was in Hanoi ______ the SEA Games took place.", "options": ["that", "where", "when", "which"], "answer": "that", "explanation": "Structure: Cleft sentence for emphasis -> 'It was... + THAT'. (Cấu trúc câu chẻ nhấn mạnh trạng ngữ luôn dùng 'that')." },
    { "id": 4, "type": "multiple_choice", "question": "We ______ dinner when the lights went out.", "options": ["had", "were having", "have", "are having"], "answer": "were having", "explanation": "Rule: Interrupted action in the past -> Past Continuous. (Hành động đang diễn ra thì bị hành động khác xen vào dùng Quá khứ tiếp diễn)." },
    { "id": 5, "type": "multiple_choice", "question": "It ______ the local people who helped the tourists.", "options": ["is", "was", "were", "are"], "answer": "was", "explanation": "Rule: Cleft sentence tense follows original verb 'helped' (past) -> 'was'. (Thì của câu chẻ phải tương ứng với thì của hành động chính)." },
    { "id": 6, "type": "multiple_choice", "question": "While my mother was cooking, my father ______ the newspaper.", "options": ["read", "was reading", "is reading", "reads"], "answer": "was reading", "explanation": "Rule: Simultaneous past actions with 'While' -> Both Past Continuous. (Hai hành động xảy ra song song đồng thời dùng Quá khứ tiếp diễn)." },
    { "id": 7, "type": "multiple_choice", "question": "It is the traditional costume ______ she likes best.", "options": ["that", "who", "whom", "where"], "answer": "that", "explanation": "Structure: Cleft sentence emphasizing an object -> 'It is... + THAT'. (Câu chẻ nhấn mạnh tân ngữ chỉ vật dùng 'that')." },
    { "id": 8, "type": "multiple_choice", "question": "He ______ to Singapore for a meeting last week.", "options": ["travels", "traveled", "was traveling", "has traveled"], "answer": "traveled", "explanation": "Signal: 'last week' -> Finished past action -> Past Simple. (Mốc thời gian đã qua trong quá khứ dùng Quá khứ đơn)." },
    { "id": 9, "type": "multiple_choice", "question": "It was my close friend ______ sent me this postcard.", "options": ["which", "who", "whom", "whose"], "answer": "who", "explanation": "Structure: Cleft sentence emphasizing a person -> Use 'who' or 'that'. (Câu chẻ nhấn mạnh chủ ngữ chỉ người dùng 'who')." },
    { "id": 10, "type": "multiple_choice", "question": "What were you doing when I ______ you yesterday?", "options": ["call", "called", "was calling", "am calling"], "answer": "called", "explanation": "Rule: Short interrupting action in the past -> Past Simple. (Hành động cắt ngang một hành động khác dùng Quá khứ đơn)." }
  ]
};

export const UNIT3_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u3_grammar_challenge",
  title: "Grammar Challenge",
  unit_context: "Unit 3: Global Warming",
  description: "Focus: Present Perfect vs Past Simple.",
  total_questions: 1,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "We _______ (clean) up the beach since early morning.", "options": ["cleaned", "have cleaned", "clean", "are cleaning"], "answer": "have cleaned", "explanation": "Signal: 'since' (kể từ khi) -> Action started in past and continues -> Present Perfect. (Hành động bắt đầu trong quá khứ kéo dài đến hiện tại dùng Hiện tại hoàn thành)." }
  ]
};

export const UNIT4_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u4_grammar_challenge",
  title: "Grammar Challenge",
  unit_context: "Unit 4: World Heritage",
  description: "Focus: Paired Conjunctions & Compound Nouns.",
  total_questions: 1,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "_______ the teacher and the students are visiting the museum.", "options": ["Both", "Either", "Neither", "Not only"], "answer": "Both", "explanation": "Rule: 'Both... and' is followed by a plural verb 'are'. (Cấu trúc 'Cả A và B' luôn đi cùng động từ chia ở số nhiều)." }
  ]
};

// Word Form Data
export const UNIT1_WORD_FORMS: WordFormData = {
  module_id: "u1_word_forms",
  unit_context: "Unit 1: Generation Gap",
  forms: [
    {
      root_word: "Generate",
      derivatives: [
        { form: "Generation", type: "noun", meaning: "Thế hệ" },
        { form: "Generational", type: "adj", meaning: "Thuộc thế hệ" }
      ]
    },
    {
      root_word: "Depend",
      derivatives: [
        { form: "Independent", type: "adj", meaning: "Độc lập" },
        { form: "Independence", type: "noun", meaning: "Sự độc lập" },
        { form: "Dependable", type: "adj", meaning: "Đáng tin cậy" }
      ]
    },
    {
      root_word: "Reliable",
      derivatives: [
        { form: "Reliability", type: "noun", meaning: "Sự đáng tin cậy" },
        { form: "Rely", type: "verb", meaning: "Tin cậy, dựa vào" }
      ]
    },
    {
      root_word: "Decide",
      derivatives: [
        { form: "Decision", type: "noun", meaning: "Quyết định" },
        { form: "Decisive", type: "adj", meaning: "Quyết đoán" }
      ]
    },
    {
      root_word: "Honest",
      derivatives: [
        { form: "Honesty", type: "noun", meaning: "Sự trung thực" },
        { form: "Dishonest", type: "adj", meaning: "Không trung thực" }
      ]
    }
  ]
};

export const UNIT2_WORD_FORMS: WordFormData = {
  module_id: "u2_word_forms",
  unit_context: "Unit 2: Vietnam and ASEAN",
  forms: [
    {
      root_word: "Culture",
      derivatives: [
        { form: "Cultural", type: "adj", meaning: "Thuộc về văn hóa" },
        { form: "Cultured", type: "adj", meaning: "Có văn hóa, có học thức" }
      ]
    },
    {
      root_word: "Attract",
      derivatives: [
        { form: "Attraction", type: "noun", meaning: "Điểm thu hút, sự hấp dẫn" },
        { form: "Attractive", type: "adj", meaning: "Hấp dẫn, lôi cuốn" }
      ]
    },
    {
      root_word: "Polite",
      derivatives: [
        { form: "Politeness", type: "noun", meaning: "Sự lịch sự" },
        { form: "Impolite", type: "adj", meaning: "Bất lịch sự" }
      ]
    },
    {
      root_word: "Tradition",
      derivatives: [
        { form: "Traditional", type: "adj", meaning: "Truyền thống" },
        { form: "Traditionally", type: "adv", meaning: "Theo truyền thống" }
      ]
    },
    {
      root_word: "Modern",
      derivatives: [
        { form: "Modernise", type: "verb", meaning: "Hiện đại hóa" },
        { form: "Modernisation", type: "noun", meaning: "Sự hiện đại hóa" }
      ]
    }
  ]
};

export const UNIT3_WORD_FORMS: WordFormData = {
  module_id: "u3_word_forms",
  unit_context: "Unit 3: Global Warming",
  forms: [
    {
      root_word: "Warm",
      derivatives: [
        { form: "Warmth", type: "noun", meaning: "Sự ấm áp" },
        { form: "Warming", type: "adj/noun", meaning: "Sự làm nóng lên" }
      ]
    },
    { root_word: "Dry", derivatives: [{ form: "Drought", type: "noun", meaning: "Hạn hán" }] },
    { root_word: "Flood", derivatives: [{ form: "Flooded", type: "adj", meaning: "Bị ngập lụt" }] },
    { root_word: "Heat", derivatives: [{ form: "Heatwave", type: "noun", meaning: "Đợt nóng" }] },
    { root_word: "Extinct", derivatives: [{ form: "Extinction", type: "noun", meaning: "Sự tuyệt chủng" }] },
    { root_word: "Condition", derivatives: [{ form: "Conditional", type: "adj", meaning: "Có điều kiện" }, { form: "Unconditional", type: "adj", meaning: "Vô điều kiện" }] },
    { root_word: "Effect", derivatives: [{ form: "Affect", type: "verb", meaning: "Tác động" }, { form: "Effective", type: "adj", meaning: "Hiệu quả" }] },
    { root_word: "Forest", derivatives: [{ form: "Deforestation", type: "noun", meaning: "Nạn phá rừng" }] },
    { root_word: "Recycle", derivatives: [{ form: "Recyclable", type: "adj", meaning: "Có thể tái chế" }, { form: "Recycling", type: "noun", meaning: "Việc tái chế" }] },
    { root_word: "Reuse", derivatives: [{ form: "Reusable", type: "adj", meaning: "Có thể tái sử dụng" }] },
    { root_word: "Pollute", derivatives: [{ form: "Pollution", type: "noun", meaning: "Sự ô nhiễm" }, { form: "Pollutant", type: "noun", meaning: "Chất gây ô nhiễm" }] },
    { root_word: "Waste", derivatives: [{ form: "Wasteful", type: "adj", meaning: "Lãng phí" }] },
    { root_word: "Ice", derivatives: [{ form: "Icy", type: "adj", meaning: "Băng giá" }] }
  ]
};

export const UNIT4_WORD_FORMS: WordFormData = {
  module_id: "u4_word_forms",
  unit_context: "Unit 4: World Heritage",
  forms: [
    { root_word: "Preserve", derivatives: [{ form: "Preservation", type: "noun", meaning: "Sự bảo tồn" }, { form: "Preservative", type: "adj/noun", meaning: "Chất bảo quản" }] },
    { root_word: "Monument", derivatives: [{ form: "Monumental", type: "adj", meaning: "Mang tính kỷ niệm, đồ sộ" }] },
    { root_word: "Light", derivatives: [{ form: "Lighthouse", type: "noun", meaning: "Ngọn hải đăng" }] },
    { root_word: "Ruin", derivatives: [{ form: "Ruins", type: "noun", meaning: "Tàn tích" }] },
    { root_word: "Develop", derivatives: [{ form: "Development", type: "noun", meaning: "Sự phát triển" }, { form: "Developed", type: "adj", meaning: "Đã phát triển" }, { form: "Developing", type: "adj", meaning: "Đang phát triển" }] },
    { root_word: "Repair", derivatives: [{ form: "Reparable", type: "adj", meaning: "Có thể sửa chữa" }, { form: "Irreparable", type: "adj", meaning: "Không thể cứu vãn" }] },
    { root_word: "Communicate", derivatives: [{ form: "Communication", type: "noun", meaning: "Sự giao tiếp" }, { form: "Communicative", type: "adj", meaning: "Cởi mở" }] },
    { root_word: "Resident", derivatives: [{ form: "Residence", type: "noun", meaning: "Nơi cư trú" }, { form: "Residential", type: "adj", meaning: "Thuộc về khu dân cư" }] },
    { root_word: "Organise", derivatives: [{ form: "Organisation", type: "noun", meaning: "Tổ chức" }, { form: "Organised", type: "adj", meaning: "Ngăn nắp, có tổ chức" }] },
    { root_word: "Select", derivatives: [{ form: "Selection", type: "noun", meaning: "Sự lựa chọn" }, { form: "Selective", type: "adj", meaning: "Có chọn lọc" }] },
    { root_word: "Trade", derivatives: [{ form: "Trader", type: "noun", meaning: "Thương nhân" }, { form: "Trading", type: "noun", meaning: "Việc giao thương" }] },
    { root_word: "Bleach", derivatives: [{ form: "Coral bleaching", type: "noun", meaning: "Hiện tượng san hô tẩy trắng" }] },
    { root_word: "Fish", derivatives: [{ form: "Overfishing", type: "noun", meaning: "Đánh bắt quá mức" }] },
    { root_word: "Custom", derivatives: [{ form: "Customary", type: "adj", meaning: "Theo phong tục" }] }
  ]
};

// Course Data
export const COURSE_DATA: UnitData[] = [
  {
    id: "u1",
    title: "Unit 1: Generation Gap and Independent Life",
    vocab: [
      { id: 'u1-1', english: "Nuclear family", vietnamese: "Gia đình hạt nhân", example: "A family consisting of only parents and their children." },
      { id: 'u1-2', english: "Extended family", vietnamese: "Gia đình đa thế hệ", example: "A family that includes grandparents, aunts, uncles, and cousins." },
      { id: 'u1-3', english: "Generation gap", vietnamese: "Khoảng cách thế hệ", example: "The difference in attitudes and behavior between young and old people." },
      { id: 'u1-4', english: "Curfew", vietnamese: "Giờ giới nghiêm", example: "A rule that someone must be home by a specific time." },
      { id: 'u1-5', english: "Conflict", vietnamese: "Xung đột", example: "A serious disagreement or argument." },
      { id: 'u1-6', english: "Privacy", vietnamese: "Sự riêng tư", example: "The state of being free from public attention." },
      { id: 'u1-7', english: "Table manners", vietnamese: "Phép tắc ăn uống", example: "Having good table manners is important when dining with relatives." },
      { id: 'u1-8', english: "Conservative", vietnamese: "Bảo thủ", example: "My grandfather is quite conservative; he dislikes modern trends." },
      { id: 'u1-9', english: "Strict", vietnamese: "Nghiêm khắc", example: "Expecting people to obey rules completely." },
      { id: 'u1-10', english: "Independent", vietnamese: "Tự lập", example: "Confident and able to do things by oneself." },
      { id: 'u1-11', english: "Viewpoints", vietnamese: "Quan điểm", example: "We should respect the different viewpoints and opinions of each family member." },
      { id: 'u1-12', english: "Follow in footsteps", vietnamese: "Theo bước chân (nối nghiệp)", example: "He decided to follow in his father's footsteps and become a teacher." },
      { id: 'u1-13', english: "Soft skills", vietnamese: "Kỹ năng mềm", example: "Parents usually worry about their children's lack of soft skills." },
      { id: 'u1-14', english: "Childcare", vietnamese: "Chăm sóc trẻ em", example: "Who is responsible for childcare and housework in your family?" },
      { id: 'u1-15', english: "Impose", vietnamese: "Áp đặt", example: "Parents should avoid trying to impose their opinions on their children." }
    ],
    grammar: { topic: "Present Tenses & Stative Verbs", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "I have a conflict with my parents.", translation: "Tôi có xung đột với bố mẹ mình.", focus: "Consonants" },
        { text: "They are very conservative.", translation: "Họ rất bảo thủ.", focus: "Vowels" },
        { text: "I want to be independent.", translation: "Tôi muốn được độc lập.", focus: "Word Stress" }
      ],
      interview: [
        { question: "How do you resolve conflicts with your parents?", keywords: ["talk", "understand", "listen", "respect"] },
        { question: "Do you live in a nuclear or extended family?", keywords: ["nuclear", "extended", "grandparents", "parents"] }
      ]
    },
    writing: { topic: "Generation Gap", prompt: "Write causes of generation gap.", preWriting: unit1PreWriting },
    reading: UNIT1_READING_DATA,
    listening: UNIT1_LISTENING_DATA
  },
  {
    id: "u2",
    title: "Unit 2: Vietnam and ASEAN",
    vocab: [
      { id: 'v2-1', english: "Cave", vietnamese: "Hang động", example: "Phong Nha is a famous cave in Vietnam." },
      { id: 'v2-2', english: "Dune", vietnamese: "Đụn cát", example: "Mui Ne is famous for its white and red sand dunes." },
      { id: 'v2-3', english: "Valley", vietnamese: "Thung lũng", example: "The valley was covered in a thick mist." },
      { id: 'v2-4', english: "Architecture", vietnamese: "Công trình kiến trúc", example: "I admire the ancient architecture of the temple." },
      { id: 'v2-5', english: "Tourist attraction", vietnamese: "Địa điểm tham quan du lịch", example: "Ha Long Bay is a major tourist attraction." },
      { id: 'v2-6', english: "Worship", vietnamese: "Thờ cúng, tôn thờ", example: "People come here to worship their ancestors." },
      { id: 'v2-7', english: "Cathedral", vietnamese: "Nhà thờ lớn", example: "Notre-Dame is a famous cathedral in Paris." },
      { id: 'v2-8', english: "Citadel", vietnamese: "Thành trì", example: "The Imperial Citadel of Thang Long is a UNESCO site." },
      { id: 'v2-9', english: "Pagoda", vietnamese: "Chùa", example: "Bai Dinh is the largest pagoda in Vietnam." },
      { id: 'v2-10', english: "Tomb", vietnamese: "Lăng mộ", example: "Many tourists visit the Royal Tombs in Hue." },
      { id: 'v2-11', english: "Crowded", vietnamese: "Đông đúc", example: "The city center is always crowded during the holidays." },
      { id: 'v2-12', english: "Historical", vietnamese: "Có liên quan đến lịch sử", example: "We visited many historical sites in Hanoi." },
      { id: 'v2-13', english: "Modern", vietnamese: "Hiện đại", example: "The hotel has a very modern design." },
      { id: 'v2-14', english: "Picturesque", vietnamese: "Đẹp như tranh, cổ kính", example: "The village is situated in a picturesque setting." },
      { id: 'v2-15', english: "Traditional", vietnamese: "Truyền thống", example: "Ao Dai is the traditional dress of Vietnam." },
      { id: 'v2-16', english: "Etiquette", vietnamese: "Nghi thức, phép tắc xã giao", example: "Local etiquette is important to understand when traveling." },
      { id: 'v2-17', english: "Social", vietnamese: "Xã hội", example: "She is a very social person who loves meeting new people." },
      { id: 'v2-18', english: "Accept", vietnamese: "Chấp nhận", example: "He decided to accept the challenge." },
      { id: 'v2-19', english: "Annoyed", vietnamese: "Khó chịu, bực mình", example: "I was annoyed by the loud noise." },
      { id: 'v2-20', english: "Anxious", vietnamese: "Lo âu, lo lắng", example: "She felt anxious about the upcoming exam." },
      { id: 'v2-21', english: "Confused", vietnamese: "Khó hiểu, lúng túng", example: "The instructions were so unclear that I felt confused." },
      { id: 'v2-22', english: "Disappointed", vietnamese: "Thất vọng", example: "He was disappointed that he didn't win the prize." },
      { id: 'v2-23', english: "ASEAN", vietnamese: "Hiệp hội các quốc gia ĐNA", example: "Vietnam became a member of ASEAN in 1995." },
      { id: 'v2-24', english: "Charter", vietnamese: "Hiến chương", example: "The ASEAN Charter is a legal agreement among the member states." },
      { id: 'v2-25', english: "Identity", vietnamese: "Bản sắc", example: "The motto is 'One Vision, One Identity, One Community'." },
      { id: 'v2-26', english: "Solidarity", vietnamese: "Đoàn kết", example: "ASEAN members work together in solidarity." },
      { id: 'v2-27', english: "Diverse", vietnamese: "Đa dạng", example: "The region has a diverse culture and religion." },
      { id: 'v2-28', english: "Integrate", vietnamese: "Hội nhập", example: "We want to integrate into the global economy." },
      { id: 'v2-29', english: "Cooperation", vietnamese: "Hợp tác", example: "ASEAN focuses on economic cooperation." },
      { id: 'v2-30', english: "Stability", vietnamese: "Sự ổn định", example: "A main goal is to maintain regional stability." }
    ],
    grammar: { topic: "Past Tenses & Cleft Sentences", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "Hoi An is a World Heritage Site.", translation: "Hội An là di sản thế giới.", focus: "Vowel sounds" },
        { text: "I love the local cuisine.", translation: "Tôi yêu ẩm thực địa phương.", focus: "Intonation" },
        { text: "The architecture is stunning.", translation: "Kiến trúc thật lộng lẫy.", focus: "Word stress" }
      ],
      interview: [
        { question: "What is your favorite Vietnamese landmark?", keywords: ["landmark", "history", "beautiful", "visit"] },
        { question: "Have you ever visited a Citadel?", keywords: ["citadel", "imperial", "Hue", "history"] }
      ]
    },
    writing: { topic: "Cultural Heritage", prompt: "Write about a famous landmark.", preWriting: unit2PreWriting },
    reading: UNIT2_READING_DATA,
    listening: UNIT2_LISTENING_DATA
  },
  {
    id: "u3",
    title: "Unit 3: Global Warming and Ecological Systems",
    vocab: [
      { id: 'u3-1', english: "Desert", vietnamese: "Sa mạc", example: "The Sahara is the largest hot desert in the world." },
      { id: 'u3-2', english: "Ecosystem", vietnamese: "Hệ sinh thái", example: "Protecting the ecosystem is vital for our planet's future." },
      { id: 'u3-3', english: "Global warming", vietnamese: "Sự nóng lên toàn cầu", example: "Scientists agree that global warming is a major threat." },
      { id: 'u3-4', english: "Grassland", vietnamese: "Đồng cỏ", example: "The vast grassland provides food for many wild animals." },
      { id: 'u3-5', english: "Jungle", vietnamese: "Rừng nhiệt đới", example: "The explorers spent weeks trekking through the dense jungle." },
      { id: 'u3-6', english: "Swamp", vietnamese: "Đầm lầy", example: "Many unique species live in the coastal swamp areas." },
      { id: 'u3-7', english: "Conditions", vietnamese: "Điều kiện (sống)", example: "Harsh weather conditions can make travel dangerous." },
      { id: 'u3-8', english: "Effect", vietnamese: "Sự tác động, ảnh hưởng", example: "Pollution has a negative effect on human health." },
      { id: 'u3-9', english: "Affect", vietnamese: "Tác động, ảnh hưởng", example: "Climate change will affect agriculture worldwide." },
      { id: 'u3-10', english: "Extinct", vietnamese: "Tuyệt chủng", example: "The dodo is an example of an extinct bird." },
      { id: 'u3-11', english: "Extinction", vietnamese: "Sự tuyệt chủng", example: "Habitat loss is a primary cause of animal extinction." },
      { id: 'u3-12', english: "Extreme weather", vietnamese: "Thời tiết khắc nghiệt", example: "Extreme weather events like floods are becoming more frequent." },
      { id: 'u3-13', english: "Marine", vietnamese: "Thuộc biển", example: "Marine biology is the study of organisms in the ocean." },
      { id: 'u3-14', english: "Drought", vietnamese: "Hạn hán", example: "The long drought led to a severe water shortage." },
      { id: 'u3-15', english: "Flood", vietnamese: "Lũ lụt", example: "Heavy rain caused the river to overflow and flood the town." },
      { id: 'u3-16', english: "Heatwave", vietnamese: "Đợt nóng", example: "During the heatwave, people were advised to stay indoors." },
      { id: 'u3-17', english: "Hurricane", vietnamese: "Bão nhiệt đới", example: "The hurricane caused massive destruction along the coast." },
      { id: 'u3-18', english: "Ice caps", vietnamese: "Các chỏm băng", example: "Melting ice caps contribute to rising sea levels." },
      { id: 'u3-19', english: "Landslide", vietnamese: "Sạt lở đất", example: "A sudden landslide blocked the mountain road." },
      { id: 'u3-20', english: "Sea level", vietnamese: "Mực nước biển", example: "Rising sea levels threaten low-lying coastal cities." },
      { id: 'u3-21', english: "Wildfire", vietnamese: "Cháy rừng", example: "A wildfire destroyed thousands of acres of forest land." },
      { id: 'u3-22', english: "Food waste", vietnamese: "Thức ăn thừa", example: "Reducing food waste is a key part of sustainable living." },
      { id: 'u3-23', english: "Get rid of", vietnamese: "Loại bỏ", example: "We should get rid of single-use plastics to help the environment." },
      { id: 'u3-24', english: "Organic", vietnamese: "Hữu cơ", example: "Many people prefer buying organic vegetables." },
      { id: 'u3-25', english: "Recycle", vietnamese: "Tái chế", example: "It is important to recycle glass and paper products." },
      { id: 'u3-26', english: "Reusable", vietnamese: "Có thể tái sử dụng", example: "Always bring a reusable bag when you go shopping." },
      { id: 'u3-27', english: "Put off", vietnamese: "Trì hoãn", example: "We shouldn't put off taking action on climate change." },
      { id: 'u3-28', english: "Put on", vietnamese: "Bật (thiết bị), mặc vào", example: "Please put on the light so we can see better." }
    ],
    grammar: { topic: "Present Perfect vs Past Simple", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "Global warming is a major threat.", translation: "Sự nóng lên toàn cầu là mối đe dọa chính.", focus: "Vowels" },
        { text: "We must protect the ecosystem.", translation: "Chúng ta phải bảo vệ hệ sinh thái.", focus: "Ending sounds" },
        { text: "Deforestation causes landslides.", translation: "Nạn phá rừng gây ra sạt lở đất.", focus: "S/Z ending" }
      ],
      interview: [
        { question: "How can we reduce food waste?", keywords: ["reuse", "recycle", "compost", "buy less"] },
        { question: "What are the effects of rising sea levels?", keywords: ["flood", "coastal", "environment", "global warming"] }
      ]
    },
    writing: { topic: "Environment", prompt: "Write about global warming.", preWriting: unit3PreWriting },
    reading: UNIT3_READING_DATA,
    listening: UNIT3_LISTENING_DATA
  },
  {
    id: "u4",
    title: "Unit 4: World Heritage",
    vocab: [
      { id: 'u4-1', english: "World Heritage Site", vietnamese: "Di sản thế giới", example: "Ha Long Bay was recognized as a World Heritage Site by UNESCO." },
      { id: 'u4-2', english: "Castle", vietnamese: "Lâu đài", example: "The royal family lives in a magnificent castle." },
      { id: 'u4-3', english: "Citadel", vietnamese: "Thành lũy, hoàng thành", example: "The Imperial Citadel of Thang Long is a historic site in Hanoi." },
      { id: 'u4-4', english: "Lighthouse", vietnamese: "Ngọn hải đăng", example: "The lighthouse guided ships safely to the shore." },
      { id: 'u4-5', english: "Monument", vietnamese: "Công trình kỷ niệm, di tích", example: "A monument was built to honor the heroes of the war." },
      { id: 'u4-6', english: "Pyramid", vietnamese: "Kim tự tháp", example: "The Great Pyramid of Giza is one of the Seven Wonders of the Ancient World." },
      { id: 'u4-7', english: "Statue", vietnamese: "Bức tượng", example: "A large bronze statue stands in the center of the square." },
      { id: 'u4-8', english: "Terrace", vietnamese: "Ruộng bậc thang", example: "The rice terraces in Mu Cang Chai are stunningly beautiful." },
      { id: 'u4-9', english: "Preserve", vietnamese: "Bảo tồn", example: "It is important to preserve our cultural traditions." },
      { id: 'u4-10', english: "Preservation", vietnamese: "Sự bảo tồn", example: "The preservation of wildlife is a global concern." },
      { id: 'u4-11', english: "Repair", vietnamese: "Sửa chữa, trùng tu", example: "Workers are trying to repair the damaged bridge." },
      { id: 'u4-12', english: "Restoration", vietnamese: "Sự phục dựng, trùng tu", example: "The restoration of the temple took many years to complete." },
      { id: 'u4-13', english: "Restore", vietnamese: "Phục dựng, khôi phục", example: "They hope to restore the old building to its original beauty." },
      { id: 'u4-14', english: "Ruins", vietnamese: "Tàn tích, đống đổ nát", example: "The ruins of the ancient city attract many tourists." },
      { id: 'u4-15', english: "Archaeological", vietnamese: "Thuộc khảo cổ học", example: "Archaeological excavations revealed a lost civilization." },
      { id: 'u4-16', english: "Excavation", vietnamese: "Sự khai quật", example: "The excavation site is protected by guards." },
      { id: 'u4-17', english: "Intangible", vietnamese: "Phi vật thể", example: "Music and folk tales are forms of intangible heritage." },
      { id: 'u4-18', english: "Tangible", vietnamese: "Hữu hình, vật thể", example: "Monuments and artifacts are tangible pieces of history." },
      { id: 'u4-19', english: "Masterpiece", vietnamese: "Kiệt tác", example: "The Mona Lisa is considered a masterpiece of art." },
      { id: 'u4-20', english: "Sanctuary", vietnamese: "Thánh địa", example: "My Son Sanctuary is a sacred site of the Champa Kingdom." },
      { id: 'u4-21', english: "Dynasty", vietnamese: "Triều đại", example: "The Nguyen Dynasty was the last imperial dynasty of Vietnam." },
      { id: 'u4-22', english: "Geological", vietnamese: "Thuộc địa chất", example: "The cave has unique geological features." },
      { id: 'u4-23', english: "Landscape", vietnamese: "Phong cảnh", example: "The landscape of the northern mountains is breathtaking." },
      { id: 'u4-24', english: "Custom", vietnamese: "Phong tục, tập quán", example: "Every country has its own unique customs and traditions." },
      { id: 'u4-25', english: "Resident", vietnamese: "Cư dân", example: "The local residents were very helpful to the tourists." },
      { id: 'u4-26', english: "Organise", vietnamese: "Tổ chức", example: "The school will organise a field trip to the museum." },
      { id: 'u4-27', english: "Sustainable", vietnamese: "Bền vững", example: "We need to promote sustainable tourism to protect heritage sites." },
      { id: 'u4-28', english: "Promote", vietnamese: "Quảng bá, thúc đẩy", example: "Tourism helps promote the local culture to the world." }
    ],
    grammar: { topic: "Paired Conjunctions & Compound Nouns", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "We must preserve historic monuments.", translation: "Chúng ta phải bảo tồn các di tích lịch sử.", focus: "Compound Stress" },
        { text: "The lighthouse guides the ships.", translation: "Ngọn hải đăng dẫn lối những con tàu.", focus: "Vowels" },
        { text: "Neither the temple nor the castle was safe.", translation: "Cả ngôi đền lẫn lâu đài đều không an toàn.", focus: "Rhythm" }
      ],
      interview: [
        { question: "Why should we protect world heritage?", keywords: ["history", "culture", "identity", "future"] },
        { question: "What material is the statue made of?", keywords: ["marble", "bronze", "stone", "statue"] }
      ]
    },
    writing: { topic: "Culture", prompt: "Write why we should preserve heritage.", preWriting: unit4PreWriting },
    reading: UNIT4_READING_DATA,
    listening: UNIT4_LISTENING_DATA
  }
];