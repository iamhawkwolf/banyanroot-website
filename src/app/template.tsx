/** Gentle fade between pages (opacity only, so pinned sections and fixed elements are unaffected). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
