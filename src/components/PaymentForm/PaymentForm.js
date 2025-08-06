// 1. React와 'useState' 훅을 가져옵니다.
import React, { useState } from "react";

// 2. 이 컴포넌트에 적용할 CSS 파일을 가져옵니다.
import "./PaymentForm.css";

// 3. 'PaymentForm' 함수형 컴포넌트를 정의합니다.
// 부모 컴포넌트(App.js)로부터 'getPaymentFormData' 함수를 props로 전달받습니다.
// 이 함수는 자식 컴포넌트에서 부모 컴포넌트로 데이터를 전달하는 데 사용됩니다.
const PaymentForm = ({ getPaymentFormData }) => {
  // 4. 'useState'를 사용하여 폼의 모든 입력 값을 하나의 객체로 관리합니다.
  // 'objectState'는 현재 폼의 상태(이름, 가격, 날짜)를 담고 있습니다.
  // 'setObjectState'는 이 상태를 업데이트하는 함수입니다.
  const [objectState, setObjectState] = useState({
    name: "",
    price: 0,
    today: new Date(),
  });

  // 5. '이름' 입력 필드의 값이 변경될 때마다 호출되는 핸들러 함수입니다.
  const inputTextHandler = (event) => {
    // 함수형 업데이트를 사용하여 이전 상태(prevState)를 기반으로 새 상태를 만듭니다.
    // 전개 구문(...)을 사용해 이전 상태 객체를 복사하고, 'name' 속성만 새로운 값으로 덮어씁니다.
    setObjectState((prevState) => ({ ...prevState, name: event.target.value }));
  };

  // 6. '금액' 입력 필드의 값이 변경될 때마다 호출되는 핸들러 함수입니다.
  const inputNumberHandler = (event) => {
    // 🚨 [개선 필요] event.target.value는 항상 문자열을 반환하므로, 숫자 타입으로 변환해주는 것이 좋습니다.
    setObjectState((prevState) => ({
      ...prevState,
      price: event.target.value,
    }));
  };

  // 7. '날짜' 입력 필드의 값이 변경될 때마다 호출되는 핸들러 함수입니다.
  const inputDateHandler = (event) => {
    // 날짜 입력값(문자열)을 JavaScript의 Date 객체로 변환하여 상태를 업데이트합니다.
    setObjectState((prevState) => ({
      ...prevState,
      today: new Date(event.target.value),
    }));
  };

  // 8. 폼이 제출될 때(사용자가 '결제 추가' 버튼을 클릭할 때) 호출되는 핸들러 함수입니다.
  const buttonSubmitHandler = (event) => {
    // 폼 제출 시 발생하는 브라우저의 기본 동작(페이지 새로고침)을 막습니다.
    event.preventDefault();
    // props로 받은 'getPaymentFormData' 함수를 호출하여 현재 폼 상태(objectState)를 부모 컴포넌트로 전달합니다.
    getPaymentFormData(objectState);

    // 폼 제출 후, 입력 필드를 초기화하기 위해 상태를 다시 기본값으로 설정합니다.
    setObjectState({
      name: "",
      price: 0,
      today: new Date(),
    });
  };

  // 9. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    <div className="new-payment">
      {/* 10. form 태그의 onSubmit 이벤트에 buttonSubmitHandler를 연결합니다. */}
      <form onSubmit={buttonSubmitHandler}>
        <div className="new-payment__controls">
          {/* 11. 이름 입력 필드 (제어 컴포넌트) */}
          <div className="new-payment__control">
            <label>이름</label>
            {/* 'value'를 state와 연결하고, 'onChange' 이벤트를 핸들러와 연결합니다. */}
            <input
              type="text"
              value={objectState.name}
              onChange={inputTextHandler}
            />
          </div>
          {/* 12. 금액 입력 필드 (제어 컴포넌트) */}
          <div className="new-payment__control">
            <label>금액</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={objectState.price}
              onChange={inputNumberHandler}
            />
          </div>
          {/* 13. 날짜 입력 필드 (제어 컴포넌트) */}
          <div className="new-payment__control">
            <label>날짜</label>
            {/* <input type="date">는 'YYYY-MM-DD' 형식의 문자열을 value로 받습니다. */}
            {/* 따라서 state의 Date 객체를 toISOString()을 사용해 해당 형식으로 변환해줍니다. */}
            <input
              type="date"
              min="2019-01-01"
              max="2022-12-31" // 날짜 선택 범위를 제한합니다.
              value={objectState.today.toISOString().split("T")[0]}
              onChange={inputDateHandler}
            />
          </div>
        </div>
        <div className="new-payment__actions">
          <button type="submit">결제 추가</button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;
