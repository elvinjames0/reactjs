import logo from "./logo.svg";
import "./App.css";
import DemoClass from "./DemoComponent/DemoClass";
import DemoFunction from "./DemoComponent/DemoFunction";
import BaiTapLayoutBS from "./BaiTapLayoutBS/BaiTapLayoutBS";
import DataBind from "./DataBind/DataBind";
import ConditionalRendering from "./ConditionalRendering/ConditionalRendering";
import DemoState from "./DemoState/DemoState";
import BaitapChonXe from "./BaitapChonXe/BaitapChonXe";
import DemoProps from "./DemoProps/DemoProps";
import DemoComponent from "./DemoComponent";
import { useRef, useState } from "react";
import React from "react";
import EventBiding from "./EventBiding/EventBiding";
import { BrowserRouter, Route, Router, Switch } from "react-router-dom";
import ReactPlayer from "react-player";
const url = "https://www.youtube.com/watch?v=KMd6DU_WiBs";
function App() {
  let [playing, setPlaying] = useState(false);
  console.log("playing: ", playing);
  let [currentTime, setCurrentTime] = useState(0);
  console.log("currentTime: ", currentTime);
  const iframeRef = useRef(null);

  const handlePlayPause = () => {
    setPlaying(!playing);
  };
  const handleProgress = (state) => {
    let u = document.querySelector("iframe").contentWindow.document;
    console.log("u: ", u);
    setCurrentTime(state.playedSeconds);
  };

  const handleKeyPress = (event) => {
    console.log("yes");
    if (event.keyCode === 32) {
      // Phím space có mã keyCode là 32
      handlePlayPause();
    }
  };
  const handleTest = () => {
    console.log("yes");
  };

  return (
    // <BrowserRouter>
    //   <Switch>
    //     <Route exact path="/" component={DemoState} />
    //     <Route exact path="/about" component={EventBiding} />
    //   </Switch>
    // </BrowserRouter>
    // <div>
    //   <ReactPlayer
    //     ref={iframeRef}
    //     url={url}
    //     controls={true}
    //     playing={playing}
    //     onProgress={handleProgress}
    //     width="640px"
    //     height="360px"
    //   />
    //   <p>Current Time: {currentTime} seconds</p>
    //   <p>Press spacebar to play/pause the video.</p>
    //   <div onKeyDown={handleKeyPress} style={{ outline: "none" }}>
    //     {/* tabIndex và style để cho phép div nhận sự kiện onKeyDown */}
    //   </div>
    //   <div
    //     id="yourAnswer"
    //     className="yourClassName"
    //     style={{
    //       width: "10px",
    //       height: "10px",
    //       borderRadius: "50%",
    //       backgroundColor: "green",
    //       transform: "translateX(85.2625px)",
    //     }}
    //   ></div>
    //   <button onClick={handleTest}>Test</button>
    //   <div
    //     style={{ width: "616px", height: "10px", backgroundColor: "red" }}
    //   ></div>

    // </div>
    <div>
      {/* <DemoState /> */}

      <BaitapChonXe />
    </div>
  );
}

export default App;
