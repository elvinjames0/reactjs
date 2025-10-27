import React from "react";
import { Btn, Button, H1, H2 } from "../Components/Button";
import { Link, StyledLink } from "../Components/Link";
import { TextField } from "../Components/TextField";

export default function DemoJSS() {
  return (
    <div>
      <Button className="button-styled" bgPrimary>
        Click me !
      </Button>
      <Btn>Click me !</Btn>
      <H1 bgSuccess>yasuo</H1>
      <H2>lee sin</H2>
      <Link></Link>
      <StyledLink className="yasuo">Huy Thành</StyledLink>
      <TextField inputColor="yellow" />
    </div>
  );
}
