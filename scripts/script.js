// TIMER {
async function getRealTime() {
  try {
    const res = await fetch("https://worldtimeapi.org/api/ip");
    const data = await res.json();
    return new Date(data.datetime);
  } catch (err) {
    console.error("Time API failed, using local time.");
    return new Date();
  }
}

// Start the synchronized 3-minute timer
async function startRealTimer() {
  await getRealTime(); // sync once initially

  setInterval(() => {
    const now = new Date();  
    const totalSeconds = 3 * 60; // 180 seconds = 3 minutes
    const elapsed = Math.floor((now.getTime() / 1000) % totalSeconds);
    const remaining = totalSeconds - elapsed;

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    const timerEl = document.getElementById("timer");
    if (timerEl) {
      timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
  }, 1000);
}

// Run it automatically when the page loads
document.addEventListener("DOMContentLoaded", startRealTimer);
//    }



//CURRENT DATE  {

// async function fetchIndianDate() {
//   try {
//     const response = await fetch("https://worldtimeapi.org/api/timezone/Asia/Kolkata");
//     const data = await response.json();

//     const dateTime = new Date(data.datetime);

//     // Format only Year-Month-Day (YYYY-MM-DD)
//     const formattedDate =
//       dateTime.getFullYear() + "" +
//       String(dateTime.getMonth() + 1).padStart(2, '0') + "" +
//       String(dateTime.getDate()).padStart(2, '0');

//     document.querySelector(".date-display").textContent = formattedDate;
//   } catch (error) {
//     console.error("Error fetching date:", error);
//     document.querySelector(".date-display").textContent = "Error loading date.";
//   }
// }
async function fetchIndianDate() {
  try {
    const response = await fetch("https://worldtimeapi.org/api/timezone/Asia/Kolkata");
    const data = await response.json();
    const dateTime = new Date(data.datetime);
    updateDateDisplay(dateTime);
  } catch (error) {
    console.error("Error fetching date, using local time.");
    updateDateDisplay(new Date()); 
  }
}

function updateDateDisplay(date) {
  const formattedDate = date.getFullYear() + 
    String(date.getMonth() + 1).padStart(2, '0') + 
    String(date.getDate()).padStart(2, '0');
  document.querySelector(".date-display").textContent = formattedDate;
}
// Fetch date on page load
fetchIndianDate();

  // }



//CURRENT NUMBER OF GAME {

(function() {
  const counterEl = document.querySelector('.counter');   

  function pad3(n) {
    return ('000' + n).slice(-3);
  }

  function getIndiaTime() {
    const now = new Date();
    const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istMs = utcMs + (5*60 + 30)*60*1000;
    return new Date(istMs);
  }

  function updateCounter() {
    const dt = getIndiaTime();
    const seconds = dt.getHours() * 3600 + dt.getMinutes() * 60 + dt.getSeconds();
    const num = Math.floor(seconds / 180) % 1000;
    counterEl.textContent = pad3(num);
  }

  updateCounter();
  setInterval(updateCounter, 1000);
})();


// (function() {
//   const counterEl = document.getElementById('counter');

//   function pad3(n) {
//     return ('000' + n).slice(-3);
//   }

//   function getIndiaTime() {
//     const now = new Date();
//     const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
//     const istMs = utcMs + (5*60 + 30)*60*1000;
//     return new Date(istMs);
//   }

//   function updateCounter() {
//     const dt = getIndiaTime();
//     const seconds = dt.getHours() * 3600 + dt.getMinutes() * 60 + dt.getSeconds();
//     const num = Math.floor(seconds / 180) % 1000;
//     counterEl.textContent = pad3(num);
//   }

//   updateCounter();
//   setInterval(updateCounter, 1000);
// })();

//       



// PRIODLIST
        
// let currentDay = null;

// function generatePeriodNumber() {
//   const now = new Date();

//   // Format YYYYMMDD
//   const year = now.getFullYear();
//   const month = String(now.getMonth() + 1).padStart(2, "0");
//   const day = String(now.getDate()).padStart(2, "0");
//   const dateStr = `${year}${month}${day}`;

//   // Reset when new day starts
//   if (currentDay !== dateStr) {
//     currentDay = dateStr;
//     document.querySelector(".period-list").innerHTML = ""; // clear list
//   }

//   // Minutes since midnight
//   const minutesSinceMidnight = now.getHours() * 60 + now.getMinutes();

//   // Counter (new number every 3 minutes)
//   const counter = Math.floor(minutesSinceMidnight / 3);
//   const counterStr = String(counter).padStart(3, "0");

//   // Final period number
//   return dateStr + counterStr;
// }

// function addPeriod() {
//   const periodList = document.querySelector(".period-list");
//   const newPeriod = generatePeriodNumber();

//   // Prevent duplicates
//   if (periodList.firstChild && periodList.firstChild.textContent === newPeriod) {
//     return;
//   }

//   // Add new number at the top
//   const li = document.createElement("li");
//   li.classList.add("period-list-item");
//   li.textContent = newPeriod;
//   periodList.insertBefore(li, periodList.firstChild);
// }

// // Add immediately when page loads
// addPeriod();

// // Update every 10 seconds
// setInterval(addPeriod, 10000);



 const pad = (v,n=2)=>String(v).padStart(n,'0');
    const pad3 = v=>String(v).padStart(3,'0');

    function computeFirstNumber(now=new Date()){
      const yyyy=now.getFullYear(), mm=pad(now.getMonth()+1), dd=pad(now.getDate());
      const minutesSinceMidnight=now.getHours()*60+now.getMinutes();
      const counter=Math.floor(minutesSinceMidnight/3);
      // return `${yyyy}_${mm}_${dd}_${pad3(counter)}`;
      return `${yyyy}${mm}${dd}${pad3(counter)}`;
    // return `${yyyy}${mm}${dd}${counter}`;
    }

    function makeSecondNumber(){return `45${pad3(Math.floor(Math.random()*1000))}`;}
    function makeThirdNumber(){return Math.floor(Math.random()*10);}
    function colorClassForDigit(d){if(d===0)return'c-red-violet';if(d===5)return'c-green-violet';if(d%2===0)return'c-red';return'c-green';}

    const linesEl=document.getElementById('lines');
    const totalEl=document.getElementById('total');
    const todayLabel=document.getElementById('todayLabel');

    let currentDayKey=getDayKey(new Date());
    todayLabel.textContent=currentDayKey;

    // function getDayKey(d){return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
    function getDayKey(d){return }

    // Save/load lines from localStorage
    function saveLines(){
      const data=[];
      for(const line of linesEl.children){
        data.push({
          first: line.children[0].textContent,
          second: line.children[1].textContent,
          third: line.children[2].textContent,
          color: line.children[3].className,
          meta: line.children[4].textContent
        });
      }
      localStorage.setItem('linesData', JSON.stringify(data));
    }

    function loadLines(){
      const data=JSON.parse(localStorage.getItem('linesData')||'[]');
      for(const item of data){
        const line=document.createElement('div'); line.className='line';
        const n1=document.createElement('div'); n1.className='num'; n1.textContent=item.first;
        const n2=document.createElement('div'); n2.className='num'; n2.textContent=item.second;
        const n3=document.createElement('div'); n3.className='num'; n3.textContent=item.third;
        const sw=document.createElement('div'); sw.className=item.color;
        const meta=document.createElement('div'); meta.className='meta'; meta.textContent=item.meta;
        line.appendChild(n1); line.appendChild(n2); line.appendChild(n3); line.appendChild(sw); line.appendChild(meta);
        linesEl.appendChild(line);
      }
      updateTotal();
    }

    function addLine(now=new Date()){
      const dayKey=getDayKey(now);       
      if(dayKey!==currentDayKey){    
        clearLines();
        currentDayKey=dayKey;
        todayLabel.textContent=currentDayKey;
      }
      const first=computeFirstNumber(now);
      const second=makeSecondNumber();
      const third=makeThirdNumber();
      const colorCls=colorClassForDigit(third);
      const line=document.createElement('div'); line.className='line';
      const n1=document.createElement('div'); n1.className='num'; n1.textContent=first;
      const n2=document.createElement('div'); n2.className='num'; n2.textContent=second;
      const n3=document.createElement('div'); n3.className='num'; n3.textContent=third;
      const sw=document.createElement('div'); sw.className=`swatch ${colorCls}`;
      const meta=document.createElement('div'); meta.className='meta';
      // const meta=document.createElement('div'); meta.className='meta'; meta.textContent=`generated: ${now.toLocaleTimeString()}`;
      line.appendChild(n1); line.appendChild(n2); line.appendChild(n3); line.appendChild(sw); line.appendChild(meta);
      linesEl.appendChild(line);
      while(linesEl.children.length>7){ linesEl.removeChild(linesEl.firstElementChild);}
      updateTotal();
      saveLines();
    }

    function updateTotal(){ totalEl.textContent=linesEl.children.length;}
    function clearLines(){ linesEl.innerHTML=''; updateTotal(); saveLines();}

    // Start automatic generation **without adding new line on refresh**
    function startAutoGeneration(){
      loadLines(); // load previous lines from localStorage only
      const now=new Date();
      const msUntilNext=(180000-((now.getMinutes()*60+now.getSeconds())%180)*1000);
      setTimeout(()=>{
        addLine(new Date());
        setInterval(()=>addLine(new Date()),180000);
      }, msUntilNext);
    }

    startAutoGeneration();

    // Auto clear at midnight
    setInterval(()=>{
      const now=new Date();
      const dayKey=getDayKey(now);
      if(dayKey!==currentDayKey){
        clearLines();
        currentDayKey=dayKey;
        todayLabel.textContent=currentDayKey;
      }
    },60000);    
      