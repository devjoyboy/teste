
import React, { useState } from 'react';
import Card from '../ui/Card';
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react';

const CalendarWidget: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 19)); // November 2024, with some dates selected

  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const selectedDates = [4, 9, 19, 22, 23];
  const colors = ['bg-purple-500', 'bg-purple-500', 'bg-teal-500', 'bg-amber-500', 'bg-amber-500'];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const changeMonth = (offset: number) => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() + offset);
      return newDate;
    });
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    
    // Previous month's days
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

    const blanks = Array(firstDay).fill(null).map((_, i) => (
        <div key={`blank-${i}`} className="text-center py-2 text-slate-400">
            {daysInPrevMonth - firstDay + i + 1}
        </div>
    ));

    const days = Array.from({ length: daysInMonth }, (_, i) => {
        const day = i + 1;
        const isSelected = selectedDates.includes(day);
        let colorClass = 'text-slate-700';
        if (isSelected) {
            const colorIndex = selectedDates.indexOf(day);
            colorClass = `${colors[colorIndex]} text-white`;
        }
        
        return (
            <div key={`day-${day}`} className={`text-center py-2 rounded-full w-8 h-8 flex items-center justify-center mx-auto ${colorClass}`}>
                {day}
            </div>
        );
    });

    return [...blanks, ...days];
  };

  return (
    <Card.Container>
      <Card.Header>
        <div className="flex items-center justify-between">
          <Card.Title>{`${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`}</Card.Title>
          <div className="flex items-center space-x-2">
            <button onClick={() => changeMonth(-1)} className="p-1 rounded-full hover:bg-slate-100">
              <ArrowLeft2 size={16} className="text-slate-600" />
            </button>
            <button onClick={() => changeMonth(1)} className="p-1 rounded-full hover:bg-slate-100">
              <ArrowRight2 size={16} className="text-slate-600" />
            </button>
          </div>
        </div>
      </Card.Header>
      <Card.Content>
        <div className="grid grid-cols-7 gap-y-2 text-sm text-center">
            {daysOfWeek.map(day => <div key={day} className="font-medium text-slate-500">{day}</div>)}
            {renderCalendar()}
        </div>
      </Card.Content>
    </Card.Container>
  );
};

export default CalendarWidget;