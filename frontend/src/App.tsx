import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.js'
import Budget from './pages/Budget.js'
import Insights from './pages/Insights.js'
import Achievement from './pages/Achievement/achievementPage.js';

function App() {

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/budgets" element={<Budget />} />
            <Route path="/achievements" element={<Achievement />} />
            <Route path="/insights" element={<Insights />} />
        </Routes>
    )
}

export default App;
