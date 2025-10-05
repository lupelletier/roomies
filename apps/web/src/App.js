import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
const demoChores = [
    { id: 'c1', name: 'Dishes', frequency: 'daily', points: 5 },
    { id: 'c2', name: 'Trash', frequency: 'daily', points: 3 },
    { id: 'c3', name: 'Vacuum', frequency: 'weekly', points: 8 },
];
const demoRoommates = [
    { id: 'r1', name: 'Alex', points: 12 },
    { id: 'r2', name: 'Sam', points: 10 },
];
export function App() {
    const [chores, setChores] = useState([]);
    const [roommates, setRoommates] = useState([]);
    useEffect(() => {
        // MVP: seed demo data
        setChores(demoChores);
        setRoommates(demoRoommates);
    }, []);
    return (_jsxs("div", { className: "container", children: [_jsxs("header", { children: [_jsx("h1", { children: "Roomies" }), _jsx("p", { children: "Make chores fair, fun, and transparent." })] }), _jsxs("section", { className: "grid", children: [_jsxs("div", { className: "card", children: [_jsx("h2", { children: "Chores" }), _jsx("ul", { children: chores.map((c) => (_jsxs("li", { children: [_jsx("strong", { children: c.name }), " \u00B7 ", c.frequency, " \u00B7 ", c.points, " pts"] }, c.id))) })] }), _jsxs("div", { className: "card", children: [_jsx("h2", { children: "Roommates" }), _jsx("ol", { children: roommates
                                    .slice()
                                    .sort((a, b) => b.points - a.points)
                                    .map((r) => (_jsxs("li", { children: [r.name, ": ", r.points, " pts"] }, r.id))) })] })] }), _jsx("footer", { children: _jsxs("small", { children: ["Draft MVP \u2014 driven by specs in ", _jsx("code", { children: "spec/" }), "."] }) })] }));
}
