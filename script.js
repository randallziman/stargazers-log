const list = document.querySelector("#starred");

async function loadStarredRepositories() {
  try {
    const response = await fetch("events.json");

    if (!response.ok) {
      throw new Error(`Failed to load repositories (${response.status})`);
    }

    const events = await response.json();

    if (!Array.isArray(events)) {
      throw new TypeError("Repository data must be a JSON array");
    }

    list.replaceChildren();

    events.forEach((event) => {
      if (
        typeof event?.name !== "string" ||
        typeof event?.starred !== "string"
      ) {
        throw new TypeError("Invalid repository data");
      }

      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  } catch (error) {
    console.error(error);

    list.replaceChildren();
    const item = document.createElement("li");
    item.setAttribute("role", "alert");
    item.textContent = "Unable to load starred repositories.";
    list.appendChild(item);
  }
}

loadStarredRepositories();