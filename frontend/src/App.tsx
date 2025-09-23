import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Insights from './pages/Insights'
import Accounts from './pages/Accounts'
import Ledgers from './pages/Ledgers'
import Budget from './pages/Budget'
import Achievements from './pages/Achievements';

function App() {

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/ledgers" element={<Ledgers />} />
            <Route path="/budgets" element={<Budget />} />
            <Route path="/achievements" element={<Achievements />} />
        </Routes>
    )
}

export default App;
