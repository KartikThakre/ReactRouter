import { Outlet } from "react-router-dom";
import MainNavigation from "../component/MainNavigation";

function RootLayout() {
  //? with the help outlet we are using the RootLayout as wrapper for all the other routes which are defing in the app.js
  //? The Outlet component in React Router is used to render the matched child route components within a parent route. It acts as a placeholder for where the child routes will be displayed.
  return (
    <>
      <MainNavigation />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;
