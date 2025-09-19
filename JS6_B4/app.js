// document.querySelector를 사용해 HTML 문서에서 ".transition-button" 클래스를 가진 첫 번째 요소를 찾습니다.
// 그리고 이 요소를 'button'이라는 이름의 상수(const)에 저장합니다.
const button = document.querySelector(".transition-button");

// 'button' 요소에 이벤트 리스너를 추가합니다.
// 'click' 이벤트(사용자가 버튼을 클릭하는 것)가 발생할 때마다 지정된 화살표 함수가 실행됩니다.
button.addEventListener("click", () => {
  // button 요소의 클래스 목록(classList)에 'active'라는 클래스를 토글(toggle)합니다.
  // - 만약 'active' 클래스가 없으면, 추가합니다.
  // - 만약 'active' 클래스가 이미 있으면, 제거합니다.
  // 이 기능 덕분에 클릭할 때마다 스타일이 적용되었다가 해제되는 효과를 쉽게 만들 수 있습니다.
  button.classList.toggle("active");
});
