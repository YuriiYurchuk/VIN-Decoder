import { Link, NavLink, Outlet } from "react-router";
import "./Layout.css";

export function Layout() {
	return (
		<div className="layout">
			<header className="layout__header">
				<Link to="/" className="layout__brand">
					VIN · Decoder
				</Link>
				<nav className="layout__nav" aria-label="Основна навігація">
					<NavLink to="/variables">Довідник</NavLink>
				</nav>
			</header>
			<main className="layout__main">
				<Outlet />
			</main>
		</div>
	);
}
