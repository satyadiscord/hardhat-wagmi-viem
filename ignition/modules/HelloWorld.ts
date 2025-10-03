import {buildModule} from "@nomicfoundation/hardhat-ignition/modules";

const HelloWorldModule = buildModule("HelloWorldModule", (m) => {
  const helloContract =  m.contract("HelloWorld");


  return {helloContract};
});

export default HelloWorldModule;