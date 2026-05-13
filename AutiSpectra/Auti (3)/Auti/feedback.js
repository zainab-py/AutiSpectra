const client = supabase.createClient(
  "https://mbgwhrghupgumwxtwecu.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1iZ3docmdodXBndW13eHR3ZWN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc3NzMxODAsImV4cCI6MjA2MzM0OTE4MH0.C-R37csXqu_4UCoMeAeviszgco24_LDdkr0w9mHPMII"
);

document.getElementById("feedback-form").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const status = document.getElementById("status");
  status.textContent = "Submitting...";
  status.style.color = "#134E4A";

  try {
    const { data, error } = await client
      .from("autism_feedback")
      .insert([{
        "Name": name,
        "Mail ID": email,
        "Feedback/ Suggestions": message
      }]);

    if (error) {
      throw error;
    }

    status.textContent = "Feedback submitted successfully!";
    status.style.color = "green";
    document.getElementById("feedback-form").reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      status.textContent = "";
    }, 5000);
    
  } catch (error) {
    status.textContent = "Error: " + error.message;
    status.style.color = "red";
  }
});