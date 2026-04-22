import StudentRow from '../StudentRow/StudentRow';
import './StudentTable.css';

function StudentTable({ students, onScoreChange, onDelete, searchQuery }) {
  if (students.length === 0) {
    return (
      <div className="card student-table__empty">
        <div className="student-table__empty-icon">
          {searchQuery ? '🔍' : '📋'}
        </div>
        <p className="student-table__empty-text">
          {searchQuery
            ? `NO RESULTS FOR "${searchQuery.toUpperCase()}"`
            : 'NO STUDENT RECORDS FOUND'}
        </p>
        {searchQuery && (
          <p className="student-table__empty-hint">Try a different query.</p>
        )}
      </div>
    );
  }

  return (
    <div className="card student-table__wrapper">
      <span className="student-table__count">{students.length} entries</span>

      <div className="student-table__scroll">
        <table className="student-table" role="table" aria-label="Student Scoreboard">
          <thead>
            <tr>
              <th>Name</th>
              <th>Score</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <StudentRow
                key={student.id}
                student={student}
                onScoreChange={onScoreChange}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
