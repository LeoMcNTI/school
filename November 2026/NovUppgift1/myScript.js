        let theText = document.getElementById("test");
        let result = document.getElementById("result");
        let progress = document.getElementById("progressBar");
        result.classList.add("TextColour");
    
		function giveGrade()
		{
            progress.value = theText.value;
			if (theText.value >= 45 && theText.value <= 50)
			{
                result.textContent = "You got an A";
				console.log("You got an A");
                result.style.color = "green";
                progress.style.accentColor = "green";
			}
			else if (theText.value >= 35 && theText.value < 45)
			{
                result.textContent = "You got a C";
				console.log("You got a C");
                result.style.color = "yellow";
                progress.style.accentColor = "yellow";
			}
			else if (theText.value >= 20 && theText.value < 35)
			{
                result.textContent = "You got an E";
				console.log("You got an E");
                result.style.color = "orange";
                progress.style.accentColor = "orange";
			}
			else if (theText.value < 20 && theText.value >= 0)
			{
                result.textContent = "You got an F";
				console.log("You got an F");
                result.style.color = "red";
                progress.style.accentColor = "red";
			}
			else if (theText.value < 0)
			{
                result.textContent = "Genuinely how did you get a negative number?";
				console.log("Genuinely how did you get a negative number?");
                result.style.color = "darkred";
                progress.style.accentColor = "darkred";
			}
			else if (theText.value > 50)
			{
                result.textContent = "How?!?";
				console.log("How?!?");
                result.style.color = "blue";
                progress.style.accentColor = "blue";
			}
			else
			{
                result.textContent = "Error: Something went wrong, you probably didn't enter a number";
				console.log("Error: Something went wrong, you probably didn't enter a number");
			}
		}