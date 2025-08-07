// 1. React의 'useState' 훅과 필요한 컴포넌트, CSS 파일을 가져옵니다.
// useState: 함수형 컴포넌트에서 상태(state)를 관리하게 해주는 훅(hook)입니다.
// PaymentForm: 새로운 지출 항목을 입력받는 폼 컴포넌트입니다.
// Expenses: 지출 항목 목록을 화면에 표시하는 컴포넌트입니다.
import { useState } from "react";
import "./App.css";
import PaymentForm from "./components/PaymentForm/PaymentForm";
import Expenses from "./components/Payments/Expenses";

// 2. 'App'이라는 이름의 메인 컴포넌트를 정의합니다.
function App() {
  // 3. 'useState'를 사용하여 'expenses'라는 상태 변수를 선언합니다.
  // 'expenses'는 지출 항목들의 배열을 저장하고, 'setExpenses'는 이 배열을 업데이트하는 함수입니다.
  // 초기값으로 하나의 지출 항목 객체를 가진 배열을 설정합니다.
  const [expenses, setExpenses] = useState([
    {
      id: "e1",
      title: "수건",
      amount: 12.33,
      date: new Date(2025, 8, 14), // JavaScript의 Date 객체 (월은 0부터 시작하므로 8은 9월을 의미)
    },
  ]);

  // 4. 자식 컴포넌트(PaymentForm)로부터 새로운 지출 데이터를 받아 'expenses' 상태를 업데이트하는 함수입니다.
  // 이 함수는 PaymentForm 컴포넌트에 props로 전달됩니다. (자식 -> 부모 데이터 전달 패턴)
  const getPaymentFormData = (data) => {
    // 🚨 [개선 필요] 현재 코드는 새 항목이 추가될 때마다 기존 항목을 '덮어쓰고' 있습니다.
    // 따라서 새 항목을 추가하면 이전에 있던 '수건' 항목이 사라지게 됩니다.
    // 기존 항목들을 유지하면서 새 항목을 추가하도록 수정하는 것이 좋습니다. (아래 개선 제안 참고)
    setExpenses([
      {
        // Math.random()은 고유함을 보장하지 않으므로, 실제 애플리케이션에서는
        // uuid와 같은 라이브러리를 사용해 고유 ID를 생성하는 것이 더 안정적입니다.
        id: Math.random().toString(),
        title: data.name,
        amount: data.price,
        date: new Date(data.today),
      },
    ]);
  };

  // 5. 컴포넌트가 화면에 렌더링할 JSX를 반환합니다.
  return (
    // 6. React Fragment(<>)를 사용하여 여러 컴포넌트를 감쌉니다. 불필요한 div 태그 생성을 막아줍니다.
    <>
      {/* 7. PaymentForm 컴포넌트를 렌더링합니다. */}
      {/* 'getPaymentFormData' 함수를 동일한 이름의 prop으로 전달하여 자식 컴포넌트가 호출할 수 있게 합니다. */}
      <PaymentForm getPaymentFormData={getPaymentFormData} />

      {/* 8. Expenses 컴포넌트를 렌더링합니다. */}
      {/* 'expenses' 상태 배열을 'items'라는 이름의 prop으로 전달합니다. */}
      <Expenses items={expenses} />
    </>
  );
}

// 9. 다른 파일에서 App 컴포넌트를 사용할 수 있도록 내보냅니다.
export default App;
