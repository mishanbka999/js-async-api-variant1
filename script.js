const searchBtn =
    document.getElementById("searchBtn");

const usernameInput =
    document.getElementById("username");

const profileDiv =
    document.getElementById("profile");

const reposDiv =
    document.getElementById("repos");

const loadingDiv =
    document.getElementById("loading");

const errorDiv =
    document.getElementById("error");

searchBtn.addEventListener(
    "click",
    fetchGitHubData
);

async function fetchGitHubData() {

    const username =
        usernameInput.value.trim();

    if (!username) {

        errorDiv.textContent =
            "Enter username";

        return;
    }

    loadingDiv.style.display =
        "block";

    errorDiv.textContent = "";

    profileDiv.innerHTML = "";

    reposDiv.innerHTML = "";

    try {

        const userUrl =
            `https://api.github.com/users/${username}`;

        const reposUrl =
            `https://api.github.com/users/${username}/repos`;

        const [
            userResponse,
            reposResponse
        ] = await Promise.all([

            fetch(userUrl),
            fetch(reposUrl)
        ]);

        if (!userResponse.ok) {

            throw new Error(
                "User not found"
            );
        }

        if (!reposResponse.ok) {

            throw new Error(
                "Repositories error"
            );
        }

        const user =
            await userResponse.json();

        let repos =
            await reposResponse.json();

        displayProfile(user);

        repos.sort(
            (a, b) =>
                b.stargazers_count -
                a.stargazers_count
        );

        displayRepos(repos);

    } catch (error) {

        errorDiv.textContent =
            error.message;

    } finally {

        loadingDiv.style.display =
            "none";
    }
}

function displayProfile(user) {

    profileDiv.innerHTML = `

        <h2>${user.name}</h2>

        <img
            src="${user.avatar_url}"
            width="150"
        >

        <p>${user.bio || ""}</p>

        <p>
            Followers:
            ${user.followers}
        </p>

        <p>
            Public repos:
            ${user.public_repos}
        </p>
    `;
}

function displayRepos(repos) {

    reposDiv.innerHTML =
        "<h2>Repositories</h2>";

    repos.forEach(repo => {

        reposDiv.innerHTML += `

            <div class="repo">

                <h3>${repo.name}</h3>

                <p>
                    ⭐ Stars:
                    ${repo.stargazers_count}
                </p>

                <p>
                    Forks:
                    ${repo.forks_count}
                </p>

                <p>
                    Updated:
                    ${repo.updated_at}
                </p>

            </div>
        `;
    });
}