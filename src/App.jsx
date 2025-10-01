import BillTable from "./components/BillTable.jsx";
import HoverDropDown from "./components/HoverDropDwon.jsx";
import ImageZoomIn from "./components/ImageZoomIn.jsx";
import ReduxLearn from "./components/ReduxLearn.jsx";
import SocialMidea from "./components/SocialMidea.jsx";
import ZoomInZoomOut from "./components/ZoomInZoomOut.jsx";
import { Provider } from "react-redux";
// import store from "./store/store.js";
import CustomerAdd from "./components/CustomerAdd.jsx";
import CustomerView from "./components/CustomerView.jsx";
import { store } from "./store/CustomerStore.jsx";

function App() {
  return (
    <>
      {/* <BillTable /> 
       <ZoomInZoomOut />
      <ImageZoomIn /> */}
      {/* <HoverDropDown /> */}
      {/* <SocialMidea /> */}
      {/* <Provider store={store}> */}
      {/* <ReduxLearn /> */}

      {/* </Provider> */}
      <Provider store={store}>
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-center mb-8">
          Customer Management
        </h1>
        <CustomerAdd />
        <CustomerView />
      </div>
    </Provider>
    </>
  );
}

export default App;
