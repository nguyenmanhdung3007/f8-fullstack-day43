import { Button } from "@/components/ui/button";
import paths from "@/configs/paths";
import { useDevicesQuery } from "@/services/auth";
import { NavLink } from "react-router";

function Home() {
  // kiểm tra xem đã có thông tin người dùng chưa thì hiển thị nút đăng ký
  // và đăng nhập
  const { data: devices } = useDevicesQuery();

  console.log(devices);

  return (
    <div>
      <h1 className="font-bold text-3xl mt-3 text-center">Home page</h1>
      <div className="mt-5 mb-5 flex gap-2">
        <NavLink to={paths.hocdemo}>
          <Button variant="outline">Render HOC Demo</Button>
        </NavLink>
        <NavLink to={paths.props}>
          <Button>Render Props Demo</Button>
        </NavLink>
      </div>
    </div>
  );
}

export default Home;
