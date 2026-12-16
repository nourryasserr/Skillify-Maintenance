const courses = [
  {
    id:1,
    name:"HTML & CSS Mastery",
    desc:"Build beautiful websites from scratch",
    img:"https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=600&auto=format&fit=crop&q=60"
  },
  {
    id:2,
    name:"JavaScript Essentials",
    desc:"Learn JS the practical way",
    img:"https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60"
  },
  {
    id:3,
    name:"UI/UX Design",
    desc:"Design modern interfaces",
    img:"https://plus.unsplash.com/premium_photo-1661589370951-325b8e34b58b?w=600&auto=format&fit=crop&q=60"
  },
  {
    id:4,
    name:"React From Zero to Hero",
    desc:"Build powerful front-end apps",
    img:"https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop&q=60"
  },
  {
    id:5,
    name:"Python Programming",
    desc:"Start coding with Python easily",
    img:"https://images.unsplash.com/photo-1526378722484-bd91ca387e72?w=600&auto=format&fit=crop&q=60"
  },
  {
    id:6,
    name:"Database & SQL",
    desc:"Manage data like a pro",
    img:"https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&auto=format&fit=crop&q=60"
  },
  {
    id:7,
    name:"Git & GitHub",
    desc:"Version control for developers",
    img:"https://images.unsplash.com/photo-1618401479427-c8ef9465fbe1?w=600&auto=format&fit=crop&q=60"
  },
  {
    id:8,
    name:"Responsive Web Design",
    desc:"Make websites look great on all devices",
    img:"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=60"
  }
];

function renderCourses(){
  const container = document.getElementById("courses");
  if(!container) return;

  courses.forEach(c=>{
    container.innerHTML += `
      <div class="course">
        <img src="${c.img}" alt="${c.name}">
        <div class="course-content">
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
          <button class="primary-btn" onclick="enroll(${c.id})">Enroll</button>
        </div>
      </div>
    `;
  });
}

function getMyCourses() {
  try {
    const my = JSON.parse(localStorage.getItem("myCourses"));
    return Array.isArray(my) ? my : [];
  } catch (error) {
    console.error("Error reading saved courses:", error);
    return [];
  }
}

function enroll(id){
  let my = getMyCourses();
  const course = courses.find(c => c.id === id);

  if (my.some(c => c.id === id)) {
    alert("You are already enrolled in this course!");
    return;
  }

  my.push(course);
  localStorage.setItem("myCourses", JSON.stringify(my));
  alert("Course added to My Learning");
}



function renderMyCourses(){
  const container = document.getElementById("myCourses");
  if(!container) return;

  let my = getMyCourses();

  if (my.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No courses yet!</h3>
        <p>You haven't enrolled in any courses yet.</p>
        <a href="courses.html" class="primary-btn">Explore Courses</a>
      </div>
    `;
    return;
  }

  my.forEach(c=>{
    container.innerHTML += `
      <div class="course">
        <img src="${c.img}" alt="${c.name}">
        <div class="course-content">
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
        </div>
      </div>
    `;
  });
}


renderCourses();
renderMyCourses();


const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (email === "" || password === "") {
      message.textContent = "Please enter your email and password.";
      message.style.color = "red";
      return;
    }

   message.textContent = "Login successful! Redirecting...";
message.style.color = "green";

setTimeout(() => {
  window.location.href = "index.html";
}, 1000);
  });
}
