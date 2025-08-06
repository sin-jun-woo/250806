// 1. React 라이브러리와 필요한 자식 컴포넌트, CSS 파일을 가져옵니다.
import React from "react";
import ExpenseItem from "./ExpenseItem"; // 개별 지출 항목을 표시하는 컴포넌트
import Card from "../UI/Card"; // UI를 감싸는 카드 모양의 래퍼(wrapper) 컴포넌트
import "./Expenses.css"; // 이 컴포넌트에 적용될 스타일

// 2. 'Expenses'라는 이름의 함수형 컴포넌트를 정의합니다.
// 부모 컴포넌트(App.js)로부터 'props'를 통해 데이터를 전달받습니다.
// 여기서는 props.items에 지출 항목 배열이 담겨 올 것으로 예상됩니다.
const Expenses = (props) => {
  return (
    // 3. Card 컴포넌트를 사용하여 전체 지출 목록을 감쌉니다.
    // 'className="expenses"'를 전달하여 Card 컴포넌트에 추가적인 CSS 클래스를 적용합니다.
    <Card className="expenses">
      {/* 4. 🚨 [개선 필요] JavaScript의 map() 함수를 사용하여 props.items 배열의 모든 항목을 순회합니다. */}
      {/* 배열의 각 'item' 객체에 대해 <ExpenseItem /> 컴포넌트를 하나씩 생성하여 새로운 배열을 만듭니다. */}
      {/* React는 이 컴포넌트 배열을 화면에 렌더링합니다. */}
      {/* 이 방식은 동적인 목록을 렌더링할 때 사용하는 핵심 패턴입니다. */}
      {props.items.map((item) => (
        <ExpenseItem
          // 5. 각 item 객체의 속성(title, amount, date)을 ExpenseItem 컴포넌트의 props로 전달합니다.
          title={item.title}
          amount={item.amount}
          date={item.date}
        />
      ))}
    </Card>
  );
};

// 6. 다른 파일에서 Expenses 컴포넌트를 사용할 수 있도록 내보냅니다.
export default Expenses;
