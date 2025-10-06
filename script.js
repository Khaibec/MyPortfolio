// 1. Hiển thị thời gian hiện tại
window.addEventListener("DOMContentLoaded", () => {
  const welcomeSection = document.getElementById("welcome-section");
  const timeElement = document.createElement("p");

  const updateTime = () => {
    const now = new Date();
    timeElement.textContent = `Bây giờ là: ${now.toLocaleTimeString()}`;
  };

  updateTime(); // lần đầu
  setInterval(updateTime, 1000); // cập nhật mỗi giây

  welcomeSection.appendChild(timeElement);
});

// 2. Hiển thị lời nhắn khi click vào GitHub
const githubLink = document.getElementById("profile-link");
githubLink.addEventListener("click", (event) => {
  alert("Chúc bạn có một chuyến tham quan GitHub vui vẻ!");
  // Sau khi alert, trình duyệt sẽ chuyển hướng như bình thường
});

// 3. Thêm nút ẩn/hiện Project list
window.addEventListener("DOMContentLoaded", () => {
  const projectsSection = document.getElementById("projects");
  const projectGrid = document.querySelector(".projects-grid");

  const toggleButton = document.createElement("button");
  toggleButton.textContent = "Ẩn/Hiện Dự Án";
  toggleButton.style.marginBottom = "10px";
  toggleButton.style.cursor = "pointer";

  toggleButton.addEventListener("click", () => {
    if (projectGrid.style.display === "none") {
      projectGrid.style.display = "grid";
    } else {
      projectGrid.style.display = "none";
    }
  });

  projectsSection.insertBefore(toggleButton, projectGrid);
});
