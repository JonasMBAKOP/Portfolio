import useGithub from "../hooks/useGithub";
import { FaGithub } from "react-icons/fa";

function GithubStats() {
  const user = useGithub();

  if (!user) return null;

  return (
    <section className="py-24 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-10">
          Github
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="glass p-6 rounded-xl text-center">
            <FaGithub
              size={40}
              className="mx-auto mb-3"
            />
            <p className="text-2xl font-bold">
              {user.public_repos}
            </p>
            <p>Dépôts</p>
          </div>

          <div className="glass p-6 rounded-xl text-center">
            <p className="text-2xl font-bold">
              {user.followers}
            </p>
            <p>Followers</p>
          </div>

          <div className="glass p-6 rounded-xl text-center">
            <p className="text-2xl font-bold">
              {user.following}
            </p>
            <p>Following</p>
          </div>

          <div className="glass p-6 rounded-xl text-center">
            <p className="text-2xl font-bold">
              {user.public_gists}
            </p>
            <p>Gists</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default GithubStats;