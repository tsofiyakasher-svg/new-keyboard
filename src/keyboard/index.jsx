import { useState } from "react";
import ButtonsPanel from "./Components/ButtonsPanel/buttonsPanel";
import Display from "./Components/Display/display";

const Keyboard = () => {
  const [html, setHtml] = useState(
    <span id="main">
      <span></span>
    </span>
  );

  return (
    <>
      <div>
        <Display html={html} />
      </div>

      <div>
        <ButtonsPanel html={html} setHtml={setHtml} />
      </div>
    </>
  );
};

export default Keyboard;
