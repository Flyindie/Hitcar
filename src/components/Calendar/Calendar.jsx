import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import "./Calendar.css"

export default function Calendars({ setDateToday, open, setIsOpen }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const containerRef = useRef(null);

    const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    // ย้าย useEffect ออกมาข้างนอก
useEffect(() => {
    const handleClickOutside = (e) => {
        // เช็คว่าคลิกนอก calendar และไม่ใช่ปุ่มเปิด
        if (containerRef.current && 
            !containerRef.current.contains(e.target) && 
            !e.target.closest('[data-calendar-toggle]')) {
            setIsOpen(false);
        }
    };

    if (open) {
        document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => document.removeEventListener('mousedown', handleClickOutside);
}, [open, setIsOpen]);

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    };

    const handleDateClick = (day) => {
        const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        setSelectedDate(newDate);
        
        // Format วันที่
        const formatted = newDate.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
        setDateToday(formatted);
        setIsOpen(false);
    };

    const renderCalendar = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const firstDay = new Date(year, month, 1).getDay();
        const lastDate = new Date(year, month + 1, 0).getDate();
        const prevLastDate = new Date(year, month, 0).getDate();

        const today = new Date();
        const days = [];

        // Previous month days
        for (let i = firstDay; i > 0; i--) {
            days.push(
                <div key={`prev-${i}`} className="day other-month">
                    {prevLastDate - i + 1}
                </div>
            );
        }

        // Current month days
        for (let i = 1; i <= lastDate; i++) {
            const isToday = i === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear();

            const isSelected = selectedDate &&
                i === selectedDate.getDate() &&
                month === selectedDate.getMonth() &&
                year === selectedDate.getFullYear();

            days.push(
                <div
                    key={`current-${i}`}
                    className={`day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleDateClick(i)}
                >
                    {i}
                </div>
            );
        }

        // Next month days
        const totalCells = firstDay + lastDate;
        const remainingCells = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
        for (let i = 1; i <= remainingCells; i++) {
            days.push(
                <div key={`next-${i}`} className="day other-month">
                    {i}
                </div>
            );
        }

        return days;
    };

    if (!open) return null; // ไม่แสดงอะไรถ้าปิด

    return (
        <div ref={containerRef} className="calendar-popup">
            <div className="calendar-header">
                <button onClick={prevMonth}>
                    <ChevronLeft size={20} color="#666" />
                </button>
                <h3>{months[currentDate.getMonth()]}</h3>
                <button onClick={nextMonth}>
                    <ChevronRight size={20} color="#666" />
                </button>
            </div>

            <div className="calendar-weekdays">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                    <div key={day} className="weekday">
                        {day}
                    </div>
                ))}
            </div>

            <div className="calendar-days">
                {renderCalendar()}
            </div>
        </div>
    );
}