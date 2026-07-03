import React from "react";
import {NavigationConatiner} from "@react-navigation/native";
import Navigator from './src/navigation/navigator.js';

const App = () => {
  return(
    <NavigationConatiner>
      <Navigator/>
    </NavigationConatiner>
  );
};

export default App;