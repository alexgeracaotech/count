
import Count from "./Count";
import Button from "./Button";
import { useState } from "react";

export default function App() {

  const [value, setValue] = useState(0);

  return (
    <>
      <Count value={value} />
      <div>
        <Button
          text='Decrement'
          value={value}
          setValue={setValue}
        />
        <Button
          text='Reset'
          value={value}
          setValue={setValue}
        />
        <Button
          text='Increment'
          value={value}
          setValue={setValue}
        />
      </div>
    </>
  );
}
