// HTML 문서에서 id가 "mood"인 요소를 찾아 'mood'라는 상수에 저장합니다. (기분 선택 드롭다운 메뉴)
const mood = document.getElementById("mood");

// 기분 값('good', 'average', 'bad')에 따라 표시할 질문을 미리 정의해둔 객체입니다.
const moodMap = {
  name: "", // 이 속성은 현재 코드에서 사용되지 않습니다.
  good: "오늘은 왜 기분이 좋았나요?",
  average: "오늘은 왜 기분이 보통이었나요?",
  bad: "오늘은 왜 가분이 나빴나요?", // '가분'은 '기분'의 오타로 보입니다.
};

// HTML에서 id가 "mood-question"인 요소를 찾아 'moodQuestion' 상수에 저장합니다. (질문이 표시될 영역)
const moodQuestion = document.getElementById("mood-question");
// HTML에서 id가 "input-text"인 요소를 찾아 'inputText' 상수에 저장합니다. (일기 내용 입력 필드)
const inputText = document.getElementById("input-text");
// HTML에서 id가 "submit-button"인 요소를 찾아 'submitButton' 상수에 저장합니다. (제출 버튼)
const submitButton = document.getElementById("submit-button");
// HTML에서 id가 "diary-content"인 요소를 찾아 'diaryContent' 상수에 저장합니다. (일기 내용이 추가될 영역)
const diaryContent = document.getElementById("diary-content");

// 'mood' 드롭다운 메뉴의 선택 값이 변경될 때마다('change' 이벤트) 실행될 함수를 등록합니다.
mood.addEventListener("change", () => {
  // 'moodQuestion' 요소의 텍스트 내용을 'moodMap' 객체에서 가져온 질문으로 변경합니다.
  // mood.value는 현재 선택된 <option>의 value 값(예: "good")입니다.
  // moodMap[mood.value]는 해당 값에 맞는 질문 문자열(예: "오늘은 왜 기분이 좋았나요?")을 반환합니다.
  moodQuestion.textContent = moodMap["" + mood.value];

  // 기분 선택이 바뀌면, 입력 필드의 내용을 비워서 사용자가 새로 입력할 수 있게 합니다.
  inputText.value = "";
});

// 'submitButton'(제출 버튼)을 클릭할 때마다('click' 이벤트) 실행될 함수를 등록합니다.
submitButton.addEventListener("click", () => {
  // 만약 'inputText' 입력 필드의 값이 비어있지 않다면(사용자가 무언가 입력했다면)
  if (inputText.value != "") {
    // 'diaryContent' 영역의 기존 HTML 내용 뒤에 새로운 <p> 태그를 추가합니다.
    // 이 <p> 태그 안에는 사용자가 입력한 텍스트(inputText.value)가 들어갑니다.
    diaryContent.innerHTML += "<p>" + inputText.value + "</p>";

    // 일기 내용을 추가한 후, 입력 필드를 다시 비워줍니다.
    inputText.value = "";
  }
});
