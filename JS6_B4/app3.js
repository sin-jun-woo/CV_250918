// HTML 문서에서 id가 "heart"인 요소를 찾아 'heart'라는 상수에 저장합니다.
const heart = document.getElementById("heart");

// 'heart' 요소에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
heart.addEventListener("click", () => {
  // heart 요소의 클래스 목록(classList)에 'clicked' 클래스를 토글(toggle)합니다.
  // 'clicked' 클래스가 없으면 추가하고, 있으면 제거합니다.
  // (기존 코드의 'this'는 화살표 함수 안에서 'heart' 요소를 가리키지 않으므로 'heart'로 수정했습니다.)
  heart.classList.toggle("clicked");
});
