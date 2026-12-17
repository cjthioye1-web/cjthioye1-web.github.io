function gradeQuiz() {
      let score = 0;
      const total = 10;
      const q1 = document.querySelector('input[name="q1"]:checked');
      if (q1 && q1.value === "a") {
        score++;
      }
      const q2 = document.querySelector('input[name="q2"]:checked');
      if (q2 && q2.value === "c") {
        score++;
      }
      const q3 = document.querySelector('input[name="q3"]:checked');
      if (q3 && q3.value === "a") {
        score++;
      }
      const q4 = document.getElementById("q4").value.trim().toLowerCase();
      if (q4 === "skeleton") {
        score++;
      }
      const q5 = document.getElementById("q5").value.trim().toLowerCase();
      if (q5 === "skin") {
        score++;
      }
      const q6 = document.querySelector('input[name="q6"]:checked');
      if (q6 && q6.value === "b") {
        score++;
      }
      const q7 = document.querySelector('input[name="q7"]:checked');
      if (q7 && q7.value === "d") {
        score++;
      }
      const q8 = document.querySelector('input[name="q8"]:checked');
      if (q8 && q8.value === "c") {
        score++;
      }
      const q9 = document.querySelector('input[name="q9"]:checked');
      if (q9 && q9.value === "c") {
        score++;
      }
      const q10 = document.querySelector('input[name="q10"]:checked');
      if (q10 && q10.value === "html" && "css") {
        score++;
      }
      document.getElementById("result").textContent = `You scored ${score} out of ${total}!`;
      document.getElementById("answers").textContent = `The answers are 1. A 
        2. C   3. A  4. skeleton
      5. skin
      6. B
      7. D
      8. C
      9. C
      10. HTML; CSS`
    }
    
    const startingMinutes = 10;
    let timeInSeconds = startingMinutes * 60;

    const timerDisplay = document.getElementById('timer');

    const countdown = setInterval(() => {
      
      const minutes = Math.floor(timeInSeconds / 60);
      let seconds = timeInSeconds % 60;

     
      seconds = seconds < 10 ? '0' + seconds : seconds;

      
      timerDisplay.textContent = `${minutes}:${seconds}`;

      
      if (timeInSeconds <= 0) {
        clearInterval(countdown);
        timerDisplay.textContent = "Time's up!";
        gradeQuiz();
      } else {
        timeInSeconds--;
      }
    }, 1000);
