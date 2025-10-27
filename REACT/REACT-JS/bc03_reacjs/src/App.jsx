import logo from "./logo.svg";
import "./App.css";
// import DemoClass from "./DemoComponent/DemoClass";
// import DemoFunction from "./DemoComponent/DemoFunction";
import BaiTapLayoutBS from "./BaiTapLayoutBS/BaiTapLayoutBS";
import DataBind from "./DataBind/DataBind";
import EventBinding from "./EventBinding/EventBinding";
import ConditionalRendering from "./ConditionalRendering/ConditionalRendering";
import DemoState from "./DemoState/DemoState";
import BaiTapChonXe from "./BaiTapChonXe/BaiTapChonXe";
import DemoProps from "./DemoProps/DemoProps";
import BaiTapShoeShop from "./BaiTapShoeShop/BaiTapShoeShop";
import "antd/dist/antd.css";
import DemoMiniRedux from "./DemoMiniRedux/DemoMiniRedux";
// import { UseTransition } from "./spring/UseTransition";
// import { CountdownTimer } from "./TimeCountDown/CountDown";
// import { KhachLzDemo } from "./KhachLzDemo/KhachLzDemo";

function App() {
  const THREE_DAYS_IN_MS = 3 * 24 * 60 * 60 * 1000;
  const NOW_IN_MS = new Date().getTime();
  const dateTimeAfterThreeDays = NOW_IN_MS + THREE_DAYS_IN_MS;

  return (
    <div className="App">
      {/* <DemoClass />
      <DemoFunction /> */}
      {/* <BaiTapLayoutBS /> */}
      {/* <DataBind /> */}
      {/* <EventBinding /> */}
      {/* <ConditionalRendering /> */}
      <DemoState />
      {/* <BaiTapChonXe /> */}
      {/* <DemoProps /> */}
      {/* <BaiTapShoeShop /> */}
      {/* <DemoMiniRedux /> */}
      {/* <UseTransition /> */}
      {/* <CountdownTimer targetDate={dateTimeAfterThreeDays} /> */}
      {/* <KhachLzDemo /> */}
    </div>
  );
}

export default App;
