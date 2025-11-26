
import React, { useState } from 'react';
import { MOCK_CALENDAR_EVENTS } from '../../lib/mockData';
import { CalendarEvent } from '../../types';
import { ArrowLeftIcon, ArrowRightIcon, AddIcon } from '../icons';
import Button from '../ui/Button';
import EventFormModal from '../calendar/EventFormModal';

const CalendarPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 1));
    const [selectedDate, setSelectedDate] = useState(new Date(2024, 10, 4));
    const [isModalOpen, setModalOpen] = useState(false);
    const [eventToEdit, setEventToEdit] = useState<CalendarEvent | null>(null);

    const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    const daysOfWeek = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

    const changeMonth = (offset: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + offset);
            return newDate;
        });
    };

    const openAddModal = () => { setEventToEdit(null); setModalOpen(true); };
    const openEditModal = (event: CalendarEvent) => { setEventToEdit(event); setModalOpen(true); };

    const renderCalendarGrid = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const cells = [];
        for (let i = 0; i < firstDayOfMonth; i++) {
            cells.push(<div key={`empty-start-${i}`} className="border-r border-b border-slate-200"></div>);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dateString = date.toISOString().split('T')[0];
            const dayEvents = MOCK_CALENDAR_EVENTS.filter(e => e.date === dateString);
            const isSelected = selectedDate.toDateString() === date.toDateString();

            cells.push(
                <div key={day} onClick={() => setSelectedDate(date)} className={`border-r border-b border-slate-200 p-2 min-h-[100px] cursor-pointer transition-colors ${isSelected ? 'bg-primary-50' : 'hover:bg-slate-50'}`}>
                    <span className={`font-semibold ${isSelected ? 'text-primary-600' : 'text-slate-700'}`}>{day}</span>
                    <div className="mt-1 space-y-1">
                        {dayEvents.slice(0, 3).map(event => (
                            <div key={event.id} className={`flex items-center text-xs p-1 rounded ${event.color} text-white`}>
                                <event.icon size={12} className="mr-1.5 flex-shrink-0" />
                                <span className="truncate">{event.title}</span>
                            </div>
                        ))}
                    </div>
                </div>
            );
        }
        return cells;
    };

    const selectedDayEvents = MOCK_CALENDAR_EVENTS.filter(e => e.date === selectedDate.toISOString().split('T')[0]);

    return (
        <div className="flex flex-col h-full">
            <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                     <h2 className="text-3xl font-bold text-slate-800">{`${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`}</h2>
                     <div className="flex items-center">
                         <button onClick={() => changeMonth(-1)} className="p-2 rounded-md hover:bg-slate-100 text-slate-500"><ArrowLeftIcon size={20}/></button>
                         <button onClick={() => changeMonth(1)} className="p-2 rounded-md hover:bg-slate-100 text-slate-500"><ArrowRightIcon size={20}/></button>
                     </div>
                </div>
                <Button onClick={openAddModal}><AddIcon size={20}/> Novo Marcador</Button>
            </header>

            <main className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="grid grid-cols-7 text-center font-semibold text-sm text-slate-600">
                        {daysOfWeek.map(day => <div key={day} className="py-3 border-b border-r border-slate-200">{day}</div>)}
                    </div>
                    <div className="grid grid-cols-7 h-full">
                        {renderCalendarGrid()}
                    </div>
                </div>

                <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">{selectedDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
                    <div className="space-y-3">
                        {selectedDayEvents.length > 0 ? selectedDayEvents.map(event => (
                            <div key={event.id} onClick={() => openEditModal(event)} className="p-3 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer hover:border-primary-300">
                                <div className="flex items-start">
                                    <div className={`w-8 h-8 rounded-md flex items-center justify-center mr-3 ${event.color}`}>
                                        <event.icon size={18} className="text-white" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-slate-800">{event.title}</p>
                                        <p className="text-xs text-slate-500">{event.description}</p>
                                    </div>
                                </div>
                            </div>
                        )) : <p className="text-sm text-slate-500 text-center py-8">Nenhum evento para este dia.</p>}
                    </div>
                </div>
            </main>
            
            <EventFormModal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                onSave={() => {}}
                eventToEdit={eventToEdit}
                selectedDate={selectedDate}
            />
        </div>
    );
};

export default CalendarPage;