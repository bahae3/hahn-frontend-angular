# How to Run the Frontend (Angular App)

This guide helps you start the visual part of the Project Task Manager. Follow these simple steps.

## Step 1: Install the Tools
Before you start, make sure you have **Node.js** installed on your computer.
*(If you don't have it, download and install the "LTS" version from nodejs.org)*.

## Step 2: Download the Libraries
Open this folder in your terminal (command prompt) and type the following command to download all the necessary code libraries (dependencies):

```bash
npm install
```
*Wait for it to finish. It will create a folder called `node_modules`.*

## Step 3: Start the App
To turn on the application, type:

```bash
ng serve
```
*(or you can type `npm start`)*

## Step 4: Open it in Browser
Once you see a message saying "Completed successfully", open your browser and go to:

👉 **[http://localhost:4200](http://localhost:4200)**

---

### Troubleshooting
*   **"Backend connection failed"?** formure sure your Spring Boot backend is running on port 8080.
*   **"Port 4200 is already in use"?** Close other terminals or run `ng serve --port 4300`.
