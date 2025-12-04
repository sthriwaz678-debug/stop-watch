window.onload = function() {
    var sec = 0;
    var milisec = 0;
    var appendsec = document.getElementById("sec");
    var appendmilisec = document.getElementById("milisec");
    var startButton = document.getElementById("button-start");
    var stopButton = document.getElementById("button-stop");
    var resetButton = document.getElementById("button-reset");
    var interval;

    startButton.onclick = function() {
        clearInterval(interval);
        interval = setInterval(startTimer, 10);
    }
    stopButton.onclick = function() {
        clearInterval(interval);
    }
    resetButton.onclick = function() {
        clearInterval(interval);
        sec = "00";
        milisec = "00";
        appendsec.innerHTML = sec;
        appendmilisec.innerHTML = milisec;
    }

  function startTimer() {
    milisec++;
    if (milisec <= 9) {
        appendmilisec.innerHTML = "0" + milisec;
    }
    if (milisec > 9) {
        appendmilisec.innerHTML = milisec;
   }
    if (milisec > 99) {
        sec++;
        appendmilisec.innerHTML = "0" + 0;
        appendsec.innerHTML = "0" + sec;
        milisec = 0;
        appendmilisec.innerHTML = "00";
    }
    if (sec > 9) {
        appendsec.innerHTML = sec;
    }           
}                                
   
}