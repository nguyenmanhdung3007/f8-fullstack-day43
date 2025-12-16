import { BrowserRouter as Router, Routes, Route } from "react-router";
import routes from "./routes";
import { Fragment } from "react";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        {routes.map((route, index) => {
          const Layout = route.layout;
          return (
            <Route key={index} element={<Layout />}>
              {route.children.map((child, index) => {
                const Comp = child.component;
                const PrivateWrapper = child.private ? PrivateRoute : Fragment;
                return (
                  <Route
                    key={index}
                    path={child.path}
                    element={
                      <PrivateWrapper>
                        <Comp />
                      </PrivateWrapper>
                    }
                  />
                );
              })}
            </Route>
          );
        })}
      </Routes>
    </Router>
  );
}

export default App;
