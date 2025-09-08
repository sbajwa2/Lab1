// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("employee-directory");
  const yearSpan = document.getElementById("year");

  // Insert current year
  yearSpan.textContent = new Date().getFullYear();

  // Group employees by department
  const departments = {};
  employees.forEach(emp => {
    if (!departments[emp.department]) {
      departments[emp.department] = [];
    }
    departments[emp.department].push(emp.name);
  });

  // Render departments and employees
  for (const dept in departments) {
    const section = document.createElement("div");
    section.classList.add("department");

    const deptTitle = document.createElement("h4");
    deptTitle.textContent = dept;

    const list = document.createElement("ul");
    departments[dept].forEach(name => {
      const li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });

    section.appendChild(deptTitle);
    section.appendChild(list);
    container.appendChild(section);
  }
});
