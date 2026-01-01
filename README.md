# Kanban Style Task Management Application

## About the app 
A Kanban-style task management application built using **React JS**.  
This app allows users to create, organize, and manage tasks efficiently using a visual board.

## Features
- Kanban Board with **To Do**, **In Progress**, and **Done** columns
- Create new tasks using a dedicated form.
- Edit tasks (inline + full edit page).
- Drag & drop tasks between columns.
- Mark tasks as Favourites.
- Pins important tasks (always appear on top).
- Search tasks by title or description in search bar.
- Filter tasks by status (To Do, In progress, Done).
- Reports page with charts (Status & Priority).
- Dark mode toggle.
- Persistent data using localStorage.
- Fully responsive design (mobile, tablet, desktop).
- This app uses **React Context API** <TaskProvider/> to manage global task state. Holds all tasks.
- Timer - Automatically calculates and displays Remaining **days and hours** and Shows `Expired` if deadline has passed

## Tech Stack

- **React JS** 
- **Tailwind CSS** ( styling )
- **React Hooks** ( useState, useEffect, useContext)
- **Context API** ( TaskProvider )
- **dnd-kit** (Drag & Drop)
- **Chart.js + react-chartjs-2** ( Reports )
- **localStorage**

## How to use?

1. Click on Create button to add a new task. 
2. The form will appear, fill the form to save task datas and displayed in the columns. 
3. Use the ☰ drag icon to move tasks between columns.
4. Click on 📌 Pin icon and that will be appeared on top of the column.
5. Click ❤️ to mark favourite tasks and it will be available in favourites page.
6. Click on icons for inline edit to quickly update title 🖊, description 📝, or status🔁.
7. Click on *DETAILS* button to view more details about saved task.
8. To edit or update the task use *UPDATE* button, the form will be opened with already entered data.Once changes is done, use *SAVE* button.
9. To delete the task use *DELETE* button.
10. Visit Reports to view task analytics.
11. Toggle 🌙 for dark mode.
12. Click on Help page to know how to use the app.
