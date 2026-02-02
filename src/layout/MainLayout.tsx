import Navbar from "../components/Navbar";

/*
  MainLayout Component
  -------------------
  This layout wraps all application pages.
  It provides a shared structure that includes:
  - A persistent navigation bar (Navbar)
  - A main content area where pages are rendered
*/

interface Props {
  // Child components representing the current page
  children: React.ReactNode;
}

const MainLayout = ({ children }: Props) => {
  return (
    <>
      {/* Global navigation bar shown on all pages */}
      <Navbar />

      {/* Main content area for routed pages */}
      <main
        style={{
          padding: "24px",
        }}
      >
        {children}
      </main>
    </>
  );
};

export default MainLayout;
