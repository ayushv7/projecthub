import Header from "./Header";
import Sidebar from "./Sidebar";

function AppLayout({children}){
    return(
    <>
    <div className="app-layout">
        <Sidebar/>
        <div className="main-column">
            <Header/>
            <main className="content-area">
                {children}
            </main>
        </div>
    </div>
    </>
    )
};

export default AppLayout;