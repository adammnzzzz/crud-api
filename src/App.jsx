import Navbar from './components/Navbar';
import ProductContainer from './containers/ProductContainer';

function App() {
  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      <ProductContainer />
    </div>
  );
}

export default App;