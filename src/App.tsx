import Header from "./components/Header";
import ImageViewer from "./components/ImageViewer";

function App() {
  return (
    <div className="app">
      <div className="starfield" />
      <div className="starfield__medium" />
      <div className="starfield__large" />
      <Header />
      <ImageViewer />
    </div>
  );
}

export default App;
