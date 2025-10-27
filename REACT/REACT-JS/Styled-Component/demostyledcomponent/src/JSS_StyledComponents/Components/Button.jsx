import styled from "styled-components";

export const Button = styled.button`
  background-color: ${(props) => (props.bgPrimary ? "purple" : "red")};
  color: green;
  &:hover {
    color: red;
    background-color: green;
  }
  &.button-styled {
    color: yellow;
    &:hover {
      color: black;
    }
  }
`;
export const Btn = styled(Button)`
  background-color: orange;
  font-size: 50px;
`;
export const H1 = styled.h1`
  background-color: ${(props) => (props.bgSuccess ? "green" : "red")};
  font-size: 30px;
  color: red;
`;
export const H2 = styled(H1)`
  color: blue;
`;
