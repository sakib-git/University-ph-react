
import { Suspense } from 'react';
import './App.css';
import IssueManagement from './Components/IssueManagement';
import Navbar from './Components/Navbar/Navbar';

const fetchIssues = async () => {
  const result = await fetch('/data.json')
  return result.json()
}

function App() {
  const fetchPromise = fetchIssues()

  return (
    <>
      <Navbar></Navbar>
 
      <Suspense fallback={<p>Loading...</p>}>
   <IssueManagement fetchPromise={fetchPromise}></IssueManagement>
      </Suspense>


    </>
  );
} 

export default App;
