/* =============================================================
   포트폴리오 내용 편집 파일
   -------------------------------------------------------------
   - 사이트에 들어가는 글과 사진은 이 파일에서 바꿉니다.
   - 사진: images 폴더에 넣고 src 에 경로를 적으세요.  예) src: "images/look1/01.jpg"
   - src 가 비어 있으면 회색 자리(무엇을 넣을지 적힌 칸)가 보입니다.
   - ratio 는 사진 비율입니다. "2/3"(세로), "3/2"(가로), "1/1"(정사각), "16/9" 등.
   - 글에서 "(작성 예정)"으로 적힌 곳은 나중에 채울 자리입니다.
   - 수정한 뒤 터미널에서  node build.mjs  를 한 번 실행하면
     스크립트가 꺼진 환경에서도 같은 내용이 보이도록 index.html 이 갱신됩니다.
   ============================================================= */

window.PORTFOLIO = {
  name: "Park Sangmin",
  nameKo: "박상민",
  role: "패션 디자이너",
  focus: "남성복, 유니섹스",
  school: "경북대학교 패션디자인학과",
  year: "2026",
  statement: "옷은 신체를 감싸는 가장 가까운 경계이자, 감정을 구조로 번역하는 매체라고 생각합니다.",

  /* ---------- 소개 ---------- */
  about: {
    photo: { src: "images/profile/profile.jpg", ratio: "4/5", slot: "프로필 사진", alt: "박상민 프로필 사진" },
    heading: "남성복과 유니섹스를 만드는 디자이너",
    paragraphs: [
      "실루엣과 구조적인 디테일, 부자재가 가진 물성만으로 또렷한 인상을 남기는 옷에 끌립니다.",
      "패턴과 드레이핑, 도식화를 직접 다루며 아이디어를 입을 수 있는 옷으로 완성해 왔습니다.",
      "전시 기획과 패션영상, 졸업패션쇼 홍보까지 맡으면서, 옷이 만들어진 뒤 사람에게 닿기까지의 과정도 함께 고민하게 되었습니다.",
    ],
    facts: [
      { label: "학력", value: "경북대학교 패션디자인학과, 2021.03 입학, 2027.02 졸업 예정" },
      { label: "제작", value: "패턴 제작, 드레이핑, 도식화" },
      { label: "툴", value: "CLO 3D, YUKA CAD, Illustrator, Photoshop, Premiere Pro, Lightroom, Figma" },
      { label: "강점", value: "옷의 제작부터 전시와 홍보까지 한 흐름으로 기획하는 시야" },
    ],
  },

  /* ---------- 졸업작품 개요 ---------- */
  graduation: {
    title: "인간 감정의 분출",
    titleEn: "The eruption of emotion",
    concept:
      "감정이 밖으로 터져 나오고 퍼져 나가는 순간이라는 추상적인 개념에서 출발한 작업이다. 감정을 부정과 긍정 두 갈래로 나누었다. 부정적인 감정은 안에서 곪다가 터져 나오는 모습으로, 긍정적인 감정은 맑게 투과되어 내면을 비추는 모습으로 그렸다.",
    points: [
      { head: "Look 1, 부정", text: "억눌린 채 쌓이고 곪다가 한꺼번에 터져 나오는 에너지." },
      { head: "Look 2, 긍정", text: "맑게 비쳐 그 너머의 내면까지 들여다보이는 열린 상태." },
      { head: "해체주의적 접근", text: "형태가 없는 감정을 해체주의 관점으로 풀어 실루엣과 구조로 옮겼다." },
    ],
  },

  /* ---------- 룩별 전개 (컬렉션마다 반복) ---------- */
  collections: [
    {
      number: "1",
      title: "Negative",
      titleKo: "부정적 감정의 분출",
      season: "졸업작품 2026",
      keywords: ["억눌림", "곪음", "분출"],
      concept:
        "사회 안에서 우리는 부정적인 감정을 바로 드러내지 않는다. 드러내지 못한 감정은 안에 쌓여 곪다가 언젠가 터져 나오고, 내면을 검게 물들인다. 곪아 있는 동안에는 의지로 표정을 감출 수 있지만, 한 번 터지고 나면 그 틈으로 결국 본래의 민낯이 드러난다.",
      palette: [
        { token: "--swatch-black", name: "Black", hex: "#0D1012", note: "메인 컬러" },
        { token: "--swatch-gray", name: "Gray", hex: "#62645C", note: "서브 컬러" },
      ],
      mood: [
        { src: "", video: "images/look1/mood/mood-1.mp4", slot: "Look 1 무드 이미지 1", ratio: "834/1112", alt: "Look 1 무드 영상, 흑백 시네마틱 필름" },
        { src: "", video: "images/look1/mood/mood-2.mp4", slot: "Look 1 무드 이미지 2", ratio: "834/1112", alt: "Look 1 무드 영상, 접사 촬영" },
        { src: "", video: "images/look1/mood/mood-3.mp4", slot: "Look 1 무드 이미지 3", ratio: "1/1", alt: "Look 1 무드 영상, 고속 촬영" },
        { src: "", video: "images/look1/mood/mood-4.mp4", slot: "Look 1 무드 이미지 4", ratio: "834/1112", alt: "Look 1 무드 영상, 어두운 흑백 필름" },
        { src: "", video: "images/look1/mood/mood-5.mp4", slot: "Look 1 무드 이미지 5", ratio: "1112/834", alt: "Look 1 무드 영상, 흰 바탕 키네틱 타이포그래피" },
        { src: "", video: "images/look1/mood/mood-6.mp4", slot: "Look 1 무드 이미지 6", ratio: "834/1112", alt: "Look 1 무드 영상, 유리 비커 접사" },
      ],
      fabrics: [
        { src: "images/look1/fabric/nylon.jpg", name: "Nylon", note: "메인 원단, 아우터와 팬츠", alt: "검정 나일론 원단" },
        { src: "images/look1/fabric/organza.jpg", name: "Organza", note: "플리츠를 잡아 볼륨 안쪽에 넣음", alt: "검정 오간자 원단" },
        { src: "images/look1/fabric/zipper.jpg", name: "Zipper", note: "감정을 여닫는 장치이자 볼륨을 받치는 구조", alt: "검정 지퍼" },
      ],
      devText:
        "곪아 부푼 듯한 볼록한 형태를 옷 곳곳에 배치해, 억눌린 감정이 여기저기서 부풀어 오르는 긴장감을 만들었다. 옷을 안과 밖의 경계로 삼아, 곪아 있는 내부와 터져 나온 외부를 한 벌 안에 함께 담았다.",
      sketches: [
        // 스케치 발전단계: 줄을 복사해 붙이면 칸이 늘어남
        { src: "", caption: "스케치 발전단계 1", kind: "Sketch", ratio: "3/4" },
        { src: "", caption: "스케치 발전단계 2", kind: "Sketch", ratio: "3/4" },
        { src: "", caption: "스케치 발전단계 3", kind: "Sketch", ratio: "3/4" },
        { src: "", caption: "스케치 발전단계 4", kind: "Sketch", ratio: "3/4" },
        { src: "images/look1/dev/illust-2.webp", caption: "디자인 일러스트", kind: "Illustration", ratio: "3/4", alt: "Look 1 디자인 일러스트" },
      ],
      flats: { src: "images/look1/dev/flat.webp", caption: "도식화, 아우터와 팬츠", kind: "Flat", ratio: "3/4", alt: "Look 1 앞뒤 도식화" },
      // 가봉 사진: 디자인 전개 다음에 따로 나오는 구간. 배경이 투명한 사진이 어울림
      toiles: [
        { src: "images/look1/dev/toile-front.webp", caption: "가봉 정면", kind: "Toile", ratio: "1414/2000", alt: "Look 1 가봉 착장 정면" },
        { src: "images/look1/dev/toile-side-1.webp", caption: "가봉 측면 1", kind: "Toile", ratio: "1414/2000", alt: "Look 1 가봉 착장 측면" },
        { src: "images/look1/dev/toile-side-2.webp", caption: "가봉 측면 2", kind: "Toile", ratio: "1414/2000", alt: "Look 1 가봉 착장 반대쪽 측면" },
        { src: "images/look1/dev/toile-back.webp", caption: "가봉 후면", kind: "Toile", ratio: "1414/2000", alt: "Look 1 가봉 착장 후면" },
      ],
      process: [
        { src: "", step: "1차 시도, 플리츠", text: "처음에는 플리츠를 접어 부푼 형태를 만들려 했지만, 원하는 만큼의 입체감이 나오지 않았다." },
        { src: "", step: "패턴 지름 8cm 확장", text: "볼록한 부분의 패턴을 실제 봉제 크기보다 지름 8cm 크게 잡아 부풀어 오를 여유를 만들었다." },
        { src: "", step: "지퍼와 셔링", text: "패턴을 반으로 갈라 가운데에 지퍼를 달고, 지퍼의 장력과 셔링을 함께 써서 볼록한 형태를 잡았다." },
        { src: "", step: "오간자 플리츠", text: "안쪽에 플리츠를 잡은 오간자를 넣어, 지퍼를 열면 검게 비치는 내면이 흘러나오도록 했다." },
      ],
      // view: 사진 아래에 보이는 영어 단어, alt: 화면에는 안 보이는 사진 설명
      looks: [
        { src: "images/look1/05.jpg", ratio: "2/3", view: "Motion", alt: "Look 1, 팔을 뻗으며 움직이는 전신" },
        { src: "images/look1/01.jpg", ratio: "2/3", view: "Front", alt: "Look 1 정면 전신" },
        { src: "images/look1/02.jpg", ratio: "2/3", view: "Three-quarter", alt: "Look 1 비스듬한 정면" },
        { src: "images/look1/03.jpg", ratio: "2/3", view: "Side", alt: "Look 1 측면" },
        { src: "images/look1/04.jpg", ratio: "2/3", view: "Back", alt: "Look 1 후면" },
        { src: "images/look1/06.jpg", ratio: "2/3", view: "Walk", alt: "Look 1 걷는 동작" },
        { src: "images/look1/07.jpg", ratio: "2/3", view: "Stride", alt: "Look 1 측면 동작" },
        { src: "images/look1/08.jpg", ratio: "2/3", view: "Portrait", alt: "Look 1" },
      ],
    },
    {
      number: "2",
      title: "Positive",
      titleKo: "긍정적 감정의 발산",
      season: "졸업작품 2026",
      keywords: ["감춤", "망설임", "투과"],
      concept:
        "긍정적인 감정은 밖으로 드러날 때 자연스럽게 타인에게 가 닿고, 있는 그대로의 내면을 마주하게 한다. 하지만 나는 누군가를 돕고 싶어도 오지랖으로 보일까 망설이다 쉽게 나서지 못한다. 그래서 나에게 긍정은 평소에는 꽁꽁 감춰 두지만, 드러나는 순간 맑은 내면이 고스란히 보이는 감정이다.",
      palette: [
        { token: "--swatch-white", name: "White", hex: "#F8FBFC", note: "한 가지 색으로 깨끗하고 순수한 인상" },
      ],
      mood: [
        { src: "images/look2/mood/mood-1.webp", slot: "Look 2 무드 이미지 1", ratio: "1462/1836", alt: "Look 2 무드 이미지, 빛이 새어 나오는 흰 곡면" },
        { src: "images/look2/mood/mood-2.jpg", slot: "Look 2 무드 이미지 2", ratio: "1411/2000", alt: "Look 2 무드 이미지, 겹쳐 흐르는 흰 천의 주름" },
        { src: "images/look2/mood/mood-3.jpg", slot: "Look 2 무드 이미지 3", ratio: "16/9", alt: "Look 2 무드 이미지, 은은한 빛이 도는 흰 곡선 공간" },
        { src: "images/look2/mood/mood-4.jpg", slot: "Look 2 무드 이미지 4", ratio: "1/1", alt: "Look 2 무드 이미지, 안쪽이 들여다보이는 흰 원형 조형물" },
        { src: "images/look2/mood/mood-5.jpg", slot: "Look 2 무드 이미지 5", ratio: "3/4", alt: "Look 2 무드 이미지, 빛이 비치는 얇은 직물 구조" },
        { src: "images/look2/mood/mood-6.jpg", slot: "Look 2 무드 이미지 6", ratio: "1331/2000", alt: "Look 2 무드 이미지, 속이 비치는 흰 오간자" },
      ],
      fabrics: [
        { src: "images/look2/fabric/nylon.jpg", name: "Nylon", note: "메인 원단, 흰색 한 가지로 사용", alt: "흰색 나일론 원단" },
        { src: "images/look2/fabric/zipper.jpg", name: "Zipper", note: "열자마자 맨살이 드러나는 여밈", alt: "흰색 지퍼" },
      ],
      devText:
        "선뜻 나서지 못하는 내 모습처럼, 몸을 구조적으로 감싸고 여러 겹으로 내면을 숨겼다. 지퍼를 열면 이너 없이 곧바로 맨살이 드러나게 해, 숨김없이 마주하는 순수한 내면을 표현했다.",
      sketches: [
        // 스케치 발전단계: 줄을 복사해 붙이면 칸이 늘어남
        { src: "", caption: "스케치 발전단계 1", kind: "Sketch", ratio: "3/4" },
        { src: "", caption: "스케치 발전단계 2", kind: "Sketch", ratio: "3/4" },
        { src: "", caption: "스케치 발전단계 3", kind: "Sketch", ratio: "3/4" },
        { src: "", caption: "스케치 발전단계 4", kind: "Sketch", ratio: "3/4" },
        { src: "images/look2/dev/illust.webp", caption: "디자인 일러스트", kind: "Illustration", ratio: "3/4", alt: "Look 2 디자인 일러스트" },
      ],
      flats: { src: "images/look2/dev/flat.webp", caption: "도식화", kind: "Flat", ratio: "3/4", alt: "Look 2 앞뒤 도식화" },
      // 가봉 사진: 디자인 전개 다음에 따로 나오는 구간. 배경이 투명한 사진이 어울림
      toiles: [
        { src: "images/look2/dev/toile-front.webp", caption: "가봉 정면", kind: "Toile", ratio: "1414/2000", alt: "Look 2 가봉 착장 정면" },
        { src: "images/look2/dev/toile-side-1.webp", caption: "가봉 측면 1", kind: "Toile", ratio: "1414/2000", alt: "Look 2 가봉 착장 측면" },
        { src: "images/look2/dev/toile-side-2.webp", caption: "가봉 측면 2", kind: "Toile", ratio: "1414/2000", alt: "Look 2 가봉 착장 반대쪽 측면" },
        { src: "images/look2/dev/toile-back.webp", caption: "가봉 후면", kind: "Toile", ratio: "1414/2000", alt: "Look 2 가봉 착장 후면" },
      ],
      process: [
        { src: "", step: "입체 패턴 설계", text: "재킷을 평면이 아닌 입체적인 구조로 만들기 위해, 안쪽으로 이어지는 패턴과 바깥쪽으로 이어지는 패턴을 함께 짜서 옷이 더 구조적으로 보이도록 했다." },
        { src: "", step: "절개선과 콘실 지퍼", text: "절개된 부분마다 콘실 지퍼를 달아, 입는 사람의 느낌에 맞춰 여닫으며 형태를 조절할 수 있게 했다." },
        { src: "", step: "잠겨 있는 느낌", text: "겉으로 드러나는 지퍼와 옷의 요소들로 '잠겨 있다'는 느낌을 끝까지 밀어붙여, 꽁꽁 감춰 둔 내면을 표현했다." },
      ],
      // view: 사진 아래에 보이는 영어 단어, alt: 화면에는 안 보이는 사진 설명
      looks: [
        { src: "images/look2/09.jpg", ratio: "2/3", view: "Motion", alt: "Look 2, 팔을 펼친 전신" },
        { src: "images/look2/01.jpg", ratio: "2/3", view: "Front", alt: "Look 2 정면 전신" },
        { src: "images/look2/02.jpg", ratio: "2/3", view: "Three-quarter", alt: "Look 2 비스듬한 정면" },
        { src: "images/look2/03.jpg", ratio: "2/3", view: "Side", alt: "Look 2 측면" },
        { src: "images/look2/04.jpg", ratio: "2/3", view: "Back", alt: "Look 2 후면" },
        { src: "images/look2/05.jpg", ratio: "2/3", view: "Motion", alt: "Look 2 동작" },
        { src: "images/look2/06.jpg", ratio: "2/3", view: "Pose", alt: "Look 2 걷는 동작" },
        { src: "images/look2/07.jpg", ratio: "2/3", view: "Turn", alt: "Look 2 측면 동작" },
        { src: "images/look2/08.jpg", ratio: "2/3", view: "Gesture", alt: "Look 2" },
        { src: "images/look2/10.jpg", ratio: "2/3", view: "Stance", alt: "Look 2, 고개를 들고 선 전신" },
        { src: "images/look2/11.jpg", ratio: "2/3", view: "Detail", alt: "Look 2 지퍼를 연 모습" },
        { src: "images/look2/12.jpg", ratio: "2/3", view: "Walk", alt: "Look 2, 앞으로 걸어 나오는 전신" },
      ],
    },
  ],

  /* ---------- 런웨이 ---------- */
  runway: {
    title: "Runway",
    caption: "2026 경북대학교 패션디자인학과 졸업패션쇼 SPECTRUM",
    photos: [
      { src: "images/runway/02.jpg", ratio: "2/3", alt: "런웨이, Look 1" },
      { src: "images/runway/01.jpg", ratio: "2/3", alt: "런웨이, Look 2" },
      { src: "images/runway/03.jpg", ratio: "2/3", alt: "런웨이, Look 2 관객석 방향" },
      { src: "images/runway/04.jpg", ratio: "2/3", alt: "런웨이, Look 1" },
    ],
  },

  /* ---------- 작업 목록 (마우스 반응 구간) ---------- */
  // anchor 가 있으면 클릭 시 해당 구간으로 이동, 없으면 크게 보기
  works: [
    { title: "Look 1, 부정", category: "졸업작품", year: "2026", src: "images/look1/01.jpg", ratio: "2/3", anchor: "look-1" },
    { title: "Look 2, 긍정", category: "졸업작품", year: "2026", src: "images/look2/01.jpg", ratio: "2/3", anchor: "look-2" },
    { title: "2026 졸업패션쇼 런웨이", category: "런웨이", year: "2026", src: "images/runway/03.jpg", ratio: "2/3", anchor: "runway" },
    { title: "NFC 초대장과 좌석 조회 웹사이트", category: "홍보, 웹", year: "2026", src: "images/works/nfc-site.jpg", ratio: "776/1800", slot: "웹사이트 화면 캡처", alt: "SPECTRUM 초대장 웹사이트 첫 화면", url: "https://knu-fashion-show.netlify.app/#home" },
    { title: "패션영상, K패션프레젠테이션 특선", category: "영상", year: "2026", src: "", ratio: "16/9", slot: "영상 스틸 컷" },
    { title: "Beyond the Fashion 포스터와 배너", category: "전시 그래픽", year: "2026", src: "images/works/beyond-poster.jpg", ratio: "1414/2000", slot: "포스터 이미지", alt: "Beyond the Fashion 전시 포스터, 대구 FXCO 101, 2026.10.19 ~ 10.24" },
    { title: "이전 작업", category: "아카이브", year: "(작성 예정)", src: "", ratio: "4/5", slot: "이전 작업 사진" },
  ],

  /* ---------- 이력 ---------- */
  record: [
    { date: "2026.12", kind: "수상", what: "K패션프레젠테이션 국제 공모전 패션영상 부문 특선", note: "(사)한국패션조형협회, 부산패션비즈센터" },
    { date: "2026.11 ~ 12", kind: "전시", what: "Inter Weave 전시 기획 및 참여", note: "경북대학교 상주캠퍼스 도서관" },
    { date: "2026.11", kind: "교육", what: "코덱스 특강 AI 부트캠프", note: "경일대학교, SBS아카데미 AIX학원" },
    { date: "2026.10", kind: "전시", what: "Beyond the Fashion 전시, 대구 FXCO", note: "Look 1 출품, 전시 포스터와 배너 디자인" },
    { date: "2025.12 ~ 2026.12", kind: "활동", what: "2026 졸업패션쇼 연출팀 홍보팀장", note: "SNS와 매거진 홍보, NFC 초대장과 좌석 조회 웹사이트 제작" },
    { date: "2026.03 ~", kind: "활동", what: "경북대학교 패션디자인학과 부학회장", note: "MT와 축제 부스 기획, Inter Weave 전시 운영" },
    { date: "2025.03 ~ 12", kind: "활동", what: "2025 졸업준비위원회", note: "홍보 영상 촬영, 쇼 당일 안내 데스크" },
    { date: "2025.01", kind: "자격", what: "KSIA Lv.1, SBAK T.1", note: "스키 지도자 자격" },
    { date: "2021.06", kind: "자격", what: "GTQ 1급", note: "그래픽기술자격" },
  ],

  /* ---------- 연락처 ---------- */
  contact: {
    email: "psm00430@gmail.com",
    phone: "", // 전화번호는 private.js 에 있습니다 (GitHub에는 올라가지 않는 파일). 공개하려면 여기에 적으세요.
    instagram: "@0_4_30",
    instagramUrl: "https://instagram.com/0_4_30",
    cv: "", // 이력서 PDF 경로. 예: "files/cv.pdf"  (비어 있으면 이력 목록으로 연결)
  },
};
