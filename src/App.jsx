
import BlogProvider from "./context/BlogContext";
import BlogList from "./components/BlogList";

const App = () => {
  return (
    <BlogProvider>
      <BlogList />
    </BlogProvider>
  );
}

export default App;
