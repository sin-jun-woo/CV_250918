// HTML 문서에서 '.start-rotate' 클래스를 가진 첫 번째 요소(버튼)를 찾아 'rotateButton' 상수에 저장합니다.
const rotateButton = document.querySelector(".start-rotate");
// HTML 문서에서 '.toy' 클래스를 가진 모든 요소(인형들)를 찾아 'toys' 상수에 NodeList 형태로 저장합니다.
const toys = document.querySelectorAll(".toy");

// 'rotateButton'에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
rotateButton.addEventListener("click", () => {
  // 버튼을 클릭하면 즉시 비활성화하여 애니메이션 도중 중복 클릭을 방지합니다.
  rotateButton.disabled = true;

  // 'toys' NodeList에 있는 각 'toy' 요소에 대해 반복 작업을 수행합니다.
  // forEach는 각 요소(toy)와 그 요소의 인덱스(index)를 인자로 받아 함수를 실행합니다.
  toys.forEach((toy, index) => {
    // 트랜지션(애니메이션)이 시작되기 전의 초기 상태를 설정합니다.
    // 이 작은 회전 각도를 먼저 적용해야 브라우저가 '변화'를 감지하고 트랜지션을 실행할 수 있습니다.
    toy.style.transform = "rotate(8deg)";

    // setTimeout을 사용하여 아주 짧은 지연(10ms) 후에 다음 코드를 실행합니다.
    // 이는 브라우저가 위의 'rotate(8deg)' 스타일을 렌더링할 시간을 주어,
    // 다음 transform 변경이 애니메이션으로 부드럽게 처리되도록 보장하는 기법입니다.
    setTimeout(() => {
      // 최종 목표 회전 각도를 설정합니다.
      // 삼항 연산자 사용: index가 0(첫 번째 인형)이면 360도, 0이 아니면(두 번째 인형) 1440도 회전하도록 설정합니다.
      toy.style.transform = `rotate(${index ? 1440 : 360}deg)`;
    }, 10);
  });

  // 개선 제안: 애니메이션이 끝난 후 버튼을 다시 활성화하려면 아래 코드를 추가할 수 있습니다.
  // toys[toys.length - 1].addEventListener('transitionend', () => {
  //   rotateButton.disabled = false;
  // }, { once: true }); // 이벤트가 한 번만 실행되도록 설정
});
