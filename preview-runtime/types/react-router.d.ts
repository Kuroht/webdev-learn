// A small, simplified description of react-router, for the editor's TypeScript checks in the
// lessons. It only lists what the lessons use. (The real react-router types are spread over
// many files; this keeps the editor simple.) The real react-router runs in the preview.
import type { ComponentType, ReactNode } from 'react';

// One route: which path shows which page. `children` are routes inside this one (shown in <Outlet />).
export interface RouteObject {
  path?: string;
  index?: boolean;
  element?: ReactNode;
  Component?: ComponentType | null;
  children?: RouteObject[];
  handle?: unknown;
}

export interface DataRouter {
  navigate(to: string): Promise<void>;
}

// In the preview there is no address bar, so the routes live in memory.
export function createMemoryRouter(routes: RouteObject[], options?: { initialEntries?: string[] }): DataRouter;
export function RouterProvider(props: { router: DataRouter }): ReactNode;
export function MemoryRouter(props: { initialEntries?: string[]; children?: ReactNode }): ReactNode;
export function Routes(props: { children?: ReactNode }): ReactNode;
export function Route(props: { path?: string; index?: boolean; element?: ReactNode; children?: ReactNode }): ReactNode;
export function Outlet(): ReactNode;

export function Link(props: { to: string; children?: ReactNode; className?: string; id?: string }): ReactNode;
export function NavLink(props: {
  to: string;
  children?: ReactNode;
  className?: string | ((state: { isActive: boolean }) => string);
  id?: string;
  end?: boolean;
}): ReactNode;

// The ":id" parts of the path. Always strings (or undefined): convert them yourself.
export function useParams<Key extends string = string>(): Readonly<Partial<Record<Key, string>>>;
export function useNavigate(): (to: string | number) => void;
export function useLocation(): { pathname: string; search: string; hash: string };
