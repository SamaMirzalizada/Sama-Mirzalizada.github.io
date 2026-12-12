// PROJECT DETAILS: edit the values below; keep the field names and commas.
const projects = [
  {
    title: "Logic Gates", // Replace with the title you want displayed.
    description: "Constructing NOT, AND, OR gates using transistors.", // Replace with the short card description.
    expandedDescription: "Our team built a series of logic gates and explained how each of them functions.", // Replace with the details shown by Learn More.
    image: "assets/images/project-1.png", // Replace with this project's image path if needed.
    videoUrl: "https://youtu.be/rimhCHngNF4?si=XqBc9IAxScGzlVjQ" // Replace with this project's YouTube link.
  },
  {
    title: "Hour of AI", // Replace with the title you want displayed.
    description: "Explaining the basics of AI and coding to students.", // Replace with the short card description.
    expandedDescription: "We visited School No. 319 in Garadagh and explained coding in Bug Arena to 5th graders.", // Replace with the details shown by Learn More.
    image: "assets/images/project-2.png", // Replace with this project's image path if needed.
    videoUrl: "https://youtu.be/_wblpBp5MzE?si=Gz9iFwBUq-kn3HPf" // Replace with this project's YouTube link.
  },
  {
    title: "Robotics", // Replace with the title you want displayed.
    description: "Building and programming robots for various tasks.", // Replace with the short card description.
    expandedDescription: "Our team programmed a robot that used sensors to detect black lines and follow them.", // Replace with the details shown by Learn More.
    image: "assets/images/project-3.png", // Replace with this project's image path if needed.
    videoUrl: "https://youtu.be/8wa3gMsYO1s?si=lz0A9vVV-_fIbUHv" // Replace with this project's YouTube link.
  }
];

const projectGrid = document.querySelector("[data-project-grid]");

if (!projectGrid) {
  throw new Error("The project card container was not found.");
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function createProjectCard(project, index) {
  const projectNumber = String(index + 1).padStart(2, "0");
  const card = createElement("article", "project-card");
  const headingId = `project-title-${projectNumber}`;
  card.setAttribute("aria-labelledby", headingId);

  const media = createElement("div", "project-card-media");
  if (project.image) {
    const image = createElement("img", "project-card-image");
    image.src = project.image;
    image.alt = `${project.title} image`;
    image.loading = "lazy";
    media.appendChild(image);
  } else {
    const placeholderPath = `assets/images/project-${index + 1}.jpg`;
    const placeholder = createElement("div", "project-image-placeholder");
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", `Image placeholder for ${project.title}`);
    placeholder.append(
      createElement("span", "project-placeholder-orbit"),
      createElement("span", "project-placeholder-symbol", "✳"),
      createElement("span", "project-placeholder-label", "IMAGE PLACEHOLDER"),
      createElement("code", "project-placeholder-path", placeholderPath)
    );
    media.appendChild(placeholder);
  }
  card.appendChild(media);

  const body = createElement("div", "project-card-body");
  const meta = createElement("div", "project-card-meta");
  meta.append(
    createElement("span", "project-card-number", `PROJECT ${projectNumber}`),
    createElement("span", "project-card-marker", "✳")
  );
  body.appendChild(meta);

  const heading = createElement("h2", "project-card-title", project.title);
  heading.id = headingId;
  body.appendChild(heading);
  body.appendChild(createElement("p", "project-card-description", project.description));

  const actions = createElement("div", "project-card-actions");
  const details = createElement("details", "project-card-details");
  const summary = createElement("summary", "project-learn-more");
  summary.append(
    createElement("span", "", "Learn More"),
    createElement("span", "project-chevron", "⌄")
  );
  details.appendChild(summary);
  details.appendChild(
    createElement("p", "project-expanded-description", project.expandedDescription)
  );
  actions.append(details);

  const videoLink = createElement("a", "project-video-link", "Watch Video ↗");
  videoLink.href = project.videoUrl;
  videoLink.target = "_blank";
  videoLink.rel = "noopener noreferrer";
  actions.appendChild(videoLink);

  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

projects.forEach((project, index) => {
  projectGrid.appendChild(createProjectCard(project, index));
});
