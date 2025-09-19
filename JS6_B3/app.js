// HTML 문서에서 id가 "email-form"인 요소를 찾아 'form'이라는 상수에 저장합니다.
// 이 경우, <form id="email-form"> 태그가 선택됩니다.
const form = document.getElementById("email-form");

// 'form' 요소에 이벤트 리스너를 추가합니다.
// 'submit' 이벤트(예: 제출 버튼 클릭)가 발생했을 때 지정된 함수를 실행하도록 설정합니다.
form.addEventListener("submit", (event) => {
  // event.preventDefault()는 폼 제출 시 발생하는 기본 동작(페이지 새로고침)을 막습니다.
  // 이를 통해, 페이지가 새로고침되지 않고 JavaScript 코드를 계속 실행할 수 있습니다.
  event.preventDefault();

  // 사용자에게 "제출되었습니다!"라는 메시지를 담은 알림창을 띄웁니다.
  alert("제출되었습니다!");
});
