function Timetable() {
  return (
    <>
      <div>
        <div>
          <h1>WEEKLY TIMETABLE</h1>
          <h2>Here's your class schedule for the week.</h2>
        </div>
        <div className="bg-amber-200 grid grid-cols-7 h-16 items-center gap-4">
          <div className="bg-blue-600 rounded-2xl p-2">
            <p>TIME</p>
          </div>
          <div className="bg-blue-600 rounded-2xl p-2">
            <p>MON</p>
          </div>
          <div className="bg-blue-600 rounded-2xl p-2">
            <p>TUE</p>
          </div>
          <div className="bg-blue-600 rounded-2xl p-2">
            <p>WED</p>
          </div>
          <div className="bg-blue-600 rounded-2xl p-2">
            <p>THU</p>
          </div>
          <div className="bg-blue-600 rounded-2xl p-2">
            <p>TRI</p>
          </div>
          <div className="bg-blue-600 rounded-2xl p-2">
            <p>SAT</p>
          </div>
        </div>

        <div className="grid grid-cols-7 border border-slate-300 text-center">
          <div className="p-2 border-r">9–10 AM</div>
          <div className="p-2 border-r">DSA</div>
          <div className="p-2 border-r">DBMS</div>
          <div className="p-2 border-r">OS</div>
          <div className="p-2 border-r">Web Dev</div>
          <div className="p-2 border-r">DSA</div>
          <div className="p-2">-</div>
        </div>
        <div className="grid grid-cols-7 border border-slate-300 text-center">
          <div className="p-2 border-r">11–12 </div>
          <div className="p-2 border-r">DBMS </div>
          <div className="p-2 border-r">DSA</div>
          <div className="p-2 border-r">WEB DEV</div>
          <div className="p-2 border-r">OS</div>
          <div className="p-2 border-r">DBMS</div>
          <div className="p-2">-</div>
        </div>
        <div className="grid grid-cols-7 border border-slate-300 text-center">
          <div className="p-2 border-r">2–3 PM</div>
          <div className="p-2 border-r">Web Dev</div>
          <div className="p-2 border-r">OS</div>
          <div className="p-2 border-r">DSA</div>
          <div className="p-2 border-r">DBMS</div>
          <div className="p-2 border-r">CN</div>
          <div className="p-2">-</div>
        </div>
      </div>
    </>
  );
}

export default Timetable;
