// 1. React와 useState 훅을 가져옵니다.
// 🚨 [개선 필요] 현재 이 컴포넌트에서는 상태를 관리하지 않으므로 'useState' 훅은 필요하지 않습니다.
import React, { useState } from "react";

// 2. 이 컴포넌트를 구성하는 다른 자식 컴포넌트들을 가져옵니다.
import ExpenseDate from "./ExpenseDate"; // 날짜를 표시하는 컴포넌트
import Card from "../UI/Card"; // UI를 감싸는 카드 모양의 래퍼(wrapper) 컴포넌트

// 3. 이 컴포넌트에 적용할 CSS 파일을 가져옵니다.
import "./ExpenseItem.css";

// 4. 'ExpenseItem'이라는 이름의 함수형 컴포넌트를 정의합니다.
// 부모 컴포넌트(Expenses.js)로부터 'props' 객체를 통해 데이터를 전달받습니다.
// props에는 title, amount, date 등이 포함됩니다.
const ExpenseItem = (props) => {
  // 5. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 6. Card 컴포넌트를 사용하여 전체 항목을 감쌉니다.
    // 'className="expense-item"'을 전달하여 Card의 기본 스타일 외에
    // ExpenseItem만의 고유한 스타일(예: flexbox 레이아웃)을 적용합니다.
    <Card className="expense-item">
      {/* 7. ExpenseDate 컴포넌트를 렌더링하고, 부모로부터 받은 'date' prop을 그대로 전달합니다. */}
      <ExpenseDate date={props.date} />

      {/* 8. 지출 항목의 제목과 금액을 담는 컨테이너 div 입니다. */}
      <div className="expense-item__description">
        {/* 9. 부모로부터 받은 'title' prop을 h2 태그 안에 표시합니다. */}
        <h2>{props.title}</h2>
        {/* 10. 부모로부터 받은 'amount' prop을 div 태그 안에 달러($) 기호와 함께 표시합니다. */}
        <div className="expense-item__price">${props.amount}</div>
      </div>
    </Card>
  );
};

// 11. 다른 파일에서 이 ExpenseItem 컴포넌트를 사용할 수 있도록 내보냅니다.
export default ExpenseItem;
