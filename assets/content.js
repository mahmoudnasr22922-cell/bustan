/* بستان — المحتوى: المهارات، الحروف، الحكايات، أفكار البيت */
(function (global) {
  const SKILLS = [
    { id: 'letters', name: 'حروف ولغة', short: 'حروف', plant: 'flower', color: '#E4713C', tint: '#FDE7DC',
      line: 'يعرف شكل الحرف وصوته وأول كلمة بتبدأ بيه.', stations: 28 },
    { id: 'numbers', name: 'أرقام وحساب', short: 'أرقام', plant: 'leaf', color: '#1F6B4F', tint: '#DFF0E7',
      line: 'يعدّ لحد عشرة، ويقارن الكميات.', stations: 20 },
    { id: 'colors', name: 'ألوان', short: 'ألوان', plant: 'butterfly', color: '#8B5FB0', tint: '#EFE6F7',
      line: 'يسمّي الألوان ويلاقيها حواليه.', stations: 12 },
    { id: 'shapes', name: 'أشكال', short: 'أشكال', plant: 'star', color: '#C2456B', tint: '#FAE3EA',
      line: 'يميّز الدايرة والمربع والمثلث والنجمة.', stations: 12 },
    { id: 'patterns', name: 'تفكير ومنطق', short: 'منطق', plant: 'drop', color: '#2F6FBF', tint: '#E1ECFA',
      line: 'يكمّل النمط ويعرف اللي جاي.', stations: 16 },
    { id: 'memory', name: 'ذاكرة وانتباه', short: 'ذاكرة', plant: 'heart', color: '#D9822B', tint: '#FBEBD9',
      line: 'يفتكر الأماكن ويلاقي الأزواج.', stations: 12 },
    { id: 'code', name: 'برمجة وعلوم', short: 'علوم', plant: 'seed', color: '#0E7C86', tint: '#DCF1F2',
      line: 'يعرف الخطوات بالترتيب، ويفكّر إيه اللي هيحصل بعد كده.', stations: 16 },
  ];

  const LETTERS = [
    { l: 'أ', name: 'ألف', word: 'أسد', w2: 'أرنب' }, { l: 'ب', name: 'باء', word: 'بطة', w2: 'بصل' },
    { l: 'ت', name: 'تاء', word: 'تفاحة', w2: 'تمساح' }, { l: 'ث', name: 'ثاء', word: 'ثعلب', w2: 'ثوم' },
    { l: 'ج', name: 'جيم', word: 'جمل', w2: 'جزر' }, { l: 'ح', name: 'حاء', word: 'حصان', w2: 'حوت' },
    { l: 'خ', name: 'خاء', word: 'خروف', w2: 'خيار' }, { l: 'د', name: 'دال', word: 'ديك', w2: 'دب' },
    { l: 'ذ', name: 'ذال', word: 'ذيل', w2: 'ذرة' }, { l: 'ر', name: 'راء', word: 'ريشة', w2: 'رمان' },
    { l: 'ز', name: 'زاي', word: 'زرافة', w2: 'زيتون' }, { l: 'س', name: 'سين', word: 'سمكة', w2: 'سحابة' },
    { l: 'ش', name: 'شين', word: 'شمس', w2: 'شجرة' }, { l: 'ص', name: 'صاد', word: 'صقر', w2: 'صابون' },
    { l: 'ض', name: 'ضاد', word: 'ضفدع', w2: 'ضرس' }, { l: 'ط', name: 'طاء', word: 'طاووس', w2: 'طماطم' },
    { l: 'ظ', name: 'ظاء', word: 'ظرف', w2: 'ظل' }, { l: 'ع', name: 'عين', word: 'عصفور', w2: 'عنب' },
    { l: 'غ', name: 'غين', word: 'غزال', w2: 'غيمة' }, { l: 'ف', name: 'فاء', word: 'فيل', w2: 'فراولة' },
    { l: 'ق', name: 'قاف', word: 'قمر', w2: 'قلم' }, { l: 'ك', name: 'كاف', word: 'كتاب', w2: 'كوب' },
    { l: 'ل', name: 'لام', word: 'ليمون', w2: 'لبن' }, { l: 'م', name: 'ميم', word: 'موز', w2: 'مفتاح' },
    { l: 'ن', name: 'نون', word: 'نحلة', w2: 'نجمة' }, { l: 'ه', name: 'هاء', word: 'هلال', w2: 'هدهد' },
    { l: 'و', name: 'واو', word: 'وردة', w2: 'ولد' }, { l: 'ي', name: 'ياء', word: 'يد', w2: 'يمامة' },
  ];

  const COLORS = [
    { id: 'red', name: 'أحمر', hex: '#E04A3F' },
    { id: 'blue', name: 'أزرق', hex: '#2F6FBF' },
    { id: 'yellow', name: 'أصفر', hex: '#F5B93B' },
    { id: 'green', name: 'أخضر', hex: '#3E9B4F' },
    { id: 'orange', name: 'برتقالي', hex: '#EF7A2A' },
    { id: 'purple', name: 'بنفسجي', hex: '#8B5FB0' },
    { id: 'pink', name: 'وردي', hex: '#E36B9B' },
    { id: 'brown', name: 'بني', hex: '#8A5A34' },
  ];

  const SHAPES = [
    { id: 'circle', name: 'دايرة' },
    { id: 'square', name: 'مربع' },
    { id: 'triangle', name: 'مثلث' },
    { id: 'rect', name: 'مستطيل' },
    { id: 'star', name: 'نجمة' },
    { id: 'heart', name: 'قلب' },
  ];

  const STORIES = [
    {
      id: 'moon',
      title: 'القمر اللي بيسأل',
      about: 'حكاية عن السؤال قبل النوم',
      color: '#3C4C7A',
      film: 'media/stories/moon.mp4',
      scenes: [
        { text: 'نور قعد جنب الشباك، وبصّ للقمر. القمر كان بيمشي معاه وهو راجع من أوضة جدّته.', art: 'moon', img: 'assets/stories2/moon-1.png', audio: 'moon-1.mp3', line: 'نور قعد جنب الشباك، وبصّ للقمر. القمر كان بيمشي معاه وهو راجع من أوضة جدّته.' },
        { text: 'قال نور: «يا قمر، إنت ليه بتمشي ورايا؟»\nسكت القمر شوية، وبعدين قال بصوت هادي: «علشان أشوفك بتوصل بيتك سالم.»', art: 'moon', img: 'assets/stories2/moon-2.png', audio: 'moon-2.mp3', line: 'قال نور: «يا قمر، إنت ليه بتمشي ورايا؟» سكت القمر شوية، وبعدين قال بصوت هادي: «علشان أشوفك بتوصل بيتك سالم.»' },
        { text: 'ضحك نور. «وأنا كمان بشوفك من الشباك كل ليلة.»\nالقمر قال: «عشان كده إحنا صحاب.»', art: 'star', img: 'assets/stories2/moon-3.png', audio: 'moon-3.mp3', line: 'ضحك نور. «وأنا كمان بشوفك من الشباك كل ليلة.» القمر قال: «عشان كده إحنا صحاب.»' },
        { text: 'نام نور، والشباك فتح شوية، والقمر فضل سهران.\nتصبح على خير يا نور.', art: 'sleep', img: 'assets/stories2/moon-4.png', audio: 'moon-4.mp3', line: 'نام نور، والشباك فتح شوية، والقمر فضل سهران. تصبح على خير يا نور.' },
      ],
    },
    {
      id: 'ant',
      title: 'النملة اللي خافت من المطر',
      about: 'حكاية عن المشاركة',
      color: '#2F6F4F',
      film: 'media/stories/ant.mp4',
      scenes: [
        { text: 'نملة صغيرة كانت شايلة حبة قمح، وفجأة نزل مطر. جريت تدوّر على مكان تستخبى فيه.', art: 'rain', img: 'assets/stories2/ant-1.png', audio: 'ant-1.mp3', line: 'نملة صغيرة كانت شايلة حبة قمح، وفجأة نزل مطر. جريت تدوّر على مكان تستخبى فيه.' },
        { text: 'لقت ورقة كبيرة، ودخلت تحتها. بس الورقة كانت مليانة نمل تاني، كله خايف ومبرود.', art: 'leaf', img: 'assets/stories2/ant-2.png', audio: 'ant-2.mp3', line: 'لقت ورقة كبيرة، ودخلت تحتها. بس الورقة كانت مليانة نمل تاني، كله خايف ومبرود.' },
        { text: 'النملة الصغيرة قالت: «تعالوا نقرب من بعض، كده الدفا يزيد.» وقعدوا كلهم جنب بعض.', art: 'leaf', img: 'assets/stories2/ant-3.png', audio: 'ant-3.mp3', line: 'النملة الصغيرة قالت: «تعالوا نقرب من بعض، كده الدفا يزيد.» وقعدوا كلهم جنب بعض.' },
        { text: 'المطر وقف، وطلعوا كلهم للشمس.\nوالحبة اللي كانت معاها قسّمتها على الكل.', art: 'sun', img: 'assets/stories2/ant-4.png', audio: 'ant-4.mp3', line: 'المطر وقف، وطلعوا كلهم للشمس. والحبة اللي كانت معاها قسّمتها على الكل.' },
      ],
    },
    {
      id: 'bird',
      title: 'زقزوق وأول صوت في الصبح',
      about: 'حكاية عن البستان اللي بيصحى',
      color: '#B4692A',
      film: 'media/stories/bird.mp4',
      scenes: [
        { text: 'قبل ما الشمس تطلع، صحى زقزوق من النوم. الأوضة كانت ساكتة خالص.', art: 'sleep', img: 'assets/stories2/bird-1.png', audio: 'bird-1.mp3', line: 'قبل ما الشمس تطلع، صحى زقزوق من النوم. الأوضة كانت ساكتة خالص.' },
        { text: 'فتح زقزوق بقه وقال: «زقزوق… زقزوق!» وفجأة، الورد في البستان فتح عينه.', art: 'bird', img: 'assets/stories2/bird-2.png', audio: 'bird-2.mp3', line: 'فتح زقزوق بقه وقال: «زقزوق… زقزوق!» وفجأة، الورد في البستان فتح عينه.' },
        { text: 'الفراشة سمعت الصوت، طارت من الورقة. والنحلة طلعت من الخلية. كله صحى على صوت واحد صغير.', art: 'butterfly', img: 'assets/stories2/bird-3.png', audio: 'bird-3.mp3', line: 'الفراشة سمعت الصوت، طارت من الورقة. والنحلة طلعت من الخلية. كله صحى على صوت واحد صغير.' },
        { text: 'طلعت الشمس، وقال زقزوق: «صباح الخير يا بستان.»\nوكل حاجة ردّت عليه.', art: 'sun', img: 'assets/stories2/bird-4.png', audio: 'bird-4.mp3', line: 'طلعت الشمس، وقال زقزوق: «صباح الخير يا بستان.» وكل حاجة ردّت عليه.' },
      ],
    },
    {
      id: 'thread',
      title: 'تيتا والخيط الأبيض',
      about: 'حكاية عن الصبر والترتيب',
      color: '#8A5A34',
      film: 'media/stories/thread.mp4',
      scenes: [
        { text: 'تيتا كانت قاعدة على الكرسي، وبتحيك فوطة بيضة بخيط أبيض. سلمى قعدت جنبها وبصّت.', art: 'sun', img: 'assets/stories2/thread-1.png', audio: 'thread-1.mp3', line: 'تيتا كانت قاعدة على الكرسي، وبتحيك فوطة بيضة بخيط أبيض. سلمى قعدت جنبها وبصّت.' },
        { text: 'قالت سلمى: «خلّيني أحيك أنا كمان.»\nتيتا ابتسمت وقالت: «خد الخيط، بس امشي شوية شوية.»', art: 'leaf', img: 'assets/stories2/thread-2.png', audio: 'thread-2.mp3', line: 'قالت سلمى: «خلّيني أحيك أنا كمان.» تيتا ابتسمت وقالت: «خد الخيط، بس امشي شوية شوية.»' },
        { text: 'الخيط اتلخبط أول مرة، فحلّته سلمى بهدوء وبدأت من الأول. المرة التانية طلع مستقيم.', art: 'leaf', img: 'assets/stories2/thread-3.png', audio: 'thread-3.mp3', line: 'الخيط اتلخبط أول مرة، فحلّته سلمى بهدوء وبدأت من الأول. المرة التانية طلع مستقيم.' },
        { text: 'قالت تيتا: «شوفتي؟ اللي بيتعمل بالراحة بيطلع أحلى.»\nونامت سلمى وهي شايفة الخيط الأبيض في الحلم.', art: 'sleep', img: 'assets/stories2/thread-4.png', audio: 'thread-4.mp3', line: 'قالت تيتا: «شوفتي؟ اللي بيتعمل بالراحة بيطلع أحلى.» ونامت سلمى وهي شايفة الخيط الأبيض في الحلم.' },
      ],
    },
    {
      id: 'cat',
      title: 'مشمش والضلمة',
      about: 'حكاية عن الشجاعة',
      color: '#2B3A5C',
      film: 'media/stories/cat.mp4',
      scenes: [
        { text: 'القط مشمش كان بيلعب في الأوضة، وفجأة النور قطع. وقف في مكانه وخاف.', art: 'moon', img: 'assets/stories2/cat-1.png', audio: 'cat-1.mp3', line: 'القط مشمش كان بيلعب في الأوضة، وفجأة النور قطع. وقف في مكانه وخاف.' },
        { text: 'سمع صوت صغير جنبه. بصّ لقى صوته هو اللي بيقول: «أنا شجاع، أنا مش خايف.»', art: 'moon', img: 'assets/stories2/cat-2.png', audio: 'cat-2.mp3', line: 'سمع صوت صغير جنبه. بصّ لقى صوته هو اللي بيقول: «أنا شجاع، أنا مش خايف.»' },
        { text: 'مشمش مشي خطوة، وخطوة تانية، ولقى السرير، وطلع عليه، ولف نفسه.', art: 'sleep', img: 'assets/stories2/cat-3.png', audio: 'cat-3.mp3', line: 'مشمش مشي خطوة، وخطوة تانية، ولقى السرير، وطلع عليه، ولف نفسه.' },
        { text: 'طلع القمر من الشباك ونوّر الأوضة كلها.\nمشمش غمّض وقال: «الضلمة مش وحشة، هي بس ساكتة.»', art: 'sleep', img: 'assets/stories2/cat-4.png', audio: 'cat-4.mp3', line: 'طلع القمر من الشباك ونوّر الأوضة كلها. مشمش غمّض وقال: «الضلمة مش وحشة، هي بس ساكتة.»' },
      ],
    },
    {
      id: 'lulu',
      title: 'نجمة اسمها لولو',
      about: 'حكاية قبل النوم عن الطمأنينة',
      color: '#3C4C7A',
      film: 'media/stories/lulu.mp4',
      scenes: [
        { text: 'في السما نجمة صغيرة اسمها لولو، كانت بتخاف تطلع لوحدها.', art: 'star', img: 'assets/stories2/lulu-1.png', audio: 'lulu-1.mp3', line: 'في السما نجمة صغيرة اسمها لولو، كانت بتخاف تطلع لوحدها.' },
        { text: 'النجوم الكبيرة قالت: «تعالي جنبنا.»\nلولو طلعت شوية… وطلعت شوية كمان.', art: 'star', img: 'assets/stories2/lulu-2.png', audio: 'lulu-2.mp3', line: 'النجوم الكبيرة قالت: «تعالي جنبنا.» لولو طلعت شوية… وطلعت شوية كمان.' },
        { text: 'لما وصلت، لقيت السما واسعة وأزرق غامق، وكل النجوم بتلمع مع بعض.', art: 'star', img: 'assets/stories2/lulu-3.png', audio: 'lulu-3.mp3', line: 'لما وصلت، لقيت السما واسعة وأزرق غامق، وكل النجوم بتلمع مع بعض.' },
        { text: 'لولو قالت: «أنا صغيرة، بس نوري باين.»\nوفضلت سهرانة على الأرض لحد ما ناموا.', art: 'sleep', img: 'assets/stories2/lulu-4.png', audio: 'lulu-4.mp3', line: 'لولو قالت: «أنا صغيرة، بس نوري باين.» وفضلت سهرانة على الأرض لحد ما ناموا.' },
      ],
    },
    {
      id: 'button',
      title: 'الزرار اللي وقع',
      about: 'حكاية عن المساعدة',
      color: '#B4692A',
      film: 'media/stories/button.mp4',
      scenes: [
        { text: 'قبل ما يخرجوا، زرار جاكيت يوسف وقع على الأرض.\nيوسف زعل وقال: «مش هلاقيه.»', art: 'sun', img: 'assets/stories2/button-1.png', audio: 'button-1.mp3', line: 'قبل ما يخرجوا، زرار جاكيت يوسف وقع على الأرض. يوسف زعل وقال: «مش هلاقيه.»' },
        { text: 'سلمى نزلت على ركبها ودوّرت، ولقت الزرار تحت الكنبة.', art: 'leaf', img: 'assets/stories2/button-2.png', audio: 'button-2.mp3', line: 'سلمى نزلت على ركبها ودوّرت، ولقت الزرار تحت الكنبة.' },
        { text: 'جابت الإبرة والخيط، وحاولت، والخيط دخل من الفتحة من أول مرة.', art: 'leaf', img: 'assets/stories2/button-3.png', audio: 'button-3.mp3', line: 'جابت الإبرة والخيط، وحاولت، والخيط دخل من الفتحة من أول مرة.' },
        { text: 'قال يوسف: «شكرًا يا سلمى.» وخدوا بعض ومشيوا، والزرار ثابت مكانه.', art: 'sun', img: 'assets/stories2/button-4.png', audio: 'button-4.mp3', line: 'قال يوسف: «شكرًا يا سلمى.» وخدوا بعض ومشيوا، والزرار ثابت مكانه.' },
      ],
    },
  ];

  /* ---------- الأحياء حسب العمر ---------- */
  /* كل حي: أعماره، ترتيب المهارات المناسب له، وسِكة الصعوبة (offset) */
  const AGE_BANDS = [
    { id: 'buds', name: 'البراعم', age: '3–4', years: [3, 4], offset: -1,
      line: 'ألوان وأشكال وحكايات قصيرة.',
      skills: ['colors', 'shapes', 'memory', 'letters', 'numbers', 'code'] },
    { id: 'flowers', name: 'الزهور', age: '5–6', years: [5, 6], offset: 0,
      line: 'حروف وكلمات وحساب.',
      skills: ['letters', 'numbers', 'colors', 'patterns', 'memory', 'code'] },
    { id: 'stars', name: 'النجوم', age: '7+', years: [7, 8, 9, 10], offset: 1,
      line: 'قراءة وكتابة ومنطق وعلوم.',
      skills: ['letters', 'numbers', 'patterns', 'code', 'shapes', 'memory'] },
  ];

  /* ---------- مسار التعلّم: درس صغير قبل اللعب ---------- */
  /* الدرس = بطاقة تعلّم واحدة (بالصورة والصوت)، وبعدها 3 أسئلة قصيرة */
  const LESSONS = {
    /* عنوان الدرس بالحرف نفسه («حرف أ») مش باسمه («حرف ألف») — الاسم لسه في الصوت المسجّل */
    letters: LETTERS.map((x, i) => ({ id: 'L' + i, title: 'حرف ' + x.l, big: x.l, word: x.word, w2: x.w2, say: x.name + '، ' + x.word })),
    numbers: Array.from({ length: 10 }, (_, i) => ({ id: 'N' + i, title: 'رقم ' + (i + 1), big: String(i + 1), n: i + 1, say: 'رقم ' + (i + 1) })),
    colors: COLORS.map((c, i) => ({ id: 'C' + i, title: 'لون ' + c.name, name: c.name, hex: c.hex, say: 'اللون ' + c.name })),
    shapes: SHAPES.map((s, i) => ({ id: 'S' + i, title: s.name, shape: s.id, name: s.name, say: s.name })),
  };

  /* ---------- برمجة وعلوم: خطوات بالترتيب وأسباب ونتايج ---------- */
  const SEQUENCES = [
    { steps: ['بذرة', 'شتلة', 'وردة'] },
    { steps: ['بيضة', 'كتكوت', 'فرخة'] },
    { steps: ['قمح', 'عجين', 'عيش'] },
    { steps: ['طين', 'طوب', 'بيت'] },
    { steps: ['مية', 'بخار', 'سحابة'] },
    { steps: ['حرف', 'كلمة', 'جملة'] },
  ];

  const SCIENCE = [
    { q: 'إيه اللي بيحصل للمية لما تسيبها في الشمس؟', right: 'بتتبخر', wrong: ['بتتجمد', 'بتتحول لسكر'] },
    { q: 'النبتة محتاجة إيه عشان تكبر؟', right: 'مية وشمس', wrong: ['سكر وملح', 'صوت عالي'] },
    { q: 'إيه اللي بيعمل الضل؟', right: 'حاجة بتمنع النور', wrong: ['الرمل', 'الصوت'] },
    { q: 'القمر بينوّر إزاي؟', right: 'بنور الشمس', wrong: ['بنار', 'بكهربا'] },
    { q: 'الفراشة كانت إيه قبل كده؟', right: 'يسروع', wrong: ['عصفور', 'نملة'] },
    { q: 'إيه اللي بيخلي البالون يطير؟', right: 'الهوا', wrong: ['المية', 'الرمل'] },
    { q: 'إيه اللي بيدوّب التلج؟', right: 'الدفا', wrong: ['البرودة', 'الضلمة'] },
  ];

  const HOME_IDEAS = {
    letters: 'العبوا «أول حرف»: قول اسم حاجة في البيت، واسأله يبدأ بأنهي حرف.',
    numbers: 'عدّوا مع بعض درجات السلم وإنتوا طالعين، وعدّوا الملاعق على السفرة.',
    colors: 'اطلب منه يلاقي تلات حاجات حمرا في الأوضة في نص دقيقة.',
    shapes: 'دوّروا في المطبخ على دايرة ومربع ومثلث، وخلّيه يقول اسم كل واحد.',
    patterns: 'رتّبوا الملاعق بالتبادل: كبيرة صغيرة كبيرة صغيرة، وخلّيه يكمّل.',
    memory: 'غطّوا تلات حاجات بفوطة، شيلوا واحدة، واسألوه إيه اللي ناقص.',
  };

  /* ================= حكايات من القرآن والسيرة ================= */
  const HERITAGE = [
    {
      id: 'h-dog', title: 'الرجل الذي سقى كلبًا', about: 'حكاية من الحديث', color: '#8A5A2B', film: 'media/stories/h-dog.mp4',
      src: 'المصدر: صحيح البخاري (6009) وصحيح مسلم (2244)',
      listen: true,
      done: 'خلصت الحكاية. تقدر تسمعها تاني وقت ما تحب.',
      story: [
        { img: 'assets/stories/st-dog1.webp', audio: 'nar-dog1.mp3', line: 'راجل كان ماشي في الطريق واشتد عليه العطش.' },
        { img: 'assets/stories/st-dog2.webp', audio: 'nar-dog2.mp3', line: 'لقى بير فنزل وشرب وطلع.' },
        { img: 'assets/stories/st-dog3.webp', audio: 'nar-dog3.mp3', line: 'فشاف كلب بيلهث وبياكل التراب من العطش.' },
        { img: 'assets/stories/st-dog4.webp', audio: 'nar-dog4.mp3', line: 'قال الراجل: الكلب ده وصله من العطش زي اللي وصلني. فنزل البير تاني، وملّ خُفّه ماية، وطلع ماسكه بفمه.' },
        { img: 'assets/stories/st-dog5.webp', audio: 'nar-dog5.mp3', line: 'وسقى الكلب، فشكر الله له وغفر له.' },
        { img: 'assets/stories/st-dog6.webp', audio: 'nar-dog6.mp3', line: 'الصحابة سألوا: يا رسول الله، وهل لنا في البهائم أجر؟ قال ﷺ: في كل كبد رطبة أجر.' },
      ],
    },
    {
      id: 'h-cave', title: 'أصحاب الغار', about: 'تلاتة حبسهم الغار', color: '#2C3A63', film: 'media/stories/h-cave.mp4',
      src: 'المصدر: صحيح البخاري (2272) وصحيح مسلم (2743)',
      listen: true,
      done: 'خلصت الحكاية. تقدر تسمعها تاني وقت ما تحب.',
      story: [
        { img: 'assets/stories/st-cave1v2.webp', audio: 'nar-cave1.mp3', line: 'كان فيه تلاتة ناس من اللي قبلنا، باتوا في غار.' },
        { img: 'assets/stories/st-cave2.webp', audio: 'nar-cave2.mp3', line: 'وفجأة نزلت صخرة كبيرة من الجبل وقفلت عليهم باب الغار.' },
        { img: 'assets/stories/st-cave3v2.webp', audio: 'nar-cave3.mp3', line: 'قالوا لبعض: مفيش حاجة هتنجّينا غير إننا ندعو ربنا ونتوسل إليه بأحسن عمل عملناه علشانه.' },
        { img: 'assets/stories/st-cave4v2.webp', audio: 'nar-cave4.mp3', line: 'الأول قال: يا رب، كان عندي أبويّا وأمي كبار في السن. حلبت لهم اللبن وفضلت واقف والكوباية في إيدي مستنيهم يصحوا لحد ما طلع الفجر. يا رب لو عملت ده علشان وجهك، فرّج عنا. فانفتحت الصخرة شوية.' },
        { img: 'assets/stories/st-cave5v2.webp', audio: 'nar-cave5.mp3', line: 'التاني قال: يا رب، كنت قادر آخد حاجة غلط، فاتحرجت من ربنا وسبتها، وسبت الدهب اللي إديتهولها. يا رب لو عملت ده علشان وجهك، فرّج عنا. فانفتحت الصخرة أكتر.' },
        { img: 'assets/stories/st-cave6v2.webp', audio: 'nar-cave6.mp3', line: 'التالت قال: يا رب، كنت استأجرت عمال وإديتهم أجرهم، إلا واحد سابه ومشي. فنمّيت له أجره لحد ما بقى إبل وبقر وغنم، وبعد فترة جه يطلبه فأديته كله. يا رب لو عملت ده علشان وجهك، فرّج عنا.' },
        { img: 'assets/stories/st-cave7v2.webp', audio: 'nar-cave7.mp3', line: 'فانفتحت الصخرة وخرجوا يمشوا.' },
      ],
    },
    {
      id: 'h-abu', title: 'أبو بكر الصدّيق رضي الله عنه', about: 'في الغار مع النبي ﷺ', color: '#2F6F4F', film: 'media/stories/h-abu.mp4',
      src: 'المصدر: صحيح البخاري (4663) وصحيح مسلم (2381)',
      listen: true,
      done: 'خلصت الحكاية. تقدر تسمعها تاني وقت ما تحب.',
      story: [
        { img: 'assets/stories/st-abu1.webp', audio: 'nar-abu1.mp3', line: 'قال أبو بكر رضي الله عنه: كنت مع النبي ﷺ في الغار، وشفت آثار المشركين.' },
        { img: 'assets/stories/st-abu2.webp', audio: 'nar-abu2.mp3', line: 'قلت: يا رسول الله، لو واحد منهم رفع قدمه كان شافنا.' },
        { img: 'assets/stories/st-abu3.webp', audio: 'nar-abu3.mp3', line: 'فقال النبي ﷺ: ما ظنك باثنين الله تالتهم؟' },
      ],
    },
    {
      id: 'h-yv', title: 'قصة سيدنا يونس', about: 'سيدنا يونس والحوت', color: '#1F5C74', film: 'media/stories/h-yv.mp4',
      src: 'المصدر: القرآن الكريم، الصافات 139–148 والأنبياء 87–88',
      listen: true,
      done: 'خلصت الحكاية. تقدر تسمعها تاني وقت ما تحب.',
      story: [
        { img: 'assets/stories/st-yv1.webp', audio: 'nar-yv1.mp3', line: 'سيدنا يونس عليه السلام كان من الرسل، وراح للسفينة المليانة بالناس.' },
        { img: 'assets/stories/st-yv2.webp', audio: 'nar-yv2.mp3', line: 'عملوا قرعة، وطلع سيدنا يونس من اللي خسروا القرعة.' },
        { img: 'assets/stories/st-yv3.webp', audio: 'nar-yv3.mp3', line: 'والحوت ابتلعه، وهو مستحق اللوم.' },
        { img: 'assets/stories/st-yv4.webp', audio: 'nar-yv4.mp3', line: 'ولو ما كانش سيدنا يونس من المسبحين، كان فضل في بطن الحوت لحد يوم البعث.' },
        { img: 'assets/stories/st-yv5.webp', audio: 'nar-yv5.mp3', line: 'سيدنا يونس ذهب غضبان، ونادى ربه في الظلمات بالدعاء ده.' },
        { img: 'assets/stories/st-yv6.webp', audio: 'nar-yv6.mp3', line: 'استجاب له ربنا ونجّاه من الغم. وكده ربنا بينجي المؤمنين.' },
        { img: 'assets/stories/st-yv7.webp', audio: 'nar-yv7.mp3', line: 'رماه ربنا في مكان واسع وهو تعبان، وأنبت عليه شجرة من يقطين.' },
        { img: 'assets/stories/st-yv8.webp', audio: 'nar-yv8.mp3', line: 'وأرسله ربنا لميّة ألف أو أكتر، فآمنوا، فمتّعهم ربنا لوقت.' },
      ],
    },
    {
      id: 'h-ay', title: 'قصة سيدنا أيوب', about: 'سيدنا أيوب والصبر', color: '#6B4A7A', film: 'media/stories/h-ay.mp4',
      src: 'المصدر: القرآن الكريم، الأنبياء 83–84 وص 41–44',
      listen: true,
      done: 'خلصت الحكاية. تقدر تسمعها تاني وقت ما تحب.',
      story: [
        { img: 'assets/stories/st-ay1.webp', audio: 'nar-ay1.mp3', line: 'سيدنا أيوب عليه السلام كان عبدًا صالحًا. نزل عليه تعب ووجع شديد، وربنا بيحكي لنا إنه نادى ربه.' },
        { img: 'assets/stories/st-ay2.webp', audio: 'nar-ay2.mp3', line: 'ومع الوجع ما اشتكاش لحد غير ربنا. قال: يا رب، أنا اتمسّني الضر، وأنت أرحم الراحمين.' },
        { img: 'assets/stories/st-ay3.webp', audio: 'nar-ay3.mp3', line: 'ربنا استجاب له، وشال عنه الضر، وإداله أهله ومعاهم زيهم، رحمة من عنده وتذكرة للي بيعبدوا ربنا.' },
        { img: 'assets/stories/st-ay4.webp', audio: 'nar-ay4.mp3', line: 'وربنا قاله: اضرب الأرض برجلك. فنبعث عين ميّة باردة، فيها يغتسل ويشرب.' },
        { img: 'assets/stories/st-ay5.webp', audio: 'nar-ay5.mp3', line: 'ووهب له ربنا أهله ومعاهم زيهم، رحمة منه وتذكرة لأصحاب العقول.' },
        { img: 'assets/stories/st-ay6.webp', audio: 'nar-ay6.mp3', line: 'وقاله: خد في إيدك حزمة عيدان واضرب بيها، ولا تحنث في يمينك. وربنا شهد له إنه صابر، ونعم العبد، وكثير الرجوع لربه.' },
      ],
    },
    {
      id: 'h-ib', title: 'قصة سيدنا إبراهيم', about: 'سيدنا إبراهيم والنار', color: '#8A3B2E', film: 'media/stories/h-ib.mp4',
      src: 'المصدر: القرآن الكريم، الأنبياء 51–52 و57–58 و62–63 و68–69، والصافات 99–100 و103',
      listen: true,
      done: 'خلصت الحكاية. تقدر تسمعها تاني وقت ما تحب.',
      story: [
        { img: 'assets/stories/st-ib1.webp', audio: 'nar-ib1.mp3', line: 'سيدنا إبراهيم عليه السلام ربنا إداله الرشد من بدري، وسأل أبوه وقومه: إيه التماثيل دي اللي إنتوا قاعدين قدامها؟' },
        { img: 'assets/stories/st-ib2.webp', audio: 'nar-ib2.mp3', line: 'وقال: وحياة ربنا لأتصرف في أصنامكم بعد ما تمشوا. فكسرها حتت، إلا الكبير بتاعهم، يمكن يرجعوا له.' },
        { img: 'assets/stories/st-ib3v2.webp', audio: 'nar-ib3.mp3', line: 'لما رجعوا سألوه: إنت اللي عملت كده في آلهتنا يا إبراهيم؟ قال: لا، الكبير ده هو اللي عمل. اسألوهم لو كانوا بينطقوا.' },
        { img: 'assets/stories/st-ib4.webp', audio: 'nar-ib4.mp3', line: 'قالوا: حرّقوه وانصروا آلهتكم. فقال ربنا للنار: كوني بردًا وسلامًا على إبراهيم.' },
        { img: 'assets/stories/st-ib5.webp', audio: 'nar-ib5.mp3', line: 'وقال سيدنا إبراهيم: أنا رايح لربي، وهو هيهديني. وقال: يا رب، هب لي من الصالحين.' },
        { img: 'assets/stories/st-ib6.webp', audio: 'nar-ib6.mp3', line: 'لما سلّم الاتنين لأمر ربنا، نداء ربنا: يا إبراهيم، قد صدقت الرؤيا. إحنا كده بنجازي المحسنين.' },
      ],
    },
    {
      id: 'h-no', title: 'نصر وعمر والصدق', about: 'حكاية أخلاقية عن الصدق', color: '#3F7A5E', film: 'media/stories/h-no.mp4',
      src: 'حكاية أخلاقية من تأليفنا للأطفال، مش واقعة دينية',
      listen: true,
      done: 'خلصت الحكاية. تقدر تسمعها تاني وقت ما تحب.',
      story: [
        { img: 'assets/stories/st-no1v2.webp', audio: 'nar-no1.mp3', line: 'نصر وعمر كانوا بيلعبوا بالكورة في الصالة.' },
        { img: 'assets/stories/st-no2v2.webp', audio: 'nar-no2.mp3', line: 'الكورة خبطت الكوباية اللي على الترابيزة، والكوباية وقعت واتكسرت.' },
        { img: 'assets/stories/st-no3v2.webp', audio: 'nar-no3.mp3', line: 'عمر خاف وقال: تعالى نخبّي الحتت ومحدش يعرف.' },
        { img: 'assets/stories/st-no4v2.webp', audio: 'nar-no4.mp3', line: 'نصر قال: لأ يا عمر، الصدق أحسن. هنروح نقول لبابا اللي حصل.' },
        { img: 'assets/stories/st-no5v2.webp', audio: 'nar-no5.mp3', line: 'بابا ابتسم وقال: شكرًا إنكم قلتوا الحقيقة. الكوباية تتشري، لكن الصدق أغلى.' },
        { img: 'assets/stories/st-no6v2.webp', audio: 'nar-no6.mp3', line: 'ومن يومها نصر وعمر عارفين إن الصدق بيريّح القلب.' },
      ],
    },
  ];

  global.CONTENT = { SKILLS, LETTERS, COLORS, SHAPES, STORIES, HOME_IDEAS, AGE_BANDS, LESSONS, SEQUENCES, SCIENCE, HERITAGE };
})(window);
