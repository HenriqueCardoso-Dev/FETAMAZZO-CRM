import { Link } from "react-router-dom";

type MenuItem = { title: string; href: string; description: string };

function TopMenu({ data }: { data: MenuItem[] }) {
  return (
    <div className="menu">
      {data?.map((component, idx) => (
        <Link key={component.href ?? idx} to={component.href}>
          {component.title}
        </Link>
      ))}
    </div>
  )
}

export default TopMenu;