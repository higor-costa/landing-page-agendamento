const btnAgendar = document.getElementById("btn-agendar");
const secAgendamento = document.getElementById("agendamento");

btnAgendar.addEventListener("click", () => {
  secAgendamento.scrollIntoView({ behavior: "smooth" });
});
