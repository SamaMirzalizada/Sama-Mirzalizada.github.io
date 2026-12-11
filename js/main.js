/*
 * Edit the project details in this array:
 * - title, description, and expandedDescription control the card text.
 * - Add photos to assets/images/ and set image to that relative path.
 * - Replace videoUrl with the project's YouTube link.
 */
const projects = [
  {
    title: "Project 1",
    description: "[Write a short description for Project 1]",
    expandedDescription: "[Write more about Project 1 here]",
    image: "",
    videoUrl: "https://www.youtube.com/"
  },
  {
    title: "Project 2",
    description: "[Write a short description for Project 2]",
    expandedDescription: "[Write more about Project 2 here]",
    image: "",
    videoUrl: "https://www.youtube.com/"
  },
  {
    title: "Project 3",
    description: "[Write a short description for Project 3]",
    expandedDescription: "[Write more about Project 3 here]",
    image: "",
    videoUrl: "https://www.youtube.com/"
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