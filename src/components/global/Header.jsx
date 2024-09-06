import React from "react";
import AuthenticatedHeader from "./AuthenticatedHeader";
import NonAuthenticatedHeader from "./NonAuthenticatedHeader";

function Header() {


  return (
  <>
  <NonAuthenticatedHeader/>
  {/* <AuthenticatedHeader/> */}
  </>
  );
}

export default Header;
