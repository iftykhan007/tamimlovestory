import React, { useState, useEffect } from 'react';
import { Heart, CalendarDays, Clock, Utensils, Sparkles, ArrowRight, Check } from 'lucide-react';

export default function App() {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedFood, setSelectedFood] = useState(null);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });

  // Dynamic calendar logic
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const timeOptions = [
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM",
    "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM",
    "8:00 PM", "9:00 PM"
  ];

  const foodOptions = [
    { name: "Pizza", emoji: "🍕" },
    { name: "Sushi", emoji: "🍣" },
    { name: "Burgers", emoji: "🍔" },
    { name: "Pasta", emoji: "🍝" },
    { name: "Tacos", emoji: "🌮" },
    { name: "Ramen", emoji: "🍜" },
  ];

  const handleNoButtonHover = () => {
    const randomX = Math.floor(Math.random() * 250) - 125; 
    const randomY = Math.floor(Math.random() * 250) - 125; 
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const nextStep = () => setStep(step + 1);

  return (
    <div className="min-h-screen bg-[#fdfbfb] flex items-center justify-center p-4 sm:p-8 font-sans text-slate-800 selection:bg-rose-200 relative overflow-hidden">
      
      {/* Decorative Background Blur */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-300/30 rounded-full blur-[100px] pointer-events-none" />

      {step === 1 && (
        <div className="bg-white/60 backdrop-blur-2xl p-10 sm:p-12 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(225,29,72,0.1)] text-center max-w-md w-full border border-white/80 transition-all duration-700 animate-in fade-in zoom-in-95 relative z-10">
          <div className="flex justify-center mb-6">
            <Sparkles className="text-rose-400 w-8 h-8 animate-pulse" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-serif italic text-slate-800 mb-12 leading-snug">
            Will you be my date again, my love? <span className="not-italic text-rose-400">🌸</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative min-h-[140px] sm:min-h-0 sm:h-16">
            <button 
              onClick={nextStep}
              className="bg-rose-500 hover:bg-rose-600 text-white font-medium text-lg py-3.5 px-10 rounded-full shadow-[0_8px_20px_rgba(225,29,72,0.3)] transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2 w-full sm:w-auto justify-center z-10"
            >
              YES <Heart className="w-4 h-4 fill-white" />
            </button>
            
            <button 
              onMouseEnter={handleNoButtonHover}
              onClick={handleNoButtonHover}
              style={{ 
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              className="text-slate-400 hover:text-slate-600 bg-white border border-slate-100 shadow-sm font-medium py-3.5 px-10 rounded-full transition-colors w-full sm:w-auto absolute sm:relative"
            >
              NO
            </button>
          </div>
        </div>
      )}

      { }
      {step === 2 && (
        <div className="bg-white/70 backdrop-blur-2xl p-8 sm:p-10 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(225,29,72,0.1)] w-full max-w-2xl border border-white/80 transition-all duration-700 animate-in slide-in-from-bottom-8 fade-in relative z-10">
          <h2 className="text-3xl font-serif italic text-center mb-10 text-slate-800">
            When can I have you all to myself? <span className="not-italic">🤍</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Calendar */}
            <div className="flex flex-col">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Pick a day</h3>
              <div className="bg-white/50 border border-rose-50/50 p-6 rounded-3xl shadow-sm flex-1">
                <div className="text-center font-serif text-lg text-slate-800 mb-6 flex items-center justify-center gap-2">
                  <span className="text-rose-400">&lt;</span>
                  {monthNames[currentMonth]} {currentYear}
                  <span className="text-rose-400">&gt;</span>
                </div>
                <div className="grid grid-cols-7 gap-y-4 gap-x-2 mb-2">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                    <div key={day} className="text-center text-[10px] font-bold text-slate-400 uppercase">{day}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-y-2 gap-x-2">
                  {Array(firstDayOfMonth).fill(null).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                    const dateString = `${monthNames[currentMonth]} ${day}`;
                    const isSelected = selectedDate === dateString;
                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDate(dateString)}
                        className={`aspect-square rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                          ${isSelected 
                            ? 'bg-rose-500 text-white shadow-lg shadow-rose-200 scale-110' 
                            : 'hover:bg-rose-50 text-slate-600 hover:text-rose-500'}`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Time & Submit */}
            <div className="flex flex-col">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">What time?</h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 mb-8 flex-1 content-start">
                {timeOptions.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-2xl text-sm font-medium transition-all duration-300 border
                      ${selectedTime === time 
                        ? 'bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-200' 
                        : 'bg-white/50 border-slate-100 text-slate-500 hover:border-rose-200 hover:text-rose-500 hover:bg-white'}`}
                  >
                    {time}
                  </button>
                ))}
              </div>

              <button 
                onClick={nextStep}
                disabled={!selectedDate || !selectedTime}
                className={`w-full py-4 rounded-2xl font-medium text-lg flex items-center justify-center gap-2 transition-all duration-300 group
                  ${selectedDate && selectedTime 
                    ? 'bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white shadow-[0_8px_25px_rgba(225,29,72,0.3)] hover:shadow-[0_12px_30px_rgba(225,29,72,0.4)] cursor-pointer hover:-translate-y-1' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-70'}`}
              >
                Seal it with a kiss <Heart className={`w-5 h-5 transition-all ${selectedDate && selectedTime ? 'fill-white group-hover:scale-110 group-hover:animate-pulse' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      )}

      { }
      {step === 3 && (
        <div className="bg-white/70 backdrop-blur-2xl p-8 sm:p-12 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(225,29,72,0.1)] w-full max-w-2xl border border-white/80 transition-all duration-700 animate-in slide-in-from-right-8 fade-in text-center relative z-10">
          <h2 className="text-3xl font-serif italic mb-10 text-slate-800">
            What is my baby craving? <span className="not-italic">🥺✨</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
            {foodOptions.map(food => {
              const isSelected = selectedFood?.name === food.name;
              return (
                <button
                  key={food.name}
                  onClick={() => setSelectedFood(food)}
                  className={`p-6 rounded-[1.5rem] flex flex-col items-center gap-4 transition-all duration-300 border-2 relative overflow-hidden group
                    ${isSelected 
                      ? 'border-rose-400 bg-rose-50/50 shadow-md scale-[1.02]' 
                      : 'border-white bg-white/60 hover:bg-white hover:border-rose-100 shadow-sm hover:shadow-md'}`}
                >
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{food.emoji}</div>
                  <span className={`font-medium ${isSelected ? 'text-rose-600' : 'text-slate-600'}`}>{food.name}</span>
                  
                  {isSelected && (
                    <div className="absolute top-3 right-3 bg-rose-400 rounded-full p-1">
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <button 
            onClick={nextStep}
            disabled={!selectedFood}
            className={`w-full max-w-sm mx-auto py-4 rounded-2xl font-medium text-lg flex items-center justify-center gap-2 transition-all duration-300 group
              ${selectedFood 
                ? 'bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white shadow-[0_8px_25px_rgba(225,29,72,0.3)] hover:shadow-[0_12px_30px_rgba(225,29,72,0.4)] cursor-pointer hover:-translate-y-1' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-70'}`}
          >
            Almost yours <Heart className={`w-5 h-5 transition-all ${selectedFood ? 'fill-white group-hover:scale-110 group-hover:animate-pulse' : ''}`} />
          </button>
        </div>
      )}

      { }
      {step === 4 && (
        <div className="bg-white/80 backdrop-blur-2xl p-10 sm:p-14 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(225,29,72,0.15)] w-full max-w-lg border border-white transition-all duration-1000 animate-in zoom-in-90 fade-in text-center relative z-10">
          
          <h2 className="text-5xl font-serif italic mb-10 text-rose-500 tracking-tight">
            It's a Date! <span className="not-italic">💍💕</span>
          </h2>

          <div className="bg-white p-6 sm:p-8 rounded-[2rem] mb-10 space-y-6 text-left shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-slate-50 relative overflow-hidden">
            {/* Cute background decoration for receipt */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 rounded-bl-[100px] -z-10" />
            
            <div className="flex items-center gap-5">
              <div className="bg-rose-50 p-3 rounded-2xl text-rose-500"><CalendarDays size={24} strokeWidth={1.5} /></div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Date</p>
                <span className="font-medium text-slate-800 text-lg">Friday, {selectedDate}</span>
              </div>
            </div>
            
            <div className="w-full h-px bg-slate-100" />
            
            <div className="flex items-center gap-5">
              <div className="bg-rose-50 p-3 rounded-2xl text-rose-500"><Clock size={24} strokeWidth={1.5} /></div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Time</p>
                <span className="font-medium text-slate-800 text-lg">{selectedTime}</span>
              </div>
            </div>
            
            <div className="w-full h-px bg-slate-100" />

            <div className="flex items-center gap-5">
              <div className="bg-rose-50 p-3 rounded-2xl text-rose-500 text-2xl flex items-center justify-center">
                 {selectedFood?.emoji}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Food</p>
                <span className="font-medium text-slate-800 text-lg">{selectedFood?.name}</span>
              </div>
            </div>
          </div>

          <p className="text-2xl font-serif italic text-slate-800 mb-8">
            Counting down the seconds until I see you, my love. <Heart className="w-6 h-6 inline text-rose-400 fill-rose-400 animate-pulse ml-1" />
          </p>
          
          <p className="text-xs text-slate-400 max-w-[300px] mx-auto leading-relaxed">
            (Even though you're already mine, I'll never stop asking you out xx)
          </p>
        </div>
      )}

    </div>
  );
}