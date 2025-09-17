import React from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './CalendarView.css';

const CalendarView = ({ todos }) => {
  // Map todos with deadlines to calendar tile content
  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const dayTasks = todos.filter(
        t => t.deadline && t.deadline === date.toISOString().slice(0, 10)
      );
      if (dayTasks.length > 0) {
        return (
          <ul className="calendar-task-list">
            {dayTasks.map(task => (
              <li key={task.id} className="calendar-task-pill">
                {task.text}
              </li>
            ))}
          </ul>
        );
      }
    }
    return null;
  };

  return (
    <div className="calendar-card">
      <h1 className="calendar-title">Calendar</h1>
      <Calendar tileContent={tileContent} showNeighboringMonth={false} />
    </div>
  );
};

export default CalendarView;
