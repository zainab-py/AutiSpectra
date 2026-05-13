// Initialize emoji selection functionality
document.addEventListener('DOMContentLoaded', function() {
  console.log("DOM fully loaded");
  // Initialize for both self and child assessment questions
  initializeEmojiScales();
});

function initializeEmojiScales() {
  console.log("Initializing emoji scales");
  document.querySelectorAll('.emoji-scale').forEach(scale => {
    console.log("Found scale:", scale.id);
    const scaleId = scale.id;
    const questionId = scaleId.replace('-scale', ''); // Extract q1, q2, etc. or q1-c, q2-c, etc.
    const label = document.getElementById(`${questionId}-label`);
    const hiddenInput = document.getElementById(questionId);
    const options = scale.querySelectorAll('.emoji-option');
    
    console.log(`Scale: ${scaleId}, Question: ${questionId}, Options: ${options.length}`);
    
    // Set default selection (Neutral)
    const defaultOption = scale.querySelector('.emoji-option[data-value="3"]');
    if (defaultOption) {
      defaultOption.classList.add('selected');
      if (label) {
        label.textContent = `Selected: ${defaultOption.getAttribute('data-label')}`;
      }
    }

    options.forEach(option => {
      option.addEventListener('click', function() {
        console.log(`Clicked on ${option.textContent} with value ${option.getAttribute('data-value')}`);
        
        // Remove previous selection
        options.forEach(o => o.classList.remove('selected'));

        // Add selection
        option.classList.add('selected');

        // Update label text
        const text = option.getAttribute('data-label');
        if (label) {
          label.textContent = `Selected: ${text}`;
        }
        
        // Update hidden input value for score calculation
        if (hiddenInput) {
          hiddenInput.value = option.getAttribute('data-value');
        }
      });
    });
  });
}

// Function to calculate and display the result based on the selected answers
function calculateScore(type) {
    let totalScore = 0;
    const numQuestions = 10;
    
    for (let i = 1; i <= numQuestions; i++) {
        const questionId = `q${i}${type === 'child' ? '-c' : ''}`;
        const question = document.getElementById(questionId);
        if (question) {
            totalScore += parseInt(question.value);
        }
    }

    // Determine the result based on the total score
    let resultText = '';
    if (totalScore <= 15) {
        resultText = "Your responses suggest that autism is less likely.";
    } else if (totalScore <= 30) {
        resultText = "Your responses suggest some characteristics of autism. Further assessment is recommended.";
    } else {
        resultText = "Your responses suggest a higher likelihood of autism. A professional assessment is strongly recommended.";
    }

    // Show the result
    const resultContainer = document.querySelector('.result');
    if (resultContainer) {
        resultContainer.style.display = 'block';
        resultContainer.innerHTML = `<h2>Assessment Results</h2><p>Total Score: ${totalScore}/50</p><p>${resultText}</p>`;
        
        // Add disclaimer
        resultContainer.innerHTML += `<div class="disclaimer"><p><strong>Disclaimer:</strong> This assessment is not a diagnostic tool. It is designed for informational purposes only. Please consult with a healthcare professional for proper diagnosis and treatment.</p></div>`;
        
        // Scroll to result
        resultContainer.scrollIntoView({ behavior: 'smooth' });
    }
}
