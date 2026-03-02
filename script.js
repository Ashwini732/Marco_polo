// Wait until page loads
document.addEventListener("DOMContentLoaded", function () {

  const { createClient } = supabase;

  const supabaseClient = createClient(
    "https://trqbdtczxlduxyosijcs.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRycWJkdGN6eGxkdXh5b3NpamNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0NTEwOTgsImV4cCI6MjA4ODAyNzA5OH0.zUncFQKTTCAosSmBlbCZ00ULKKvgIDDsIzxijLSioWM"
  );

  window.playGame = async function (word) {

    let response = "";

    if (word === "Marco") {
      response = "Polo";
    } else {
      response = "Marco";
    }

    // Show output
    document.getElementById("output").innerText = response;

    // Insert into database
    const { error } = await supabaseClient
      .from("marco_polo")
      .insert([
        {
          input_word: word,
          output_word: response
        }
      ]);

    if (error) {
      console.error("Insert error:", error);
    }
  };

});