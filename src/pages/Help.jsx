export default function Help() {
  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6  dark:text-white">
        ❓ How to Use the Kanban Style Management Application
      </h2>

      <div className="space-y-4 text-gray-700 dark:text-gray-300">

        <section>
          <h3 className="font-semibold text-lg mb-1">
            🆕 Creating a Task
          </h3>
          <p>
            Click the <b>+ Create</b> button in the top navbar.  
            Fill in the task details and submit to add it to the board.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-lg mb-1">
            🧲 Drag & Drop
          </h3>
          <p>
            Use the <b>☰ drag icon</b> on a task card to move it between
            <b> To Do</b>, <b>In Progress</b>, and <b>Done</b>.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-lg mb-1">
            ✏️ Editing Tasks
          </h3>
          <p>
            You can edit <b>Title</b>, <b>Description</b>, and <b>Status</b>
            inline using the icons on the task card.
            <br />
            For full editing, click the <b>EDIT</b> button.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-lg mb-1">
            ❤️ Favourites
          </h3>
          <p>
            Click the <b>heart icon</b> to mark a task as favourite.
            Favourite tasks appear in the <b>Favourites</b> section.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-lg mb-1">
            📌 Pinned Tasks
          </h3>
          <p>
            Click the <b>pin icon</b> to pin a task.
            Pinned tasks always stay at the top of the board.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-lg mb-1">
            📊 Reports
          </h3>
          <p>
            Visit the <b>Reports</b> page to view charts showing
            task status and priority distribution.
          </p>
        </section>

      </div>
    </div>
  );
}
