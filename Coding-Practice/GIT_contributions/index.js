import simpleGit from "simple-git";
import jsonfile from "jsonfile";
import moment from "moment";

const git = simpleGit();
const path = "./data.json";

const makeCommits = async () => {
  let date = moment("2026-08-07T12:00:00");
  const endDate = moment("2026-09-07T12:00:00");

  while (date.isSameOrBefore(endDate, "day")) {
    const data = {
      date: date.format(),
      message: "Git commit"
    };

    await jsonfile.writeFile(path, data, {
      spaces: 2
    });

    await git.add(path);

    await git.commit(
      `Commit on ${date.format("YYYY-MM-DD")}`,
      {
        "--date": date.format()
      }
    );

    console.log(`Commit created: ${date.format("YYYY-MM-DD")}`);

    date.add(1, "day");
  }

  console.log("All commits created successfully!");
};

makeCommits().catch(console.error);