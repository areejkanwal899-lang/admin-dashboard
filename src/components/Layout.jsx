import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ page, setPage, dark, setDark, children }) {
  return (
    <div className="flex min-h-screen bg-[#0f1117]">
      <Sidebar page={page} setPage={setPage} />
      <div className="ml-60 flex-1 flex flex-col">
        <Navbar dark={dark} setDark={setDark} />
        <main className="p-7 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;