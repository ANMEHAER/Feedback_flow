document.getElementById("clothingSurveyForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for submitting the Clothing Survey!");
  this.reset();
});
