document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:3000/logs")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("logTableBody");

      if (!tbody) {
        console.error("logTableBody not found");
        return;
      }

      tbody.innerHTML = ""; // clear old rows

      // show latest logs first
      data.reverse().forEach(log => {
        const row = document.createElement("tr");

        const isSuccess = log.status === "Login success";
        const aiRisk = log.aiRisk || "N/A";

        row.innerHTML = `
          <td>${log.username}</td>
          <td>${log.ip}</td>
          <td style="color:${isSuccess ? 'lime' : 'red'}; font-weight:bold">
            ${isSuccess ? "SUCCESS" : "FAILED"}
          </td>
          <td style="color:${aiRisk === "HIGH" ? "red" : "lime"}; font-weight:bold">
            ${aiRisk}
          </td>
          <td>${new Date(log.time).toLocaleString()}</td>
        `;

        tbody.appendChild(row);
      });
    })
    .catch(err => {
      console.error("Error loading logs:", err);
    });
});
