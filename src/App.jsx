import { useState, useEffect, useCallback, useMemo } from 'react';
import './index.css';
import Header from './components/Header/Header';
import StatsBar from './components/StatsBar/StatsBar';
import SearchBar from './components/SearchBar/SearchBar';
import StudentTable from './components/StudentTable/StudentTable';
import AddStudentForm from './components/AddStudentForm/AddStudentForm';

const STORAGE_KEY = 'scoreboard_students';

const defaultStudents = [
  { id: 1, name: 'Anubhav Sharma', score: 85, isNew: false },
  { id: 2, name: 'Priya Nair',     score: 37, isNew: false },
  { id: 3, name: 'Rahul Gupta',    score: 62, isNew: false },
  { id: 4, name: 'Sneha Patel',    score: 91, isNew: false },
  { id: 5, name: 'Karthik Menon',  score: 28, isNew: false },
];

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return defaultStudents;
}

let nextId = 100;

function App() {
  const [students, setStudents] = useState(loadFromStorage);
  const [searchQuery, setSearchQuery] = useState('');

  // Persist to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // Compute a safe starting ID
  useEffect(() => {
    const maxId = students.reduce((m, s) => (s.id > m ? s.id : m), 0);
    nextId = maxId + 1;
  }, []); // eslint-disable-line

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) => s.name.toLowerCase().includes(q));
  }, [students, searchQuery]);

  const stats = useMemo(() => {
    const passed  = students.filter((s) => Number(s.score) >= 40).length;
    const failed  = students.length - passed;
    const avgScore = students.length
      ? Math.round(students.reduce((sum, s) => sum + (Number(s.score) || 0), 0) / students.length)
      : 0;
    return { total: students.length, passed, failed, avgScore };
  }, [students]);

  const handleScoreChange = useCallback((id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore, isNew: false } : s))
    );
  }, []);

  const handleAddStudent = useCallback(({ name, score }) => {
    const id = nextId++;
    setStudents((prev) => [{ id, name, score, isNew: true }, ...prev]);
    setTimeout(() => {
      setStudents((prev) =>
        prev.map((s) => (s.id === id ? { ...s, isNew: false } : s))
      );
    }, 600);
  }, []);

  const handleDeleteStudent = useCallback((id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }, []);

  return (
    <div className="app">
      <Header />
      <StatsBar stats={stats} />
      <SearchBar query={searchQuery} onChange={setSearchQuery} />
      <StudentTable
        students={filteredStudents}
        onScoreChange={handleScoreChange}
        onDelete={handleDeleteStudent}
        searchQuery={searchQuery}
      />
      <AddStudentForm onAddStudent={handleAddStudent} />
      <footer className="app-footer">
        ACADEMIC TERMINAL &nbsp;·&nbsp; SECURE SESSION
      </footer>
    </div>
  );
}

export default App;
