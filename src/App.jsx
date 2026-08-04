import { Routes, Route } from 'react-router';
import Nav from './components/Nav';
import SignUpForm from '../pages/SignUpForm';


const App = () => {

  return (
    <>
    <Nav />
      <h1>Hello, friend!</h1>
      <Routes>
        <Route path = '/sign-up' element={<SignUpForm />}/>
      </Routes>
    </>
  );
};

export default App