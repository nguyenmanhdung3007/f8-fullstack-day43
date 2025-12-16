import DefaultLayout from "./layouts/DefaultLayout";
import paths from "./configs/paths";
import Home from "./pages/Home";
import AuthLayout from "./layouts/AuthLayout";
import AuthLogin from "./pages/Auth/Login";
import AuthRegister from "./pages/Auth/Register";
import NoLayout from "./layouts/NoLayout";
import NotFound from "./pages/NotFound";
import UserProfile from "./pages/HOCDemo/components/UserProfile";
import ProductList from "./pages/HOCDemo/components/ProductList";
import HOCDemo from "./pages/HOCDemo";
import RenderPropsDemo from "./pages/RenderPropsDemo";

const routes = [
  {
    layout: DefaultLayout,
    children: [
      { path: paths.home, component: Home },
      // { path: paths.profile, component: UserProfile, private: true },
      // { path: paths.product, component: ProductList, private: true },
      { path: paths.hocdemo, component: HOCDemo, private: true },
      { path: paths.props, component: RenderPropsDemo, private: true },
    ],
  },
  {
    layout: AuthLayout,
    children: [
      { path: paths.login, component: AuthLogin },
      { path: paths.register, component: AuthRegister },
    ],
  },
  {
    layout: NoLayout,
    children: [{ path: paths.notFound, component: NotFound }],
  },
];

export default routes;
