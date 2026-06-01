function checkResult() {
    
    const nameInput = document.getElementById("student-name");
    const markInput = document.getElementById("student-mark");
    const resultArea = document.getElementById("result-area");
    
    const resultText = document.getElementById("result-text");
    const resultGrade = document.getElementById("result-grade");
    const studentList = document.getElementById("student-list");
    const listSection = document.getElementById("list-section");


    const studentName = nameInput.value.trim();
    const studentMark = parseInt(markInput.value);

    
    nameInput.classList.remove("error");
    markInput.classList.remove("error");

    
    if (studentName === "") {
        nameInput.classList.add("error");
        nameInput.focus();
        return;
    }

    if (isNaN(studentMark) || studentMark < 0 || studentMark > 100) {
        markInput.classList.add("error");
        markInput.focus();
        return;
    }

    
    let grade, passed;

    if (studentMark >= 80 && studentMark <= 100) {
        grade = "Distinction";
        passed = true;
    } else if (studentMark >= 65 && studentMark <= 79) {
        grade = "Merit";
        passed = true;
    } else if (studentMark >= 50 && studentMark <= 64) {
        grade = "Pass";
        passed = true;
    } else {
        grade = "Fail";
        passed = false;
    }

    //  result area in the DOM
    resultArea.style.display = "block";
    resultArea.classList.remove("pass", "fail");

    if (passed) {
        resultArea.classList.add("pass");
        
        resultText.textContent = studentName + " — PASS";
        resultGrade.textContent = "Grade: " + grade + "  •  Mark: " + studentMark + "%";
    } else {
        resultArea.classList.add("fail");
        
        resultText.textContent = studentName + " — FAIL";
        resultGrade.textContent = "Grade: " + grade + "  •  Mark: " + studentMark + "%";
    }

    // student to the running list
    listSection.style.display = "block";

    const listItem = document.createElement("li");

    const nameSpan = document.createElement("span");
    nameSpan.classList.add("name");
    nameSpan.textContent = studentName;

    const markSpan = document.createElement("span");
    markSpan.classList.add("mark");
    markSpan.textContent = studentMark + "%";

    const badgeSpan = document.createElement("span");
    badgeSpan.classList.add("badge", passed ? "pass" : "fail");
    badgeSpan.textContent = passed ? "Pass – " + grade : "Fail";

    

    listItem.appendChild(nameSpan);
    listItem.appendChild(markSpan);
    listItem.appendChild(badgeSpan);

    studentList.appendChild(listItem);

    // Clear inputs for next entry
    nameInput.value = "";
    markInput.value = "";
    nameInput.focus();
}

// Attach event listener to the button
document.getElementById("submit-btn").addEventListener("click", checkResult);

