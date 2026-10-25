/**
 * Re-mounts on every navigation, giving each route a short enter transition.
 * CSS-only on purpose: JS-driven opacity:0 would hide the whole page until hydration.
 */
export default function Template({ children }) {
  return <div className="page-in">{children}</div>;
}
